import apiClient from './apiClient';

export const authService = {
    login: (email, password) => {
        return apiClient.post('/auth/login', { email, password });
    },

    register: (email, password, fullName) => {
        return apiClient.post('/auth/register', { email, password, fullName });
    },

    logout: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userEmail');
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('authToken');
    },

    getAuthToken: () => {
        return localStorage.getItem('authToken');
    },

    getUserEmail: () => {
        return localStorage.getItem('userEmail');
    },

    setAuthToken: (token, email) => {
        localStorage.setItem('authToken', token);
        localStorage.setItem('userEmail', email);
    },
};
