import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Login } from './components/Auth/Login';
import { Register } from './components/Auth/Register';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { authService } from './services/authService';
import './App.css';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userEmail, setUserEmail] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = () => {
        const token = authService.getAuthToken();
        const email = authService.getUserEmail();
        
        if (token && email) {
            setIsAuthenticated(true);
            setUserEmail(email);
        } else {
            setIsAuthenticated(false);
            setUserEmail('');
        }
        setLoading(false);
    };

    // Update auth state when storage changes
    useEffect(() => {
        window.addEventListener('storage', checkAuth);
        return () => window.removeEventListener('storage', checkAuth);
    }, []);

    if (loading) {
        return <div className="loading-screen">Loading...</div>;
    }

    return (
        <Router>
            <Header isAuthenticated={isAuthenticated} userEmail={userEmail} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route 
                    path="/dashboard" 
                    element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
                />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;
