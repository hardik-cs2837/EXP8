import React, { useState, useEffect } from 'react';
import { ProductList } from '../components/Products/ProductList';
import { ProductForm } from '../components/Products/ProductForm';
import './Dashboard.css';

export function Dashboard() {
    const [, setRefresh] = useState(0);

    const handleProductCreated = () => {
        setRefresh(prev => prev + 1);
    };

    return (
        <div className="dashboard">
            <div className="container">
                <div className="dashboard-grid">
                    <ProductForm onProductCreated={handleProductCreated} />
                    <ProductList key={setRefresh} />
                </div>
            </div>
        </div>
    );
}
