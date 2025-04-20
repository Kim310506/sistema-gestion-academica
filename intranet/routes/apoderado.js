// routes/apoderados.js
const express = require("express");
const router = express.Router();
const apoderadosController = require("../controllers/apoderadosController");

// Obtener todos los apoderados de un estudiante por su ID
router.get("/estudiante/:id", apoderadosController.getApoderadosPorEstudiante);

// Otras rutas para crear, obtener, actualizar y eliminar apoderados
router.get("/", apoderadosController.getApoderados);
router.post("/", apoderadosController.createApoderado);
router.get("/:id", apoderadosController.getApoderado);
router.put("/:id", apoderadosController.updateApoderado);
router.delete("/:id", apoderadosController.deleteApoderado);

module.exports = router;
