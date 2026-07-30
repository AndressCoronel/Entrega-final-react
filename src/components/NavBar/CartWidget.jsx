import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { CartContext } from '../../context/CartContext';

const CartWidget = () => {
    const { getTotalQuantity } = useContext(CartContext);
    const totalItems = getTotalQuantity();

    return (
        <Link to="/cart" className="cart-widget">
            <FaShoppingCart />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
    );
};

export default CartWidget;
