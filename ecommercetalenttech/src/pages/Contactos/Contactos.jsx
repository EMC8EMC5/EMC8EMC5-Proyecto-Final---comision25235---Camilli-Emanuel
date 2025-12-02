// src/pages/Contactos/Contactos.jsx
import React from 'react';

const Contactos = () => {
    // Estilo para el contenedor principal: centrado y ancho limitado
    const mainContainerStyle = {
        maxWidth: '800px',
        margin: '20px auto',
        padding: '40px',
        // 🌟 CAMBIO CLAVE: Usamos el nuevo fondo oscuro
        backgroundColor: 'var(--color-fondo-oscuro)', 
        borderRadius: '8px',
        boxShadow: '0 8px 15px rgba(0, 0, 0, 0.4)',
        color: 'var(--color-blanco)' // Aseguramos que el texto principal sea blanco
    };

    const headerStyle = {
        // 💡 CAMBIO DE COLOR: El texto del header ahora es blanco
        color: 'var(--color-blanco)',
        borderBottom: '2px solid var(--color-acento)', // Borde en dorado
        paddingBottom: '10px',
        marginBottom: '20px'
    };

    const contactInfoStyle = {
        fontSize: '1.1em',
        lineHeight: '1.8',
        color: 'var(--color-blanco)' // Aseguramos que el texto sea blanco
    };
    
    // Estilos de los inputs/textarea: Fondo blanco con borde dorado/negro para contraste
    const inputStyle = { 
        padding: '12px', 
        border: '1px solid var(--color-acento)', // Borde en dorado
        borderRadius: '4px',
        width: '100%',
        backgroundColor: 'var(--color-blanco)', // Fondo de input en blanco
        color: 'var(--color-negro)'
    };

    return (
        <div style={mainContainerStyle}>
            <h1 style={headerStyle}>Contáctanos</h1>
            <p style={{ marginBottom: '30px' }}>
                Estamos aquí para ayudarte a impulsar tu negocio digital.
            </p>

            <div style={contactInfoStyle}>
                <h3>Información de Contacto</h3>
                <p>
                    **Dirección:** Ciudad de Buenos Aires, Argentina
                </p>
                <p>
                    **Teléfonos (Líneas rotativas):** +00 (000) 0000-0000/0000
                </p>
                <p>
                    **Mail:** <a href="mailto:info@ecommercetalenttech.com" style={{ color: 'var(--color-acento)', fontWeight: 'bold' }}>info@ecommercetalenttech.com</a>
                </p>
            </div>

            <h3 style={{ marginTop: '40px', color: 'var(--color-acento)' }}>Envíanos un Mensaje</h3>
            
            <form style={{ display: 'grid', gap: '15px', maxWidth: '500px', marginTop: '15px' }}>
                <input 
                    type="text" 
                    placeholder="Tu Nombre" 
                    required 
                    style={inputStyle}
                />
                <input 
                    type="email" 
                    placeholder="Tu Correo Electrónico" 
                    required 
                    style={inputStyle}
                />
                <textarea 
                    placeholder="Tu Mensaje" 
                    rows="5" 
                    required 
                    style={inputStyle}
                ></textarea>
                <button type="submit" className="btn-primary" style={{ padding: '12px', backgroundColor: 'var(--color-negro)', color: 'var(--color-acento)' }}>
                    Enviar Consulta
                </button>
            </form>
        </div>
    );
};

export default Contactos;