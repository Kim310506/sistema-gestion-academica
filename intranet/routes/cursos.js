const express = require("express");
const router = express.Router();
const db = require("../db/db"); // tu conexión a la base de datos

router.get("/", (req, res) => {
  db.query("SELECT * FROM cursos", (err, results) => {
    if (err) {
      console.error("Error al obtener cursos:", err);
      return res.status(500).json({ error: "Error en el servidor" });
    }
    res.json(results);
  });
});

module.exports = router;
