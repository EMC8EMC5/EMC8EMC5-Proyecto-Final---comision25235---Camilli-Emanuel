// src/router/AppRouter.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import Productos from '../pages/Productos/Productos';
import ProductoDetalle from '../pages/ProductoDetalle/ProductoDetalle';
import Servicios from '../pages/Servicios/Servicios';
import Clientes from '../pages/Clientes/Clientes';
import Contactos from '../pages/Contactos/Contactos';
import Login from '../pages/Auth/Login';         // <-- NUEVA IMPORTACIÓN
import Register from '../pages/Auth/Register';   // <-- NUEVA IMPORTACIÓN
import { useAuth } from '../context/AuthContext'; // <-- NUEVA IMPORTACIÓN

// Componente de Ruta Protegida (AHORA USA useAuth)
const PrivateRoute = ({ children }) => {
    // 🔑 USAMOS EL ESTADO DE AUTENTICACIÓN REAL DEL CONTEXTO
    const { isAuthenticated, isLoading } = useAuth(); 

    if (isLoading) {
        // Es importante mostrar un estado de carga mientras se inicializa el contexto
        return <h2>Cargando autenticación...</h2>; 
    }
    
    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Ruta del Layout que incluye Header y Footer */}
                <Route path="/" element={<Layout />}>
                    {/* Home (por defecto redirige a Productos) */}
                    <Route index element={<Navigate to="/productos" replace />} />

                    {/* Rutas Públicas */}
                    <Route path="/productos" element={<Productos />} />
                    <Route path="/servicios" element={<Servicios />} />
                    <Route path="/contactos" element={<Contactos />} />

                    {/* Ruta Dinámica */}
                    <Route path="/productos/:id" element={<ProductoDetalle />} />

                    {/* Rutas de Autenticación */}
                    {/* ❌ CORRECCIÓN CLAVE: Renderiza el componente Login, NO un h2. */}
                    <Route path="/login" element={<Login />} /> 
                    <Route path="/register" element={<Register />} />  {/* <-- RUTA DE REGISTRO */}
                    
                    {/* Ruta Protegida */}
                    <Route
                        path="/clientes"
                        element={
                            <PrivateRoute>
                                <Clientes />
                            </PrivateRoute>
                        }
                    />
                    
                    {/* Catch all - 404 */}
                    <Route path="*" element={<h2>404 - Página No Encontrada</h2>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;