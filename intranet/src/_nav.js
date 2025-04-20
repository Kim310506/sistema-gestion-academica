import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCalculator,
  cilChartPie,
  cilCursor,
  cilDescription,
  cilDrop,
  cilExternalLink,
  cilNotes,
  cilPencil,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/Dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    component: CNavTitle,
    name: 'Social',
  },
  {
    component: CNavItem,
    name: 'Noticias',
    to: '/social/noticias',
    icon: <CIcon icon={cilDrop} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Agenda Escolar',
    to: '/social/agenda',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavTitle,
    name: 'Datos Personales',
  },
  {
    component: CNavGroup,
    name: 'Estudiantes',
    to: '/datos/lista_estudiantes',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Lista de Estudiantes',
        to: '/datos/lista_estudiantes',
      },
      {
        component: CNavItem,
        name: 'Registrar',
        to: '/datos/registrar_estudiantes',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Empleados',
    to: '/datos/empleados',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Lista de Empleados',
        to: '/datos/lista_empleados',
      },
      {
        component: CNavItem,
        name: 'Registrar',
        to: '/datos/registrar-empleados',
      },
    ],
  },
  {
    component: CNavTitle,
    name: 'Pagos',
  },
  {
    component: CNavItem,
    name: 'Matrícula',
    to: '/pagos/matricula',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Pensión',
    to: '/pagos/pension',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavTitle,
    name: 'Calificaciones',
  },
  {
    component: CNavItem,
    name: 'Notas',
    to: '/calificaciones/notas',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Asistencias',
    to: '/calificaciones/asistencias',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavTitle,
    name: 'Institucional',
  },
  {
    component: CNavItem,
    name: 'Horarios',
    to: '/institucional/horarios',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Grados',
    to: '/institucional/grados',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Cursos',
    to: '/institucional/cursos',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
]

export default _nav
