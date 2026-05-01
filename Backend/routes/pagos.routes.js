const express = require('express');
const router = express.Router();
const pagosController = require('../controllers/pagos.controller');

router.get('/test', (req, res) => {
  res.json({ ok: true });
});

router.get('/pendientes', pagosController.getPagosPendientes);
router.get('/atrasados', pagosController.getPagosAtrasadosAdmin);
router.post('/cobrar/:id', pagosController.cobrarPago);
router.post('/:id/pagar', pagosController.pagarMembresia);
router.post('/', pagosController.crearPago);
router.get('/usuario/:id', pagosController.getPagosPorUsuario);

module.exports = router;
