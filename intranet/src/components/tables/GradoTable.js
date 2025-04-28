import React, { useEffect, useState } from "react";
import CIcon from '@coreui/icons-react';
import { cilPen, cilTrash } from '@coreui/icons'; 
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CFormInput,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CForm,
  CFormLabel,
  CFormSelect,
} from "@coreui/react";

export default function GradoTable({ onSelectGrado }) {
  const [grados, setGrados] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [cursos, setCursos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [docentes, setDocentes] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalCursoVisible, setModalCursoVisible] = useState(false); // Modal para cursos
  const [todosLosCursos, setTodosLosCursos] = useState([]);
  const [gradoParaCurso, setGradoParaCurso] = useState(null);

  const [nuevoGrado, setNuevoGrado] = useState({
    grado: "",
    aula: "",
    seccion: "",
    vacantes_restantes: "",
    nivel: "",
  });
const [nuevoCurso, setNuevoCurso] = useState({
  cursoId: "",
  docenteId: "",
  grado:"",
});

  // Cargar cursos y docentes desde la API
  useEffect(() => {
    fetch('http://localhost:3001/api/cursos')
      .then((res) => res.json())
      .then((data) => setTodosLosCursos(data))
      .catch((err) => console.error("Error al cargar cursos:", err));
  

      fetch('http://localhost:3001/api/empleados')
      .then(res => res.json())
      .then(data => {
        const soloDocentes = data.filter(emp => emp.cargo === 'Docente');
        setDocentes(soloDocentes);
      })
      .catch(err => console.error('Error al cargar docentes:', err));
    
  }, []);
  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value.toLowerCase());
  };
  const RowActions = ({ onEdit, onDelete }) => {
    return (
      <div>
        <CButton color="warning" size="sm" className="me-2"onClick={onEdit}>
        <CIcon icon={cilPen} />
        </CButton>
        <CButton color="danger" size="sm" className="me-2" onClick={onDelete}>
          <CIcon icon={cilTrash} />
        </CButton>
      </div>
    );
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevoGrado((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

   // Función para agregar un nuevo grado
   const agregarNuevoGrado = () => {
    if (!nuevoGrado.grado || !nuevoGrado.aula || !nuevoGrado.seccion || !nuevoGrado.vacantes_restantes || !nuevoGrado.nivel) {
      alert("Por favor, complete todos los campos.");
      return;
    }

    fetch("http://localhost:3001/api/grados", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoGrado),
    })
      .then((res) => res.json())
      .then((data) => {
        setGrados([...grados, data]);
        setModalVisible(false);
        setNuevoGrado({
          grado: "",
          aula: "",
          seccion: "",
          vacantes_restantes: "",
          nivel: "",
        });
      })
      .catch((err) => console.error("Error al añadir grado:", err));
  };
  const handleCursoChange = (e) => {
    const { name, value } = e.target;
    setNuevoCurso((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
  // Función para agregar un curso al grado
  const agregarCursoAGrado = () => {
    if (!nuevoCurso.cursoId || !nuevoCurso.docenteId) {
      alert("Por favor, complete todos los campos.");
      return;
    }

    // Aquí realizarás la llamada para agregar el curso
    fetch(`http://localhost:3001/api/grados/${gradoParaCurso}/curso`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...nuevoCurso,
        grado: gradoParaCurso, // Aquí incluyes el ID del grado
      }),
      
    })
      .then((res) => res.json())
      .then(() => {
        // Actualizamos la lista de cursos
        fetchCursos();
        setModalCursoVisible(false);
        setNuevoCurso({ curso: "", docenteId: "" });
      })
      .catch((err) => console.error("Error al agregar curso:", err));
  };

  // Función para cargar los cursos de un grado
  const fetchCursos = () => {
    if (selectedId) {
      fetch(`http://localhost:3001/api/grados/${selectedId}/cursos`)
        .then((res) => res.json())
        .then((data) => setCursos(data))
        .catch((err) => console.error("Error al cargar cursos:", err));
    }
  };

  // Filtro de grados por búsqueda
  const gradosFiltrados = grados.filter((grado) =>
    `${grado.grado} ${grado.aula} ${grado.nivel}`.toLowerCase().includes(busqueda)
  );

  // Cargar grados al inicio
  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => res.json())
      .then((data) => setGrados(data))
      .catch((err) => console.error("Error al cargar grados:", err));
  }, []);
  return (
    <CCol xs={12}>
      <div className="d-flex flex-wrap">
        {/* Tabla de Grados */}
        <CCard className="mb-4 me-3" style={{ flex: "1 1 60%" }}>
          <CCardHeader>
            <strong>GESTIÓN DE GRADOS</strong>
          </CCardHeader>
          <CCardBody>
            <div className="d-flex justify-content-between mb-3">
              <CFormInput
                type="text"
                placeholder="Ingresar datos a buscar"
                className="me-2"
                style={{ maxWidth: "300px" }}
                value={busqueda}
                onChange={handleBusquedaChange}
              />
              <CButton color="primary" onClick={() => setModalVisible(true)}>
                + Nuevo Registro
              </CButton>
            </div>

            <CTable hover responsive bordered align="middle">
              <CTableHead color="success">
                <CTableRow>
                  <CTableHeaderCell>ID</CTableHeaderCell>
                  <CTableHeaderCell>Grado</CTableHeaderCell>
                  <CTableHeaderCell>Aula</CTableHeaderCell>
                  <CTableHeaderCell>Sección</CTableHeaderCell>
                  <CTableHeaderCell>Vacantes</CTableHeaderCell>
                  <CTableHeaderCell>Nivel</CTableHeaderCell>
                  <CTableHeaderCell>Acción</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {gradosFiltrados.map((grado) => (
                  <CTableRow
                    key={grado.id}
                    className={selectedId === grado.id ? "table-primary" : ""}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedId(grado.id);
                      onSelectGrado(grado);
                      fetch(`http://localhost:3001/api/grados/${grado.id}/cursos`)
                        .then((res) => res.json())
                        .then((data) => setCursos(data))
                        .catch((err) =>
                          console.error("Error al cargar cursos:", err)
                        );
                    }}
                  >
                    <CTableDataCell>{grado.id}</CTableDataCell>
                    <CTableDataCell>{grado.grado}</CTableDataCell>
                    <CTableDataCell>{grado.aula}</CTableDataCell>
                    <CTableDataCell>{grado.seccion}</CTableDataCell>
                    <CTableDataCell>{grado.vacantes_restantes}</CTableDataCell>
                    <CTableDataCell>{grado.nivel}</CTableDataCell>
                    <CTableDataCell>
                      <div className="d-flex align-items-center">
                        <RowActions 
                          onEdit={() => handleEdit(grado.id)} 
                          onDelete={() => handleDelete(grado.id)} 
                        />
                        <CButton
                          color="success"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation(); // Evita que se dispare el onClick del row
                            setGradoParaCurso(grado.id); // Guarda el ID del grado seleccionado
                            setModalCursoVisible(true);  // Muestra el modal para añadir curso
                          }}
                          className="ms-2"  // Un pequeño margen a la izquierda
                        >
                          + 
                        </CButton>
                      </div>
                    </CTableDataCell>

                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
            <p className="mt-2 text-body-secondary small">
              Registros del (1 al {grados.length}) total de {grados.length} registros
            </p>
          </CCardBody>
        </CCard>

        {/* Tabla de Cursos */}
        <CCard className="mb-4" style={{ flex: "1 1 35%" }}>
          <CCardHeader>
            <strong>CURSOS ASIGNADOS</strong>
          </CCardHeader>
          <CCardBody>

            <CTable striped bordered responsive>
              <CTableHead color="info">
                <CTableRow>
                  <CTableHeaderCell>Curso</CTableHeaderCell>
                  <CTableHeaderCell>Docente</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {cursos.length > 0 ? (
                  cursos.map((item, index) => (
                    <CTableRow key={index}>
                      <CTableDataCell>{item.curso}</CTableDataCell>
                      <CTableDataCell>{item.docente}</CTableDataCell>
                    </CTableRow>
                  ))
                ) : (
                  <CTableRow>
                    <CTableDataCell colSpan="2" className="text-center text-muted">
                      No hay cursos asignados
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
        <CModal visible={modalCursoVisible} onClose={() => setModalCursoVisible(false)}>
      <CModalHeader>
        <CModalTitle>Agregar Curso al Grado</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CForm>
          <CFormLabel>Curso</CFormLabel>
          <CFormSelect
      name="cursoId"
      value={nuevoCurso.cursoId || ''}
      onChange={handleCursoChange}
    >
      <option value="">Seleccione curso</option>
      {todosLosCursos.map((curso) => (
        <option key={curso.id} value={curso.id}>
          {curso.nombre}
        </option>
      ))}
    </CFormSelect>


      <CFormLabel className="mt-2">Docente</CFormLabel>
      <CFormSelect
        name="docenteId"  // Este es el campo para el docente
        value={nuevoCurso.docenteId || ''}  // Asegúrate de que el valor sea el ID del docente
        onChange={handleCursoChange}  // Usa el mismo manejador de cambios para ambos campos
      >
        <option value="">Seleccione docente</option>
        {docentes.map((docente) => (
          <option key={docente.id} value={docente.id}>
            {docente.nombres} {docente.apellidos}
          </option>
        ))}
      </CFormSelect>
    </CForm>
  </CModalBody>
  <CModalFooter>
    <CButton color="secondary" onClick={() => setModalCursoVisible(false)}>
      Cancelar
    </CButton>
    <CButton color="primary" onClick={agregarCursoAGrado}>
      Guardar
    </CButton>
  </CModalFooter>
</CModal>

      </div>

      {/* Modal para nuevo grado */}
      <CModal visible={modalVisible} onClose={() => setModalVisible(false)}>
        <CModalHeader>
          <CModalTitle>Agregar Nuevo Grado</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CFormLabel>Grado</CFormLabel>
            <CFormInput
              name="grado"
              value={nuevoGrado.grado}
              onChange={handleInputChange}
            />
            <CFormLabel className="mt-2">Aula</CFormLabel>
            <CFormInput
              name="aula"
              value={nuevoGrado.aula}
              onChange={handleInputChange}
            />
            <CFormLabel className="mt-2">Sección</CFormLabel>
            <CFormInput
              name="seccion"
              value={nuevoGrado.seccion}
              onChange={handleInputChange}
            />
            <CFormLabel className="mt-2">Vacantes</CFormLabel>
            <CFormInput
              name="vacantes_restantes"
              type="number"
              value={nuevoGrado.vacantes_restantes}
              onChange={handleInputChange}
            />
            <CFormLabel className="mt-2">Nivel</CFormLabel>
            <CFormSelect
              name="nivel"
              value={nuevoGrado.nivel}
              onChange={handleInputChange}
            >
              <option value="">Seleccione nivel</option>
              <option value="Inicial">Inicial</option>
              <option value="Primaria">Primaria</option>
              <option value="Secundaria">Secundaria</option>
            </CFormSelect>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setModalVisible(false)}>
            Cancelar
          </CButton>
          <CButton color="primary" onClick={agregarNuevoGrado}>
            Guardar
          </CButton>
        </CModalFooter>
      </CModal>
    </CCol>
  );
}
