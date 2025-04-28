const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");

// Ruta para login
router.post("/login", usuarioController.login);

// Ruta para registro
router.post("/register", usuarioController.register);

// Ruta para obtener todos los usuarios
// Si no necesitas enviar parámetros en el cuerpo, usa GET
router.get("/", usuarioController.getUsuarios);

module.exports = router;
