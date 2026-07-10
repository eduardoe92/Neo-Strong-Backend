const db = require('../config/db');

const CartModel = {
    getCartByUserId: async (userId) => {
        const query = `
        SELECT c.id AS cart_id, c.quantity, p.*
        FROM cart c
        JOIN products p ON c.product_id = p.id
        WHERE c.user_id = $1;
    `;
        const { rows } = await db.query(query, [userId]);
        return rows;
    },

    addToCart: async (userId, productId, quantity) => {
        const product = await db.query('SELECT stock FROM products WHERE id = $1', [productId]);
        if (product.rows.length === 0 || product.rows[0].stock < quantity) {
            throw new Error('Stock insuficiente para la cantidad solicitada.');
        }

        const query = `
        INSERT INTO cart (user_id, product_id, quantity)
        VALUES ($1, $2, $3)
        ON CONFLICT (user_id, product_id) 
        DO UPDATE SET quantity = cart.quantity + EXCLUDED.quantity
      RETURNING *;
    `;
        const { rows } = await db.query(query, [userId, productId, quantity]);
        return rows[0];
    },

    processPurchase: async (userId, items) => {
        const client = await db.connect();
        try {
            await client.query('BEGIN');

            for (const item of items) {
                const res = await client.query('SELECT stock FROM products WHERE id = $1 FOR UPDATE', [item.productId]);
                if (res.rows[0].stock < item.quantity) {
                    throw new Error(`Stock insuficiente para el producto ID: ${item.productId}`);
                }
                await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [item.quantity, item.productId]);
            }

            await client.query('DELETE FROM cart WHERE user_id = $1', [userId]);

            await client.query('COMMIT');
        } catch (e) {
            await client.query('ROLLBACK');
            throw e;
        } finally {
            client.release();
        }
    },

    updateQuantity: async (userId, productId, quantity) => {
        const query = `UPDATE cart SET quantity = $1 WHERE user_id = $2 AND product_id = $3 RETURNING *;`;
        const { rows } = await db.query(query, [quantity, userId, productId]);
        return rows[0];
    },

    removeFromCart: async (userId, productId) => {
        const query = `DELETE FROM cart WHERE user_id = $1 AND product_id = $2 RETURNING *;`;
        const { rows } = await db.query(query, [userId, productId]);
        return rows[0];
    }
};

module.exports = CartModel;