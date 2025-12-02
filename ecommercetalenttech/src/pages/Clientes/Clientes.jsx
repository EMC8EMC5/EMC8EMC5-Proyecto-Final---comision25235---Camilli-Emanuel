// src/pages/Clientes/Clientes.jsx
import React from 'react';

const Clientes = () => {
    const pageStyle = {
        padding: '40px',
        backgroundColor: 'var(--color-blanco)',
        borderRadius: '8px',
        border: '2px dashed var(--color-acento)'
    };

    const headerStyle = {
        color: 'var(--color-negro)',
        borderBottom: '2px solid var(--color-gris-claro)',
        paddingBottom: '10px',
        marginBottom: '20px'
    };

    return (
        <div style={pageStyle}>
            <h1 style={headerStyle}>🔒 Área de Clientes VIP</h1>
            
            <p style={{ fontSize: '1.1em' }}>
                ¡Bienvenido! Este contenido es **sensible** y solo es visible porque la **Ruta Protegida**
                (`PrivateRoute` en `AppRouter.jsx`) confirmó que el usuario está autenticado.
            </p>
            <p style={{ marginTop: '15px', color: 'var(--color-gris-oscuro)' }}>
                Si en el archivo `AppRouter.jsx` cambias `const isAuthenticated = true;` a `false;`,
                serás redirigido a la página de **Login**.
            </p>
        </div>
    );
};

export default Clientes;