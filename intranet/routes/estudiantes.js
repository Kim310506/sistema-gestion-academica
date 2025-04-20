const express = require("express");
const router = express.Router();
const estudiantesController = require("../controllers/estudiantesController");

// Ya no repitas "/estudiantes" aquí:
router.get("/", estudiantesController.getEstudiantes);
router.post("/", estudiantesController.createEstudiante);
router.get("/:id", estudiantesController.getEstudiante);
router.put("/:id", estudiantesController.updateEstudiante);
router.delete("/:id", estudiantesController.deleteEstudiante);

module.exports = router;
