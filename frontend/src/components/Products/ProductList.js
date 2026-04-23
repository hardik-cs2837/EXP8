import React, { useEffect, useState } from 'react';
import { productService } from '../../services/productService';
import { showAlert, getErrorMessage } from '../../utils/alertUtils';
import './Products.css';

export function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [alert, setAlert] = useState({ message: '', type: 'info', show: false });

    useEffect(() => {
        loadProducts();
        const interval = setInterval(loadProducts, 10000);
        return () => clearInterval(interval);
    }, []);

    const loadProducts = async () => {
        try {
            const response = await productService.getAllProducts();
            setProducts(response.data || []);
        } catch (error) {
            console.error('Error loading products:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="products-section">
            <h2>📊 All Products</h2>
            {alert.show && <div className={`alert alert-${alert.type}`}>{alert.message}</div>}
            
            {loading ? (
                <div className="loading">Loading products...</div>
            ) : products.length > 0 ? (
                <table className="products-table">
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
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.description || 'N/A'}</td>
                                <td>${product.price.toFixed(2)}</td>
                                <td>{product.quantity}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className="empty-state">No products available</div>
            )}
        </div>
    );
}
