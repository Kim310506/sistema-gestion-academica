const express = require("express");
const cors = require("cors");
const app = express();

// Importar rutas
const gradosRoutes = require("./routes/grados");
const cursosRoutes = require("./routes/cursos");
const estudianteRoutes = require("./routes/estudiantes");
const empleadoRoutes = require("./routes/empleados");
const apoderadoRoutes = require("./routes/apoderado"); // ✅ nuevo
const contratoRoutes = require("./routes/contrato");
const usuarioRoutes = require("./routes/usuario");
const matriculaRoutes = require("./routes/matricula");
const pensionRoutes = require("./routes/pension");
const notasRoutes = require("./routes/notas");
const horariosRoutes = require("./routes/horario");
const asistenciasRoutes = require("./routes/asistencia");

// Middlewares
app.use(cors());
app.use(express.json());
// Middleware para capturar errores si el JSON está mal formado
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "JSON inválido" });
  }
  next();
});
// Usar rutas
app.use("/api/grados", gradosRoutes);
app.use("/api/cursos", cursosRoutes);
app.use("/api/estudiantes", estudianteRoutes);
app.use("/api/empleados", empleadoRoutes);
app.use("/api/apoderados", apoderadoRoutes);
app.use("/api/contratos", contratoRoutes);
app.use("/api/usuario", usuarioRoutes);
app.use("/api/matricula", matriculaRoutes);
app.use("/api/pension", pensionRoutes);
app.use("/api/notas", notasRoutes);
app.use("/api/horarios", horariosRoutes);
app.use("/api/asistencias", asistenciasRoutes);
const PORT = 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
