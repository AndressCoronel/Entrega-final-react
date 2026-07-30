import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { FaTrash } from 'react-icons/fa';

const CartItem = ({ id, title, price, quantity, image }) => {
    const { removeItem } = useContext(CartContext);

    return (
        <div className="cart-item">
            <img src={image} alt={title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
            <div className="cart-item-details">
                <h4 style={{ flex: 2 }}>{title}</h4>
                <p style={{ flex: 1, textAlign: 'center' }}>Cantidad: {quantity}</p>
                <p style={{ flex: 1, textAlign: 'center' }}>Subtotal: ${price * quantity}</p>
            </div>
            <button onClick={() => removeItem(id)} className="btn-danger" style={{ padding: '0.8rem', display: 'flex', alignItems: 'center' }}>
                <FaTrash />
            </button>
        </div>
    );
};

export default CartItem;
