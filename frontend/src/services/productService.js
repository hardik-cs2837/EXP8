import apiClient from './apiClient';

export const productService = {
    // Public endpoints
    getAllProducts: () => {
        return apiClient.get('/products/public/all');
    },

    getProductById: (id) => {
        return apiClient.get(`/products/public/${id}`);
    },

    // Protected endpoints
    createProduct: (productData) => {
        return apiClient.post('/products/create', productData);
    },

    updateProduct: (id, productData) => {
        return apiClient.put(`/products/${id}`, productData);
    },

    deleteProduct: (id) => {
        return apiClient.delete(`/products/${id}`);
    },
};
