// src/pages/Admin/AdminPanel.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { USER_ROLES } from '../../context/AuthContext';

const AdminPanel = () => {
    const { user } = useAuth();

    return (
        <div className="page-content-box" style={{ border: '2px dashed var(--color-negro)' }}>
            <h1 className="page-header">👑 Panel de Administración</h1>
            
            <p style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'darkgreen' }}>
                ¡Hola, {user.name}! Tienes el rol **{USER_ROLES.ADMIN}**.
            </p>
            
            <ul style={{ marginTop: '20px', listStyle: 'disc', marginLeft: '20px' }}>
                <li>Gestión de Productos: Añadir/Editar/Eliminar</li>
                <li>Gestión de Usuarios: Bloqueo/Roles</li>
                <li>Reportes de Ventas y Análisis</li>
            </ul>
            
            <p style={{ marginTop: '20px', padding: '15px', backgroundColor: '#fffbe6', border: '1px solid #ffe58f' }}>
                **Nota:** Esta página está protegida a nivel de ruta en `AppRouter.jsx` y solo es accesible si el rol es `ADMIN`.
            </p>
        </div>
    );
};

export default AdminPanel;