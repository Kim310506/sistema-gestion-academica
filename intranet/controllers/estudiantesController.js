// controllers/estudiantesController.js
const db = require("../db/db");
const bcrypt = require("bcrypt");
const moment = require('moment');  // Asegúrate de tener esto importado
const saltRounds = 10; 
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
  console.log("DATOS RECIBIDOS:", req.body);

  const { estudiante, apoderados, matricula } = req.body;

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
    password,
  } = estudiante;

  const nombresArray = nombres.trim().split(' ');
  const apellidosArray = apellidos.trim().split(' ');

  const primerNombre = nombresArray[0].toLowerCase();
  const inicialApellido1 = apellidosArray[0]?.charAt(0).toLowerCase() || '';
  const inicialApellido2 = apellidosArray[1]?.charAt(0).toLowerCase() || '';

  const username = `${primerNombre}${inicialApellido1}${inicialApellido2}`;

  bcrypt.hash(dni, saltRounds, (err, hashedPassword) => {
    if (err) {
      console.log("Contraseña recibida:", dni);
      console.error('Error al encriptar la contraseña', err);
      return res.status(500).send('Error al encriptar la contraseña');
    }

    const insertEstudianteQuery = `
      INSERT INTO estudiante (codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email, estado)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Activo')
    `;

    db.query(
      insertEstudianteQuery,
      [codigo, nombres, apellidos, fec_nacimiento, dni, sexo, direccion, telefono, email],
      (err, result) => {
        if (err) {
          console.error('Error al crear estudiante', err);
          return res.status(500).send('Error al crear estudiante');
        }

        const estudianteId = result.insertId;
        console.log("Contraseña recibida:", dni);

        // 1. Insertamos el usuario
        const insertUsuarioQuery = `
          INSERT INTO usuario (username, password, estado, fecha_creacion, cargo)
          VALUES (?, ?, 'Activo', NOW(), 'Estudiante')
        `;

        db.query(insertUsuarioQuery, [username, hashedPassword], (err) => {
          if (err) {
            console.error('Error al crear usuario', err);
            return res.status(500).send('Error al crear usuario');
          }

          // 2. Insertamos apoderados
          apoderados.forEach((apoderado) => {
            const {
              nombres,
              apellidos,
              dni,
              direccion,
              telefono,
              email,
              parentezco,
            } = apoderado;

            const insertApoderadoQuery = `
              INSERT INTO apoderado (nombres, apellidos, dni, direccion, telefono, email, parentezco, id_estudiante)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `;

            db.query(insertApoderadoQuery, [nombres, apellidos, dni, direccion, telefono, email, parentezco, estudianteId], (err) => {
              if (err) {
                console.error('Error al crear apoderado', err);
              }
            });
          });

          // 3. Insertamos matrícula
          const { grado, pago, fecha, pension } = matricula;
          const insertMatriculaQuery = `
            INSERT INTO matricula (id_estudiante, id_grado, pago, fecha, pension)
            VALUES (?, ?, ?, ?, ?)
          `;

          db.query(insertMatriculaQuery, [estudianteId, grado, pago, fecha, pension], (err, matriculaResult) => {
            if (err) {
              console.error('Error al crear matrícula', err);
              return res.status(500).send('Error al crear matrícula');
            }

            const matriculaId = matriculaResult.insertId;
            const anioMatricula = moment(fecha, "YYYY-MM-DD").year();  // Año de la matrícula
            const start = moment(fecha, "YYYY-MM-DD").add(1, 'month');  // Comienza el siguiente mes
            const end = moment(`${anioMatricula}-12-15`, "YYYY-MM-DD");  // 15 de diciembre del año de la matrícula
            
            const pensiones = [];
            let current = start.clone();
            
            while (current.isSameOrBefore(end)) {
              const dia = current.month() === 11 ? 15 : 30;  // Diciembre es mes 11
              const fechaPension = current.clone().date(dia).format("YYYY-MM-DD");
              pensiones.push([
                matriculaId,
                pension,
                null,
                fechaPension,
                'Pendiente',
              ]);
              current.add(1, 'month').startOf('month');  // Avanza al siguiente mes correctamente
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

              // 4. Ahora, creamos las notas para el nuevo estudiante
const selectGradosCursoQuery = `
SELECT id_curso
FROM grados_curso
WHERE id_grado = ?
`;

db.query(selectGradosCursoQuery, [grado], (err, cursos) => {
if (err) {
  console.error('Error al obtener cursos del grado', err);
  return res.status(500).send('Error al obtener cursos');
}

const bimestres = ['1', '2', '3', '4'];  // Bimestres para las notas
const notas = [];

cursos.forEach(curso => {
  bimestres.forEach(bimestre => {
    // Creamos las notas para cada bimestre, inicialmente todas con valores null
    notas.push([
      estudianteId,          // id_estudiante
      curso.id_curso,        // id_grados_curso
      bimestre,              // bimestre
      null,                   // PC1
      null,                   // PC2
      null,                   // PC3
      null,                   // PC4
      null,                   // EM1
      null,                   // EM2
      null                    // EB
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

  // Si todo fue exitoso
  res.json({ message: 'Estudiante, apoderado, usuario, matrícula, pensiones y notas creados correctamente', id: estudianteId });
});
              });
            });
          });
        });
      }
    );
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

