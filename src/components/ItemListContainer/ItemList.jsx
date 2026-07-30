import React from 'react';
import Item from './Item';

const ItemList = ({ products }) => {
    if (products.length === 0) {
        return <div className="empty-state">No hay productos disponibles.</div>;
    }

    return (
        <div className="item-list">
            {products.map((product) => (
                <Item key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ItemList;
