const ProductModel = require('../models/productModel');

const productController = {
    getAllProducts: async (req, res) => {
        try {
            const includePaused = req.query.adminView === 'true';
            const products = await ProductModel.findAll(includePaused);
            res.json(products);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al obtener los productos.' });
        }
    },

    getProductById: async (req, res) => {
        try {
            const product = await ProductModel.findById(req.params.id);
            if (!product) return res.status(404).json({ message: 'Producto no encontrado.' });
            res.json(product);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al obtener el producto.' });
        }
    },

    createProduct: async (req, res) => {
        try {
            const { name, price, category, brand, stock, image_url, description } = req.body;
            if (!name || !price) return res.status(400).json({ message: 'Nombre y precio son obligatorios.' });
            const newProduct = await ProductModel.create({ name, price, category, brand, stock, image_url, description });
            res.status(201).json({ message: 'Producto creado exitosamente.', product: newProduct });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al crear el producto.' });
        }
    },

    updateProduct: async (req, res) => {
        try {
            const { id } = req.params;
            const existingProduct = await ProductModel.findById(id);
            if (!existingProduct) return res.status(404).json({ message: 'Producto no encontrado.' });
            const updatedData = { ...existingProduct, ...req.body };
            const updatedProduct = await ProductModel.update(id, updatedData);
            res.json({ message: 'Producto actualizado exitosamente.', product: updatedProduct });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al actualizar el producto.' });
        }
    },

    deleteProduct: async (req, res) => {
        try {
            const deletedProduct = await ProductModel.delete(req.params.id);
            if (!deletedProduct) return res.status(404).json({ message: 'Producto no encontrado.' });
            res.json({ message: 'Producto eliminado físicamente.', product: deletedProduct });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error al eliminar el producto.' });
        }
    },

    updateProductStatus: async (req, res) => {
        const { id } = req.params;
        const { active } = req.body;

        try {
            const existingProduct = await ProductModel.findById(id);
            if (!existingProduct) {
                return res.status(404).json({ message: 'Producto no encontrado.' });
            }

            const updatedData = { ...existingProduct, active };
            const updatedProduct = await ProductModel.update(id, updatedData);
            res.json({ message: 'Estado actualizado exitosamente.', product: updatedProduct });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Error al actualizar el estado del producto." });
        }
    }
};

module.exports = productController;