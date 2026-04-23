# React Frontend - Setup Instructions

## Project Structure

This is the React frontend application providing a complete UI for user authentication and product management.

```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Auth.css
│   │   ├── Products/
│   │   │   ├── ProductList.js      # Point A: Display public products
│   │   │   ├── ProductForm.js      # Points B & C: Create product with JWT
│   │   │   └── Products.css
│   │   ├── Header.js               # Navigation header
│   │   └── Header.css
│   ├── pages/
│   │   ├── Home.js                 # Landing page
│   │   ├── Home.css
│   │   ├── Dashboard.js            # Protected dashboard
│   │   └── Dashboard.css
│   ├── services/
│   │   ├── apiClient.js            # Axios with JWT interceptor (Point C)
│   │   ├── authService.js          # Auth API calls
│   │   └── productService.js       # Product API calls
│   ├── utils/
│   │   └── alertUtils.js           # Alert & error helpers
│   ├── styles/
│   │   ├── App.css
│   │   └── index.css
│   ├── App.js                      # Main app component with routing
│   ├── index.js                    # React entry point
│   └── index.css                   # Global styles
├── .env.example                    # Environment variables template
├── .gitignore
├── package.json                    # Dependencies
├── Dockerfile
├── nginx.conf                      # Nginx configuration
└── README.md (this file)
```

## Setup Guide

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Setup

#### 1. Install Dependencies
```bash
cd frontend
npm install
```

#### 2. Create Environment File
```bash
cp .env.example .env
# Edit .env if backend is on different URL
```

#### 3. Start Development Server
```bash
npm start
```

App will open automatically at **http://localhost:3000**

#### 4. Build for Production
```bash
npm run build
```

Creates optimized production build in `build/` folder

## Environment Configuration

### .env File
```
REACT_APP_API_URL=http://localhost:8080/api
```

Change the API URL if your backend is on a different server.

## Project Architecture

### Component Structure

#### **Authentication (Points B)**
- `Login.js` - Login form component
- `Register.js` - Registration form component
- Features: Form validation, error handling, JWT storage

#### **Products (Points A & C)**
- `ProductList.js` - Displays public products in table (Point A)
- `ProductForm.js` - Create product form with JWT (Points B & C)
- Features: Auto-refresh, loading states, error messages

#### **Routing**
- Home page - Public landing page
- Login page - User login
- Register page - New user registration
- Dashboard - Protected page for authenticated users

### Service Layer

#### `apiClient.js` (Point C - CORS & JWT)
Axios instance with:
- **Request Interceptor**: Automatically adds JWT token to all requests
- **Response Interceptor**: Handles 401 errors and redirects to login
- **CORS**: Configured for cross-origin requests

```javascript
// Automatic JWT injection
Authorization: Bearer <JWT_TOKEN>
```

#### `authService.js`
Authentication API calls:
- `login(email, password)`
- `register(email, password, fullName)`
- `logout()`
- Token storage in localStorage

#### `productService.js`
Product API calls:
- `getAllProducts()` - Point A: Public endpoint
- `createProduct(data)` - Points B & C: Protected with JWT
- `updateProduct(id, data)`
- `deleteProduct(id)`

## Features Implemented

### Point A: Public API with Table Display
**File**: `src/components/Products/ProductList.js`
```javascript
// Fetches public products without authentication
GET /api/products/public/all

// Displays in HTML table
// Auto-refreshes every 10 seconds
```

### Point B: Form Submission with Error Handling
**Files**: `Auth/Login.js`, `Auth/Register.js`, `Products/ProductForm.js`
```javascript
// Handles form submission
POST /api/auth/login
POST /api/auth/register
POST /api/products/create

// Features:
// - Response code handling (200, 201, 401, 409)
// - Success/error alerts with timeout
// - Form validation and reset
// - Loading indicators
```

### Point C: Protected API with JWT & CORS
**File**: `src/services/apiClient.js`
```javascript
// Axios interceptors:
// 1. Request: Adds JWT token header automatically
//    Authorization: Bearer <token>
// 2. Response: Handles 401 Unauthorized
//    - Clears token from localStorage
//    - Redirects to login page

// CORS: Configured in backend for cross-origin requests
```

## Code Examples

### Making API Calls with JWT

```javascript
import { productService } from './services/productService';

// Automatically includes JWT token in request
const response = await productService.createProduct({
  name: "Product",
  price: 99.99
});
```

### Handling Responses

```javascript
try {
  const response = await apiClient.post('/products/create', data);
  // Success - status 200/201
  useAlert('Product created!', 'success');
} catch (error) {
  // Error - display with status code
  const status = error.response?.status;
  useAlert(`Failed: ${status}`, 'error');
}
```

### Protected Routes

```javascript
<Route 
  path="/dashboard" 
  element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
/>
```

## Development

### Hot Reload
Changes automatically reflect in browser (via react-scripts)

### Debug Mode
```bash
npm start  # Already runs in development mode
# Open DevTools (F12) → Console for logs
```

### Check Network Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Make API calls
4. Check headers for `Authorization: Bearer <token>`

## Running with Docker

### Build Docker Image
```bash
docker build -t jwt-react-frontend .
```

### Run Container
```bash
docker run -p 3000:3000 -e REACT_APP_API_URL=http://backend:8080/api jwt-react-frontend
```

### With Docker Compose
```bash
docker-compose up frontend
```

## Testing

### Manual Testing Workflow

1. **Home Page**: Visit http://localhost:3000
   - See public products table
   - No login required

2. **Register**: Click "Register"
   - Fill in form
   - Submit → See success/error

3. **Login**: Click "Login"
   - Use registered credentials
   - Check JWT in localStorage

4. **Dashboard**: After login
   - See "Create Product" form
   - Create product → Gets added to table

5. **Logout**: Click "Logout"
   - Token removed
   - Redirected to login
   - Try creating product → 401 error

### DevTools Testing

```javascript
// In browser console:
localStorage.getItem('authToken')  // Check JWT token
localStorage.getItem('userEmail')  // Check user email
```

## Build & Deployment

### Production Build
```bash
npm run build
# Creates optimized build in build/ folder
```

### Static Hosting
Copy contents of `build/` folder to your hosting provider:
- Vercel
- Netlify
- AWS S3
- GitHub Pages
- Traditional web server

### With Nginx (Docker)
```bash
# Uses nginx.conf to serve React app
docker build -t jwt-react-frontend .
docker run -p 3000:3000 jwt-react-frontend
```

## Troubleshooting

### API Connection Issues
**Problem**: `Failed to fetch` or CORS error
**Solution**:
1. Check backend is running on port 8080
2. Verify `REACT_APP_API_URL` in .env
3. Clear browser cache and reload
4. Check browser console for CORS errors

### JWT Token Not Stored
**Problem**: Login succeeds but logout button doesn't appear
**Solution**:
1. Check DevTools → Storage → localStorage
2. Verify `authToken` and `userEmail` keys exist
3. Inspect Network tab to see response includes token

### Page Shows Blank/Loading
**Problem**: App keeps showing "Loading..."
**Solution**:
1. Check browser console (F12) for errors
2. Verify API_URL is correct
3. Ensure backend is running
4. Clear cache and reload

## Dependencies

Main packages from package.json:
- **react** ^18.2.0 - UI library
- **react-router-dom** ^6.8.0 - Routing
- **axios** ^1.3.2 - HTTP client
- **react-scripts** 5.0.1 - Build tool

## Useful Commands

```bash
npm start          # Start dev server
npm run build      # Create production build
npm test           # Run tests
npm run eject      # Eject from CRA (irreversible)
```

## Best Practices

1. **Keep API URL in .env** - Easy to change for different environments
2. **Use Services** - Centralize API calls in service layer
3. **Error Handling** - Always catch and display errors to user
4. **Loading States** - Show indicators during API calls
5. **Token Storage** - Use localStorage for JWT (production: use httpOnly cookies)
6. **Protected Routes** - Check authentication before rendering

## Performance Tips

1. Use React DevTools to check re-renders
2. Implement code splitting with React.lazy()
3. Optimize bundle size with webpack analyzer
4. Use composition to avoid prop drilling
5. Implement React.memo() for expensive components

## Deployment Checklist

- [ ] Update API_URL to production backend
- [ ] Enable HTTPS
- [ ] Remove console.log statements
- [ ] Test all features with production API
- [ ] Check console for warnings/errors
- [ ] Test on different browsers
- [ ] Test on mobile devices
- [ ] Enable gzip compression (Nginx)
- [ ] Set up proper error tracking

## License

MIT
