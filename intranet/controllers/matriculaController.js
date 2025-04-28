const db = require("../db/db");
const moment = require("moment");

// Función para crear matrícula
exports.create = (req, res) => {
  const { id_estudiante, id_grado, pago, pension, fecha } = req.body;

  const query = `
    INSERT INTO matricula (id_estudiante, id_grado, pago, fecha, pension)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.execute(query, [id_estudiante, id_grado, pago, fecha, pension], (err, result) => {
    if (err) {
      console.error("Error al insertar la matrícula:", err);
      return res.status(500).json({ error: "Error al insertar la matrícula" });
    }

    const matriculaId = result.insertId;
    const anioMatricula = moment(fecha, "YYYY-MM-DD").year();
    const start = moment(fecha, "YYYY-MM-DD").add(1, 'month');
    const end = moment(`${anioMatricula}-12-15`, "YYYY-MM-DD");

    const pensiones = [];
    let current = start.clone();

    while (current.isSameOrBefore(end)) {
      const dia = current.month() === 11 ? 15 : 30;
      const fechaPension = current.clone().date(dia).format("YYYY-MM-DD");
      pensiones.push([
        matriculaId,
        pension,
        null,
        fechaPension,
        'Pendiente',
      ]);
      current.add(1, 'month').startOf('month');
    }

    const insertPensionQuery = `
      INSERT INTO pension (id_matricula, monto, fecha, mes, estado)
      VALUES ?
    `;

    db.query(insertPensionQuery, [pensiones], (err) => {
      if (err) {
        console.error('Error al insertar pensiones', err);
        return res.status(500).send('Matrícula creada, pero error al insertar pensiones');
      }

      const selectGradosCursoQuery = `
        SELECT id_curso
        FROM grados_curso
        WHERE id_grado = ?
      `;
      
      db.query(selectGradosCursoQuery, [id_grado], (err, cursos) => {
        if (err) {
          console.error('Error al obtener cursos del grado', err);
          return res.status(500).send('Error al obtener cursos');
        }

        const bimestres = ['1', '2', '3', '4'];

        const notas = [];

        cursos.forEach(curso => {
          bimestres.forEach(bimestre => {
            // Generamos las notas con las columnas específicas de la tabla 'notas'
            notas.push([
              id_estudiante,           // id_estudiante
              curso.id_curso,          // id_grados_curso
              bimestre,                // bimestre
              null,                     // PC1
              null,                     // PC2
              null,                     // PC3
              null,                     // PC4
              null,                     // EM1
              null,                     // EM2
              null                      // EB
            ]);
          });
        });

        const insertNotasQuery = `
          INSERT INTO notas (id_estudiante, id_grados_curso, bimestre, PC1, PC2, PC3, PC4, EM1, EM2, EB)
          VALUES ?
        `;

        db.query(insertNotasQuery, [notas], (err) => {
          if (err) {
            console.error('Error al insertar notas', err);
            return res.status(500).send('Matrícula y pensiones creadas, pero error al insertar notas');
          }

          // ✅ Todo correcto
          res.json({ message: 'Matrícula, pensiones y notas creadas correctamente', id: matriculaId });
        });
      });
    });
  });
};

// Controlador para obtener estudiantes matriculados en un grado
exports.get = (req, res) => {
  const idGrado = req.params.idGrado;

  // Consulta SQL corregida
  const query = `
    SELECT estudiante.id AS id_estudiante, estudiante.nombres, matricula.fecha, matricula.pago, matricula.pension
    FROM estudiante
    JOIN matricula ON estudiante.id = matricula.id_estudiante
    WHERE matricula.id_grado = ?
  `;

  db.query(query, [idGrado], (err, results) => {
    if (err) {
      console.error("Error al obtener estudiantes:", err);
      return res.status(500).json({ error: "Hubo un error al obtener los estudiantes." });
    }

    // Si encontramos resultados, los enviamos al frontend
    res.json(results);
  });
};
