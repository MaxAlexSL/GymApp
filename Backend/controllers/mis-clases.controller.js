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


// Crear mi clase real (del usuario logueado)
exports.createMiClase = async (req, res) => {
    try {
        const correo = req.user.correo; // usuario logueado
        const { nombre, descripcion, cupos, dia_semana, hora_inicio, hora_fin } = req.body;
        const result = await db.query(
        `INSERT INTO clases (nombre, descripcion, cupos, id_entrenador, activo) VALUES ($1, $2, $3, (SELECT id FROM usuarios WHERE correo = $4), 1) RETURNING id`,
        [nombre, descripcion, cupos, correo]
        );
        await db.query(
        `INSERT INTO horarios (id_clase, dia_semana, hora_inicio, hora_fin, capacidad) VALUES ($1, $2, $3, $4, $5)`,
        [result.rows[0].id, dia_semana, hora_inicio, hora_fin, cupos]
        );
        res.json({ id: result.rows[0].id, mensaje: "Clase creada con éxito" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Eliminar mi clase real (del usuario logueado)
exports.deleteMiClase = async (req, res) => {
    try {
        const correo = req.user.correo; // usuario logueado
        const { id } = req.params;
        const result = await db.query(`DELETE FROM clases WHERE id = $1 AND id_entrenador = (SELECT id FROM usuarios WHERE correo = $2)`, [id, correo]);
        if (result.rowCount === 0) return res.status(404).json({ error: 'Clase no encontrada' });
        res.json({ mensaje: "Clase eliminada con éxito" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};