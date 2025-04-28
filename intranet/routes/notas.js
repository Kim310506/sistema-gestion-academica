const express = require('express');
const router = express.Router();
const notasController = require('../controllers/notasController');

// Ruta para obtener las notas de un grado y curso específico, filtradas por bimestre
router.get('/:idGrado/:idCurso', notasController.get);

// Ruta para obtener las notas de un grado y curso específico y un bimestre
router.get('/:idGrado/:idCurso/:bimestre', notasController.get);

// Ruta para actualizar las notas de un estudiante
router.put('/:id', notasController.update);
module.exports = router;
