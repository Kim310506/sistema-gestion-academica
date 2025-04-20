const db = require("../db/db");

// Obtener contratos por ID de empleado
exports.getContratosPorEmpleado = (req, res) => {
  const empleadoId = req.params.id;

  const query = `
    SELECT * FROM contrato
    WHERE id_empleado = ?
  `;

  db.query(query, [empleadoId], (err, results) => {
    if (err) {
      console.error("Error al obtener contratos:", err);
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.json([]);
    }

    // Formatear fechas
    const contratosFormateados = results.map((contrato) => ({
      ...contrato,
      fecha_inicio: contrato.fecha_inicio?.toISOString().split('T')[0],
      fecha_fin: contrato.fecha_fin?.toISOString().split('T')[0],
    }));

    res.json(contratosFormateados);
  });
};
exports.getSueldosPorContrato = (req, res) => {
  const contratoId = req.params.id;

  // Consultar los sueldos asociados al contrato
  db.query(
    'SELECT s.id AS sueldo_id, s.monto, s.fecha_programada, s.fecha_pagada, s.estado ' +
    'FROM sueldo s ' +
    'WHERE s.id_contrato = ?',
    [contratoId],
    (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (results.length === 0) {
        return res.status(404).json({ message: 'No se encontraron sueldos para este contrato' });
      }

      // Formatear fechas antes de enviarlas
      const sueldosFormateados = results.map((sueldo) => ({
        ...sueldo,
        fecha_programada: sueldo.fecha_programada ? sueldo.fecha_programada.toISOString().split('T')[0] : null,
        fecha_pagada: sueldo.fecha_pagada ? sueldo.fecha_pagada.toISOString().split('T')[0] : null,
      }));

      res.status(200).json(sueldosFormateados);
    }
  );
};

// Obtener todos los contratos
exports.getContratos = (req, res) => {
  db.query("SELECT * FROM contrato", (err, rows) => {
    if (err) {
      console.error("Error al obtener contratos", err);
      return res.status(500).send("Error al obtener contratos");
    }

    // Formatear fechas
    const contratosFormateados = rows.map((contrato) => ({
      ...contrato,
      fecha_inicio: contrato.fecha_inicio?.toISOString().split('T')[0],
      fecha_fin: contrato.fecha_fin?.toISOString().split('T')[0],
    }));

    res.json(contratosFormateados);
  });
};

// Crear un contrato
const moment = require("moment");

exports.createContrato = (req, res) => {
  const { contrato } = req.body;
  const {
    sueldo,
    fecha_inicio,
    fecha_fin,
    id_empleado,
  } = contrato;

  const query = `
    INSERT INTO contrato (sueldo, fecha_inicio, fecha_fin, id_empleado)
    VALUES (?, ?, ?, ?)
  `;

  db.query(query, [sueldo, fecha_inicio, fecha_fin, id_empleado], (err, result) => {
    if (err) {
      console.error("Error al crear contrato", err);
      return res.status(500).send("Error al crear contrato");
    }

    const contratoId = result.insertId;

    // Crear sueldos automáticamente
    const start = moment(fecha_inicio);
    const end = moment(fecha_fin);
    const sueldos = [];

    let current = start.clone().add(1, 'month'); // Fecha programada del primer sueldo

    while (current.isSameOrBefore(end)) {
      sueldos.push([
        contratoId,
        sueldo,
        current.format("YYYY-MM-DD"),
        null,
        "pendiente"
      ]);
      current.add(1, 'month');
    }

    const sueldoQuery = `
      INSERT INTO sueldo (id_contrato, monto, fecha_programada, fecha_pagada, estado)
      VALUES ?
    `;

    db.query(sueldoQuery, [sueldos], (err2) => {
      if (err2) {
        console.error("Error al insertar sueldos", err2);
        return res.status(500).send("Contrato creado, pero error al generar sueldos.");
      }

      res.json({
        message: "Contrato y sueldos creados correctamente",
        id: contratoId
      });
    });
  });
};

// Eliminar un contrato por ID
exports.deleteContrato = (req, res) => {
  const contratoId = req.params.id;

  // Primero eliminar los sueldos relacionados
  const deleteSueldosQuery = "DELETE FROM sueldo WHERE id_contrato = ?";

  db.query(deleteSueldosQuery, [contratoId], (err1) => {
    if (err1) {
      console.error("Error al eliminar sueldos:", err1);
      return res.status(500).send("Error al eliminar sueldos relacionados");
    }

    // Luego eliminar el contrato
    db.query("DELETE FROM contrato WHERE id = ?", [contratoId], (err2, result) => {
      if (err2) {
        console.error("Error al eliminar contrato:", err2);
        return res.status(500).send("Error al eliminar contrato");
      }

      if (result.affectedRows === 0) {
        return res.status(404).send("Contrato no encontrado");
      }

      res.json({ message: "Contrato y sueldos eliminados correctamente" });
    });
  });
};


// Obtener un contrato por ID
exports.getContrato = (req, res) => {
  const contratoId = req.params.id;

  db.query("SELECT * FROM contrato WHERE id = ?", [contratoId], (err, rows) => {
    if (err) {
      console.error("Error al obtener contrato:", err);
      return res.status(500).send("Error al obtener contrato");
    }

    if (rows.length === 0) {
      return res.status(404).send("Contrato no encontrado");
    }

    const contrato = rows[0];
    contrato.fecha_inicio = contrato.fecha_inicio?.toISOString().split('T')[0];
    contrato.fecha_fin = contrato.fecha_fin?.toISOString().split('T')[0];

    res.json(contrato);
  });
};

// Actualizar un contrato por ID
exports.updateContrato = (req, res) => {
  const contratoId = req.params.id;
  const { contrato } = req.body;

  const {
    sueldo,
    fecha_inicio,
    fecha_fin,
    id_empleado,
  } = contrato;

  const query = `
    UPDATE contrato
    SET sueldo = ?, fecha_inicio = ?, fecha_fin = ?, id_empleado = ?
    WHERE id = ?
  `;

  db.query(query, [sueldo, fecha_inicio, fecha_fin, id_empleado, contratoId], (err, result) => {
    if (err) {
      console.error("Error al actualizar contrato:", err);
      return res.status(500).send("Error al actualizar contrato");
    }

    if (result.affectedRows === 0) {
      return res.status(404).send("Contrato no encontrado");
    }

    res.json({ message: "Contrato actualizado correctamente" });
  });
};
