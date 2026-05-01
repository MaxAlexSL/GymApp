const db = require('../db/connection');

exports.getMisReservas = async (req, res) => {
    try {
        const correo = req.query.correo;
        if (!correo) return res.status(400).json({ error: "Falta el correo" });

        const result = await db.query(
        `SELECT 
            r.id,
            c.nombre AS clase,
            h.dia_semana AS fecha,
            h.hora_inicio,
            h.hora_fin,
            r.estado
        FROM reservas r
        JOIN usuarios u ON u.id = r.id_usuario
        JOIN horarios h ON h.id = r.id_horario
        JOIN clases c ON c.id = h.id_clase
        WHERE u.correo = $1
        ORDER BY r.fecha_reserva DESC`,
        [correo]
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
