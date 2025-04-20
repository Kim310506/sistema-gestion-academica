const db = require("../db/db");

// Obtener todos los empleados
exports.getEmpleados = (req, res) => {
  db.query("SELECT * FROM empleado", (err, rows) => {
    if (err) {
      console.error("Error al obtener empleados", err);
      return res.status(500).send("Error al obtener empleados");
    }
      // Formateamos la fecha
      const empleadosFormateados = rows.map(est => ({
        ...est,
        fec_nacimiento: est.fec_nacimiento?.toISOString().split('T')[0]
      }));

      res.json(empleadosFormateados);
  });
};

// Crear un nuevo empleado
exports.createEmpleado = (req, res) => {
  const {
    nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo
  } = req.body;

  const query = `
    INSERT INTO empleado (nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo], (err, result) => {
    if (err) {
      console.error("Error al crear empleado", err);
      return res.status(500).send("Error al crear empleado");
    }

    const empleadoId = result.insertId; // Obtener el ID del empleado recién creado
    res.json({ message: "Empleado creado correctamente", id: empleadoId });
  });
};

// Obtener un solo empleado
exports.getEmpleado = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM empleado WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error("Error al obtener empleado", err);
      return res.status(500).send("Error al obtener empleado");
    }
    if (!row.length) return res.status(404).send("Empleado no encontrado");
    res.json(row[0]);
  });
};

// Actualizar un empleado
exports.updateEmpleado = (req, res) => {
  const { id } = req.params;
  const { nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo } = req.body;

  const query = `
    UPDATE empleado
    SET nombres = ?, apellidos = ?, fec_nacimiento = ?, dni = ?, email = ?, sexo = ?, telefono = ?, direccion = ?, tipo_cuenta = ?, num_cuenta = ?, estado = ?, cargo = ?
    WHERE id = ?
  `;

  db.query(query, [nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo, id], (err) => {
    if (err) {
      console.error("Error al actualizar empleado", err);
      return res.status(500).send("Error al actualizar empleado");
    }
    res.json({ message: "Empleado actualizado" });
  });
};

// Eliminar un empleado
exports.deleteEmpleado = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM empleado WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("Error al eliminar empleado", err);
      return res.status(500).send("Error al eliminar empleado");
    }
    res.json({ message: "Empleado eliminado" });
  });
};
