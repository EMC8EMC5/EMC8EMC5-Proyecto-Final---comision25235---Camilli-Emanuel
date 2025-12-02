// src/pages/ProductoDetalle/ProductoDetalle.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { useCart } from '../../context/CartContext';
// Componentes simples de Common para Requerimiento #2
const Loading = () => <div style={{ textAlign: 'center' }}>Cargando detalle del producto...</div>;
const ErrorMessage = ({ message }) => <div style={{ color: 'red', textAlign: 'center' }}>Error: {message}</div>;

const ProductoDetalle = () => {
    const { id } = useParams();
    // Endpoint para obtener un producto específico
    const { data: product, isLoading, error } = useFetch(`/products/${id}`); 
    const { addToCart } = useCart();
    const navigate = useNavigate();

    if (isLoading) return <Loading />;
    if (error || !product) return <ErrorMessage message="Producto no encontrado o error al cargar." />;

    const handleAddToCart = () => {
        addToCart({ id: product.id, name: product.title, price: product.price });
        alert(`"${product.title}" agregado al carrito!`);
    };

    // ************************************************
    // OBJETOS DE ESTILO CORREGIDOS
    // ************************************************
    return (
        <div style={{ 
            display: 'flex', 
            gap: '40px', 
            padding: '30px', 
            // Propiedades corregidas: backgroundColor y borderRadius
            backgroundColor: 'var(--color-blanco)', 
            borderRadius: '8px' 
        }}>
            
            <div style={{ flex: 1 }}>
                <img 
                    src={product.image} 
                    alt={product.title} 
                    style={{ 
                        width: '100%', 
                        height: '400px', 
                        objectFit: 'contain', 
                        border: '1px solid var(--color-gris-claro)' 
                    }} 
                />
            </div>
            
            <div style={{ flex: 2 }}>
                <h1 style={{ color: 'var(--color-negro)' }}>{product.title}</h1>
                
                <p style={{ color: 'var(--color-acento)', fontSize: '2em', fontWeight: 'bold', margin: '10px 0' }}>
                    ${product.price.toFixed(2)}
                </p>
                
                <p>**Descripción:** {product.description}</p>
                <p>Categoría: {product.category}</p>
                <p>Rating: {product.rating.rate} ({product.rating.count} reviews)</p>

                <button
                    className="btn-primary"
                    onClick={handleAddToCart}
                    style={{ marginTop: '20px', padding: '15px 30px' }}
                >
                    Añadir al Carrito
                </button>
                <button
                    className="btn-primary"
                    onClick={() => navigate('/productos')}
                    style={{ marginTop: '20px', marginLeft: '10px', backgroundColor: 'var(--color-gris-claro)' }}
                >
                    Volver al Catálogo
                </button>
            </div>
        </div>
    );
};

export default ProductoDetalle;