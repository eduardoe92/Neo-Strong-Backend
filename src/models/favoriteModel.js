const db = require('../config/db');

const FavoriteModel = {
    getFavoritesByUserId: async (userId) => {
        const queryText = `
      SELECT f.id AS favorite_id, f.created_at, p.*
      FROM favorites f
      JOIN products p ON f.product_id = p.id
      WHERE f.user_id = $1
      ORDER BY f.created_at DESC;
    `;
        const { rows } = await db.query(queryText, [userId]);
        return rows;
    },

    add: async (userId, productId) => {
        const queryText = `
      INSERT INTO favorites (user_id, product_id)
      VALUES ($1, $2)
      ON CONFLICT (user_id, product_id) DO NOTHING
      RETURNING *;
    `;
        const { rows } = await db.query(queryText, [userId, productId]);
        return rows[0];
    },

    remove: async (userId, productId) => {
        const queryText = `
      DELETE FROM favorites
      WHERE user_id = $1 AND product_id = $2
      RETURNING *;
    `;
        const { rows } = await db.query(queryText, [userId, productId]);
        return rows[0];
    }
};

module.exports = FavoriteModel;