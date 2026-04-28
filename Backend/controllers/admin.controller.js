const db = require('../db/connection');

exports.getResumen = async (req, res) => {
  try {
    // 1. Contar clientes (rol = 'Cliente')
    const clientesResult = await db.query("SELECT COUNT(*) as total FROM usuarios WHERE rol = 'Cliente' AND activo = 1");
    
    // 2. Contar entrenadores (rol = 'Instructor')
    const entrenadoresResult = await db.query("SELECT COUNT(*) as total FROM usuarios WHERE rol = 'Instructor' AND activo = 1");
    
    // 3. Contar clases activas
    const clasesResult = await db.query(
      'SELECT COUNT(*) as total FROM clases WHERE activo = 1'
    );

    res.json({
      clientes: clientesResult.rows[0].total,
      entrenadores: entrenadoresResult.rows[0].total,
      clasesHoy: clasesResult.rows[0].total,
      ingresos: 15240 // Aquí podrías sumar pagos si tienes la tabla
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

    console.log("📊 DATA ESTADÍSTICAS:", result.rows);

    res.json(result.rows);
  } catch (error) {
    console.error("❌ ERROR ESTADÍSTICAS:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.getEstadisticas = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        DATE(fecha_asistencia) AS dia,
        COUNT(*) AS asistencias
      FROM asistencias
      WHERE presente = 1
        AND fecha_asistencia BETWEEN
          DATE_SUB(CURDATE(), INTERVAL 6 DAY)
          AND CURDATE()
      GROUP BY dia
      ORDER BY dia ASC
    `);

    console.log("📊 DATA ESTADÍSTICAS:", rows);

    res.json(rows);
  } catch (error) {
    console.error("❌ ERROR ESTADÍSTICAS:", error);
    res.status(500).json({ error: error.message });
  }
};


