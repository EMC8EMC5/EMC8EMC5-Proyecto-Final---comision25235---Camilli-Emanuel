// src/components/Carousel/OfferCarousel.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useFetch } from '../../hooks/useFetch';
import ProductCard from '../Products/ProductCard';

// ⚠️ NOTA: Si tu hook de carrito se llama diferente, ajústalo.
// import { useCart } from '../../context/CartContext'; 

const OfferCarousel = () => {
    const { data: products, isLoading, error } = useFetch('/products');
    
    // Limitamos los productos a 6 para la rotación (3 visibles + 3 ocultos)
    const offers = products ? products.slice(0, 6) : []; 
    
    const [currentIndex, setCurrentIndex] = useState(0);
    const trackRef = useRef(null);
    
    // 300px (ancho de tarjeta) + 15px (gap) = 315px.
    const CARD_WIDTH = 315; 

    useEffect(() => {
        // Se necesitan al menos 4 productos para que la rotación de 3 en 3 funcione
        if (offers.length < 4) return; 

        // Número de movimientos posibles (6 total - 3 visibles = 3 movimientos)
        const maxMoves = offers.length - 3; 

        const moveCarousel = () => {
            setCurrentIndex(prevIndex => {
                // Avanza al siguiente o vuelve a 0 si llega al final del ciclo
                return prevIndex === maxMoves ? 0 : prevIndex + 1;
            });
        };

        // Lógica para el movimiento AUTOMÁTICO (Cada 3 segundos)
        const intervalId = setInterval(moveCarousel, 3000); 

        // Limpieza: detiene el intervalo al desmontar el componente
        return () => clearInterval(intervalId);
    }, [offers.length]);

    // Aplica la transformación de desplazamiento
    useEffect(() => {
        if (trackRef.current) {
            const offset = -currentIndex * CARD_WIDTH; 
            trackRef.current.style.transform = `translateX(${offset}px)`;
        }
    }, [currentIndex]);
    
    
    if (isLoading) return <div style={{ color: 'var(--color-blanco)', textAlign: 'center' }}>Cargando ofertas...</div>;
    if (error) return <div style={{ color: 'red', textAlign: 'center' }}>Error al cargar ofertas</div>;
    if (offers.length < 3) return null; // No mostrar si no hay suficientes productos

    return (
        <div className="carousel-container">
            <h2 className="carousel-title">🔥 Ofertas Destacadas</h2>
            
            <div className="carousel-track" ref={trackRef}>
                {offers.map(product => (
                    <div key={product.id} className="carousel-item">
                        <ProductCard product={product} /> 
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OfferCarousel;