import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from './ItemCount';
import { CartContext } from '../../context/CartContext';

const ItemDetail = ({ product }) => {
    const [quantityAdded, setQuantityAdded] = useState(0);
    const { addItem } = useContext(CartContext);

    const handleOnAdd = (quantity) => {
        setQuantityAdded(quantity);
        addItem(product, quantity);
    };

    return (
        <div className="item-detail-container">
            <img src={product.image} alt={product.title} className="item-detail-img" />
            <div className="item-detail-info">
                <h2 className="item-detail-title">{product.title}</h2>
                <p className="item-detail-desc">{product.description}</p>
                <p className="item-detail-price">${product.price}</p>

                {quantityAdded > 0 ? (
                    <Link to="/cart" className="btn-primary" style={{ display: 'inline-block', maxWidth: '250px' }}>
                        Terminar compra
                    </Link>
                ) : (
                    <ItemCount initial={1} stock={product.stock} onAdd={handleOnAdd} />
                )}
            </div>
        </div>
    );
};

export default ItemDetail;
