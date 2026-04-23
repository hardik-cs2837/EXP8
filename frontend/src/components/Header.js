import React from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import './Header.css';

export function Header({ isAuthenticated, userEmail }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="header-content">
                <h1 className="logo">🔐 JWT React & Spring Boot</h1>
                <div className="auth-section">
                    {isAuthenticated ? (
                        <>
                            <span className="user-email">{userEmail}</span>
                            <button className="logout-btn" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <div className="auth-links">
                            <a href="/login">Login</a>
                            <a href="/register">Register</a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
