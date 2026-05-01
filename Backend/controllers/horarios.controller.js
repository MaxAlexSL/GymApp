const db = require('../db/connection');

exports.getHorarios = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT h.*, c.nombre AS clase_nombre
      FROM horarios h
      LEFT JOIN clases c ON h.id_clase = c.id
      ORDER BY h.dia_semana, h.hora_inicio
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener horarios', error: error.message });
  }
};

exports.createHorario = async (req, res) => {
  try {
    const { id_clase, dia_semana, hora_inicio, hora_fin, capacidad } = req.body;
    if (!id_clase || !dia_semana || !hora_inicio || !hora_fin)
      return res.status(400).json({ mensaje: 'Faltan campos obligatorios' });

    const result = await db.query(
      `INSERT INTO horarios (id_clase, dia_semana, hora_inicio, hora_fin, capacidad)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [id_clase, dia_semana, hora_inicio, hora_fin, capacidad]
    );
    res.status(201).json({ id: result.rows[0].id, mensaje: 'Horario creado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear horario', error: error.message });
  }
};

exports.deleteHorario = async (req, res) => {
  try {
    const result = await db.query('DELETE FROM horarios WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ mensaje: 'Horario no encontrado' });
    res.json({ mensaje: 'Horario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar horario', error: error.message });
  }
};

exports.getHorariosByInstructor = async (req, res) => {
  try {
    const instructorId = req.params.id;

    const query = `
      SELECT 
        h.id,
        h.dia_semana,
        h.hora_inicio,
        h.hora_fin,
        h.capacidad,
        c.nombre AS clase_nombre,
        c.descripcion AS clase_descripcion,
        c.id AS clase_id,
        COUNT(r.id) AS reservas_count
      FROM horarios h
      INNER JOIN clases c ON h.id_clase = c.id
      LEFT JOIN reservas r ON r.id_horario = h.id AND r.estado != 'Cancelada'
      WHERE c.id_entrenador = $1
      GROUP BY h.id, h.dia_semana, h.hora_inicio, h.hora_fin, h.capacidad, c.nombre, c.descripcion, c.id
      ORDER BY 
        CASE h.dia_semana
          WHEN 'Lunes' THEN 1
          WHEN 'Martes' THEN 2
          WHEN 'Miércoles' THEN 3
          WHEN 'Jueves' THEN 4
          WHEN 'Viernes' THEN 5
          WHEN 'Sábado' THEN 6
          WHEN 'Domingo' THEN 7
        END,
        h.hora_inicio ASC
    `;

    const result = await db.query(query, [instructorId]);

    const horariosConCupos = result.rows.map(h => ({
      ...h,
      cupos_ocupados: parseInt(h.reservas_count) || 0,
      cupos_disponibles: h.capacidad - (parseInt(h.reservas_count) || 0),
      porcentaje_ocupacion: h.capacidad > 0 ? Math.round(((parseInt(h.reservas_count) || 0) / h.capacidad) * 100) : 0
    }));

    res.json(horariosConCupos);

  } catch (error) {
    console.error('❌ Error al obtener horarios del instructor:', error);
    res.status(500).json({ 
      error: 'Error al obtener los horarios del instructor',
      details: error.message 
    });
  }
};

exports.getReservasByHorario = async (req, res) => {
  try {
    const { horarioId } = req.params;

    const query = `
      SELECT 
        r.id,
        r.fecha_reserva,
        r.estado,
        u.nombre,
        u.apellido,
        u.correo,
        u.telefono
      FROM reservas r
      INNER JOIN usuarios u ON r.id_usuario = u.id
      WHERE r.id_horario = $1
      ORDER BY r.fecha_reserva DESC
    `;

    const result = await db.query(query, [horarioId]);

    res.json(result.rows);

  } catch (error) {
    console.error('❌ Error al obtener reservas del horario:', error);
    res.status(500).json({ 
      error: 'Error al obtener las reservas',
      details: error.message 
    });
  }
};
