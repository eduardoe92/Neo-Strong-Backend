const db = require('../config/db');

const UserModel = {
    findByEmail: async (email) => {
        const queryText = 'SELECT * FROM users WHERE email = $1';
        const { rows } = await db.query(queryText, [email]);
        return rows[0];
    },
    
    findById: async (id) => {
        const queryText = 'SELECT id, name, email, role FROM users WHERE id = $1';
        const { rows } = await db.query(queryText, [id]);
        return rows[0];
    },

    create: async (userData) => {
        const { name, email, phone, birth_date, shipping_address, password } = userData;
        const queryText = `
            INSERT INTO users (name, email, phone, birth_date, shipping_address, password, role)
            VALUES ($1, $2, $3, $4, $5, $6, 'client')
            RETURNING id, name, email, role, created_at;
        `;
        const values = [name, email, phone, birth_date, shipping_address, password];
        const { rows } = await db.query(queryText, values);
        return rows[0];
    }
};

module.exports = UserModel;