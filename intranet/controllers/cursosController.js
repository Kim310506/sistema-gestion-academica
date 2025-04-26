const db = require("../db/db");

exports.getCursos = (req, res) => {
  const query = "SELECT * FROM cursos";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error al obtener los cursos:", err);
      return res.status(500).json({ error: "Error al obtener los cursos" });
    }
    res.status(200).json(results);
  });
};


exports.createCursos = (req, res) => {
  const { nombre } = req.body;  // Suponiendo que solo necesitas el nombre del curso

  if (!nombre) {
    return res.status(400).json({ error: "El nombre del curso es obligatorio" });
  }

  const query = "INSERT INTO cursos (nombre) VALUES (?)";
  
  db.query(query, [nombre], (err, results) => {
    if (err) {
      console.error("Error al crear el curso:", err);
      return res.status(500).json({ error: "Error al crear el curso" });
    }

    // El curso ha sido creado con éxito
    res.status(201).json({ message: "Curso creado con éxito", id: results.insertId });
  });
};