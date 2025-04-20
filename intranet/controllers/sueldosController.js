const db = require("../db/db");
// Obtener los sueldos relacionados con un contrato
exports.getSueldosPorContrato = (req, res) => {
  const { contratoId } = req.params;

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

      res.status(200).json(results);
    }
  );
};
