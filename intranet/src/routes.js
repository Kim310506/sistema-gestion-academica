import { _getStartAndCountOfVisiblePoints } from 'chart.js/helpers'
import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

const Widgets = React.lazy(() => import('./views/widgets/Widgets'))

// Colegio
const Grados = React.lazy(() => import('./views/institucional/Grados'))
const Cursos = React.lazy(() => import('./views/institucional/Cursos'))
const Estudiantes = React.lazy(() => import('./views/datos/Lista-estudiantes'))
const RegistroEstudiantes = React.lazy(() => import('./views/datos/Matricula'))
const RenovacionEstudiantes = React.lazy(() => import('./views/pagos/Renovar-matricula'))
const ApoderadoDetalle = React.lazy(() => import('./components/detalle/ApoderadoDetalle'))
const Empleados = React.lazy(() => import('./views/datos/Lista-empleados'))
const ContratoDetalle = React.lazy(() => import('./components/detalle/ContratoDetalle'))
const Login = React.lazy(() => import('./views/pages/login/Login'))
const RegistroEmpleados = React.lazy(() => import('./views/datos/Registrar-empleados'))
const Pension = React.lazy(() => import('./views/pagos/Pension'))
const Nota = React.lazy(() => import('./views/calificaciones/Notas'))
const Horario = React.lazy(() => import('./views/institucional/Horarios'))
const Noticia = React.lazy(() => import('./views/social/Noticias'))
const Asistencia = React.lazy(() => import('./views/calificaciones/Asistencias'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/widgets', name: 'Widgets', element: Widgets },
  { path: '/institucional/grados', name: 'Grados', element: Grados},
  { path: '/institucional/cursos', name: 'Cursos', element: Cursos},
  { path: '/datos/lista_estudiantes', name: 'Estudiantes', element:Estudiantes},
  { path: '/datos/matricula', name: 'Matrícula', element:RegistroEstudiantes},
  { path: '/pagos/renovar_matricula', name: 'Renovación Matrícula', element:RenovacionEstudiantes},
  { path: '/datos/apoderado/:id', name: 'Apoderados',element:ApoderadoDetalle},
  { path: '/datos/lista_empleados', name: 'Empleados', element:Empleados},
  { path: '/datos/contrato/:id', name: 'Contratos',element:ContratoDetalle},
  { path: '/login', name: 'Login',element:Login},
  { path: '/datos/registrar_empleados', name: 'Registro Empleados', element:RegistroEmpleados},
  { path: '/pagos/pension', name: 'Pensión', element:Pension},
  { path: '/calificaciones/notas', name: 'Notas', element:Nota},
  { path: '/institucional/horarios', name: 'Horarios', element:Horario},
  { path: '/social/noticias', name: 'Noticias', element:Noticia},
  { path: '/calificaciones/asistencias', name: 'Asistencia', element:Asistencia},
]

export default routes
