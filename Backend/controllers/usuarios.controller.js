const UsuariosModel = require('../models/usuarios.model');
const db = require('../db/connection');
const bcrypt = require('bcrypt');

exports.getUsuarios = async (req, res) => {
    try {
        const usuarios = await UsuariosModel.obtenerUsuarios();
        res.json(usuarios);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ mensaje: 'Error al obtener usuarios', error: error.message });
    }
};

exports.getUsuarioById = async (req, res) => {
    try {
        console.log('🔍 Buscando usuario ID:', req.params.id);
        const usuario = await UsuariosModel.obtenerUsuarioPorId(req.params.id);
        if (!usuario) {
            console.log('❌ Usuario no encontrado');
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }
        console.log('✅ Usuario encontrado:', usuario.nombre);
        res.json(usuario);
    } catch (error) {
        console.error('❌ Error al obtener usuario:', error);
        res.status(500).json({ mensaje: 'Error al obtener usuario', error: error.message });
    }
};

exports.createUsuario = async (req, res) => {
    try {
        const { password, ...datosRestantes } = req.body;
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const payloadCompleto = { ...datosRestantes, password: hashedPassword };
        const id = await UsuariosModel.crearUsuario(payloadCompleto);
        res.status(201).json({ id, mensaje: 'Usuario registrado exitosamente' });
    } catch (error) {
        console.error("Error al crear usuario:", error);
        res.status(500).json({ mensaje: 'Error al crear usuario', error: error.message });
    }
};

exports.updateUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const datos = req.body;

        console.log('📝 Actualizando usuario ID:', id);
        console.log('📝 Datos recibidos:', datos);

        if (datos.password && datos.password.trim() !== '') {
            console.log('🔐 Encriptando nueva contraseña...');
            const saltRounds = 10;
            datos.password = await bcrypt.hash(datos.password, saltRounds);
        } else {
            delete datos.password;
        }

        const updated = await UsuariosModel.actualizarUsuario(id, datos);
        
        if (updated === 0) {
            console.log('❌ Usuario no encontrado');
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        console.log('✅ Usuario actualizado correctamente');
        res.json({ mensaje: 'Usuario actualizado correctamente' });
        
    } catch (error) {
        console.error('❌ Error al actualizar usuario:', error);
        res.status(500).json({ 
            mensaje: 'Error al actualizar usuario', 
            error: error.message 
        });
    }
};

exports.deleteUsuario = async (req, res) => {
    try {
        const deleted = await UsuariosModel.eliminarUsuario(req.params.id);
        if (deleted === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        res.json({ mensaje: 'Usuario eliminado de la base de datos' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar usuario', error });
    }
};

exports.login = async (req, res) => {
    const { correo, password } = req.body;
    try {
        const result = await db.query(
            `SELECT * FROM usuarios WHERE correo = $1`,
            [correo]
        );
        
        const usuario = result.rows[0];
        
        if (!usuario) {
            return res.status(401).json({ mensaje: "Usuario no encontrado" });
        }

        const match = await bcrypt.compare(password, usuario.password);

        if (!match) return res.status(401).json({ mensaje: "Contraseña incorrecta" });

        delete usuario.password;
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
};
