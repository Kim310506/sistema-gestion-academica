// routes/apoderados.js
const express = require("express");
const router = express.Router();
const sueldosController = require("../controllers/sueldosController");

// Obtener todos los apoderados de un estudiante por su ID
router.get("/contrato/:id", sueldosController.getSueldosPorContrato);
module.exports = router;
