// controllers/estudiantesController.js
const db = require("../db/db");

exports.getEstudiantes = (req, res) => {
  db.query("SELECT * FROM estudiante", (err, rows) => {
    if (err) {
      console.error("Error al obtener estudiantes", err);
      return res.status(500).send("Error al obtener estudiantes");
    }

    // Formateamos la fecha
    const estudiantesFormateados = rows.map(est => ({
      ...est,
      fec_nacimiento: est.fec_nacimiento?.toISOString().split('T')[0]
    }));

    res.json(estudiantesFormateados);
  });
};
exports.createEstudiante = (req, res) => {
  const {
    estudiante,  // Recibimos todos los datos del estudiante
    apoderados,  // Recibimos los datos de los apoderados
  } = req.body;

  const {
    codigo,
    nombres,
    apellidos,
    fec_nacimiento,
    dni,
    sexo,
    direccion,
    telefono,
    email,
  } = estudiante;

  // Insertamos el estudiante en la base de datos
  const queryEstudiante = `
    INSERT INTO estudiante (codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email, estado)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(queryEstudiante, [codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email, 'Activo'], (err, result) => {
    if (err) {
      console.error("Error al crear estudiante", err);
      return res.status(500).send("Error al crear estudiante");
    }

    const estudianteId = result.insertId; // Obtener el ID del estudiante recién creado

    // Ahora, insertamos los apoderados en la base de datos
    apoderados.forEach((apoderado) => {
      const { nombres, apellidos, dni, direccion, telefono, email, parentezco } = apoderado;

      const queryApoderado = `
        INSERT INTO apoderado (nombres, apellidos, dni, direccion, telefono, email, parentezco, id_estudiante)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.query(queryApoderado, [nombres, apellidos, dni, direccion, telefono, email, parentezco, estudianteId], (err) => {
        if (err) {
          console.error("Error al crear apoderado", err);
          return res.status(500).send("Error al crear apoderado");
        }
      });
    });

    // Enviar respuesta de éxito
    res.json({ message: "Estudiante y apoderados creados correctamente", id: estudianteId });
  });
};



exports.getEstudiante = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM estudiante WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error("Error al obtener estudiante", err);
      return res.status(500).send("Error al obtener estudiante");
    }
    if (!row.length) return res.status(404).send("Estudiante no encontrado");
    res.json(row[0]);
  });
};

exports.updateEstudiante = (req, res) => {
  const { id } = req.params;
  const { codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email } = req.body;

  const query = `
    UPDATE estudiante
    SET codigo = ?, nombres = ?, apellidos = ?, fec_nacimiento = ?, dni = ?, sexo = ?, direccion = ?, telefono = ?, email = ?
    WHERE id = ?`;

  db.query(query, [codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email, id], (err) => {
    if (err) {
      console.error("Error al actualizar estudiante", err);
      return res.status(500).send("Error al actualizar estudiante");
    }
    res.json({ message: "Estudiante actualizado" });
  });
};

exports.deleteEstudiante = (req, res) => {
  const { id } = req.params;

  // Primero elimina al apoderado relacionado
  db.query("DELETE FROM apoderado WHERE id_estudiante = ?", [id], (err) => {
    if (err) {
      console.error("Error al eliminar apoderado", err);
      return res.status(500).send("Error al eliminar apoderado");
    }

    // Luego elimina al estudiante
    db.query("DELETE FROM estudiante WHERE id = ?", [id], (err) => {
      if (err) {
        console.error("Error al eliminar estudiante", err);
        return res.status(500).send("Error al eliminar estudiante");
      }
      res.json({ message: "Estudiante y apoderado eliminados" });
    });
  });
};

