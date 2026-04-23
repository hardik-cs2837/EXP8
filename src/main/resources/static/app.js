// API Configuration
const API_URL = 'http://localhost:8080/api';

// Setup Axios with interceptors
const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor - Add JWT token to every request
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => Promise.reject(error));

// Response interceptor - Handle 401 Unauthorized
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('authToken');
            localStorage.removeItem('userEmail');
            updateAuthStatus();
            showAlert('protectedAlert', 'Your session has expired. Please login again.', 'error');
        }
        return Promise.reject(error);
    }
);

// ============================================
// UTILITIES
// ============================================

function showAlert(elementId, message, type = 'info') {
    const alertEl = document.getElementById(elementId);
    alertEl.textContent = message;
    alertEl.className = `alert show alert-${type}`;
    alertEl.style.display = 'block';
    
    setTimeout(() => {
        alertEl.classList.remove('show');
        alertEl.style.display = 'none';
    }, 5000);
}

function clearForm(formId) {
    document.getElementById(formId).reset();
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

function updateAuthStatus() {
    const token = localStorage.getItem('authToken');
    const userEmail = localStorage.getItem('userEmail');
    const authCard = document.getElementById('authCard');
    const protectedCard = document.getElementById('protectedCard');
    const userEmailEl = document.getElementById('userEmail');
    const logoutBtn = document.getElementById('logoutBtn');
    const createProductForm = document.getElementById('createProductForm');

    if (token && userEmail) {
        // User is logged in
        authCard.style.display = 'none';
        protectedCard.style.display = 'block';
        userEmailEl.textContent = `Logged in as: ${userEmail}`;
        logoutBtn.style.display = 'block';
        createProductForm.style.display = 'flex';
    } else {
        // User is logged out
        authCard.style.display = 'block';
        protectedCard.style.display = 'none';
        userEmailEl.textContent = 'Not logged in';
        logoutBtn.style.display = 'none';
        createProductForm.style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    updateAuthStatus();
    loadPublicProducts();
    showAlert('loginAlert', 'Logged out successfully', 'success');
}

// ============================================
// POINT A: PUBLIC API - FETCH AND DISPLAY TABLE
// ============================================

async function loadPublicProducts() {
    const container = document.getElementById('publicProductsContainer');
    
    try {
        container.innerHTML = '<div class="loading">Loading products...</div>';
        
        // Using Axios to fetch public products (no auth required)
        const response = await apiClient.get('/products/public/all');
        
        if (response.data && response.data.length > 0) {
            let tableHTML = `
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Quantity</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            response.data.forEach(product => {
                tableHTML += `
                    <tr>
                        <td>${product.id}</td>
                        <td>${product.name}</td>
                        <td>${product.description || 'N/A'}</td>
                        <td>$${product.price.toFixed(2)}</td>
                        <td>${product.quantity}</td>
                    </tr>
                `;
            });
            
            tableHTML += `
                    </tbody>
                </table>
            `;
            
            container.innerHTML = tableHTML;
        } else {
            container.innerHTML = '<div class="loading">No products available</div>';
        }
    } catch (error) {
        console.error('Error loading products:', error);
        const errorMsg = error.response?.data?.message || 'Failed to load products';
        container.innerHTML = `<div class="error-message">Error: ${errorMsg}</div>`;
    }
}

// ============================================
// POINT B: FORM SUBMISSION WITH ERROR HANDLING
// ============================================

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const response = await apiClient.post('/auth/login', {
            email,
            password
        });
        
        if (response.status === 200 && response.data.success) {
            // Save token and email
            localStorage.setItem('authToken', response.data.token);
            localStorage.setItem('userEmail', response.data.email);
            
            showAlert('loginAlert', response.data.message, 'success');
            clearForm('loginForm');
            updateAuthStatus();
            loadPublicProducts();
        }
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Login failed';
        const statusCode = error.response?.status || 'Unknown';
        showAlert('loginAlert', `${errorMsg} (Status: ${statusCode})`, 'error');
    }
});

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const fullName = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        const response = await apiClient.post('/auth/register', {
            fullName,
            email,
            password
        });
        
        if ((response.status === 201 && response.data.success) || 
            (response.status === 200 && response.data.success)) {
            // Save token and email
            localStorage.setItem('authToken', response.data.token);
            localStorage.setItem('userEmail', response.data.email);
            
            showAlert('registerAlert', response.data.message, 'success');
            clearForm('registerForm');
            updateAuthStatus();
            loadPublicProducts();
        }
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Registration failed';
        const statusCode = error.response?.status || 'Unknown';
        showAlert('registerAlert', `${errorMsg} (Status: ${statusCode})`, 'error');
    }
});

// ============================================
// POINT C: PROTECTED API WITH JWT TOKEN & CORS
// ============================================

document.getElementById('createProductForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem('authToken');
    
    if (!token) {
        showAlert('createAlert', 'Please login to create products', 'error');
        return;
    }
    
    const productData = {
        name: document.getElementById('productName').value,
        description: document.getElementById('productDesc').value,
        price: parseFloat(document.getElementById('productPrice').value),
        quantity: parseInt(document.getElementById('productQty').value)
    };
    
    try {
        // JWT token is automatically added by Axios interceptor
        const response = await apiClient.post('/products/create', productData);
        
        if (response.data.success) {
            showAlert('createAlert', `✓ ${response.data.message}`, 'success');
            clearForm('createProductForm');
            loadPublicProducts(); // Refresh the public table
            
            // Update protected status
            document.getElementById('protectedStatus').innerHTML = 
                `<strong style="color: #28a745;">✓ Product created successfully!</strong><br>
                Response Status: ${response.status}<br>
                Product ID: ${response.data.data.id}`;
        }
    } catch (error) {
        const statusCode = error.response?.status || 'Unknown';
        const errorMsg = error.response?.data?.message || 'Failed to create product';
        
        if (statusCode === 401) {
            // Unauthorized - redirect to login
            localStorage.removeItem('authToken');
            localStorage.removeItem('userEmail');
            updateAuthStatus();
            showAlert('createAlert', 'Your session has expired. Please login again.', 'error');
        } else {
            showAlert('createAlert', `${errorMsg} (Status: ${statusCode})`, 'error');
        }
    }
});

document.getElementById('logoutBtn').addEventListener('click', logout);

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    updateAuthStatus();
    loadPublicProducts();
    
    // Sample data - Create some products on first load if none exist
    loadPublicProducts();
});

// Auto-load public products every 10 seconds
setInterval(loadPublicProducts, 10000);
