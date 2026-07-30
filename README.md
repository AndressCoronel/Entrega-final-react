# NexShop - E-Commerce Single Page Application

Esta es la entrega final del curso de React, un e-commerce desarrollado como una Single Page Application (SPA).

## Características

- Catálogo de productos interactivo obtenido de Firebase Firestore.
- Navegación asíncrona entre inicio, categorías, detalle de producto, carrito y checkout mediante `react-router-dom`.
- Carrito de compras implementado con estado global (`Context API`).
- Generación de órdenes de compra (Checkout) y almacenamiento en Firebase Firestore de forma exitosa.
- Interfaz gráfica elegante con CSS Vanilla centrado en "Rich Aesthetics".

## Estructura de Componentes

La aplicación sigue una división clara entre lógica y presentación:

- **App:** Contenedor y Provider principal de contextos y rutas.
- **NavBar / CartWidget:** Navegación persistente de la aplicación.
- **ItemListContainer / ItemList / Item:** Vista de los catálogos y categorías.
- **ItemDetailContainer / ItemDetail / ItemCount:** Vista de detalle del producto y adición al carrito.
- **Cart / CartItem:** Lista y resumen de los artículos seleccionados por el cliente antes de la compra.
- **CheckoutForm:** Formulario de registro final para guardar la orden en la BD.

## Requisitos de funcionamiento

Para levantar el proyecto y poder visualizarlo es necesario:

1. Tener una base de datos en Firebase (Firestore) con al menos una colección `products`.
2. Crear un archivo `.env` en la raíz siguiendo el modelo especificado en `.env.example`, insertando las credenciales personales de tu proyecto Firebase.

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Levantar el entorno de desarrollo local
npm run dev
```

Desarrollado con React y Vite.
