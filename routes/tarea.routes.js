const express = require('express');
const router = express.Router();
const tareaController = require('../controllers/tarea.controller');
const auth = require('../middlewares/auth');

// RUTAS PÚBLICAS
router.get('/', tareaController.listar);
router.get('/:id', tareaController.obtenerUna);
router.post('/', tareaController.crear);

// RUTAS PROTEGIDAS
router.put('/:id', auth, tareaController.actualizar);
router.delete('/:id', auth, tareaController.eliminar);

module.exports = router;