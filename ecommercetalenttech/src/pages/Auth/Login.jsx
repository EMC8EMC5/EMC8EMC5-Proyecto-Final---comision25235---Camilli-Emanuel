// src/pages/Auth/Login.jsx (VERSION MEJORADA para MODAL)
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

// Acepta props para el manejo del modal
const Login = ({ onSuccess, switchToRegister }) => { 
    // ... (Mantener estados y useAuth/useNavigate)
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated) {
        // Si ya está logueado, cierra el modal si existe el callback
        if (onSuccess) onSuccess(); 
        return null;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (login(email, password)) {
            // Éxito:
            if (onSuccess) {
                onSuccess(); // 👈 Cierra el modal
                // Si la ruta actual es /login, navegamos a clientes. Si no (ej. /productos), el modal se cierra y el Header se actualiza.
                if (window.location.pathname === '/login') navigate('/clientes', { replace: true });
            } else {
                // Comportamiento de página completa (navegación directa)
                navigate('/clientes', { replace: true });
            }
        } else {
            setError('Credenciales inválidas. Pruebe: user@mail.com / user O admin@mail.com / admin');
        }
    };

    return (
        <div className="page-content-box">
            <h1 className="page-header" style={{ marginBottom: '15px' }}>Iniciar Sesión</h1>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <form onSubmit={handleSubmit} className="form-container">
                    {/* ... (Input de email y password) ... */}
                    
                    {/* Error */}
                    {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}
                    
                    <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '10px' }}>
                        Ingresar
                    </button>
                    
                    {/* Botón para cambiar al formulario de Registro */}
                    <button 
                        type="button" 
                        className="btn-primary" 
                        onClick={switchToRegister || (() => navigate('/register'))} // Usar callback del modal o navegar (en modo página completa)
                        style={{ padding: '12px', marginTop: '10px', backgroundColor: 'var(--color-gris-claro)' }}
                    >
                        Crear Cuenta
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;