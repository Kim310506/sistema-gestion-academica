const express = require("express");
const router = express.Router();
const empleadosController = require("../controllers/empleadosController");
router.get('/test', (req, res) => {
  res.send('Ruta test funcionando');
});

// Obtener todos los empleados
router.get("/", empleadosController.getEmpleados);

// Crear un nuevo empleado
router.post("/", empleadosController.createEmpleado);

// Obtener un solo empleado
router.get("/:id", empleadosController.getEmpleado);

// Actualizar un empleado
router.put("/:id", empleadosController.updateEmpleado);

// Eliminar un empleado
router.delete("/:id", empleadosController.deleteEmpleado);

module.exports = router;
