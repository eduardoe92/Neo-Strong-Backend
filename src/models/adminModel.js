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
      SELECT id, nombre, stock, precio 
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