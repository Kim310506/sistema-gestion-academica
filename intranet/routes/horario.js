const express = require("express");
const router = express.Router();
const horarioController = require("../controllers/horarioController"); // Asegúrate de que la ruta esté correcta

// Ruta para obtener los horarios de un grado específico (GET)
router.get("/:idGrado", horarioController.getHorarios);

// Ruta para crear o actualizar los horarios (POST)
router.post("/", horarioController.postHorarios);

module.exports = router;
