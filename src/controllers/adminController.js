const AdminModel = require('../models/adminModel');

const adminController = {
  getDashboard: async (req, res) => {
    try {
      const stats = await AdminModel.getDashboardStats();
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('Error al cargar métricas de administrador:', error);
      res.status(500).json({ message: 'Error interno al cargar estadísticas de ventas.' });
    }
  },

  getProducts: async (req, res) => {
    try {
      const products = await AdminModel.getAllProductsAdmin();
      res.json(products);
    } catch (error) {
      console.error('Error al listar productos (admin):', error);
      res.status(500).json({ message: 'Error al listar los productos del sistema.' });
    }
  },

  toggleProduct: async (req, res) => {
    try {
      const { productId } = req.params;
      const { active } = req.body;

      if (typeof active !== 'boolean') {
        return res.status(400).json({ message: 'El campo "active" es obligatorio y debe ser booleano.' });
      }

      const updatedProduct = await AdminModel.toggleProductStatus(productId, active);
      if (!updatedProduct) {
        return res.status(404).json({ message: 'Producto no encontrado.' });
      }

      res.json({
        message: `Publicación ${active ? 'activada' : 'pausada'} con éxito.`,
        product: updatedProduct
      });
    } catch (error) {
      console.error('Error al actualizar estado del producto:', error);
      res.status(500).json({ message: 'Error al actualizar estado del producto.' });
    }
  },

  getOrders: async (req, res) => {
    try {
      const { status } = req.query;
      const orders = await AdminModel.getAllOrders(status);
      res.json(orders);
    } catch (error) {
      console.error('Error al listar órdenes:', error);
      res.status(500).json({ message: 'Error al listar órdenes de compra.' });
    }
  },

  updateProduct: async (req, res) => {
    try {
      const { productId } = req.params;
      const updateData = req.body;

      const updatedProduct = await AdminModel.updateProduct(productId, updateData);

      if (!updatedProduct) {
        return res.status(404).json({ message: 'Producto no encontrado.' });
      }

      res.json({
        message: 'Producto actualizado con éxito.',
        product: updatedProduct
      });
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      res.status(500).json({ message: 'Error interno al actualizar el producto.' });
    }
  },

  createProduct: async (req, res) => {
    try {
      const { name, price, stock, category, brand, presentation, image_url, description } = req.body;
      if (!name || !price) {
        return res.status(400).json({ message: "Faltan campos obligatorios" });
      }
      const newProduct = await AdminModel.createProduct(req.body);
      res.status(201).json(newProduct);
    } catch (error) {
      console.error("ERROR DETALLADO:", error);
      res.status(500).json({ message: "Error al crear el producto." });
    }
  },

  deleteProduct: async (req, res) => {
    try {
      const { productId } = req.params;
      const deleted = await AdminModel.deleteProduct(productId);
      if (!deleted) {
        return res.status(404).json({ message: 'Producto no encontrado.' });
      }
      res.json({ message: 'Producto eliminado con éxito.' });
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      res.status(500).json({ message: 'Error al eliminar el producto.' });
    }
  },

  updateOrderStatus: async (req, res) => {
    try {
      const { orderId } = req.params;
      const { status } = req.body;

      const validStatuses = ['pendiente_pago', 'pendiente_envio', 'enviado', 'finalizado', 'cancelado'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: 'Estado de compra no válido.' });
      }

      const updatedOrder = await AdminModel.updateOrderStatus(orderId, status);
      if (!updatedOrder) {
        return res.status(404).json({ message: 'Orden de compra no encontrada.' });
      }

      res.json({
        message: 'Estado de la compra actualizado de forma exitosa.',
        order: updatedOrder
      });
    } catch (error) {
      console.error('Error al actualizar estado de orden:', error);
      res.status(500).json({ message: 'Error al actualizar el estado de envío.' });
    }
  }
};

module.exports = adminController;