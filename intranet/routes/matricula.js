const express = require("express");
const router = express.Router();
const matriculaController = require("../controllers/matriculaController");

// Ruta para crear matrícula
router.post("/", matriculaController.create);

// Ruta para obtener estudiantes matriculados en un grado
router.get("/:idGrado/estudiantes", matriculaController.get);

module.exports = router;
