const db = require('../db/connection');

// ✅ Obtener todas las reservas con datos del usuario, clase y horario
async function obtenerReservas() {
  const result = await db.query(`
    SELECT r.id, 
           u.nombre AS usuario, 
           c.nombre AS clase,
           h.dia_semana, h.hora_inicio, h.hora_fin,
           r.estado, r.fecha_reserva
    FROM reservas r
    JOIN usuarios u ON r.id_usuario = u.id
    JOIN horarios h ON r.id_horario = h.id
    JOIN clases c ON h.id_clase = c.id
    ORDER BY r.fecha_reserva DESC
  `);
  return result.rows;
}

// ✅ Obtener reserva por ID
async function obtenerReservaPorId(id) {
  const result = await db.query(
    `SELECT * FROM reservas WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

// ✅ Crear una nueva reserva
async function crearReserva({ id_usuario, id_horario }) {
  const result = await db.query(
    `INSERT INTO reservas (id_usuario, id_horario, estado) VALUES ($1, $2, 'Pendiente') RETURNING id`,
    [id_usuario, id_horario]
  );
  return result.rows[0].id;
}

// ✅ Actualizar estado de una reserva
async function actualizarReserva(id, { estado }) {
  const result = await db.query(
    `UPDATE reservas SET estado = $1 WHERE id = $2`,
    [estado, id]
  );
  return result.rowCount;
}

// ✅ Eliminar reserva
async function eliminarReserva(id) {
  const result = await db.query(`DELETE FROM reservas WHERE id = $1`, [id]);
  return result.rowCount;
}

module.exports = { obtenerReservas, obtenerReservaPorId, crearReserva, actualizarReserva, eliminarReserva };