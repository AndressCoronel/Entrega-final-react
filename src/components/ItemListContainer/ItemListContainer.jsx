import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where, addDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import ItemList from './ItemList';

const RANDOM_PRODUCTS = [
    {
        title: "Producto Genérico Alfa",
        description: "Este es un producto de prueba completamente genérico.",
        price: 1500,
        category: "categoria1",
        image: "https://via.placeholder.com/300x250/6c5ce7/ffffff?text=Producto+Alfa",
        stock: 10
    },
    {
        title: "Producto Genérico Beta",
        description: "Segundo producto de prueba, simple y listo para funcionar.",
        price: 3200,
        category: "categoria2",
        image: "https://via.placeholder.com/300x250/a29bfe/ffffff?text=Producto+Beta",
        stock: 5
    },
    {
        title: "Producto Genérico Gamma",
        description: "Tercer producto de prueba para verificar las categorías.",
        price: 850,
        category: "categoria3",
        image: "https://via.placeholder.com/300x250/55efc4/000000?text=Producto+Gamma",
        stock: 15
    }
];

const ItemListContainer = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [seedLoading, setSeedLoading] = useState(false);
    const { categoryId } = useParams();

    const fetchProducts = () => {
        setLoading(true);
        const itemsCollection = categoryId
            ? query(collection(db, 'products'), where('category', '==', categoryId))
            : collection(db, 'products');

        getDocs(itemsCollection)
            .then((snapshot) => {
                setProducts(
                    snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
                );
            })
            .catch((error) => console.error("Error fetching products:", error))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchProducts();
        // eslint-disable-next-line
    }, [categoryId]);

    const seedDatabase = async () => {
        setSeedLoading(true);
        try {
            const itemsCollection = collection(db, 'products');
            for (const product of RANDOM_PRODUCTS) {
                await addDoc(itemsCollection, product);
            }
            fetchProducts(); // Refresh list after seeding
        } catch (error) {
            console.error("Error seeding database:", error);
            alert("Hubo un error cargando los productos. Revisa tu consola y tu .env");
        } finally {
            setSeedLoading(false);
        }
    };

    if (loading) {
        return <div className="loader"></div>;
    }

    return (
        <div>
            <h2 style={{ marginBottom: "1rem" }}>
                {categoryId ? `Categoría: ${categoryId}` : "Catálogo Genérico"}
            </h2>

            {products.length === 0 && !categoryId && (
                <div className="empty-state">
                    <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>La base de datos está vacía.</p>
                    <button onClick={seedDatabase} className="btn-primary" disabled={seedLoading}>
                        {seedLoading ? "Cargando..." : "Cargar 3 Productos Random"}
                    </button>
                </div>
            )}

            <ItemList products={products} />
        </div>
    );
};

export default ItemListContainer;
