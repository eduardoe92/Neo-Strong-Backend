const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware.verifyToken, cartController.getCart);
router.post('/add', authMiddleware.verifyToken, cartController.addToCart);
router.put('/:productId', authMiddleware.verifyToken, cartController.updateQuantity);
router.delete('/:productId', authMiddleware.verifyToken, cartController.removeFromCart);

module.exports = router;