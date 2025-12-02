// src/components/Products/OfertasCarrusel.jsx
import React from 'react';
import { useFetch } from '../../hooks/useFetch';
import Slider from 'react-slick'; // Importar Slider de react-slick
import OfertaCard from './OfertaCard'; // Asumiendo que has creado OfertaCard.jsx
// Importar los estilos CSS de slick-carousel (NECESARIO PARA QUE FUNCIONE EL SLIDER)
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const OfertasCarrusel = () => {
    // Usamos useFetch para obtener una cantidad limitada de productos para la oferta
    const { data: products, isLoading, error } = useFetch('/products?limit=8'); 

    // Configuración del carrusel con movimiento automático
    const settings = {
        dots: true, // Mostrar puntos de navegación
        infinite: true, // Carrusel infinito
        speed: 500, // Velocidad de transición
        slidesToShow: 4, // Mostrar 4 tarjetas a la vez en desktop
        slidesToScroll: 1, // Desplazar 1 tarjeta a la vez
        autoplay: true, // ESTO HACE QUE SE MUEVA SOLO
        autoplaySpeed: 3000, // Cada 3 segundos
        cssEase: "linear", 
        responsive: [ 
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };

    if (isLoading) return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f0f0f0', borderRadius: '8px', marginBottom: '40px' }}>
            Cargando ofertas destacadas...
        </div>
    );
    if (error) return (
        <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#ffe0e0', borderRadius: '8px', marginBottom: '40px', color: 'red' }}>
            Error al cargar ofertas: {error.message}
        </div>
    );
    if (!products || products.length === 0) return null; 

    return (
        <div style={{ 
            marginBottom: '40px', 
            padding: '20px', 
            backgroundColor: '#f9f9f9', 
            borderRadius: '8px', 
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)' 
        }}>
            <h2 style={{ 
                color: 'var(--color-negro)', 
                marginBottom: '20px', 
                textAlign: 'center', 
                borderBottom: '2px solid var(--color-acento)', 
                paddingBottom: '10px' 
            }}>
                🔥 Ofertas Exclusivas de la Semana
            </h2>
            {/* El componente Slider de react-slick es el que proporciona la movilidad */}
            <Slider {...settings}>
                {products.map(product => (
                    // Usamos OfertaCard para mantener el estilo de tarjeta de producto
                    <OfertaCard key={product.id} product={product} />
                ))}
            </Slider>
        </div>
    );
};

export default OfertasCarrusel;