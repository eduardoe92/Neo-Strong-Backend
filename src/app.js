const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importación de Rutas
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Declaración de Endpoints Globales
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Ruta base
app.get('/', (req, res) => {
  res.json({ message: '¡Bienvenido al ecosistema backend de NeoStrong API!' });
});

// Inicialización del puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});