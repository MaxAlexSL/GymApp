const db = require('../db/connection');

// ✅ OBTENER TODOS LOS USUARIOS (PostgreSQL)
async function obtenerUsuarios() {
  const query = `
    SELECT 
      u.id, u.nombre, u.apellido, u.correo, u.telefono, u.activo, u.rol, u.password
    FROM usuarios u
    ORDER BY u.id DESC
  `;
  const result = await db.query(query);
  return result.rows;
}

// ✅ OBTENER USUARIO POR ID (PostgreSQL)
async function obtenerUsuarioPorId(id) {
  const result = await db.query('SELECT * FROM usuarios WHERE id = $1', [id]);
  return result.rows[0];
}

// ✅ CREAR USUARIO (PostgreSQL)
async function crearUsuario(datos) {
  const { 
    nombre, apellido, correo, telefono, password, rol, activo
  } = datos;

  const result = await db.query(
    'INSERT INTO usuarios (nombre, apellido, correo, telefono, password, rol, activo) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
    [nombre || '', apellido || '', correo, telefono || '', password, rol || 'Cliente', activo || 1]
  );
  return result.rows[0].id;
}

// ✅ ACTUALIZAR USUARIO (PostgreSQL)
async function actualizarUsuario(id, datos) {
  const campos = [];
  const valores = [];

  if (datos.nombre !== undefined) {
    campos.push(`nombre = $${campos.length + 1}`);
    valores.push(datos.nombre);
  }
  if (datos.apellido !== undefined) {
    campos.push(`apellido = $${campos.length + 1}`);
    valores.push(datos.apellido);
  }
  if (datos.correo !== undefined) {
    campos.push(`correo = $${campos.length + 1}`);
    valores.push(datos.correo);
  }
  if (datos.telefono !== undefined) {
    campos.push(`telefono = $${campos.length + 1}`);
    valores.push(datos.telefono);
  }
  if (datos.password !== undefined) {
    campos.push(`password = $${campos.length + 1}`);
    valores.push(datos.password);
  }
  if (datos.rol !== undefined) {
    campos.push(`rol = $${campos.length + 1}`);
    valores.push(datos.rol);
  }
  if (datos.activo !== undefined) {
    campos.push(`activo = $${campos.length + 1}`);
    valores.push(datos.activo);
  }

  if (campos.length === 0) {
    throw new Error('No hay campos para actualizar');
  }

  valores.push(id);
  const query = `UPDATE usuarios SET ${campos.join(', ')} WHERE id = $${campos.length + 1}`;
  
  const result = await db.query(query, valores);
  return result.rowCount;
}

// ✅ ELIMINAR USUARIO (PostgreSQL)
async function eliminarUsuario(id) {
  const result = await db.query('DELETE FROM usuarios WHERE id = $1', [id]);
  return result.rowCount;
}

module.exports = { 
  obtenerUsuarios, 
  obtenerUsuarioPorId, 
  crearUsuario, 
  actualizarUsuario, 
  eliminarUsuario 
};
// const db = require('../db/connection');

// // ✅ OBTENER TODOS LOS USUARIOS (Con Rol y Especialidad)
// async function obtenerUsuarios() {
//   const query = `
//     SELECT 
//       u.id, u.nombre, u.apellido, u.correo, u.telefono, u.activo, u.id_rol,
//       r.nombre AS rol,
//       e.especialidad, e.descripcion
//     FROM usuarios u
//     LEFT JOIN roles r ON u.id_rol = r.id
//     LEFT JOIN entrenadores e ON u.id = e.id_usuario
//     ORDER BY u.id DESC
//   `;
//   const [rows] = await db.query(query);
//   return rows;
// }

// // ✅ OBTENER USUARIO POR ID
// async function obtenerUsuarioPorId(id) {
//   const query = `
//     SELECT u.*, e.especialidad, e.descripcion 
//     FROM usuarios u 
//     LEFT JOIN entrenadores e ON u.id = e.id_usuario 
//     WHERE u.id = ?
//   `;
//   const [rows] = await db.query(query, [id]);
//   return rows[0];
// }

// // ✅ CREAR USUARIO (Usa Transacción para usuarios + entrenadores)
// async function crearUsuario(datos) {
//   const { 
//     nombre, apellido, correo, telefono, password, id_rol, activo, 
//     especialidad, descripcion 
//   } = datos;

//   const connection = await db.getConnection();
  
//   try {
//     await connection.beginTransaction();

//     // 1. Insertar en la tabla principal 'usuarios'
//     const [userResult] = await connection.query(
//       'INSERT INTO usuarios (nombre, apellido, correo, telefono, password, id_rol, activo) VALUES (?, ?, ?, ?, ?, ?, ?)',
//       [nombre, apellido, correo, telefono, password, id_rol, activo || 1]
//     );

//     const nuevoId = userResult.insertId;

//     // 2. Si el rol es Entrenador (ID 2), insertar en la tabla 'entrenadores'
//     if (Number(id_rol) === 2) {
//       await connection.query(
//         'INSERT INTO entrenadores (id_usuario, especialidad, descripcion) VALUES (?, ?, ?)',
//         [nuevoId, especialidad || null, descripcion || null]
//       );
//     }

//     await connection.commit();
//     return nuevoId;

//   } catch (error) {
//     await connection.rollback();
//     throw error;
//   } finally {
//     connection.release();
//   }
// }

// // ✅ ACTUALIZAR USUARIO (Incluye campo activo)
// async function actualizarUsuario(id, datos) {
//   const { nombre, apellido, correo, telefono, id_rol, activo } = datos;
//   const [result] = await db.query(
//     'UPDATE usuarios SET nombre=?, apellido=?, correo=?, telefono=?, id_rol=?, activo=? WHERE id=?',
//     [nombre, apellido, correo, telefono, id_rol, activo, id]
//   );
//   return result.affectedRows;
// }

// // ✅ ELIMINAR USUARIO (Borrado físico)
// async function eliminarUsuario(id) {
//   const [result] = await db.query('DELETE FROM usuarios WHERE id = ?', [id]);
//   return result.affectedRows;
// }

// module.exports = { 
//   obtenerUsuarios, 
//   obtenerUsuarioPorId, 
//   crearUsuario, 
//   actualizarUsuario, 
//   eliminarUsuario 
// };
