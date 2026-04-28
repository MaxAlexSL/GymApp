const db = require('../db/connection');

// ✅ Obtener todos los roles
async function obtenerRoles() {
  const result = await db.query('SELECT * FROM roles');
  return result.rows;
}

// ✅ Obtener rol por ID
async function obtenerRolPorId(id) {
  const result = await db.query('SELECT * FROM roles WHERE id = $1', [id]);
  return result.rows[0];
}

// ✅ Crear rol
async function crearRol(nombre) {
  const result = await db.query('INSERT INTO roles (nombre) VALUES ($1) RETURNING id', [nombre]);
  return result.rows[0].id;
}

// ✅ Actualizar rol
async function actualizarRol(id, nombre) {
  const result = await db.query('UPDATE roles SET nombre = $1 WHERE id = $2', [nombre, id]);
  return result.rowCount;
}

// ✅ Eliminar rol
async function eliminarRol(id) {
  const result = await db.query('DELETE FROM roles WHERE id = $1', [id]);
  return result.rowCount;
}

module.exports = { obtenerRoles, obtenerRolPorId, crearRol, actualizarRol, eliminarRol };
