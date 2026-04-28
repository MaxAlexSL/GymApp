const db = require('../db/connection');

// ✅ Obtener todos los horarios
async function obtenerHorarios() {
  const result = await db.query(`
    SELECT h.id, c.nombre AS clase, h.dia_semana, h.hora_inicio, h.hora_fin, h.capacidad
    FROM horarios h
    LEFT JOIN clases c ON h.id_clase = c.id
  `);
  return result.rows;
}

// ✅ Crear horario
async function crearHorario({ id_clase, dia_semana, hora_inicio, hora_fin, capacidad }) {
  const result = await db.query(
    'INSERT INTO horarios (id_clase, dia_semana, hora_inicio, hora_fin, capacidad) VALUES ($1, $2, $3, $4, $5) RETURNING id',
    [id_clase, dia_semana, hora_inicio, hora_fin, capacidad]
  );
  return result.rows[0].id;
}

// ✅ Eliminar horario
async function eliminarHorario(id) {
  const result = await db.query('DELETE FROM horarios WHERE id = $1', [id]);
  return result.rowCount;
}

module.exports = { obtenerHorarios, crearHorario, eliminarHorario };
