import React, { useState, useEffect } from "react";
import { CIcon } from '@coreui/icons-react';
import { cilSave, cilPencil } from '@coreui/icons';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CFormInput,
  CFormSelect,
} from "@coreui/react";

export default function AsistenciasCursos() {
  const [grados, setGrados] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [gradoSeleccionado, setGradoSeleccionado] = useState(null);
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);
  const [asistencias, setAsistencias] = useState([]);
  const [isEditing, setIsEditing] = useState(false); // Estado para habilitar/deshabilitar la edición
  const [bimestreSeleccionado, setBimestreSeleccionado] = useState("1"); // Estado para el bimestre
const [fecha, setFecha] = useState(() => {
  const hoy = new Date();
  return hoy.toISOString().split("T")[0];
});

  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => res.json())
      .then((data) => setGrados(data))
      .catch((err) => console.error("Error al obtener grados:", err));
  }, []);

  const fetchCursos = (idGrado) => {
    if (idGrado) {
      fetch(`http://localhost:3001/api/grados/${idGrado}/cursos`)
        .then((res) => res.json())
        .then((data) => setCursos(data))
        .catch((err) => console.error("Error al cargar cursos:", err));
    }
  };

 const obtenerAsistencias = (idGrado, idCurso, bimestre, fechaSeleccionada) => {
  const idGradoCurso = idCurso;

  if (idGrado && idCurso && fechaSeleccionada) {
    console.log("Usando fecha para consulta:", fechaSeleccionada); // Para depuración
    fetch(`http://localhost:3001/api/asistencias?fecha=${fechaSeleccionada}&id_grado_curso=${idGradoCurso}`)
      .then((res) => res.json())
      .then((data) => {
        const asistenciasClonadas = data.map((asistencia) => ({
          ...asistencia,
          estado: asistencia.estado ?? "",
          estudiante: asistencia.nombres,
        }));
        setAsistencias(asistenciasClonadas);
      })
      .catch((err) => console.error("Error al obtener asistencias:", err));
  }
};


  const handleGradoChange = (event) => {
    const idGrado = event.target.value;
    setGradoSeleccionado(idGrado);
    setCursoSeleccionado(null);
    setAsistencias([]);
    fetchCursos(idGrado);
  };

  const handleCursoChange = (event) => {
    const idCurso = event.target.value;
    setCursoSeleccionado(idCurso);
    obtenerAsistencias(gradoSeleccionado, idCurso, bimestreSeleccionado);
  };

  const handleBimestreChange = (event) => {
    const bimestre = event.target.value;
    setBimestreSeleccionado(bimestre);
    if (gradoSeleccionado && cursoSeleccionado) {
      obtenerAsistencias(gradoSeleccionado, cursoSeleccionado, bimestre);
    }
  };

  const handleAsistenciaChange = (id, valor) => {
    const updatedAsistencias = asistencias.map((asistencia) => {
      if (asistencia.id === id) {
        return {
          ...asistencia,
          estado: valor, // Actualizamos el estado de la asistencia
        };
      }
      return asistencia;
    });

    setAsistencias(updatedAsistencias); // Actualizamos el estado con la nueva lista de asistencias
  };

  const handleEditClick = () => {
    if (isEditing) {
      // Enviar todas las asistencias modificadas a la API
      asistencias.forEach((asistencia) => {
        actualizarAsistencia(asistencia.id, asistencia);
      });
    }
    setIsEditing(!isEditing); // Cambiar el estado de edición
  };

  const actualizarAsistencia = (id, asistenciaActualizada) => {
    const url = `http://localhost:3001/api/asistencias/${id}`; // Asegúrate de que esta URL sea válida

    fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(asistenciaActualizada),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Asistencia actualizada:", data); // Verificar la respuesta
      })
      .catch((err) => console.error("Error al actualizar la asistencia:", err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
      <div style={{ marginBottom: "20px", backgroundColor: "#fff", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)" }}>
        <label htmlFor="gradoSelect" style={{ fontWeight: "bold" }}>Seleccione un Grado:</label>
        <select
          id="gradoSelect"
          value={gradoSeleccionado || ""}
          onChange={handleGradoChange}
          style={{ marginLeft: "10px", padding: "10px", fontSize: "14px", borderRadius: "5px", border: "1px solid #ddd" }}
        >
          <option value="">Seleccione...</option>
          {grados.map((grado) => (
            <option key={grado.id} value={grado.id}>
              {grado.grado}
            </option>
          ))}
        </select>

        {gradoSeleccionado && (
          <>
            <label htmlFor="cursoSelect" style={{ marginLeft: "20px", fontWeight: "bold" }}>
              Seleccione un Curso:
            </label>
            <select
              id="cursoSelect"
              value={cursoSeleccionado || ""}
              onChange={handleCursoChange}
              style={{ marginLeft: "10px", padding: "10px", fontSize: "14px", borderRadius: "5px", border: "1px solid #ddd" }}
            >
              <option value="">Seleccione...</option>
              {cursos.map((curso) => (
                <option key={curso.id_curso} value={curso.id_curso}>
                  {curso.curso}
                </option>
              ))}
            </select>
          </>
        )}
        {cursoSeleccionado && (
  <>
    <label htmlFor="fechaInput" style={{ marginLeft: "20px", fontWeight: "bold" }}>
      Fecha:
    </label>
    <input
  type="date"
  id="fechaInput"
  value={fecha}
  onChange={(e) => {
    const nuevaFecha = e.target.value;
    setFecha(nuevaFecha);
    obtenerAsistencias(gradoSeleccionado, cursoSeleccionado, bimestreSeleccionado, nuevaFecha);
  }}
  style={{ marginLeft: "10px", padding: "10px", fontSize: "14px", borderRadius: "5px", border: "1px solid #ddd" }}
/>
  </>
)}
BOTON PARA CREAR ASISTENCIA
      </div>


        <div>
          <CButton
            color="primary"
            onClick={handleEditClick}
            style={{
              marginBottom: "10px",
              fontSize: "16px",
              padding: "10px 20px",
              borderRadius: "5px",
              transition: "all 0.3s",
            }}
            className={isEditing ? "btn-success" : "btn-warning"}
          >
            <CIcon icon={isEditing ? cilSave : cilPencil} style={{ marginRight: "8px" }} />
            {isEditing ? "Guardar" : "Editar"}
          </CButton>

          <h5 style={{ fontWeight: "bold", marginBottom: "15px" }}>Asistencia por Curso {bimestreSeleccionado}</h5>
          <CTable bordered hover responsive>
            <CTableHead color="success">
              <CTableRow>
                <CTableHeaderCell>Estudiante</CTableHeaderCell>
                <CTableHeaderCell>Estado</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {asistencias.length > 0 ? (
                asistencias.map((asistencia) => (
                  <CTableRow key={`${asistencia.id}-${asistencia.estudiante}`}>
                    <CTableDataCell>{asistencia.estudiante}</CTableDataCell>
                    <CTableDataCell>
                      {isEditing ? (
                        <select
                          value={asistencia.estado}
                          onChange={(e) => handleAsistenciaChange(asistencia.id, e.target.value)}
                        >
                          <option value="presente">Presente</option>
                          <option value="ausente">Ausente</option>
                        </select>
                      ) : (
                        asistencia.estado
                      )}
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan="2">No hay datos de asistencia disponibles.</CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
        </div>
    </div>
  );
}
