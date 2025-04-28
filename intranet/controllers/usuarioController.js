const db = require("../db/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require('dotenv').config();  // Cargar las variables de entorno del archivo .env

const saltRounds = 10;  // Número de rondas de encriptación para bcrypt

// Función para iniciar sesión
exports.login = (req, res) => {
  const { username, password } = req.body;

  // Verificar si el usuario existe
  db.query("SELECT * FROM usuario WHERE username = ?", [username], (err, rows) => {
    if (err) {
      console.error("Error al obtener usuario", err);
      return res.status(500).send("Error al obtener usuario");
    }

    if (rows.length === 0) {
      return res.status(404).send("Usuario no encontrado");
    }

    const user = rows[0];

    // Comparar la contraseña proporcionada con la almacenada (encriptada)
    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        console.error("Error al comparar contraseñas", err);
        return res.status(500).send("Error al comparar contraseñas");
      }

      if (!result) {
        return res.status(401).send("Contraseña incorrecta");
      }

      // Generar un token JWT que incluye el cargo del usuario
      const token = jwt.sign(
        {
          id: user.id,
          username: user.username,
          cargo: user.cargo // Aquí agregamos el cargo
        },
        process.env.JWT_SECRET_KEY,  // Asegúrate de definir esto en tu archivo .env
        { expiresIn: "1h" }  // El token expirará en 1 hora
      );

      // Responder con el token y el mensaje
      res.json({ message: "Inicio de sesión exitoso", token });
    });
  });
};

// Crear usuario (registrarse)
exports.register = (req, res) => {
  const { username, password } = req.body;

  // Encriptar la contraseña
  bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
    if (err) {
      console.error("Error al encriptar la contraseña", err);
      return res.status(500).send("Error al encriptar la contraseña");
    }

    // Insertar el nuevo usuario en la base de datos
    const query = "INSERT INTO usuario (username, password) VALUES (?, ?)";
    db.query(query, [username, hashedPassword], (err, result) => {
      if (err) {
        console.error("Error al crear usuario", err);
        return res.status(500).send("Error al crear usuario");
      }

      res.json({ message: "Usuario registrado correctamente" });
    });
  });
};

// Obtener todos los usuarios
exports.getUsuarios = (req, res) => {
  db.query('SELECT * FROM usuario', (err, rows) => {
    if (err) {
      console.error('Error al obtener usuarios:', err);
      return res.status(500).send('Error al obtener usuarios');
    }

    if (rows.length === 0) {
      return res.status(404).send('No se encontraron usuarios');
    }

    // Enviar los usuarios en formato JSON
    res.json(rows);
  });
};
