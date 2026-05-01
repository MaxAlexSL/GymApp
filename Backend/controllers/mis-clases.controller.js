const db = require('../db/connection');

exports.getMisClases = async (req, res) => {
    try {
        const correo = req.query.correo;
        if (!correo) return res.status(400).json({ error: "Falta el parámetro 'correo'" });

        const result = await db.query(
        `SELECT c.id,
                c.nombre,
                c.descripcion,
                c.cupos,
                c.activo,
                u.nombre AS instructor,
                h.dia_semana,
                h.hora_inicio,
                h.hora_fin
        FROM clases c
        JOIN horarios h ON c.id = h.id_clase
        JOIN usuarios u ON c.id_entrenador = u.id
        WHERE u.correo = $1 AND c.activo = 1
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
        h.hora_inicio`,
        [correo]
        );

        res.json(result.rows);
    } catch (error) {
        console.error("❌ Error en getMisClases:", error);
        res.status(500).json({ error: error.message });
    }
};
