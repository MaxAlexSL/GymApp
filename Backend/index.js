require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'Public', 'uploads')));

const adminRoutes = require('./routes/admin.routes');
const pagosRoutes = require('./routes/pagos.routes');
const rolesRoutes = require('./routes/roles.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const clasesRoutes = require('./routes/clases.routes');
const horariosRoutes = require('./routes/horarios.routes');
const reservasRoutes = require('./routes/reservas.routes');
const asistenciasRoutes = require('./routes/asistencias.routes');
const alumnosRoutes = require('./routes/alumnos.routes');
const misClasesRoutes = require('./routes/mis-clases.routes');
const misReservasRoutes = require('./routes/mis-reservas.routes');
const miMembresiaRoutes = require('./routes/mi-membresia.routes');
const reportesRoutes = require('./routes/reportes.routes');
const clienteRoutes = require('./routes/cliente.routes');
const membresiasRoutes = require('./routes/membresias.routes');

app.use('/api/admin', adminRoutes);
app.use('/api/admin/pagos', pagosRoutes);
app.use('/api/roles', rolesRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/clases', clasesRoutes);
app.use('/api/horarios', horariosRoutes);
app.use('/api/reservas', reservasRoutes);
app.use('/api/asistencias', asistenciasRoutes);
app.use('/api/alumnos', alumnosRoutes);
app.use('/api/pagos', pagosRoutes);
app.use('/api/membresias', membresiasRoutes);
app.use('/api/reportes', reportesRoutes);
app.use('/api/cliente', clienteRoutes);
app.use('/api', misClasesRoutes);
app.use('/api', misReservasRoutes);
app.use('/api', miMembresiaRoutes);

app.get('/', (req, res) => {
  res.send('API funcionando correctamente.');
});

app.use((err, req, res, next) => {
  console.error('❌ Error interno del servidor:', err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
