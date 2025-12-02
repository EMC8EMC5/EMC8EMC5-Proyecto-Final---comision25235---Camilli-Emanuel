// src/pages/Auth/Register.jsx (VERSION MEJORADA para MODAL)
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

// Acepta props para el manejo del modal
const Register = ({ onSuccess, switchToLogin }) => { 
    // ... (Mantener estados y useAuth/useNavigate)
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated) {
        if (onSuccess) onSuccess();
        return null;
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (register(name, email, password)) {
            // Éxito:
            if (onSuccess) {
                onSuccess(); // 👈 Cierra el modal
                if (window.location.pathname === '/register') navigate('/clientes', { replace: true });
            } else {
                navigate('/clientes', { replace: true });
            }
        } else {
            setError('Error al intentar registrar el usuario. Intente con otro correo.');
        }
    };

    return (
        <div className="page-content-box">
            <h1 className="page-header" style={{ marginBottom: '15px' }}>Crear Cuenta</h1>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <form onSubmit={handleSubmit} className="form-container">
                    {/* ... (Input de name, email y password) ... */}
                    
                    {/* Error */}
                    {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}
                    
                    <button type="submit" className="btn-primary" style={{ padding: '12px', marginTop: '10px' }}>
                        Registrarse e Ingresar
                    </button>
                    
                    {/* Botón para cambiar al formulario de Login */}
                    <button 
                        type="button" 
                        className="btn-primary" 
                        onClick={switchToLogin || (() => navigate('/login'))} // Usar callback del modal o navegar
                        style={{ padding: '12px', marginTop: '10px', backgroundColor: 'var(--color-gris-claro)' }}
                    >
                        Ya tengo cuenta (Ir a Login)
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;