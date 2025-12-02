// src/components/Header/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext'; 
import RandomUser from '../User/RandomUser';

const Header = () => {
    const { totalItems } = useCart();
    // 🔑 Importamos el estado y la función de logout del contexto de autenticación
    const { isAuthenticated, logout } = useAuth(); 

    const headerStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        // Fondo con degradado de negro a dorado para el encabezado
        backgroundImage: 'linear-gradient(to right, #2c271e 0%, #6e4e1e 50%, #2c271e 100%)', 
        color: 'var(--color-blanco)',
        position: 'sticky', 
        top: 0, 
        zIndex: 100,
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.4)'
    };

    const navStyle = { display: 'flex', gap: '10px' }; 

    const navUserGroupStyle = { 
        display: 'flex',
        alignItems: 'center',
        gap: '40px' 
    };

    const cartStyle = {
        color: 'var(--color-acento)',
        fontWeight: 'bold'
    };
    
    const logoLinkStyle = { 
        fontSize: '1.5em', 
        fontWeight: 'bold', 
        color: 'var(--color-blanco)',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    };
    
    // Estilo para los Link/Button que usan btn-primary, asegurando que no haya subrayado
    const buttonLinkStyle = { 
        textDecoration: 'none'
    };


    return (
        <header style={headerStyle}>
            <Link to="/" style={logoLinkStyle}>
                <img 
                    src="/logo-icon.jpeg" 
                    alt="Logo Obturador" 
                    style={{ height: '30px', filter: 'drop-shadow(0 0 1px #000)' }} 
                />
            E-commerce
            </Link>
            <div style={navUserGroupStyle}>
                <nav style={navStyle}>
                    {/* ✅ Botones de navegación con className="btn-primary" (Amarillo con letras NEGRAS) */}
                    <Link to="/productos" className="btn-primary" style={buttonLinkStyle}>Productos</Link>
                    <Link to="/servicios" className="btn-primary" style={buttonLinkStyle}>Servicios</Link>
                    <Link to="/clientes" className="btn-primary" style={buttonLinkStyle}>Clientes</Link>
                    <Link to="/contactos" className="btn-primary" style={buttonLinkStyle}>Contactos</Link>
                    <span style={cartStyle}>🛒 ({totalItems})</span>
                </nav>
                
                {/* --- Botón de Autenticación (Cambia según el estado) --- */}
                {isAuthenticated ? (
                    <button 
                        onClick={logout} 
                        className="btn-primary"
                        style={{ padding: '8px 15px', marginLeft: '10px' }} 
                    >
                        Cerrar Sesión
                    </button>
                ) : (
                    <Link 
                        to="/login" 
                        className="btn-primary"
                        style={{ ...buttonLinkStyle, padding: '8px 15px', marginLeft: '10px' }} 
                    >
                        Iniciar Sesión
                    </Link>
                )}
                {/* --------------------------------------------- */}

                <RandomUser />
            </div>
        </header>
    );
};

export default Header;