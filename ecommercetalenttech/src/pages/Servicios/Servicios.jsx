// src/pages/Servicios/Servicios.jsx
import React from 'react';

const Servicios = () => {
    const pageStyle = {
        padding: '40px',
        // 🌟 CAMBIO CLAVE: Usamos el nuevo fondo oscuro
        backgroundColor: 'var(--color-fondo-oscuro)', 
        borderRadius: '8px',
        boxShadow: '0 8px 15px rgba(0, 0, 0, 0.4)', // Sombra más oscura
        color: 'var(--color-blanco)' // Aseguramos que el texto principal sea blanco
    };

    const headerStyle = {
        // 💡 CAMBIO DE COLOR: El texto del header ahora es blanco para contrastar
        color: 'var(--color-blanco)', 
        borderBottom: '2px solid var(--color-acento)', // Borde en dorado
        paddingBottom: '10px',
        marginBottom: '20px'
    };
    
    // Cambiamos el color de fondo de los ítems a un gris oscuro para contraste
    const serviceItemStyle = {
        backgroundColor: '#444', // Fondo gris oscuro para las cajas de servicio
        padding: '15px',
        marginBottom: '10px',
        borderRadius: '4px',
        borderLeft: '5px solid var(--color-acento)', // Borde de acento en dorado
        color: 'var(--color-blanco)'
    };
    
    const serviceListStyle = {
        listStyleType: 'none',
        padding: 0
    };
    
    return (
        <div style={pageStyle}>
            <h1 style={headerStyle}>Nuestros Servicios</h1>
            <p>TalentTech eCommerce no solo vende productos, también ofrece soluciones tecnológicas avanzadas para tu negocio.</p>

            <ul style={serviceListStyle}>
                <li style={serviceItemStyle}>
                    <h3>Consultoría en eCommerce</h3>
                    <p>Análisis de mercado, optimización de conversiones y estrategia de ventas online.</p>
                </li>
                <li style={serviceItemStyle}>
                    <h3>Desarrollo de Aplicaciones Web</h3>
                    <p>Creación de tiendas personalizadas en React, Next.js y otras tecnologías modernas.</p>
                </li>
                <li style={serviceItemStyle}>
                    <h3>Integración de Pasarelas de Pago</h3>
                    <p>Integración segura y eficiente con Mercado Pago, PayPal y sistemas bancarios locales.</p>
                </li>
            </ul>
        </div>
    );
};

export default Servicios;