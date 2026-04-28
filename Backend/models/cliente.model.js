const db = require('../db/connection');

const ClienteModel = {
  getDashboard: async (id) => {
    console.log(`--[DB] Iniciando consulta para ID: ${id}--`);
    const query = `
      SELECT 
        (SELECT m.nombre FROM pagos p 
         JOIN membresias m ON p.id_membresia = m.id 
         WHERE p.id_usuario = $1 ORDER BY p.fecha_pago DESC LIMIT 1) as nombre_membresia,
        (SELECT p.fecha_pago FROM pagos p 
         WHERE p.id_usuario = $2 ORDER BY p.fecha_pago DESC LIMIT 1) as ultima_fecha,
        (SELECT m.duracion_dias FROM pagos p 
         JOIN membresias m ON p.id_membresia = m.id 
         WHERE p.id_usuario = $3 ORDER BY p.fecha_pago DESC LIMIT 1) as duracion,
        (SELECT COUNT(*) FROM asistencias a 
         JOIN reservas r ON a.id_reserva = r.id 
         WHERE r.id_usuario = $4 AND a.presente = 1) as total_asistencias,
        (SELECT COUNT(*) FROM reservas WHERE id_usuario = $5 AND estado = 'Confirmada') as total_reservas
    `;
    
    const result = await db.query(query, [id, id, id, id, id]);
    console.log("✅ [DB Success]: Datos obtenidos");
    return result.rows;
  },

  // ✅ MODIFICADO PARA CLASESVIEW
  getClases_cli: async (idUsuario) => {
    const query = `
      SELECT 
        h.id AS horario_id,
        c.nombre AS clase_nombre,
        CONCAT(u.nombre, ' ', u.apellido) AS entrenador,
        h.dia_semana,
        TO_CHAR(h.hora_inicio, 'HH24:MI') as hora_inicio,
        TO_CHAR(h.hora_fin, 'HH24:MI') as hora_fin,
        h.capacidad - (SELECT COUNT(*) FROM reservas r2 WHERE r2.id_horario = h.id AND r2.estado = 'Confirmada') AS cupos_disponibles,
        CASE WHEN EXISTS(SELECT 1 FROM reservas r3 WHERE r3.id_horario = h.id AND r3.id_usuario = $1 AND r3.estado = 'Confirmada') THEN 1 ELSE 0 END AS reservado
      FROM horarios h
      JOIN clases c ON c.id = h.id_clase
      JOIN usuarios u ON u.id = c.id_entrenador
      WHERE c.activo = 1
      ORDER BY 
        CASE h.dia_semana
          WHEN 'Lunes' THEN 1
          WHEN 'Martes' THEN 2
          WHEN 'Miércoles' THEN 3
          WHEN 'Jueves' THEN 4
          WHEN 'Viernes' THEN 5
          WHEN 'Sábado' THEN 6
          WHEN 'Domingo' THEN 7
        END, h.hora_inicio
    `;
    const result = await db.query(query, [idUsuario]);
    return result.rows;
  },

  reservar_cli: async (idUsuario, idHorario) => {
    const query = `INSERT INTO reservas (id_usuario, id_horario, estado) VALUES ($1, $2, 'Confirmada') RETURNING id`;
    const result = await db.query(query, [idUsuario, idHorario]);
    return result.rows[0];
  },

  cancelar_cli: async (idUsuario, idHorario) => {
    const query = `UPDATE reservas SET estado = 'Cancelada' WHERE id_usuario = $1 AND id_horario = $2 AND estado = 'Confirmada'`;
    const result = await db.query(query, [idUsuario, idHorario]);
    return result.rowCount;
  }
};

module.exports = ClienteModel;