import React, { useState, useContext } from 'react';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { CartContext } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const CheckoutForm = () => {
    const { cart, getTotal, clear } = useContext(CartContext);
    const [loading, setLoading] = useState(false);
    const [orderId, setOrderId] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        emailConfirm: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const createOrder = async (e) => {
        e.preventDefault();

        if (formData.email !== formData.emailConfirm) {
            alert("Los emails no coinciden.");
            return;
        }

        setLoading(true);

        try {
            const objOrder = {
                buyer: {
                    name: formData.name,
                    phone: formData.phone,
                    email: formData.email
                },
                items: cart.map(item => ({ id: item.id, title: item.title, price: item.price, quantity: item.quantity })),
                total: getTotal(),
                date: Timestamp.fromDate(new Date())
            };

            const orderRef = collection(db, 'orders');
            const orderAdded = await addDoc(orderRef, objOrder);

            setOrderId(orderAdded.id);
            clear();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loader"></div>;
    }

    if (orderId) {
        return (
            <div className="checkout-success">
                <h2>¡Orden generada con éxito!</h2>
                <p>El código de tu orden es: <strong>{orderId}</strong></p>
                <Link to="/" className="btn-primary" style={{ display: 'inline-block', marginTop: '2rem' }}>
                    Volver al Inicio
                </Link>
            </div>
        );
    }

    // Si el carrito está vacío y no hay orden generada
    if (cart.length === 0) {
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
            <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Completa tus datos para finalizar la compra</h2>
            <form onSubmit={createOrder} className="checkout-form">
                <div className="form-group">
                    <label>Nombre y Apellido</label>
                    <input className="form-input" type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                    <label>Teléfono</label>
                    <input className="form-input" type="text" name="phone" value={formData.phone} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input className="form-input" type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                    <label>Confirmar Email</label>
                    <input className="form-input" type="email" name="emailConfirm" value={formData.emailConfirm} onChange={handleInputChange} required />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                    Generar Orden
                </button>
            </form>
        </div>
    );
};

export default CheckoutForm;
