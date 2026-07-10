const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importación de Rutas
const adminRoutes = require('./routes/adminRoutes');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Declaración de Endpoints Globales
app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/cart', cartRoutes);

// Ruta base
app.get('/', (req, res) => {
  res.json({ message: '¡Bienvenido al ecosistema backend de NeoStrong API!' });
});

// Inicialización del puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});