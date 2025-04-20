// routes/apoderados.js
const express = require("express");
const router = express.Router();
const contratosController = require("../controllers/contratosController");

// Obtener todos los apoderados de un estudiante por su ID
router.get("/empleado/:id", contratosController.getContratosPorEmpleado);
router.get("/:id/sueldos", contratosController.getSueldosPorContrato);

// Otras rutas para crear, obtener, actualizar y eliminar apoderados
router.get("/", contratosController.getContratos);
router.post("/", contratosController.createContrato);
router.get("/:id", contratosController.getContrato);
router.put("/:id", contratosController.updateContrato);
router.delete("/:id", contratosController.deleteContrato);

module.exports = router;
