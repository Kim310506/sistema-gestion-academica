import { _getStartAndCountOfVisiblePoints } from 'chart.js/helpers'
import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

const Widgets = React.lazy(() => import('./views/widgets/Widgets'))

// Colegio
const Grados = React.lazy(() => import('./views/institucional/Grados'))
const Estudiantes = React.lazy(() => import('./views/datos/Lista-estudiantes'))
const RegistroEstudiantes = React.lazy(() => import('./views/datos/Registrar-estudiantes'))
const ApoderadoDetalle = React.lazy(() => import('./components/detalle/ApoderadoDetalle'))
const Empleados = React.lazy(() => import('./views/datos/Lista-empleados'))
const ContratoDetalle = React.lazy(() => import('./components/detalle/ContratoDetalle'))
const Login = React.lazy(() => import('./views/pages/login/Login'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/widgets', name: 'Widgets', element: Widgets },
  { path: '/institucional/grados', name: 'Grados', element: Grados},
  { path: '/datos/lista_estudiantes', name: 'Estudiantes', element:Estudiantes},
  { path: '/datos/registrar_estudiantes', name: 'Registrar Estudiantes', element:RegistroEstudiantes},
  { path: '/datos/apoderado/:id', name: 'Apoderados',element:ApoderadoDetalle},
  { path: '/datos/lista_empleados', name: 'Empleados', element:Empleados},
  { path: '/datos/contrato/:id', name: 'Contratos',element:ContratoDetalle},
  { path: '/login', name: 'Login',element:Login},


]

export default routes
