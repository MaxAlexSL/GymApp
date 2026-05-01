const express = require('express');
const router = express.Router();
const db = require('../db/connection');

router.get('/instructor/:instructorId', async (req, res) => {
  try {
    const { instructorId } = req.params;

    const query = `
      SELECT DISTINCT
        u.id AS alumno_id,
        u.nombre,
        u.apellido,
        u.correo,
        u.telefono,
        c.nombre AS clase_nombre,
        c.id AS clase_id,
        MAX(a.fecha_asistencia) AS ultima_asistencia,
        COUNT(DISTINCT a.id) AS total_asistencias
      FROM usuarios u
      INNER JOIN reservas r ON r.id_usuario = u.id
      INNER JOIN horarios h ON h.id = r.id_horario
      INNER JOIN clases c ON c.id = h.id_clase
      LEFT JOIN asistencias a ON a.id_reserva = r.id AND a.presente = TRUE
      WHERE c.id_entrenador = $1
        AND r.estado = 'Confirmada'
      GROUP BY u.id, u.nombre, u.apellido, u.correo, u.telefono, c.nombre, c.id
      ORDER BY u.nombre ASC, u.apellido ASC
    `;

    const result = await db.query(query, [instructorId]);

    res.json(result.rows);

  } catch (error) {
    console.error('❌ Error al obtener alumnos:', error);
    res.status(500).json({ 
      error: 'Error al obtener los alumnos',
      details: error.message 
    });
  }
});

router.get('/instructor/:instructorId/alumno/:alumnoId', async (req, res) => {
  try {
    const { instructorId, alumnoId } = req.params;

    const query = `
      SELECT DISTINCT
        c.id AS clase_id,
        c.nombre AS clase_nombre,
        c.descripcion,
        COUNT(DISTINCT a.id) AS total_asistencias,
        MAX(a.fecha_asistencia) AS ultima_asistencia
      FROM clases c
      INNER JOIN horarios h ON h.id_clase = c.id
      INNER JOIN reservas r ON r.id_horario = h.id
      LEFT JOIN asistencias a ON a.id_reserva = r.id AND a.presente = TRUE
      WHERE c.id_entrenador = $1
        AND r.id_usuario = $2
        AND r.estado = 'Confirmada'
      GROUP BY c.id, c.nombre, c.descripcion
      ORDER BY c.nombre ASC
    `;

    const result = await db.query(query, [instructorId, alumnoId]);

    res.json(result.rows);

  } catch (error) {
    console.error('❌ Error al obtener clases del alumno:', error);
    res.status(500).json({ 
      error: 'Error al obtener las clases del alumno',
      details: error.message 
    });
  }
});

module.exports = router;
