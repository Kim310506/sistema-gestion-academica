import React, { useEffect, useState } from "react";
import {
  CCard,
  CCardBody,
  CCardHeader,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CForm,
  CFormLabel,
  CFormInput,
} from "@coreui/react";

export default function CursoTable() {
  const [cursos, setCursos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [nuevoCurso, setNuevoCurso] = useState({
    nombre: "",
  });

  useEffect(() => {
    fetch("http://localhost:3001/api/cursos")
      .then((res) => res.json())
      .then((data) => setCursos(data))
      .catch((err) => console.error("Error al cargar cursos:", err));
  }, []);

  // Manejador para abrir y cerrar el modal
  const toggleModal = () => setShowModal(!showModal);

  // Manejador para capturar cambios en el formulario
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevoCurso({
      ...nuevoCurso,
      [name]: value,
    });
  };

  const handleSubmit = () => {
    fetch("http://localhost:3001/api/cursos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevoCurso),
    })
      .then((res) => res.json())
      .then((data) => {
        // Vuelve a traer todos los cursos actualizados
        return fetch("http://localhost:3001/api/cursos");
      })
      .then((res) => res.json())
      .then((updatedCursos) => {
        setCursos(updatedCursos);          // Actualiza la lista
        setShowModal(false);               // Cierra el modal
        setNuevoCurso({ nombre: "" });     // Limpia el formulario
      })
      .catch((err) => console.error("Error al crear curso:", err));
  };
  

  return (
    <div className="mt-4">
      <CCard>
        <CCardHeader>
          <strong>LISTA DE CURSOS</strong>
        </CCardHeader>
        <CCardBody>
          <CButton color="primary" onClick={toggleModal} className="mb-3">
            Crear Curso
          </CButton>
          <CTable hover responsive bordered align="middle">
            <CTableHead color="success">
              <CTableRow>
                <CTableHeaderCell scope="col">ID</CTableHeaderCell>
                <CTableHeaderCell scope="col">Curso</CTableHeaderCell>
                <CTableHeaderCell scope="col">Acción</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {cursos.length > 0 ? (
                cursos.map((curso) => (
                  <CTableRow key={curso.id}>
                    <CTableDataCell>{curso.id}</CTableDataCell>
                    <CTableDataCell>{curso.nombre}</CTableDataCell>
                    <CTableDataCell>
                      <button className="btn btn-sm btn-outline-primary">Editar</button>
                    </CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan={4} className="text-center text-body-secondary">
                    Ningún dato disponible en esta tabla
                  </CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
        </CCardBody>
      </CCard>

      {/* Modal para agregar un nuevo curso */}
      <CModal
  visible={showModal}
  onClose={() => setShowModal(false)}
>

        <CModalHeader>
          <strong>Crear Nuevo Curso</strong>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <CFormLabel htmlFor="cursoNombre">Nombre del curso</CFormLabel>
            <CFormInput
              id="cursoNombre"
              name="nombre"
              value={nuevoCurso.nombre}
              onChange={handleInputChange}
              placeholder="Ingrese el nombre del curso"
            />
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={toggleModal}>
            Cancelar
          </CButton>
          <CButton color="primary" onClick={handleSubmit}>
            Crear Curso
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
}
