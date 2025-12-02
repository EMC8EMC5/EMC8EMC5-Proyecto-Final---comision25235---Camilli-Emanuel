// src/context/CartContext.jsx

import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();
const LOCAL_STORAGE_KEY = 'ecommercetalenttech-cart';

// 🔑 DEFINIMOS EL STOCK MÁXIMO SIMULADO
export const MAX_STOCK = 10; 

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    
    // 1. Inicializa el estado leyendo desde localStorage
    const [cartItems, setCartItems] = useState(() => {
        try {
            const storedItems = localStorage.getItem(LOCAL_STORAGE_KEY);
            return storedItems ? JSON.parse(storedItems) : [];
        } catch (error) {
            console.error("Error al leer localStorage:", error);
            // Aseguramos que siempre devuelve un array
            return [];
        }
    });

    // 2. Guarda los cambios en localStorage cada vez que cartItems cambia
    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cartItems));
        } catch (error) {
            console.error("Error al escribir en localStorage:", error);
        }
    }, [cartItems]);


    // Función para agregar o incrementar la cantidad de un producto (desde el catálogo)
    const addToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                // ✅ Verificar stock antes de añadir/incrementar
                if (existingItem.quantity >= MAX_STOCK) {
                    alert(`¡Advertencia! No hay más stock disponible para ${existingItem.name}. Stock máximo: ${MAX_STOCK}.`);
                    return prevItems;
                }
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };

    // 🆕 NUEVA: Función para incrementar la cantidad (desde el carrito)
    const incrementQuantity = (id) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === id);

            if (existingItem && existingItem.quantity >= MAX_STOCK) {
                // ✅ ADVERTENCIA DE STOCK MÁXIMO
                alert(`¡Advertencia! No hay más stock disponible para ${existingItem.name}. Stock máximo: ${MAX_STOCK}.`);
                return prevItems; // No modificar si ya está en stock máximo
            }

            return prevItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        });
    };

    // 🆕 NUEVA: Función para decrementar la cantidad
    const decrementQuantity = (id) => {
        setCartItems(prevItems => {
            return prevItems.reduce((acc, item) => {
                if (item.id === id) {
                    if (item.quantity > 1) {
                        // Decrementa si la cantidad es mayor a 1
                        acc.push({ ...item, quantity: item.quantity - 1 });
                    }
                    // Si quantity es 1, se omite y se elimina del carrito (quitando del array 'acc')
                } else {
                    acc.push(item);
                }
                return acc;
            }, []);
        });
    };
    
    // Función para eliminar completamente un ítem
    const removeItem = (id) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    // Función para vaciar el carrito
    const clearCart = () => {
        setCartItems([]);
    };

    // CORRECCIÓN: Usamos (cartItems || []) para evitar el error 'reduce'
    const totalItems = (cartItems || []).reduce((acc, item) => acc + item.quantity, 0);

    const contextValue = {
        cartItems,
        totalItems,
        addToCart,
        removeItem,
        clearCart,
        // ✅ Exportamos las nuevas funciones
        incrementQuantity, 
        decrementQuantity, 
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};