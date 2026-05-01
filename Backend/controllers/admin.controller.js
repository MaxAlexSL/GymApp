const db = require('../db/connection');

exports.getResumen = async (req, res) => {
  try {
    const clientesResult = await db.query("SELECT COUNT(*) as total FROM usuarios WHERE rol = 'Cliente' AND activo = 1");
    const entrenadoresResult = await db.query("SELECT COUNT(*) as total FROM usuarios WHERE rol = 'Instructor' AND activo = 1");
    const clasesResult = await db.query('SELECT COUNT(*) as total FROM clases WHERE activo = 1');

    res.json({
      clientes: clientesResult.rows[0].total,
      entrenadores: entrenadoresResult.rows[0].total,
      clasesHoy: clasesResult.rows[0].total,
      ingresos: 15240
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEstadisticas = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        DATE(fecha_asistencia) AS dia,
        COUNT(*) AS asistencias
      FROM asistencias
      WHERE presente = 1
        AND fecha_asistencia BETWEEN
          CURRENT_DATE - INTERVAL '6 days'
          AND CURRENT_DATE
      GROUP BY dia
      ORDER BY dia ASC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("❌ ERROR ESTADÍSTICAS:", error);
    res.status(500).json({ error: error.message });
  }
};
