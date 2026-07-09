const FavoriteModel = require('../models/favoriteModel');

const favoriteController = {
    getFavorites: async (req, res) => {
        try {
            const userId = req.user.id;
            const favorites = await FavoriteModel.getFavoritesByUserId(userId);
            res.json(favorites);
        } catch (error) {
            console.error('Error al obtener favoritos:', error);
            res.status(500).json({ message: 'Error al obtener tu lista de favoritos.' });
        }
    },

    addToFavorites: async (req, res) => {
        try {
            const userId = req.user.id;
            const { productId } = req.body;

            if (!productId) {
                return res.status(400).json({ message: 'El ID del producto es requerido.' });
            }

            const fav = await FavoriteModel.add(userId, productId);
            res.status(201).json({
                message: 'Producto agregado a favoritos con éxito.',
                data: fav
            });
        } catch (error) {
            console.error('Error al agregar favorito:', error);
            res.status(500).json({ message: 'Error interno del servidor al guardar favorito.' });
        }
    },

    removeFromFavorites: async (req, res) => {
        try {
            const userId = req.user.id;
            const { productId } = req.params;

            const deleted = await FavoriteModel.remove(userId, productId);
            if (!deleted) {
                return res.status(404).json({ message: 'El producto no estaba en tu lista de favoritos.' });
            }

            res.json({
                message: 'Producto eliminado de favoritos exitosamente.',
                deletedProductId: productId
            });
        } catch (error) {
            console.error('Error al quitar favorito:', error);
            res.status(500).json({ message: 'Error interno del servidor al eliminar favorito.' });
        }
    }
};

module.exports = favoriteController;