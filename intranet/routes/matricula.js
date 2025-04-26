const express = require("express");
const router = express.Router();
const matriculaController = require("../controllers/matriculaController");

// Ya no repitas "/estudiantes" aquí:
router.post("/", matriculaController.create);
module.exports = router;
