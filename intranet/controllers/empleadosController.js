const db = require("../db/db");
const bcrypt = require("bcrypt");
const moment = require('moment');  // Asegúrate de tener esto importado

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
    nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion,
    tipo_cuenta, num_cuenta, cargo, sueldo, fecha_inicio, fecha_fin
  } = req.body;

  const estado = 'Activo';

  // Generación de username
  const nombresArray = nombres.split(" ");
  const apellidosArray = apellidos.split(" ");
  const username = `${nombresArray[0]}${apellidosArray[0][0]}${apellidosArray[1] ? apellidosArray[1][0] : ''}`.toLowerCase();
  const password = dni;  // Usamos el DNI como contraseña inicial

  // Inicia la transacción para asegurarse de que todos los pasos se completen correctamente
  db.beginTransaction((err) => {
    if (err) {
      console.error("Error al iniciar la transacción", err);
      return res.status(500).send("Error al iniciar la transacción");
    }

    // Insertar datos del empleado
    const queryEmpleado = `
      INSERT INTO empleado (nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(queryEmpleado, [nombres, apellidos, fec_nacimiento, dni, email, sexo, telefono, direccion, tipo_cuenta, num_cuenta, estado, cargo], (err, result) => {
      if (err) {
        return db.rollback(() => {
          console.error("Error al insertar empleado", err);
          res.status(500).send("Error al crear empleado");
        });
      }

      const empleadoId = result.insertId;
      const fecha_creacion = new Date();

      // Encriptar la contraseña con bcrypt
      bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
          return db.rollback(() => {
            console.error("Error al encriptar la contraseña", err);
            res.status(500).send("Error al encriptar la contraseña");
          });
        }

        // Insertar el usuario en la tabla de usuarios
        const queryUsuario = `
          INSERT INTO usuario (username, password, estado, fecha_creacion, cargo)
          VALUES (?, ?, ?, ?, ?)
        `;

        db.query(queryUsuario, [username, hashedPassword, estado, fecha_creacion, cargo], (err, result) => {
          if (err) {
            return db.rollback(() => {
              console.error("Error al crear usuario", err);
              res.status(500).send("Error al crear usuario");
            });
          }

          const usuarioId = result.insertId;

          // Bloque para insertar contrato
          const queryContrato = `
            INSERT INTO contrato (sueldo, fecha_inicio, fecha_fin, id_empleado)
            VALUES (?, ?, ?, ?)
          `;

          db.query(queryContrato, [sueldo, fecha_inicio, fecha_fin, empleadoId], (err, result) => {
            if (err) {
              return db.rollback(() => {
                console.error("Error al insertar contrato", err);
                res.status(500).send("Error al crear contrato");
              });
            }

            const contratoId = result.insertId;

            // Crear sueldos automáticamente
            const start = moment(fecha_inicio);
            const end = moment(fecha_fin);
            const sueldos = [];

            let current = start.clone().add(1, 'month');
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

            // Insertar todos los sueldos de una vez
            const querySueldos = `
              INSERT INTO sueldo (id_contrato, monto, fecha_programada, fecha_pagada, estado)
              VALUES ?
            `;

            db.query(querySueldos, [sueldos], (err) => {
              if (err) {
                return db.rollback(() => {
                  console.error("Error al insertar sueldos", err);
                  res.status(500).send("Contrato creado, pero error al insertar sueldos");
                });
              }

              // Si todo fue exitoso
              db.commit((err) => {
                if (err) {
                  return db.rollback(() => {
                    console.error("Error al hacer commit de la transacción", err);
                    res.status(500).send("Error al confirmar la creación");
                  });
                }

                res.json({
                  message: "Empleado, usuario, contrato y sueldos creados correctamente",
                  empleadoId,
                  usuarioId,
                  contratoId
                });
              });
            });
          });
        });
      });
    });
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

  // 1. Obtener todos los contratos del empleado
  db.query("SELECT id FROM contrato WHERE id_empleado = ?", [id], (err, contratos) => {
    if (err) {
      console.error("Error al obtener contratos", err);
      return res.status(500).send("Error al obtener contratos");
    }

    // Si hay contratos, eliminar sus sueldos
    const contratoIds = contratos.map(c => c.id);
    if (contratoIds.length > 0) {
      // 2. Eliminar sueldos relacionados a los contratos
      db.query("DELETE FROM sueldo WHERE id_contrato IN (?)", [contratoIds], (err) => {
        if (err) {
          console.error("Error al eliminar sueldos", err);
          return res.status(500).send("Error al eliminar sueldos");
        }

        // 3. Eliminar los contratos
        db.query("DELETE FROM contrato WHERE id_empleado = ?", [id], (err) => {
          if (err) {
            console.error("Error al eliminar contratos", err);
            return res.status(500).send("Error al eliminar contratos");
          }

          // 4. Finalmente, eliminar el empleado
          db.query("DELETE FROM empleado WHERE id = ?", [id], (err) => {
            if (err) {
              console.error("Error al eliminar empleado", err);
              return res.status(500).send("Error al eliminar empleado");
            }
            res.json({ message: "Empleado y sus datos relacionados eliminados" });
          });
        });
      });
    } else {
      // Si no hay contratos, solo eliminar el empleado
      db.query("DELETE FROM empleado WHERE id = ?", [id], (err) => {
        if (err) {
          console.error("Error al eliminar empleado", err);
          return res.status(500).send("Error al eliminar empleado");
        }
        res.json({ message: "Empleado eliminado (sin contratos ni sueldos)" });
      });
    }
  });
};
