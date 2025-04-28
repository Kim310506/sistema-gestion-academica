const db = require("../db/db");

// Controlador para obtener notas de un curso específico usando id_grado, id_curso y bimestre
// Ruta para obtener las notas de un grado y curso específico
exports.get = (req, res) => {
  const { idGrado, idCurso } = req.params;
  const { bimestre } = req.query;  // Recibe el bimestre desde los parámetros de la consulta

  if (!bimestre) {
    return res.status(400).json({ message: "El parámetro bimestre es obligatorio." });
  }

  const query = `
    SELECT e.nombres AS estudiante, n.PC1, n.PC2, n.PC3, n.PC4, n.EM1, n.EM2, n.EB,n.id
    FROM estudiante e
    JOIN notas n ON e.id = n.id_estudiante
    JOIN grados_curso gc ON n.id_grados_curso = gc.id
    WHERE gc.id_grado = ? AND gc.id_curso = ? AND n.bimestre = ?
  `;

  db.query(query, [idGrado, idCurso, bimestre], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error al obtener las notas." });
    }
    res.json(result);
  });
};
// Controlador para actualizar una nota de un estudiante
exports.update = (req, res) => {
  const { id } = req.params; // El ID de la nota que se quiere actualizar
  const { PC1, PC2, PC3, PC4, EM1, EM2, EB } = req.body; // Los valores nuevos de las notas

  // Validación para asegurarse de que los campos estén presentes
  if (PC1 === undefined || PC2 === undefined || PC3 === undefined || PC4 === undefined || EM1 === undefined || EM2 === undefined || EB === undefined) {
    return res.status(400).json({ message: "Todos los campos de las notas son obligatorios." });
  }

  // Query para actualizar la nota
  const query = `
    UPDATE notas
    SET PC1 = ?, PC2 = ?, PC3 = ?, PC4 = ?, EM1 = ?, EM2 = ?, EB = ?
    WHERE id = ?
  `;

  // Ejecutamos la consulta de actualización
  db.query(query, [PC1, PC2, PC3, PC4, EM1, EM2, EB, id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error al actualizar la nota." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Nota no encontrada." });
    }

    res.json({ message: "Nota actualizada exitosamente." });
  });
};
