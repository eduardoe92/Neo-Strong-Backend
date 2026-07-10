const CartModel = require('../models/cartModel');

const cartController = {
    getCart: async (req, res) => {
        const cart = await CartModel.getCartByUserId(req.user.id);
        res.json(cart);
    },
    addToCart: async (req, res) => {
        const { productId, quantity } = req.body;
        const item = await CartModel.addToCart(req.user.id, productId, quantity || 1);
        res.status(201).json(item);
    },
    updateQuantity: async (req, res) => {
        const { quantity } = req.body;
        const item = await CartModel.updateQuantity(req.user.id, req.params.productId, quantity);
        res.json(item);
    },
    removeFromCart: async (req, res) => {
        await CartModel.removeFromCart(req.user.id, req.params.productId);
        res.json({ message: 'Eliminado del carrito' });
    }
};

module.exports = cartController;