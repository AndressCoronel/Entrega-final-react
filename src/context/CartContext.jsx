import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Agregar al carrito
    const addItem = (item, quantity) => {
        if (isInCart(item.id)) {
            setCart((prev) =>
                prev.map((prod) =>
                    prod.id === item.id ? { ...prod, quantity: prod.quantity + quantity } : prod
                )
            );
        } else {
            setCart((prev) => [...prev, { ...item, quantity }]);
        }
    };

    // Remover del carrito
    const removeItem = (id) => {
        const newCart = cart.filter((prod) => prod.id !== id);
        setCart(newCart);
    };

    // Limpiar carrito
    const clear = () => {
        setCart([]);
    };

    // Validar si está en el carrito
    const isInCart = (id) => {
        return cart.some((prod) => prod.id === id);
    };

    // Obtener cantidad total (para CartWidget)
    const getTotalQuantity = () => {
        return cart.reduce((acc, prod) => acc + prod.quantity, 0);
    };

    // Obtener total a pagar
    const getTotal = () => {
        return cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{ cart, addItem, removeItem, clear, getTotalQuantity, getTotal }}
        >
            {children}
        </CartContext.Provider>
    );
};
