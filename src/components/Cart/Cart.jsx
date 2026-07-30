import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import CartItem from './CartItem';

const Cart = () => {
    const { cart, clear, getTotal, getTotalQuantity } = useContext(CartContext);

    if (getTotalQuantity() === 0) {
        return (
            <div className="empty-state">
                <h2 style={{ marginBottom: '1.5rem' }}>No hay productos en el carrito.</h2>
                <Link to="/" className="btn-primary">
                    Ir al catálogo
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h2 className="cart-header">Tu Carrito</h2>
            {cart.map((p) => (
                <CartItem key={p.id} {...p} />
            ))}
            <div className="cart-summary">
                <h3>Total: ${getTotal()}</h3>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button onClick={() => clear()} className="btn-danger">
                    Vaciar carrito
                </button>
                <Link to="/checkout" className="btn-primary">
                    Checkout
                </Link>
            </div>
        </div>
    );
};

export default Cart;
