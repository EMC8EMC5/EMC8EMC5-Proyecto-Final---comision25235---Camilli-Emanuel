// src/components/Footer/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const footerStyle = {
        // --- CAMBIO CLAVE: DEGRADADO DE NEGRO A DORADO ---
        backgroundImage: 'linear-gradient(to right, #2c271e 0%, #6e4e1e 50%, #2c271e 100%)', 
        color: 'var(--color-gris-claro)', // Texto base en Gris Claro para contraste
        padding: '30px 40px',
        marginTop: '20px',
        fontSize: '0.9em'
    };

    const contentStyle = {
        display: 'flex',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        gap: '20px'
    };

    const sectionStyle = {
        flex: '1 1 200px',
        minWidth: '200px'
    };

    const linkStyle = {
        color: 'var(--color-gris-claro)', // Enlaces en Gris Claro
        display: 'block',
        marginBottom: '5px'
    };

    return (
        <footer style={footerStyle}>
            <div style={contentStyle}>
                {/* Columna 1: Enlaces Importantes */}
                <div style={sectionStyle}>
                    <h4>Enlaces Importantes</h4>
                    <Link to="/aviso-legal" style={linkStyle}>Aviso Legal / Terminos de uso</Link>
                    <Link to="/privacidad" style={linkStyle}>Política de privacidad</Link>
                    <Link to="/cookies" style={linkStyle}>Política de cookies</Link>
                    <Link to="/mapa-sitio" style={linkStyle}>Mapa del sitio</Link>
                </div>

                {/* Columna 2: Contacto */}
                <div style={sectionStyle}>
                    <h4>Contacto</h4>
                    <p>Dirección: Ciudad de Buenos Aires, Argentina</p>
                    <p>Teléfonos: +00 (000) 0000-0000/0000 Líneas rotativas</p>
                    <p>Mail: <a href="mailto:info@ecommercetalenttech.com" style={linkStyle}>info@ecommercetalenttech.com</a></p>
                </div>
            </div>

            {/* Copyright */}
            <div style={{ textAlign: 'center', marginTop: '30px', paddingTop: '10px', borderTop: '1px solid #444' }}>
                Copyright: 2025 | www.ecommercetalenttech.com | Todos los derechos reservados.
            </div>
        </footer>
    );
};

export default Footer;