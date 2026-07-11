const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');

const verifyToken = authMiddleware.verifyToken;
const isAdmin = authMiddleware.isAdmin;

router.use(verifyToken);
router.use(isAdmin);


router.get('/dashboard', adminController.getDashboard);

router.get('/products', adminController.getProducts);
router.put('/products/:productId/toggle', adminController.toggleProduct);
router.post('/products', adminController.createProduct);
router.delete('/products/:productId', adminController.deleteProduct);

router.get('/orders', adminController.getOrders);
router.put('/orders/:orderId/status', adminController.updateOrderStatus);

router.put('/products/:productId', adminController.updateProduct);

module.exports = router;