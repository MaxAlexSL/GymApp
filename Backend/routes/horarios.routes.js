const express = require('express');
const router = express.Router();
const horariosController = require('../controllers/horarios.controller');

router.get('/', horariosController.getHorarios);
router.post('/', horariosController.createHorario);
router.delete('/:id', horariosController.deleteHorario);
router.get('/instructor/:id', horariosController.getHorariosByInstructor);
router.get('/:horarioId/reservas', horariosController.getReservasByHorario);

module.exports = router;
