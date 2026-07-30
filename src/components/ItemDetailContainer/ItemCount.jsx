import React, { useState } from 'react';

const ItemCount = ({ stock, initial, onAdd }) => {
    const [quantity, setQuantity] = useState(initial);

    const increment = () => {
        if (quantity < stock) {
            setQuantity(quantity + 1);
        }
    };

    const decrement = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    if (stock === 0) {
        return <p style={{ color: 'var(--danger)', fontWeight: 'bold' }}>Sin stock</p>;
    }

    return (
        <div className="item-count">
            <div className="count-controls">
                <button className="count-btn" onClick={decrement} disabled={quantity <= 1}>-</button>
                <span className="count-value">{quantity}</span>
                <button className="count-btn" onClick={increment} disabled={quantity >= stock}>+</button>
            </div>
            <button className="btn-primary" onClick={() => onAdd(quantity)}>
                Agregar al Carrito
            </button>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'center' }}>Stock disponible: {stock}</p>
        </div>
    );
};

export default ItemCount;
