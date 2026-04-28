const db = require('../db/connection');

// ✅ Obtener todas las asistencias con información del usuario y la clase
async function obtenerAsistencias() {
  const result = await db.query(`
    SELECT a.id, 
           u.nombre AS usuario,
           c.nombre AS clase,
           a.presente, 
           a.fecha_asistencia
    FROM asistencias a
    JOIN reservas r ON a.id_reserva = r.id
    JOIN usuarios u ON r.id_usuario = u.id
    JOIN horarios h ON r.id_horario = h.id
    JOIN clases c ON h.id_clase = c.id
    ORDER BY a.fecha_asistencia DESC
  `);
  return result.rows;
}

// ✅ Obtener asistencia por ID
async function obtenerAsistenciaPorId(id) {
  const result = await db.query('SELECT * FROM asistencias WHERE id = $1', [id]);
  return result.rows[0];
}

// ✅ Registrar asistencia
async function registrarAsistencia({ id_reserva, presente }) {
  const result = await db.query(
    'INSERT INTO asistencias (id_reserva, presente, fecha_asistencia) VALUES ($1, $2, CURRENT_DATE) RETURNING id',
    [id_reserva, presente]
  );
  return result.rows[0].id;
}

// ✅ Actualizar asistencia
async function actualizarAsistencia(id, { presente }) {
  const result = await db.query(
    'UPDATE asistencias SET presente = $1 WHERE id = $2',
    [presente, id]
  );
  return result.rowCount;
}

// ✅ Eliminar asistencia
async function eliminarAsistencia(id) {
  const result = await db.query('DELETE FROM asistencias WHERE id = $1', [id]);
  return result.rowCount;
}

module.exports = {
  obtenerAsistencias,
  obtenerAsistenciaPorId,
  registrarAsistencia,
  actualizarAsistencia,
  eliminarAsistencia,
};