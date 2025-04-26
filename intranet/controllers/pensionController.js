// controllers/pensionController.js
const db = require("../db/db");
exports.getPension = (req, res) => {
    const query = `
      SELECT 
        p.id, 
        p.id_matricula, 
        p.monto, 
        p.fecha, 
        p.mes, 
        p.estado, 
        e.nombres, 
        e.apellidos, 
        g.grado
      FROM 
        pension p
      JOIN 
        matricula m ON p.id_matricula = m.id
      JOIN 
        estudiante e ON m.id_estudiante = e.id
      JOIN 
        grados g ON m.id_grado = g.id;
    `;
  
    db.query(query, (err, rows) => {
      if (err) {
        console.error("Error al obtener pensiones con detalles", err);
        return res.status(500).send("Error al obtener pensiones con detalles");
      }
  
      const pensionesFormateadas = rows.map((pension) => ({
        ...pension,
        fecha: pension.fecha ? new Date(pension.fecha).toISOString().split('T')[0] : null,
        mes: pension.mes ? new Date(pension.mes).toISOString().split('T')[0] : null,
      }));
  
      res.json(pensionesFormateadas);
    });
  };
  

exports.createPension = (req, res) => {
  console.log("DATOS RECIBIDOS:", req.body);

  const { pensionDetails } = req.body;
  const { estudianteId, monto, fecha, mes, estado } = pensionDetails;

  const insertPensionQuery = `
    INSERT INTO pension (id_estudiante, monto, fecha, mes, estado)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(insertPensionQuery, [estudianteId, monto, fecha, mes, estado], (err, result) => {
    if (err) {
      console.error('Error al crear pensión', err);
      return res.status(500).send('Error al crear pensión');
    }

    res.json({ message: 'Pensión creada correctamente', id: result.insertId });
  });
};

exports.getPensionDetails = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM pension WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error("Error al obtener detalles de pensión", err);
      return res.status(500).send("Error al obtener detalles de pensión");
    }
    if (!row.length) return res.status(404).send("Pensión no encontrada");
    res.json(row[0]);
  });
};

exports.updatePension = (req, res) => {
    const { id } = req.params;
    const { fecha, estado } = req.body;

    // Si el estado es "Pendiente", establecemos la fecha como null
    const nuevaFecha = estado === 'Pendiente' ? null : fecha;

    const query = `
      UPDATE pension
      SET 
        fecha = ?, 
        estado = ?
      WHERE id = ?`;

    // Ejecutamos la consulta con los valores correspondientes
    db.query(query, [nuevaFecha, estado, id], (err) => {
      if (err) {
        console.error("Error al actualizar pensión", err);
        return res.status(500).send("Error al actualizar pensión");
      }
      res.json({ message: "Pensión actualizada" });
    });
};


exports.deletePension = (req, res) => {
  const { id } = req.params;

  // Primero elimina la pensión
  db.query("DELETE FROM pension WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("Error al eliminar pensión", err);
      return res.status(500).send("Error al eliminar pensión");
    }
    res.json({ message: "Pensión eliminada" });
  });
};
