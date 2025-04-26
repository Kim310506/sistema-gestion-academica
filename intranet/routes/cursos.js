const express = require("express");
const router = express.Router();
const cursosController = require("../controllers/cursosController");

router.get("/", cursosController.getCursos);
router.post("/", cursosController.createCursos);

module.exports = router;
