// src/components/Layout/Layout.jsx (VERSIÓN MEJORADA)
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Modal from '../Common/Modal'; // 👈 Importamos el Modal
import Login from '../../pages/Auth/Login'; // 👈 Importamos Login/Register
import Register from '../../pages/Auth/Register'; 
import { useAuth } from '../../context/AuthContext';

const Layout = () => {
    // Estado para controlar la apertura/cierre del Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Estado para saber qué formulario mostrar dentro del modal
    const [modalContent, setModalContent] = useState('login'); 
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    // Función que el Header usará para abrir el modal de Login
    const openLoginModal = () => {
        setModalContent('login');
        setIsModalOpen(true);
    };

    // La lógica de Login y Register como rutas completas (URLs directas) sigue funcionando.
    // Evitamos mostrar el modal si ya estamos en la página de Login/Register completa.
    const isAuthRoute = location.pathname.includes('/login') || location.pathname.includes('/register');

    return (
        <>
            {/* Le pasamos la función para abrir el modal */}
            <Header openLoginModal={openLoginModal} /> 
            
            <div className="page-container"> 
                <main style={{ width: '100%', flexGrow: 1 }}>
                    <Outlet />
                </main>
            </div>
            
            <Footer />
            
            {/* ---------------------------------------------------- */}
            {/* RENDERIZADO DEL MODAL */}
            {/* ---------------------------------------------------- */}
            <Modal 
                // Se abre si isModalOpen es true Y no estamos en una ruta de auth Y no estamos logueados
                isOpen={isModalOpen && !isAuthRoute && !isAuthenticated} 
                onClose={() => setIsModalOpen(false)}
            >
                {modalContent === 'login' ? (
                    <Login 
                        onSuccess={() => setIsModalOpen(false)} // Callback para cerrar el modal al loguear
                        switchToRegister={() => setModalContent('register')} // Callback para cambiar a Register
                    />
                ) : (
                    <Register 
                        onSuccess={() => setIsModalOpen(false)} // Callback para cerrar el modal al registrar
                        switchToLogin={() => setModalContent('login')} // Callback para cambiar a Login
                    />
                )}
            </Modal>
        </>
    );
};

export default Layout;