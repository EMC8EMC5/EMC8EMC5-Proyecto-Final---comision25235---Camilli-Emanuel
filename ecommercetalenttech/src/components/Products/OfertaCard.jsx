// src/components/Products/OfertaCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; 

const OfertaCard = ({ product }) => {
    const { addToCart } = useCart();
    
    // Asumiendo que 'product' ya tiene id, title, price, image, etc.
    // Esto es vital para que addToCart funcione.
    const { id, title, price, image } = product; 

    const handleAddToCart = (e) => {
        e.preventDefault(); // Evita que el Link navegue
        
        // **LA CORRECCIÓN:** Pasamos el objeto 'product' completo.
        addToCart(product); 
        
        alert(`${title} añadido al carrito!`);
    };

    // ----------------------------------------------------------------
    // Estilos de la tarjeta (asegurando que sean los mismos que antes)
    // ----------------------------------------------------------------
    const cardStyle = {
        border: '1px solid var(--color-acento)',
        padding: '15px',
        borderRadius: '8px',
        textAlign: 'center',
        backgroundColor: 'var(--color-fondo-tarjeta)',
        color: 'var(--color-blanco)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform 0.3s, box-shadow 0.3s',
        height: 'auto', 
        margin: '10px', 
        maxWidth: '250px', 
        minWidth: '200px',
    };

    const imageBoxStyle = {
        width: '100%',
        height: '180px', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-blanco)',
        borderRadius: '4px',
        marginBottom: '10px',
    };

    const imageStyle = {
        maxWidth: '90%',
        maxHeight: '90%',
        objectFit: 'contain',
    };

    const titleStyle = {
        margin: '10px 0',
        color: 'var(--color-gris-claro)',
        minHeight: '40px',
        fontSize: '1em',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: '2', 
        WebkitBoxOrient: 'vertical',
    };

    const oldPriceStyle = {
        color: 'var(--color-gris-claro)',
        textDecoration: 'line-through',
        fontSize: '0.9em',
        display: 'block',
        marginBottom: '5px',
    };

    const offerPriceStyle = {
        color: 'var(--color-acento)',
        fontWeight: 'bold',
        fontSize: '1.5em',
        display: 'block',
        marginBottom: '10px',
    };

    return (
        <Link to={`/productos/${id}`} style={{ textDecoration: 'none' }}>
            <div style={cardStyle} className="product-card-container"> 
                <div style={imageBoxStyle}>
                    <img src={image} alt={title} style={imageStyle} />
                </div>
                <h3 style={titleStyle}>{title}</h3>
                <div>
                    {/* Simulamos un precio anterior con un descuento del 20% */}
                    <span style={oldPriceStyle}>${(price * 1.25).toFixed(2)}</span>
                    <span style={offerPriceStyle}>${price.toFixed(2)}</span>
                </div>
                <button 
                    onClick={handleAddToCart} 
                    className="btn-primary" 
                    style={{ width: '100%', marginTop: 'auto' }}
                >
                    Agregar al Carrito
                </button>
            </div>
        </Link>
    );
};

export default OfertaCard;