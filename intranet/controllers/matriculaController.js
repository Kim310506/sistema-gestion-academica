const db = require("../db/db");
const moment = require("moment");

// Función para crear matrícula
exports.create = (req, res) => {
  const { id_estudiante, id_grado, pago, pension, fecha } = req.body;

  const query = `
    INSERT INTO matricula (id_estudiante, id_grado, pago, fecha, pension)
    VALUES (?, ?, ?, ?, ?)
  `;

  // Ejecutamos la consulta para insertar la matrícula
  db.execute(query, [id_estudiante, id_grado, pago, fecha, pension], (err, result) => {
    if (err) {
      console.error("Error al insertar la matrícula:", err);
      return res.status(500).json({ error: "Error al insertar la matrícula" });
    }

    const matriculaId = result.insertId;  // Aquí obtenemos el ID de la matrícula recién insertada
    const anioMatricula = moment(fecha, "YYYY-MM-DD").year();  // Año de la matrícula
    const start = moment(fecha, "YYYY-MM-DD").add(1, 'month');  // Comienza el siguiente mes
    const end = moment(`${anioMatricula}-12-15`, "YYYY-MM-DD");  // 15 de diciembre del año de la matrícula
    
    const pensiones = [];
    let current = start.clone();

    // Creamos las pensiones para cada mes desde el siguiente mes hasta el 15 de diciembre
    while (current.isSameOrBefore(end)) {
      const dia = current.month() === 11 ? 15 : 30;  // Diciembre es mes 11
      const fechaPension = current.clone().date(dia).format("YYYY-MM-DD");
      pensiones.push([
        matriculaId,
        pension,
        null,  // Este valor lo puedes ajustar si es necesario
        fechaPension,
        'Pendiente',  // Estado "Pendiente"
      ]);
      current.add(1, 'month').startOf('month');  // Avanza al siguiente mes correctamente
    }

    const insertPensionQuery = `
      INSERT INTO pension (id_matricula, monto, fecha, mes, estado)
      VALUES ?
    `;

    // Insertamos las pensiones en la base de datos
    db.query(insertPensionQuery, [pensiones], (err) => {
      if (err) {
        console.error('Error al insertar pensiones', err);
        return res.status(500).send('Matrícula creada, pero error al insertar pensiones');
      }

      // Si todo fue exitoso
      res.json({ message: 'Matrícula y pensiones creadas correctamente', id: matriculaId });
    });
  });
};
