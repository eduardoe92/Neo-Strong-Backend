const { pool } = require('./src/config/db');

const createOrderTables = async () => {
  const queryText = `
    -- Tabla de Órdenes
    CREATE TABLE IF NOT EXISTS orders (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      total_price DECIMAL(10, 2) NOT NULL,
      status VARCHAR(20) DEFAULT 'completed',
      shipping_address TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Detalle de los productos comprados en cada orden
    CREATE TABLE IF NOT EXISTS order_items (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
      product_id UUID REFERENCES products(id) ON DELETE SET NULL,
      quantity INT NOT NULL,
      price DECIMAL(10, 2) NOT NULL
    );
  `;

  try {
    console.log('Creando tablas de órdenes en Render...');
    await pool.query(queryText);
    console.log('✨ ¡Tablas orders y order_items creadas con éxito en la nube!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error al crear las tablas de órdenes:', err);
    process.exit(1);
  }
};

createOrderTables();