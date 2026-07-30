import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import CartWidget from './CartWidget';

const NavBar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="brand">
                <h1>Mi Tienda</h1>
            </Link>

            <div className="nav-links">
                <NavLink to="/category/categoria1" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Categoría 1</NavLink>
                <NavLink to="/category/categoria2" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Categoría 2</NavLink>
                <NavLink to="/category/categoria3" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Categoría 3</NavLink>
            </div>

            <CartWidget />
        </nav>
    );
};

export default NavBar;
