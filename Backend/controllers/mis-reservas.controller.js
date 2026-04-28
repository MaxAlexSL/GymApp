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


// Crear mi reserva real (del usuario logueado)
exports.createMiReserva = async (req, res) => {
    try {
        const correo = req.user.correo; // usuario logueado
        const { id_horario } = req.body;
        const result = await db.query(
        `INSERT INTO reservas (id_usuario, id_horario, estado) VALUES ((SELECT id FROM usuarios WHERE correo = $1), $2, 'Confirmada') RETURNING id`,
        [correo, id_horario]
        );
        res.json({ id: result.rows[0].id, mensaje: "Reserva creada con éxito" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar mi reserva real (del usuario logueado)
exports.deleteMiReserva = async (req, res) => {
    try {
        const correo = req.user.correo; // usuario logueado
        const { id } = req.params;
        const result = await db.query(`DELETE FROM reservas WHERE id = $1 AND id_usuario = (SELECT id FROM usuarios WHERE correo = $2)`, [id, correo]);
        if (result.rowCount === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
        res.json({ mensaje: "Reserva eliminada con éxito" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};