// src/components/Products/ProductCard.jsx
import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { id, title, price, image } = product;

    const cardStyle = {
        border: '1px solid var(--color-acento)', // Borde en color de acento
        padding: '15px',
        borderRadius: '8px',
        textAlign: 'center',
        // --- CAMBIO CLAVE: FONDO OSCURO PARA LUJO ---
        backgroundColor: '#1a1a1a', // Negro oscuro para las tarjetas
        color: 'var(--color-blanco)', // Texto principal en blanco
        // ------------------------------------------
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
    };

    const titleStyle = { 
        margin: '10px 0', 
        color: 'var(--color-gris-claro)', // Título en gris claro
        minHeight: '40px' // Ayuda a mantener la altura de la tarjeta
    };

    const priceStyle = { 
        color: 'var(--color-acento)', 
        fontWeight: 'bold', 
        fontSize: '1.2em' 
    };

    return (
        <div style={cardStyle} className="product-card-container">
            <Link to={`/productos/${id}`}>
                <img 
                    src={image} 
                    alt={title} 
                    loading="lazy" 
                    // El fondo de la imagen se verá blanco por defecto, lo que le dará un buen contraste
                    style={{ width: '100%', height: '150px', objectFit: 'contain', backgroundColor: 'var(--color-blanco)', padding: '5px', borderRadius: '4px' }} 
                />
                {/* Aplicamos el nuevo estilo de título */}
                <h4 style={titleStyle}>{title}</h4>
            </Link>
            {/* Aplicamos el nuevo estilo de precio */}
            <p style={priceStyle}>${price.toFixed(2)}</p>
            <button
                className="btn-primary"
                onClick={() => addToCart({ id, name: title, price })}
                style={{ marginTop: '10px' }}
            >
                Agregar al Carrito
            </button>
        </div>
    );
};

export default ProductCard;