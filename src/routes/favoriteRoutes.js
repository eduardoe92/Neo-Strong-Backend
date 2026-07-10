const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const authMiddlewareImport = require('../middlewares/authMiddleware');

const authMiddleware = typeof authMiddlewareImport === 'function'
  ? authMiddlewareImport
  : (authMiddlewareImport.authMiddleware || authMiddlewareImport.protect || authMiddlewareImport.verifyToken || authMiddlewareImport.default);

console.log('🔍 [DIAGNÓSTICO FAVORITOS] Inicializando rutas:', {
  authMiddlewareOriginalType: typeof authMiddlewareImport,
  authMiddlewareResolvedType: typeof authMiddleware,
  favoriteControllerType: typeof favoriteController,
  getFavoritesType: favoriteController ? typeof favoriteController.getFavorites : 'undefined'
});

router.get('/', authMiddleware, favoriteController.getFavorites);
router.post('/add', authMiddleware, favoriteController.addToFavorites);
router.delete('/:productId', authMiddleware, favoriteController.removeFromFavorites);

module.exports = router;