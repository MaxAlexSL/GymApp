const db = require("../db/connection");
const ClienteModel = require('../models/cliente.model');

exports.getDashboardData_cli = async (req, res) => {
  try {
    const { id } = req.params;

    const results = await ClienteModel.getDashboard(id);
    const data = results[0];
    let dias_restantes = 0;

    if (data && data.ultima_fecha) {
      const vencimiento = new Date(data.ultima_fecha);
      vencimiento.setDate(vencimiento.getDate() + (data.duracion || 0));
      const hoy = new Date();
      dias_restantes = Math.max(0, Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24)));
    }

    res.json({
      nombre_membresia: data?.nombre_membresia || "Sin Membresía",
      dias_restantes,
      total_asistencias: data?.total_asistencias || 0,
      total_reservas: data?.total_reservas || 0
    });

  } catch (error) {
    console.error("❌ [CONTROLLER ERROR]:", error.message);
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerClases_cli = async (req, res) => {
  const { idUsuario } = req.params;
  try {
    const rows = await ClienteModel.getClases_cli(idUsuario);
    res.json(rows);
  } catch (error) {
    console.error("❌ Error al obtener clases cliente:", error);
    res.status(500).json({ error: "Error al obtener lista de clases" });
  }
};

exports.reservarClase_cli = async (req, res) => {
  const { idHorario, idUsuario } = req.body;
  try {
    await ClienteModel.reservar_cli(idUsuario, idHorario);
    res.json({ success: true, mensaje: "Reserva exitosa" });
  } catch (error) {
    console.error("❌ Error al reservar:", error);
    res.status(500).json({ error: "Error al procesar reserva" });
  }
};

exports.cancelarReserva_cli = async (req, res) => {
  const { idHorario, idUsuario } = req.body;
  try {
    await ClienteModel.cancelar_cli(idUsuario, idHorario);
    res.json({ success: true, mensaje: "Reserva cancelada" });
  } catch (error) {
    console.error("❌ Error al cancelar:", error);
    res.status(500).json({ error: "Error al cancelar" });
  }
};
