const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

async function testConnection() {
  try {
    console.log('🔍 Probando conexión a PostgreSQL...');
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Conexión exitosa a PostgreSQL');
    console.log('📅 Hora del servidor:', result.rows[0].current_time);
    
    // Probar consulta a tabla usuarios
    const usuarios = await pool.query('SELECT COUNT(*) as total FROM usuarios');
    console.log('👥 Total usuarios:', usuarios.rows[0].total);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
    process.exit(1);
  }
}

testConnection();
