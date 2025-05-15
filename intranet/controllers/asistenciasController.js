const db = require("../db/db");

// Controlador para obtener la asistencia de un grado/curso en una fecha específica
exports.getAsistencia = (req, res) => {
  const { fecha, id_grado_curso } = req.query;

  if (!fecha || !id_grado_curso) {
    return res.status(400).json({ message: "Fecha y grado/curso son requeridos." });
  }

  const query = `
    SELECT a.id_estudiante, e.nombres, a.estado, a.fecha
    FROM asistencia a
    JOIN estudiante e ON a.id_estudiante = e.id
    WHERE a.fecha = ? AND a.id_grado_curso = ?
  `;

  db.query(query, [fecha, id_grado_curso], (err, result) => {
    if (err) {
      console.error("Error al obtener la asistencia:", err);
      return res.status(500).json({ message: "Error al obtener la asistencia." });
    }

    // ✅ Formatear la fecha correctamente
    const asistenciasFormateados = result.map(est => ({
      ...est,
      fecha: new Date(est.fecha).toISOString().split('T')[0]  // Ej: "2025-05-10"
    }));

    res.json(asistenciasFormateados); // Solo una vez
  });
};


// Controlador para crear registros de asistencia para un grupo de estudiantes
exports.createAsistencia = (req, res) => {
  const { fecha, idGradoCurso, asistencias } = req.body; // 'asistencias' es un array de objetos { id_estudiante, estado }

  if (!fecha || !idGradoCurso || !Array.isArray(asistencias) || asistencias.length === 0) {
    return res.status(400).json({ message: "Fecha, grado/curso y asistencias son requeridos." });
  }

  // Preparar los valores a insertar
  const values = asistencias.map(a => [
    a.id_estudiante,
    fecha,
    a.estado,
    idGradoCurso
  ]);

  const query = `
    INSERT INTO asistencia (id_estudiante, fecha, estado, id_grado_curso)
    VALUES ?
  `;

  db.query(query, [values], (err, result) => {
    if (err) {
      console.error("Error al crear la asistencia:", err);
      return res.status(500).json({ message: "Error al crear la asistencia." });
    }

    res.status(201).json({ message: "Asistencia guardada con éxito.", insertCount: result.affectedRows });
  });
};

// Controlador para actualizar un registro de asistencia
exports.updateAsistencia = (req, res) => {
  const { idEstudiante, fecha, idGradoCurso, estado } = req.body;

  if (!idEstudiante || !fecha || !idGradoCurso || !estado) {
    return res.status(400).json({ message: "Todos los campos son requeridos para actualizar la asistencia." });
  }

  const query = `
    UPDATE asistencia
    SET estado = ?
    WHERE id_estudiante = ? AND fecha = ? AND id_grado_curso = ?
  `;

  db.query(query, [estado, idEstudiante, fecha, idGradoCurso], (err, result) => {
    if (err) {
      console.error("Error al actualizar la asistencia:", err);
      return res.status(500).json({ message: "Error al actualizar la asistencia." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Registro no encontrado para actualizar." });
    }

    res.status(200).json({ message: "Asistencia actualizada con éxito." });
  });
};

// Controlador para eliminar un registro de asistencia
exports.deleteAsistencia = (req, res) => {
  const { idEstudiante, fecha, idGradoCurso } = req.params;

  if (!idEstudiante || !fecha || !idGradoCurso) {
    return res.status(400).json({ message: "ID de estudiante, fecha y grado/curso son requeridos." });
  }

  const query = `
    DELETE FROM asistencia
    WHERE id_estudiante = ? AND fecha = ? AND id_grado_curso = ?
  `;

  db.query(query, [idEstudiante, fecha, idGradoCurso], (err, result) => {
    if (err) {
      console.error("Error al eliminar la asistencia:", err);
      return res.status(500).json({ message: "Error al eliminar la asistencia." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Registro no encontrado para eliminar." });
    }

    res.status(200).json({ message: "Asistencia eliminada con éxito." });
  });
};
