-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 27-04-2025 a las 03:12:48
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `school`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `apoderado`
--

CREATE TABLE `apoderado` (
  `id` int(11) NOT NULL,
  `nombres` varchar(100) DEFAULT NULL,
  `apellidos` varchar(100) DEFAULT NULL,
  `dni` varchar(20) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `parentezco` varchar(50) DEFAULT NULL,
  `id_estudiante` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `apoderado`
--

INSERT INTO `apoderado` (`id`, `nombres`, `apellidos`, `dni`, `direccion`, `telefono`, `email`, `parentezco`, `id_estudiante`) VALUES
(1, 'Carmen', 'Ortiz Caceres', '78453423', 'Av Lurin', '980897656', 'ortiz@gmail.com', 'Mamá', 1),
(2, 'Luciano Raúl', 'Contreras Garcia', '78564534', 'Av Mexico', '976786765', 'luciano@gmail.com', 'Papa', 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `asistencia`
--

CREATE TABLE `asistencia` (
  `id` int(11) NOT NULL,
  `id_estudiante` int(11) DEFAULT NULL,
  `fecha` date DEFAULT NULL,
  `estado` varchar(15) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `contrato`
--

CREATE TABLE `contrato` (
  `id` int(11) NOT NULL,
  `id_empleado` int(11) DEFAULT NULL,
  `sueldo` decimal(10,2) DEFAULT NULL,
  `fecha_inicio` date DEFAULT NULL,
  `fecha_fin` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `contrato`
--

INSERT INTO `contrato` (`id`, `id_empleado`, `sueldo`, `fecha_inicio`, `fecha_fin`) VALUES
(1, 1, 1200.00, '2025-03-15', '2025-12-15'),
(2, 2, 900.00, '2025-03-15', '2025-12-15');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cursos`
--

CREATE TABLE `cursos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `estado` enum('pendiente','asignado') DEFAULT 'pendiente'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `cursos`
--

INSERT INTO `cursos` (`id`, `nombre`, `estado`) VALUES
(1, 'Matemática', 'pendiente'),
(2, 'Comunicación', 'pendiente'),
(3, 'Arte', 'pendiente'),
(4, 'Ciencias', 'pendiente'),
(5, 'Música', 'pendiente'),
(6, 'Danza', 'pendiente'),
(7, 'Personal Social', 'pendiente'),
(8, 'Tutoria', 'pendiente'),
(9, 'Gramática', 'pendiente'),
(10, 'RV', 'pendiente'),
(11, 'RM', 'pendiente'),
(12, 'Geometria', 'pendiente'),
(13, 'Trigonometria', 'pendiente');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empleado`
--

CREATE TABLE `empleado` (
  `id` int(11) NOT NULL,
  `nombres` varchar(100) DEFAULT NULL,
  `apellidos` varchar(100) DEFAULT NULL,
  `fec_nacimiento` date DEFAULT NULL,
  `dni` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `sexo` char(1) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `tipo_cuenta` varchar(50) DEFAULT NULL,
  `num_cuenta` varchar(50) DEFAULT NULL,
  `estado` varchar(20) DEFAULT NULL,
  `cargo` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `empleado`
--

INSERT INTO `empleado` (`id`, `nombres`, `apellidos`, `fec_nacimiento`, `dni`, `email`, `sexo`, `telefono`, `direccion`, `tipo_cuenta`, `num_cuenta`, `estado`, `cargo`) VALUES
(1, 'Kimberly ', 'Huaman Cristobal', '2006-05-31', '60784472', 'kim@gmail.com', 'F', '987564345', 'Av Los Portales, Carabayllo, Lima', 'Interbank', '100005678767', 'Activo', 'Administrador'),
(2, 'Juan Luciano', 'Caceres Guzman', '1985-09-12', '34534532', 'juan@gmail.com', 'M', '987676789', 'Av Lima', 'BCP', '189778876767', 'Activo', 'Docente');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estudiante`
--

CREATE TABLE `estudiante` (
  `id` int(11) NOT NULL,
  `codigo` char(8) DEFAULT NULL,
  `nombres` varchar(100) DEFAULT NULL,
  `apellidos` varchar(100) DEFAULT NULL,
  `fec_nacimiento` date DEFAULT NULL,
  `dni` char(8) DEFAULT NULL,
  `sexo` char(1) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `telefono` char(9) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `estado` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `estudiante`
--

INSERT INTO `estudiante` (`id`, `codigo`, `nombres`, `apellidos`, `fec_nacimiento`, `dni`, `sexo`, `direccion`, `telefono`, `email`, `estado`) VALUES
(1, '16765456', 'Luciana Azul', 'Bustamante Ortiz', '2014-05-05', '67554637', 'F', 'Av Lurin', '967567456', 'luciana@gmail.com', 'Activo'),
(2, '17856756', 'Carlos Loa', 'Contreras Perez', '2021-07-09', '76756543', 'M', 'Av Mexico', '986754346', 'contreras@gmail.com', 'Activo');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `grados`
--

CREATE TABLE `grados` (
  `id` int(11) NOT NULL,
  `grado` varchar(50) NOT NULL,
  `aula` varchar(50) NOT NULL,
  `seccion` varchar(5) NOT NULL,
  `vacantes` int(11) NOT NULL,
  `nivel` varchar(50) DEFAULT NULL,
  `turno` varchar(50) DEFAULT NULL,
  `anio` char(4) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `grados`
--

INSERT INTO `grados` (`id`, `grado`, `aula`, `seccion`, `vacantes`, `nivel`, `turno`, `anio`) VALUES
(1, '3 años ', 'Azul', 'A', 25, 'Inicial', NULL, NULL),
(2, '3 años', 'Verde', 'B', 12, 'Inicial', NULL, NULL),
(3, '4 años ', 'Pollitos', 'A', 25, 'Inicial', NULL, NULL),
(4, '4 años', 'Chanchitos', 'B', 15, 'Inicial', NULL, NULL),
(5, '5 años', 'Ovejitas', 'A', 17, 'Inicial', NULL, NULL),
(6, 'Primer Grado', 'Cielo', 'A', 12, 'Primaria', NULL, NULL),
(7, 'Primer Grado', 'Sabiduria', 'B', 20, 'Primaria', NULL, NULL),
(8, 'Segundo Grado', 'Creatividad', 'A', 25, 'Primaria', NULL, NULL),
(9, 'Tercer Grado', 'Alegría', 'A', 25, 'Primaria', NULL, NULL),
(10, 'Cuarto Grado', 'Esperanza', 'A', 25, 'Primaria', NULL, NULL),
(11, 'Quinto Grado', 'Brillantes', 'A', 25, 'Primaria', NULL, NULL),
(12, 'Sexto Grado', 'Innovadores', 'A', 25, 'Primaria', NULL, NULL),
(13, 'Primer Año', 'Liderazgo', 'A', 25, 'Secundaria', NULL, NULL),
(14, 'Primer Año', 'Sabios', 'B', 25, 'Secundaria', NULL, NULL),
(15, 'Segundo Año ', 'Conocimiento', 'A', 25, 'Secundaria', NULL, NULL),
(16, 'Tercer Año', 'Excelencia', 'A', 25, 'Secundaria', NULL, NULL),
(17, 'Cuarto Año', 'Resilencia', 'A', 25, 'Secundaria', NULL, NULL),
(18, 'Quinto Año', 'Libertad', 'A', 25, 'Secundaria', NULL, NULL),
(19, 'Quinto Año', 'Compromiso', 'B', 25, 'Secundaria', NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `grados_curso`
--

CREATE TABLE `grados_curso` (
  `id` int(11) NOT NULL,
  `id_curso` int(11) DEFAULT NULL,
  `id_grado` int(11) DEFAULT NULL,
  `id_empleado` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `grados_curso`
--

INSERT INTO `grados_curso` (`id`, `id_curso`, `id_grado`, `id_empleado`) VALUES
(1, 1, 11, 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `horario`
--

CREATE TABLE `horario` (
  `id` int(11) NOT NULL,
  `id_grado_curso` int(11) DEFAULT NULL,
  `hora` int(11) DEFAULT NULL CHECK (`hora` between 1 and 4),
  `dia` enum('Lunes','Martes','Miércoles','Jueves','Viernes') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `matricula`
--

CREATE TABLE `matricula` (
  `id` int(11) NOT NULL,
  `id_estudiante` int(11) DEFAULT NULL,
  `id_grado` int(11) DEFAULT NULL,
  `pago` decimal(10,2) DEFAULT NULL,
  `fecha` date DEFAULT NULL,
  `pension` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `matricula`
--

INSERT INTO `matricula` (`id`, `id_estudiante`, `id_grado`, `pago`, `fecha`, `pension`) VALUES
(1, 1, 11, 160.00, '2025-03-12', 198.00),
(2, 2, 11, 160.00, '2025-03-10', 198.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `notas`
--

CREATE TABLE `notas` (
  `id` int(11) NOT NULL,
  `id_estudiante` int(11) DEFAULT NULL,
  `id_grados_curso` int(11) DEFAULT NULL,
  `bimestre` enum('1','2','3','4') DEFAULT NULL,
  `PC1` decimal(5,2) DEFAULT NULL,
  `PC2` decimal(5,2) DEFAULT NULL,
  `PC3` decimal(5,2) DEFAULT NULL,
  `PC4` decimal(5,2) DEFAULT NULL,
  `EM1` decimal(5,2) DEFAULT NULL,
  `EM2` decimal(5,2) DEFAULT NULL,
  `EB` decimal(5,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `notas`
--

INSERT INTO `notas` (`id`, `id_estudiante`, `id_grados_curso`, `bimestre`, `PC1`, `PC2`, `PC3`, `PC4`, `EM1`, `EM2`, `EB`) VALUES
(1, 1, 1, '1', 15.00, 16.00, 0.00, 0.00, 0.00, 0.00, 0.00),
(2, 1, 1, '2', 20.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00),
(3, 1, 1, '3', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(4, 1, 1, '4', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(5, 2, 1, '1', 14.00, 17.00, 0.00, 0.00, 0.00, 0.00, 0.00),
(6, 2, 1, '2', 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00),
(7, 2, 1, '3', NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(8, 2, 1, '4', NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pension`
--

CREATE TABLE `pension` (
  `id` int(11) NOT NULL,
  `id_matricula` int(11) DEFAULT NULL,
  `monto` decimal(10,2) DEFAULT NULL,
  `fecha` date DEFAULT NULL,
  `mes` date DEFAULT NULL,
  `estado` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pension`
--

INSERT INTO `pension` (`id`, `id_matricula`, `monto`, `fecha`, `mes`, `estado`) VALUES
(1, 1, 198.00, NULL, '2025-04-30', 'Pendiente'),
(2, 1, 198.00, NULL, '2025-05-30', 'Pendiente'),
(3, 1, 198.00, NULL, '2025-06-30', 'Pendiente'),
(4, 1, 198.00, NULL, '2025-07-30', 'Pendiente'),
(5, 1, 198.00, NULL, '2025-08-30', 'Pendiente'),
(6, 1, 198.00, NULL, '2025-09-30', 'Pendiente'),
(7, 1, 198.00, NULL, '2025-10-30', 'Pendiente'),
(8, 1, 198.00, NULL, '2025-11-30', 'Pendiente'),
(9, 1, 198.00, NULL, '2025-12-15', 'Pendiente'),
(10, 2, 198.00, '2025-04-26', '2025-04-30', 'Pagado'),
(11, 2, 198.00, NULL, '2025-05-30', 'Pendiente'),
(12, 2, 198.00, NULL, '2025-06-30', 'Pendiente'),
(13, 2, 198.00, NULL, '2025-07-30', 'Pendiente'),
(14, 2, 198.00, NULL, '2025-08-30', 'Pendiente'),
(15, 2, 198.00, NULL, '2025-09-30', 'Pendiente'),
(16, 2, 198.00, NULL, '2025-10-30', 'Pendiente'),
(17, 2, 198.00, NULL, '2025-11-30', 'Pendiente'),
(18, 2, 198.00, NULL, '2025-12-15', 'Pendiente');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sueldo`
--

CREATE TABLE `sueldo` (
  `id` int(11) NOT NULL,
  `id_contrato` int(11) DEFAULT NULL,
  `monto` decimal(10,2) DEFAULT NULL,
  `fecha_programada` date DEFAULT NULL,
  `fecha_pagada` date DEFAULT NULL,
  `estado` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `sueldo`
--

INSERT INTO `sueldo` (`id`, `id_contrato`, `monto`, `fecha_programada`, `fecha_pagada`, `estado`) VALUES
(1, 1, 1200.00, '2025-04-15', NULL, 'pendiente'),
(2, 1, 1200.00, '2025-05-15', NULL, 'pendiente'),
(3, 1, 1200.00, '2025-06-15', NULL, 'pendiente'),
(4, 1, 1200.00, '2025-07-15', NULL, 'pendiente'),
(5, 1, 1200.00, '2025-08-15', NULL, 'pendiente'),
(6, 1, 1200.00, '2025-09-15', NULL, 'pendiente'),
(7, 1, 1200.00, '2025-10-15', NULL, 'pendiente'),
(8, 1, 1200.00, '2025-11-15', NULL, 'pendiente'),
(9, 1, 1200.00, '2025-12-15', NULL, 'pendiente'),
(10, 2, 900.00, '2025-04-15', NULL, 'pendiente'),
(11, 2, 900.00, '2025-05-15', NULL, 'pendiente'),
(12, 2, 900.00, '2025-06-15', NULL, 'pendiente'),
(13, 2, 900.00, '2025-07-15', NULL, 'pendiente'),
(14, 2, 900.00, '2025-08-15', NULL, 'pendiente'),
(15, 2, 900.00, '2025-09-15', NULL, 'pendiente'),
(16, 2, 900.00, '2025-10-15', NULL, 'pendiente'),
(17, 2, 900.00, '2025-11-15', NULL, 'pendiente'),
(18, 2, 900.00, '2025-12-15', NULL, 'pendiente');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `estado` enum('Activo','Inactivo') DEFAULT 'Activo',
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `cargo` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id`, `username`, `password`, `estado`, `fecha_creacion`, `cargo`) VALUES
(1, 'kimberlyhc', '$2b$10$kHkj26I6RGVmFdjJdtFgfOL1BzuztjtvnFo22zlCg1lS/o1ttPhyS', 'Activo', '2025-04-26 22:10:19', 'Administrador'),
(2, 'juancg', '$2b$10$yfj4Abjoe3MiO79b51E5Nub0cEcGthD53qafOK9/js4MCiX0cGdk.', 'Activo', '2025-04-26 22:25:47', 'Docente'),
(3, 'lucianabo', '$2b$10$7DHqxxgTBz0Gve3w9VfdiuMn90v3E5GAMk1SQCEQeqJo05U3mbC5i', 'Activo', '2025-04-26 22:31:45', 'Estudiante'),
(4, 'carloscp', '$2b$10$Hx9jVh0ePbaONpL8.voYZ.OGq35ZfEiyjLFl7qZByO6ONBElRql0m', 'Activo', '2025-04-26 23:09:56', 'Estudiante');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `apoderado`
--
ALTER TABLE `apoderado`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dni` (`dni`),
  ADD KEY `id_estudiante` (`id_estudiante`);

--
-- Indices de la tabla `asistencia`
--
ALTER TABLE `asistencia`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_estudiante` (`id_estudiante`);

--
-- Indices de la tabla `contrato`
--
ALTER TABLE `contrato`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_empleado` (`id_empleado`);

--
-- Indices de la tabla `cursos`
--
ALTER TABLE `cursos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `empleado`
--
ALTER TABLE `empleado`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dni` (`dni`);

--
-- Indices de la tabla `estudiante`
--
ALTER TABLE `estudiante`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codigo` (`codigo`),
  ADD UNIQUE KEY `dni` (`dni`);

--
-- Indices de la tabla `grados`
--
ALTER TABLE `grados`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `grados_curso`
--
ALTER TABLE `grados_curso`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_curso` (`id_curso`),
  ADD KEY `id_grado` (`id_grado`),
  ADD KEY `id_empleado` (`id_empleado`);

--
-- Indices de la tabla `horario`
--
ALTER TABLE `horario`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_grado_curso` (`id_grado_curso`);

--
-- Indices de la tabla `matricula`
--
ALTER TABLE `matricula`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_estudiante` (`id_estudiante`),
  ADD KEY `id_grado` (`id_grado`);

--
-- Indices de la tabla `notas`
--
ALTER TABLE `notas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_estudiante` (`id_estudiante`),
  ADD KEY `id_grados_curso` (`id_grados_curso`);

--
-- Indices de la tabla `pension`
--
ALTER TABLE `pension`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_matricula` (`id_matricula`);

--
-- Indices de la tabla `sueldo`
--
ALTER TABLE `sueldo`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_contrato` (`id_contrato`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `apoderado`
--
ALTER TABLE `apoderado`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `asistencia`
--
ALTER TABLE `asistencia`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `contrato`
--
ALTER TABLE `contrato`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `cursos`
--
ALTER TABLE `cursos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT de la tabla `empleado`
--
ALTER TABLE `empleado`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `estudiante`
--
ALTER TABLE `estudiante`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `grados`
--
ALTER TABLE `grados`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de la tabla `grados_curso`
--
ALTER TABLE `grados_curso`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `horario`
--
ALTER TABLE `horario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `matricula`
--
ALTER TABLE `matricula`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `notas`
--
ALTER TABLE `notas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `pension`
--
ALTER TABLE `pension`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT de la tabla `sueldo`
--
ALTER TABLE `sueldo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `apoderado`
--
ALTER TABLE `apoderado`
  ADD CONSTRAINT `apoderado_ibfk_1` FOREIGN KEY (`id_estudiante`) REFERENCES `estudiante` (`id`);

--
-- Filtros para la tabla `asistencia`
--
ALTER TABLE `asistencia`
  ADD CONSTRAINT `asistencia_ibfk_1` FOREIGN KEY (`id_estudiante`) REFERENCES `estudiante` (`id`);

--
-- Filtros para la tabla `contrato`
--
ALTER TABLE `contrato`
  ADD CONSTRAINT `contrato_ibfk_1` FOREIGN KEY (`id_empleado`) REFERENCES `empleado` (`id`);

--
-- Filtros para la tabla `grados_curso`
--
ALTER TABLE `grados_curso`
  ADD CONSTRAINT `grados_curso_ibfk_1` FOREIGN KEY (`id_curso`) REFERENCES `cursos` (`id`),
  ADD CONSTRAINT `grados_curso_ibfk_2` FOREIGN KEY (`id_grado`) REFERENCES `grados` (`id`),
  ADD CONSTRAINT `grados_curso_ibfk_3` FOREIGN KEY (`id_empleado`) REFERENCES `empleado` (`id`);

--
-- Filtros para la tabla `horario`
--
ALTER TABLE `horario`
  ADD CONSTRAINT `horario_ibfk_1` FOREIGN KEY (`id_grado_curso`) REFERENCES `grados_curso` (`id`);

--
-- Filtros para la tabla `matricula`
--
ALTER TABLE `matricula`
  ADD CONSTRAINT `matricula_ibfk_1` FOREIGN KEY (`id_estudiante`) REFERENCES `estudiante` (`id`),
  ADD CONSTRAINT `matricula_ibfk_2` FOREIGN KEY (`id_grado`) REFERENCES `grados` (`id`);

--
-- Filtros para la tabla `notas`
--
ALTER TABLE `notas`
  ADD CONSTRAINT `notas_ibfk_1` FOREIGN KEY (`id_estudiante`) REFERENCES `estudiante` (`id`),
  ADD CONSTRAINT `notas_ibfk_2` FOREIGN KEY (`id_grados_curso`) REFERENCES `grados_curso` (`id`);

--
-- Filtros para la tabla `pension`
--
ALTER TABLE `pension`
  ADD CONSTRAINT `pension_ibfk_1` FOREIGN KEY (`id_matricula`) REFERENCES `matricula` (`id`);

--
-- Filtros para la tabla `sueldo`
--
ALTER TABLE `sueldo`
  ADD CONSTRAINT `sueldo_ibfk_1` FOREIGN KEY (`id_contrato`) REFERENCES `contrato` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
