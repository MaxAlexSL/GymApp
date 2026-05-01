const db = require("../db/connection");

exports.getMiMembresia = async (req, res) => {
    try {
        const idUsuario = req.query.id_usuario;

        if (!idUsuario) {
        return res.status(400).json({ mensaje: "Falta id_usuario" });
        }

        const result = await db.query(`
        SELECT 
            p.id,
            m.nombre AS membresia,
            m.duracion_dias,
            p.monto,
            p.estado,
            p.metodo_pago
        FROM pagos p
        JOIN membresias m ON p.id_membresia = m.id
        WHERE p.id_usuario = $1
        ORDER BY p.fecha_pago DESC
        `, [idUsuario]);

        res.json(result.rows);
    } catch (error) {
        console.error("❌ Error mi membresía:", error);
        res.status(500).json({ mensaje: "Error al obtener membresía" });
    }
};
