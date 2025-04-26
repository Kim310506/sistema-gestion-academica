const express = require("express");
const router = express.Router();
const gradoController = require("../controllers/gradosController");

// Obtener todos los grados
router.get("/", gradoController.getGrados);

// Obtener los cursos de un grado específico
router.get("/:id/cursos", gradoController.getCursosPorGrado);

// Crear un nuevo grado
router.post("/", gradoController.crearGrado);

// Nueva ruta para agregar un curso a un grado específico
router.post("/:id/curso", gradoController.agregarCursoAGrado); // <- NUEVA RUTA

module.exports = router;
