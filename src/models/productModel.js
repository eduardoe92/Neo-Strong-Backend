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
        const { name, price, category, brand, stock, image_url, description } = productData;
        const queryText = `
            INSERT INTO products (name, price, category, brand, stock, image_url, description, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7, 'active')
            RETURNING *;
        `;
        const values = [name, price, category, brand, stock, image_url, description];
        const { rows } = await db.query(queryText, values);
        return rows[0];
    },
    
    update: async (id, productData) => {
        const { name, price, category, brand, stock, image_url, description, status } = productData;
        const queryText = `
            UPDATE products
            SET name = $1, price = $2, category = $3, brand = $4, stock = $5, image_url = $6, description = $7, status = $8
            WHERE id = $9
            RETURNING *;
        `;
        const values = [name, price, category, brand, stock, image_url, description, status, id];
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