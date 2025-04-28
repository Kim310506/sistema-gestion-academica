const db = require("../db/db");

exports.getGrados = (req, res) => {
    const query = `
        SELECT 
          g.id,
          g.grado,
          g.aula,
          g.seccion,
          g.vacantes,
          g.nivel,
          (g.vacantes - COUNT(m.id)) AS vacantes_restantes
        FROM grados g
        LEFT JOIN matricula m ON m.id_grado = g.id
        GROUP BY g.id
        ORDER BY g.id;
    `;

    // Usamos db.query con callback
    db.query(query, (err, rows) => {
        if (err) {
            console.error("Error al obtener grados:", err);
            return res.status(500).json({ error: "No se pudo obtener los grados" });
        }

        // Enviar la respuesta con los datos obtenidos
        res.json(rows); // La respuesta será un arreglo de los grados
    });
};
exports.getCursosPorGrado = (req, res) => {
    const { id } = req.params;
  
    const query = `
      SELECT 
  c.id AS id_curso,  -- Asegúrate de incluir el id del curso
  c.nombre AS curso,
  CONCAT(e.nombres, ' ', e.apellidos) AS docente
FROM grados_curso gc
JOIN cursos c ON gc.id_curso = c.id
JOIN empleado e ON gc.id_empleado = e.id
WHERE gc.id_grado = ?
    `;
  
    db.query(query, [id], (err, results) => {
      if (err) {
        console.error("Error al obtener cursos del grado:", err);
        return res.status(500).json({ error: "Error al obtener los cursos" });
      }
      res.status(200).json(results);
    });
  };
  
  exports.crearGrado = (req, res) => {
    const { grado, aula, seccion, vacantes_restantes, nivel } = req.body;
    console.log("Datos recibidos:", req.body);

    if (!grado || !aula || !seccion || !vacantes_restantes || !nivel) {
      return res.status(400).json({ error: "Todos los campos son obligatorios." });
    }
  
    const query = `
      INSERT INTO grados (grado, aula, seccion, vacantes, nivel)
      VALUES (?, ?, ?, ?, ?)
    `;
  
    db.query(query, [grado, aula, seccion, vacantes_restantes, nivel], (err, result) => {
      if (err) {
        console.error("Error al crear grado:", err);
        return res.status(500).json({ error: "No se pudo crear el grado." });
      }
  
      // Devuelve el nuevo grado con su ID generado
      res.status(201).json({
        id: result.insertId,
        grado,
        aula,
        seccion,
        vacantes_restantes,
        nivel,
      });
    });
  };
  

// Método para agregar un curso a un grado
exports.agregarCursoAGrado = (req, res) => {
  const { grado, cursoId, docenteId } = req.body; 
  console.log("Datos recibidos:", req.body);

  const query = `
    INSERT INTO grados_curso (id_grado, id_curso, id_empleado)
    VALUES (?, ?, ?)
  `;

  db.query(query, [grado, cursoId, docenteId], (err, result) => {
    if (err) {
      console.error("Error al agregar curso al grado:", err);
      return res.status(500).json({ error: "Error al agregar curso" });
    }

    const gradosCursoId = result.insertId; // ID de grados_curso

    const buscarEstudiantes = `
      SELECT id_estudiante FROM matricula WHERE id_grado = ?
    `;

    db.query(buscarEstudiantes, [grado], (errEstudiantes, estudiantes) => {
      if (errEstudiantes) {
        console.error("Error al buscar estudiantes:", errEstudiantes);
        return res.status(500).json({ error: "Error al buscar estudiantes" });
      }

      if (estudiantes.length === 0) {
        return res.status(200).json({ message: "Curso agregado, pero no hay estudiantes matriculados" });
      }

      // Ahora generamos las notas por estudiante para cada bimestre
      const bimestres = ['1', '2', '3', '4'];

      // Valores de notas por cada estudiante
      const valoresNotas = [];

      estudiantes.forEach(est => {
        bimestres.forEach(bimestre => {
          // Notas predeterminadas por bimestre, por ahora asignadas a null
          valoresNotas.push([
            gradosCursoId, // id_grados_curso
            est.id_estudiante, // id_estudiante
            bimestre, // bimestre
            null, // PC1
            null, // PC2
            null, // PC3
            null, // PC4
            null, // EM1
            null, // EM2
            null  // EB
          ]);
        });
      });

      const insertarNotas = `
        INSERT INTO notas (id_grados_curso, id_estudiante, bimestre, PC1, PC2, PC3, PC4, EM1, EM2, EB)
        VALUES ?
      `;

      db.query(insertarNotas, [valoresNotas], (errNotas) => {
        if (errNotas) {
          console.error("Error al insertar notas:", errNotas);
          return res.status(500).json({ error: "Error al crear notas para estudiantes" });
        }

        res.status(200).json({ message: "Curso y notas agregados exitosamente" });
      });
    });
  });
};
