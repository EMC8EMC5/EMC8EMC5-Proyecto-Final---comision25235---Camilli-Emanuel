// src/components/Common/Modal.jsx
import React from 'react';
import './Modal.css'; // Importamos los estilos del modal

// El componente recibe 'isOpen' (para mostrar/ocultar) y 'onClose' (para cerrar)
const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
        // Overlay (Al hacer clic en el fondo, se cierra el modal)
        <div className="modal-overlay" onClick={onClose}>
            {/* Contenido del Modal (e.stopPropagation() evita que el clic en el formulario lo cierre) */}
            <div 
                className="modal-content" 
                onClick={(e) => e.stopPropagation()} 
            >
                {/* Botón de cierre */}
                <button className="modal-close-btn" onClick={onClose}>
                    &times;
                </button>
                {/* Contenido dinámico (Login, Register, etc.) */}
                {children}
            </div>
        </div>
    );
};

export default Modal;