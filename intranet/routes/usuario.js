const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");

// Ruta para login
router.post("/login", usuarioController.login);

// Ruta para registro
router.post("/register", usuarioController.register);

module.exports = router;
