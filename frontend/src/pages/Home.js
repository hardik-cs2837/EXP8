import React from 'react';
import { ProductList } from '../components/Products/ProductList';
import './Home.css';

export function Home() {
    return (
        <div className="home">
            <div className="container">
                <section className="hero">
                    <h1>Welcome to JWT React & Spring Boot Demo</h1>
                    <p>
                        This application demonstrates a complete integration between React frontend and Spring Boot backend with JWT authentication.
                    </p>
                    <div className="features">
                        <div className="feature">
                            <h3>✓ Public API</h3>
                            <p>Fetch and display products without authentication</p>
                        </div>
                        <div className="feature">
                            <h3>✓ JWT Authentication</h3>
                            <p>Secure login and registration with token-based auth</p>
                        </div>
                        <div className="feature">
                            <h3>✓ Protected Endpoints</h3>
                            <p>Create, update, and delete products with JWT protection</p>
                        </div>
                        <div className="feature">
                            <h3>✓ CORS Enabled</h3>
                            <p>Cross-origin requests properly configured</p>
                        </div>
                    </div>
                    <div className="cta-buttons">
                        <a href="/login" className="btn btn-primary">Login</a>
                        <a href="/register" className="btn btn-secondary">Register</a>
                    </div>
                </section>

                <section className="products-section">
                    <h2>Public Products</h2>
                    <ProductList />
                </section>
            </div>
        </div>
    );
}
