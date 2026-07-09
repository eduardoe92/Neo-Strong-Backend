const db = require('../config/db');

const OrderModel = {
    createOrder: async (userId, total, address) => {
        const queryText = `
      INSERT INTO orders (user_id, total_price, shipping_address, status)
      VALUES ($1, $2, $3, 'completed')
      RETURNING *;
    `;
        const { rows } = await db.query(queryText, [userId, total, address]);
        return rows[0];
    },

    createOrderItem: async (orderId, productId, quantity, price) => {
        const queryText = `
      INSERT INTO order_items (order_id, product_id, quantity, price)
      VALUES ($1, $2, $3, $4);
    `;
        await db.query(queryText, [orderId, productId, quantity, price]);
    },

    findByUserId: async (userId) => {
        const queryText = `
      SELECT o.*, 
             json_agg(json_build_object('product_id', oi.product_id, 'quantity', oi.quantity, 'price', oi.price)) as items
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC;
    `;
        const { rows } = await db.query(queryText, [userId]);
        return rows;
    }
};

module.exports = OrderModel;