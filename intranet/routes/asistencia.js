// routes/apoderados.js
const express = require("express");
const router = express.Router();
const asistenciasController = require("../controllers/asistenciasController");

// Rutas para la gestión de asistencia
router.get("/", asistenciasController.getAsistencia);  // Obtener asistencia
router.post("/", asistenciasController.createAsistencia);  // Crear asistencia
router.put("/", asistenciasController.updateAsistencia);  // Actualizar asistencia
router.delete("/:id_estudiante/:fecha/:id_grado_curso", asistenciasController.deleteAsistencia);  // Eliminar asistencia

module.exports = router;
