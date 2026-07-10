const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, favoriteController.getFavorites);
router.post('/add', authMiddleware, favoriteController.addToFavorites);
router.delete('/:productId', authMiddleware, favoriteController.removeFromFavorites);

module.exports = router;