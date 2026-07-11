const db = require('../config/db');

const AdminModel = {

  getDashboardStats: async () => {
    const revenueQuery = `
      SELECT COALESCE(SUM(total_amount), 0) AS total_revenue 
      FROM orders 
      WHERE status = 'finalizado';
    `;

    const ordersCountQuery = `
      SELECT status, COUNT(*) as count 
      FROM orders 
      GROUP BY status;
    `;

    const lowStockQuery = `
      SELECT id, name, stock, price 
      FROM products 
      WHERE stock <= 5 
      ORDER BY stock ASC;
    `;

    const revenueResult = await db.query(revenueQuery);
    const ordersResult = await db.query(ordersCountQuery);
    const lowStockResult = await db.query(lowStockQuery);

    return {
      totalRevenue: parseFloat(revenueResult.rows[0].total_revenue),
      ordersSummary: ordersResult.rows,
      lowStockAlerts: lowStockResult.rows
    };
  },

  getAllProductsAdmin: async () => {
    const query = `SELECT * FROM products ORDER BY created_at DESC;`;
    const { rows } = await db.query(query);
    return rows;
  },

  toggleProductStatus: async (productId, activeStatus) => {
    const query = `
      UPDATE products 
      SET active = $1 
      WHERE id = $2 
      RETURNING *;
    `;
    const { rows } = await db.query(query, [activeStatus, productId]);
    return rows[0];
  },

  getAllOrders: async (statusFilter) => {
    let query = `
      SELECT o.id AS order_id, o.total_amount, o.status, o.shipping_address, o.created_at,
             u.name AS client_name, u.email AS client_email, u.phone AS client_phone
      FROM orders o
      JOIN users u ON o.user_id = u.id
    `;
    const params = [];

    if (statusFilter) {
      query += ` WHERE o.status = $1`;
      params.push(statusFilter);
    }

    query += ` ORDER BY o.created_at DESC;`;
    const { rows } = await db.query(query, params);
    return rows;
  },

  updateProduct: async (productId, data) => {
    const { name, price, category, brand, presentation, stock, image_url, description } = data;

    const query = `
      UPDATE products 
      SET name = $1, 
          price = $2, 
          category = $3, 
          brand = $4, 
          presentation = $5, 
          stock = $6, 
          image_url = $7, 
          description = $8 
      WHERE id = $9 
      RETURNING *;
    `;

    const values = [name, price, category, brand, presentation, stock, image_url, description, productId];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  createProduct: async (data) => {
    const { name, price, category, brand, presentation, stock, image_url, description } = data;

    const query = `
      INSERT INTO products (name, price, category, brand, presentation, stock, image_url, description, active)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)
      RETURNING *;
    `;
    const values = [name, price, category, brand, presentation, stock, image_url, description];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  deleteProduct: async (productId) => {
    const query = `DELETE FROM products WHERE id = $1 RETURNING *;`;
    const { rows } = await db.query(query, [productId]);
    return rows[0];
  },

  updateOrderStatus: async (orderId, newStatus) => {
    const query = `
      UPDATE orders 
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2 
      RETURNING *;
    `;
    const { rows } = await db.query(query, [newStatus, orderId]);
    return rows[0];
  }
};

module.exports = AdminModel;