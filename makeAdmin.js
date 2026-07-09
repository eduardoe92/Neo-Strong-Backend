// makeAdmin.js (Ejecútalo una sola vez si quieres cambiar un rol rápido)
const { pool } = require('./src/config/db');
const updateRole = async () => {
  try {
    const emailToMakeAdmin = 'admin@neostrong.com'; 
    await pool.query("UPDATE users SET role = 'admin' WHERE email = $1", [emailToMakeAdmin]);
    console.log(`¡Éxito! El usuario ${emailToMakeAdmin} ahora es Administrador.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
updateRole();