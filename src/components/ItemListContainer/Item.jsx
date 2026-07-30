import React from 'react';
import { Link } from 'react-router-dom';

const Item = ({ product }) => {
    return (
        <div className="item-card">
            <img src={product.image} alt={product.title} className="item-card-img" />
            <div className="item-card-body">
                <h3 className="item-title">{product.title}</h3>
                <p className="item-price">${product.price}</p>
                <Link to={`/item/${product.id}`} className="btn-primary">
                    Ver detalles
                </Link>
            </div>
        </div>
    );
};

export default Item;
