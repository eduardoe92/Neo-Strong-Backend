const OrderModel = require('../models/orderModel');
const ProductModel = require('../models/productModel');
const db = require('../config/db');
const orderController = {
    checkout: async (req, res) => {
        const { items, shipping_address } = req.body;
        const userId = req.user.id;
        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'El carrito de compras está vacío.' });
        }
        try {
            let totalOrderPrice = 0;
            const verifiedItems = [];
            for (const item of items) {
                const product = await ProductModel.findById(item.product_id);
                if (!product) {
                    return res.status(404).json({ message: `El producto con ID ${item.product_id} no existe.` });
                }
                if (product.stock < item.quantity) {
                    return res.status(400).json({ message: `Stock insuficiente para ${product.name}. Disponible: ${product.stock}` });
                }
                totalOrderPrice += product.price * item.quantity;
                verifiedItems.push({ product, quantity: item.quantity, price: product.price });
            }
            const address = shipping_address || 'Dirección de perfil';
            const newOrder = await OrderModel.createOrder(userId, totalOrderPrice, address);
            for (const item of verifiedItems) {
                await OrderModel.createOrderItem(newOrder.id, item.product.id, item.quantity, item.price);
                const newStock = item.product.stock - item.quantity;
                await ProductModel.update(item.product.id, { ...item.product, stock: newStock });
            }
            res.status(201).json({
                message: '¡Compra simulada exitosamente! El pago ha sido aprobado.',
                order: newOrder
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al procesar la compra.' });
        }
    },

    getHistory: async (req, res) => {
        try {
            const history = await OrderModel.findByUserId(req.user.id);
            res.json(history);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al obtener el historial.' });
        }
    }
};

module.exports = orderController;