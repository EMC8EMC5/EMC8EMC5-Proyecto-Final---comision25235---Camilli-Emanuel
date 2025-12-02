// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const AuthContext = createContext();
const LOCAL_STORAGE_KEY = 'ecommercetalenttech-auth';

// Definición de Roles
export const USER_ROLES = {
    ADMIN: 'admin',
    USER: 'user',
    GUEST: 'guest'
};

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // 1. Efecto para inicializar el estado desde localStorage
    useEffect(() => {
        try {
            const storedAuth = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (storedAuth) {
                const { user: storedUser } = JSON.parse(storedAuth);
                setUser(storedUser);
                setIsAuthenticated(!!storedUser);
            }
        } catch (error) {
            console.error("Error al leer auth de localStorage:", error);
            localStorage.removeItem(LOCAL_STORAGE_KEY);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // 2. Efecto para guardar el estado en localStorage
    useEffect(() => {
        if (!isLoading) {
            try {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ user }));
            } catch (error) {
                console.error("Error al guardar auth en localStorage:", error);
            }
        }
    }, [user, isLoading]);


    // Función de LOGIN simulada (se usarían credenciales reales en producción)
    const login = (email, password) => {
        // Validación MUY básica (simulación de backend)
        if (email === 'admin@mail.com' && password === 'admin') {
            const adminUser = { id: 1, email, name: 'Admin User', role: USER_ROLES.ADMIN };
            setUser(adminUser);
            setIsAuthenticated(true);
            return true;
        } else if (email === 'user@mail.com' && password === 'user') {
            const regularUser = { id: 2, email, name: 'Regular User', role: USER_ROLES.USER };
            setUser(regularUser);
            setIsAuthenticated(true);
            return true;
        } else {
            return false;
        }
    };

    // Función de LOGOUT
    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
    };

    // Función de REGISTRO simulada
    const register = (name, email, password) => {
        // En un entorno real, esto llamaría a la API para crear el usuario.
        // Simulamos un registro exitoso y logueamos al usuario con rol USER por defecto.
        const newUser = { 
            id: Date.now(), 
            email, 
            name, 
            role: USER_ROLES.USER // Rol por defecto
        };
        setUser(newUser);
        setIsAuthenticated(true);
        return true;
    };

    // Memoizamos el valor del contexto para evitar re-renderizados innecesarios.
    const contextValue = useMemo(() => ({
        user,
        isAuthenticated,
        role: user?.role || USER_ROLES.GUEST,
        isLoading,
        login,
        logout,
        register,
    }), [user, isAuthenticated, isLoading]);

    if (isLoading) {
        // Se puede añadir un spinner de carga aquí
        return <div style={{ textAlign: 'center', padding: '50px' }}>Iniciando sesión...</div>;
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};