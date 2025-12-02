// src/pages/Productos/Productos.jsx
import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import ProductCard from '../../components/Products/ProductCard';
import CartDetail from '../../components/Products/CartDetail';
import OfferCarousel from '../../components/Carousel/OfferCarousel'; 

// Componentes simples de Common
const Loading = () => <div style={{ textAlign: 'center' }}>Cargando productos...</div>;
const ErrorMessage = ({ message }) => <div style={{ color: 'red', textAlign: 'center' }}>Error: {message}</div>;

const Productos = () => {
    const { data: products, isLoading, error } = useFetch('/products');

    const containerStyle = {
        // Estilo del grid para el Catálogo principal
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginTop: '20px'
    };

    const mainContentStyle = {
        // Contenedor para centrar el catálogo/carrito y darle el fondo degradado
        maxWidth: '1200px',
        margin: '0 auto', 
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.7)', 
        backgroundColor: '#3c372e', 
        backgroundImage: 'linear-gradient(to right, #3c372e 0%, #7e5e2e 50%, #3c372e 100%)',
    };


    return (
        <div>
            {/* Título "Catálogo de Productos" */}
            <div className="header-box-degradado" style={{ textAlign: 'center', margin: '0 auto 20px auto' }}>
                <h1>Catálogo de Productos</h1>
            </div>

            {/* INTEGRACIÓN DEL CARRUSEL DE OFERTAS */}
            <OfferCarousel />

            {/* Contenedor centrado y con el fondo que antes era blanco en los bordes */}
            <div style={mainContentStyle}>
                
                {/* Diseño de la página: Catálogo (3 partes) + Carrito (1 parte) */}
                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '30px' }}>
                    
                    {/* Columna del Catálogo */}
                    <div>
                        {isLoading && <Loading />}
                        {error && <ErrorMessage message={error} />}
                        {products && (
                            <div style={containerStyle}>
                                {products.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </div>
                    
                    {/* Columna del Carrito */}
                    <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                        <CartDetail /> 
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Productos;