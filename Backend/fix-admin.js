const bcrypt = require('bcrypt');
const db = require('./db/connection');

async function fixAdmin() {
  const hash = await bcrypt.hash('admin123', 10);
  await db.query('UPDATE usuarios SET password = $1 WHERE correo = $2', [hash, 'admin']);
  console.log('✅ Contraseña del admin actualizada');
  process.exit(0);
}

fixAdmin();
