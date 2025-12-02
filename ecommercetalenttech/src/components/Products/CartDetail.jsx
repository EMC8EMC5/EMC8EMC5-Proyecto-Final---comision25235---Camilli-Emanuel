// src/components/Products/CartDetail.jsx
import React from 'react';
// 💡 Importamos las funciones y la constante de stock
import { useCart, MAX_STOCK } from '../../context/CartContext'; 

const CartDetail = () => {
    // 🔑 Importamos las nuevas funciones
    const { cartItems, removeItem, clearCart, incrementQuantity, decrementQuantity } = useCart(); 

    const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handleCheckout = () => {
        console.log("Procesando compra de:", cartItems);
        alert(`¡Compra finalizada con éxito! Total pagado: $${cartTotal.toFixed(2)}. ¡Gracias por tu compra!`);
        clearCart();
    };

    if (cartItems.length === 0) {
        // ... (lógica para carrito vacío omitida para brevedad) ...
        return (
            <div 
                className="btn-primary" 
                style={{ 
                    width: '100%', 
                    pointerEvents: 'none',
                    textAlign: 'center',
                    padding: '20px',
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    gap: '10px', 
                    marginTop: '20px'
                }}
            >
                <span style={{ fontSize: '2em' }}>🛒</span> 
                El carrito está vacío.
            </div>
        );
    }


    // ************************************************
    // ESTILO PARA LOS BOTONES DE CANTIDAD
    // ************************************************
    const qtyButtonStyle = {
        backgroundColor: 'var(--color-acento)',
        color: 'var(--color-negro)',
        border: 'none',
        borderRadius: '50%', // Botón circular
        width: '25px',
        height: '25px',
        cursor: 'pointer',
        fontSize: '1em',
        fontWeight: 'bold',
        marginLeft: '5px',
        marginRight: '5px',
        transition: 'background-color 0.2s',
        lineHeight: '1',
    };
    
    return (
        <div style={{ 
            padding: '20px', 
            border: '1px solid var(--color-gris-oscuro)', 
            backgroundColor: 'var(--color-blanco)' 
        }}>
            <h3>Detalle del Carrito</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {cartItems.map(item => (
                    // Usamos display:flex para alinear bien los controles
                    <li key={item.id} style={{ borderBottom: '1px dotted var(--color-gris-claro)', padding: '10px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        
                        <div style={{ flex: 1, marginRight: '10px' }}>
                            **{item.name}** </div>

                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            {/* BOTÓN DECREMENTAR */}
                            <button
                                onClick={() => decrementQuantity(item.id)}
                                style={qtyButtonStyle}
                            >
                                -
                            </button>
                            
                            <span style={{ minWidth: '20px', textAlign: 'center' }}>
                                {item.quantity} 
                            </span>
                            
                            {/* BOTÓN INCREMENTAR */}
                            <button
                                onClick={() => incrementQuantity(item.id)}
                                style={{ 
                                    ...qtyButtonStyle, 
                                    // ⚠️ CAMBIO VISUAL: Deshabilita y baja la opacidad si el stock es MAX_STOCK
                                    opacity: item.quantity === MAX_STOCK ? 0.6 : 1, 
                                }}
                                disabled={item.quantity === MAX_STOCK} // Deshabilita el botón si llega a 10
                            >
                                +
                            </button>

                            <span style={{ marginLeft: '15px', fontWeight: 'bold' }}>
                                ${ (item.price * item.quantity).toFixed(2) }
                            </span>
                            
                            {/* Botón de eliminación forzada (X) */}
                            <button
                                onClick={() => removeItem(item.id)}
                                style={{ 
                                    float: 'right', 
                                    backgroundColor: 'transparent', 
                                    border: 'none', 
                                    color: 'red', 
                                    cursor: 'pointer',
                                    marginLeft: '10px'
                                }}
                            >
                                (X)
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
            <h4 style={{ marginTop: '15px' }}>Total: ${cartTotal.toFixed(2)}</h4>
            
            <button 
                className="btn-primary" 
                onClick={handleCheckout}
                style={{ width: '100%', marginTop: '10px' }}
            >
                Finalizar Compra
            </button>
        </div>
    );
};

export default CartDetail;