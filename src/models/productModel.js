const db = require('../config/db');

const ProductModel = {
    findAll: async (includePaused = false) => {
        const queryText = includePaused
            ? 'SELECT * FROM products ORDER BY created_at DESC'
            : "SELECT * FROM products WHERE status = 'active' ORDER BY created_at DESC";

        const { rows } = await db.query(queryText);
        return rows;
    },

    findById: async (id) => {
        const queryText = 'SELECT * FROM products WHERE id = $1';
        const { rows } = await db.query(queryText, [id]);
        return rows[0];
    },

    create: async (productData) => {
        const { name, price, category, brand, stock, image_url, description, presentation } = productData;
        const queryText = `
            INSERT INTO products (name, price, stock, image_url, description, category, brand, presentation, active)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)
            RETURNING *;
        `;
        const values = [name, price, stock, image_url, description, category, brand, presentation];
        const { rows } = await db.query(queryText, values);
        return rows[0];
    },

    update: async (id, productData) => {
        const { name, price, stock, image_url, description, category, brand, presentation, active } = productData;
        const queryText = `
            UPDATE products
            SET name = $1, price = $2, stock = $3, image_url = $4, description = $5, category = $6, brand = $7, presentation = $8, active = $9
            WHERE id = $10
            RETURNING *;
        `;
        const values = [name, price, stock, image_url, description, category, brand, presentation, active, id];
        const { rows } = await db.query(queryText, values);
        return rows[0];
    },

    delete: async (id) => {
        const queryText = 'DELETE FROM products WHERE id = $1 RETURNING *;';
        const { rows } = await db.query(queryText, [id]);
        return rows[0];
    }
};

module.exports = ProductModel;