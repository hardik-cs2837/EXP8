import React, { useState } from 'react';
import { productService } from '../../services/productService';
import { showAlert, getErrorMessage } from '../../utils/alertUtils';
import './Products.css';

export function ProductForm({ onProductCreated }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [alert, setAlert] = useState({ message: '', type: 'info', show: false });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const productData = {
                name,
                description,
                price: parseFloat(price),
                quantity: parseInt(quantity),
            };

            const response = await productService.createProduct(productData);
            showAlert(setAlert, `✓ ${response.data.message}`, 'success');
            
            // Reset form
            setName('');
            setDescription('');
            setPrice('');
            setQuantity('');
            
            // Notify parent to refresh list
            if (onProductCreated) {
                onProductCreated();
            }
        } catch (error) {
            showAlert(setAlert, getErrorMessage(error), 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-section">
            <h2>📝 Create Product</h2>
            {alert.show && <div className={`alert alert-${alert.type}`}>{alert.message}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Product Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="4"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="price">Price ($)</label>
                        <input
                            type="number"
                            id="price"
                            step="0.01"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="quantity">Quantity</label>
                        <input
                            type="number"
                            id="quantity"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Product'}
                </button>
            </form>
        </div>
    );
}
