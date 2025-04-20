// controllers/apoderadosController.js
const db = require("../db/db");
exports.getApoderadosPorEstudiante = (req, res) => {
  const estudianteId = req.params.id; // Obtener el ID del estudiante desde los parámetros de la URL

  const query = `
    SELECT * FROM apoderado
    WHERE id_estudiante = ?
  `;

  db.query(query, [estudianteId], (err, results) => {
    if (err) {
      console.error("Error al obtener apoderados:", err);
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      // En lugar de un error 404, devolvemos un array vacío
      return res.json([]);
    }

    res.json(results); // Devolver todos los apoderados relacionados con el estudiante
  });
};

exports.getApoderados = (req, res) => {
  db.query("SELECT * FROM apoderado", (err, rows) => {
    if (err) {
      console.error("Error al obtener apoderados", err);
      return res.status(500).send("Error al obtener apoderados");
    }
    res.json(rows); // Retorna todos los apoderados
  });
};


exports.createApoderado = (req, res) => {
  try {
    const { apoderado, estudiante } = req.body;

    if (!apoderado || !estudiante) {
      return res.status(400).json({ error: "Faltan datos del apoderado o estudiante" });
    }

    const {
      nombres,
      apellidos,
      dni,
      direccion,
      telefono,
      email,
      parentezco,
    } = apoderado;

    const queryApoderado = `
      INSERT INTO apoderado (nombres, apellidos, dni, direccion, telefono, email, parentezco)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(queryApoderado, [nombres, apellidos, dni, direccion, telefono, email, parentezco], (err, result) => {
      if (err) {
        console.error("Error al crear apoderado:", err);
        return res.status(500).json({ error: "Error al crear apoderado" });
      }

      const apoderadoId = result.insertId;

      const {
        codigo,
        nombresEstudiante,
        apellidosEstudiante,
        fec_nacimiento,
        dniEstudiante,
        sexo,
        direccionEstudiante,
        telefonoEstudiante,
        emailEstudiante,
      } = estudiante;

      const queryEstudiante = `
        INSERT INTO estudiante (codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email, estado, id_apoderado)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.query(queryEstudiante, [
        codigo,
        nombresEstudiante,
        apellidosEstudiante,
        fec_nacimiento,
        dniEstudiante,
        sexo,
        direccionEstudiante,
        telefonoEstudiante,
        emailEstudiante,
        'Activo',
        apoderadoId
      ], (err) => {
        if (err) {
          console.error("Error al crear estudiante:", err);
          return res.status(500).json({ error: "Error al crear estudiante" });
        }

        // Solo aquí se responde al frontend
        res.status(201).json({
          message: "Apoderado y estudiante creados correctamente",
          id: apoderadoId
        });
      });
    });
  } catch (error) {
    console.error("Error inesperado:", error);
    res.status(500).json({ error: "Error del servidor" });
  }
};


exports.getApoderado = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM apoderado WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error("Error al obtener apoderado", err);
      return res.status(500).send("Error al obtener apoderado");
    }
    if (!row.length) return res.status(404).send("Apoderado no encontrado");
    res.json(row[0]);
  });
};

exports.updateApoderado = (req, res) => {
  const { id } = req.params;
  const { nombres, apellidos, dni, direccion, telefono, email, parentezco } = req.body;

  const query = `
    UPDATE apoderado
    SET nombres = ?, apellidos = ?, dni = ?, direccion = ?, telefono = ?, email = ?, parentezco = ?
    WHERE id = ?`;

  db.query(query, [nombres, apellidos, dni, direccion, telefono, email, parentezco, id], (err) => {
    if (err) {
      console.error("Error al actualizar apoderado", err);
      return res.status(500).send("Error al actualizar apoderado");
    }
    res.json({ message: "Apoderado actualizado" });
  });
};

exports.deleteApoderado = (req, res) => {
  const { id } = req.params;

  // Solo eliminamos al apoderado (no tocamos la tabla de estudiante)
  db.query("DELETE FROM apoderado WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("Error al eliminar apoderado", err);
      return res.status(500).send("Error al eliminar apoderado");
    }
    res.json({ message: "Apoderado eliminado correctamente" });
  });
};
