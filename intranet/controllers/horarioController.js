const db = require("../db/db");

exports.postHorarios = (req, res) => {
  const horarios = req.body;

  // Verificar qué datos estamos recibiendo
  console.log("Datos recibidos:", horarios);

  // Asegurarse de que la solicitud contenga los datos correctamente
  if (!Array.isArray(horarios) || horarios.length === 0) {
    return res.status(400).json({ error: "No se recibieron datos válidos." });
  }

  // Consultas SQL para verificar si el horario ya existe y para insertar o actualizar
  const checkQuery = `
    SELECT * FROM horario WHERE id_grado_curso = ? AND hora = ? AND dia = ?
  `;
  const insertQuery = `
    INSERT INTO horario (id_grado_curso, hora, dia)
    VALUES (?, ?, ?)
  `;
  const updateQuery = `
    UPDATE horario SET id_grado_curso = ?, hora = ?, dia = ? WHERE id_grado_curso = ? AND hora = ? AND dia = ?
  `;

  // Iniciar la transacción
  db.beginTransaction((err) => {
    if (err) {
      console.error(err); // Mostrar error de transacción
      return res.status(500).json({ error: "Error al iniciar transacción." });
    }

    // Iterar sobre todos los horarios
    let errorOccurred = false;

    horarios.forEach((horario, index) => {
      const { id_grado_curso, hora, dia } = horario;

      // Verificar si ya existe este horario en la base de datos
      db.query(checkQuery, [id_grado_curso, hora, dia], (err, rows) => {
        if (err) {
          errorOccurred = true;
          console.error("Error al verificar horario:", err);
          db.rollback();
          return res.status(500).json({ error: "Error al verificar horario." });
        }

        if (rows.length > 0) {
          // Si el horario existe, actualizarlo
          db.query(updateQuery, [id_grado_curso, hora, dia, id_grado_curso, hora, dia], (err, result) => {
            if (err) {
              errorOccurred = true;
              console.error("Error al actualizar horario:", err);
              db.rollback();
              return res.status(500).json({ error: "Error al actualizar horario." });
            }
            // Si es el último horario, confirmar la transacción
            if (index === horarios.length - 1 && !errorOccurred) {
              db.commit((err) => {
                if (err) {
                  console.error("Error al confirmar transacción:", err);
                  return res.status(500).json({ error: "Error al guardar los horarios." });
                }
                return res.status(200).json({ message: "Horarios guardados o actualizados correctamente" });
              });
            }
          });
        } else {
          // Si el horario no existe, insertarlo
          db.query(insertQuery, [id_grado_curso, hora, dia], (err, result) => {
            if (err) {
              errorOccurred = true;
              console.error("Error al insertar horario:", err);
              db.rollback();
              return res.status(500).json({ error: "Error al guardar horario." });
            }
            // Si es el último horario, confirmar la transacción
            if (index === horarios.length - 1 && !errorOccurred) {
              db.commit((err) => {
                if (err) {
                  console.error("Error al confirmar transacción:", err);
                  return res.status(500).json({ error: "Error al guardar los horarios." });
                }
                return res.status(200).json({ message: "Horarios guardados o actualizados correctamente" });
              });
            }
          });
        }
      });
    });
  });
};


exports.getHorarios = (req, res) => {
    const idGrado = req.params.idGrado;
  
    // Verificar que el idGrado esté presente
    if (!idGrado) {
      return res.status(400).json({ error: "Se debe proporcionar un ID de grado válido." });
    }
  
    // Consulta para obtener los horarios para un grado específico
    const query = `
      SELECT h.hora, h.dia, h.id_grado_curso, c.nombre
      FROM horario h
      JOIN cursos c ON h.id_grado_curso = c.id
      WHERE h.id_grado_curso IN (SELECT id FROM grados WHERE id = ?)
      ORDER BY h.hora, h.dia
    `;
  
    db.query(query, [idGrado], (err, rows) => {
      if (err) {
        console.error("Error al obtener horarios:", err);
        return res.status(500).json({ error: "Hubo un error al obtener los horarios." });
      }
  
      if (rows.length === 0) {
        return res.status(404).json({ message: "No se encontraron horarios para este grado." });
      }
  
      // Devolver los horarios encontrados
      res.status(200).json(rows);
    });
  };
  