// src/App.jsx
import React from 'react';
import AppRouter from './router/AppRouter';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext'; // <-- NUEVA IMPORTACIÓN
import './styles/main.css'; // Importa tus estilos

const App = () => {
    return (
        // 🔑 Envolvemos toda la aplicación con AuthProvider para que useAuth() funcione globalmente
        <AuthProvider> 
            <CartProvider>
                <AppRouter />
            </CartProvider>
        </AuthProvider>
    );
};

export default App;