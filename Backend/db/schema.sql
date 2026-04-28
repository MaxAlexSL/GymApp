-- Esquema de base de datos para PostgreSQL - Sistema de Gimnasio

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  correo VARCHAR(255) UNIQUE,
  password TEXT,
  rol VARCHAR(50),
  nombre VARCHAR(100),
  apellido VARCHAR(100),
  telefono VARCHAR(20),
  activo INTEGER DEFAULT 1
);

-- Tabla de roles
CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(50) UNIQUE NOT NULL
);

-- Tabla de membresias
CREATE TABLE IF NOT EXISTS membresias (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  costo DECIMAL(10,2) NOT NULL,
  duracion_dias INTEGER NOT NULL,
  activo INTEGER DEFAULT 1
);

-- Tabla de clases
CREATE TABLE IF NOT EXISTS clases (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  id_entrenador INTEGER REFERENCES usuarios(id),
  cupos INTEGER DEFAULT 0,
  activo INTEGER DEFAULT 1
);

-- Tabla de horarios
CREATE TABLE IF NOT EXISTS horarios (
  id SERIAL PRIMARY KEY,
  id_clase INTEGER REFERENCES clases(id),
  dia_semana VARCHAR(20) NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  capacidad INTEGER DEFAULT 0
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
  id SERIAL PRIMARY KEY,
  id_usuario INTEGER REFERENCES usuarios(id),
  id_horario INTEGER REFERENCES horarios(id),
  estado VARCHAR(20) DEFAULT 'Pendiente',
  fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de asistencias
CREATE TABLE IF NOT EXISTS asistencias (
  id SERIAL PRIMARY KEY,
  id_reserva INTEGER REFERENCES reservas(id),
  presente INTEGER DEFAULT 0,
  fecha_asistencia DATE DEFAULT CURRENT_DATE
);

-- Tabla de pagos
CREATE TABLE IF NOT EXISTS pagos (
  id SERIAL PRIMARY KEY,
  id_usuario INTEGER REFERENCES usuarios(id),
  id_membresia INTEGER REFERENCES membresias(id),
  monto DECIMAL(10,2) NOT NULL,
  fecha_pago DATE DEFAULT CURRENT_DATE,
  fecha_vencimiento DATE,
  estado VARCHAR(20) DEFAULT 'Pendiente',
  metodo_pago VARCHAR(50)
);

-- Indices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_reservas_usuario ON reservas(id_usuario);
CREATE INDEX IF NOT EXISTS idx_reservas_horario ON reservas(id_horario);
CREATE INDEX IF NOT EXISTS idx_asistencias_reserva ON asistencias(id_reserva);
CREATE INDEX IF NOT EXISTS idx_pagos_usuario ON pagos(id_usuario);
CREATE INDEX IF NOT EXISTS idx_horarios_clase ON horarios(id_clase);

-- Insertar datos iniciales (roles)
INSERT INTO roles (nombre) VALUES 
  ('Administrador'),
  ('Cliente'),
  ('Instructor')
ON CONFLICT (nombre) DO NOTHING;

-- Insertar membresias por defecto
INSERT INTO membresias (nombre, descripcion, costo, duracion_dias) VALUES
  ('Basica', 'Acceso a area de pesas y cardio', 30000, 30),
  ('Premium', 'Acceso completo + clases grupales', 50000, 30),
  ('VIP', 'Acceso completo + entrenador personal', 80000, 30)
ON CONFLICT DO NOTHING;

-- Insertar usuario admin por defecto (password: admin123)
-- El hash corresponde a 'admin123' generado con bcrypt
INSERT INTO usuarios (correo, password, rol, nombre, activo) VALUES
  ('admin', '$2b$10$8K1p/a0dL3LzWPVFZ0BfP.xZzGqC5s9jL6v2JFHEuY7Gc5Gv5P6', 'Administrador', 'Administrador', 1)
ON CONFLICT (correo) DO NOTHING;
