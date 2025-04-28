import * as XLSX from 'xlsx';
import React, { useEffect, useState } from "react";
import CIcon from '@coreui/icons-react';
import { cilPen, cilTrash } from '@coreui/icons'; // Importa los iconos de CoreUI
import { useNavigate } from "react-router-dom";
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
  CFormInput,
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CForm,
} from "@coreui/react";

export default function EstudianteTable({ onSelectEstudiante }) {
  const [estudiantes, setEstudiantes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [estudianteEdit, setEstudianteEdit] = useState(null);

  const convertirFecha = (fecha) => {
    const partes = fecha.split('/');
    if (partes.length === 3) {
      const [dia, mes, anio] = partes;
      return `${anio}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
    }
    return fecha; // Si ya está en formato correcto
  };

  const navegar = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3001/api/estudiantes")
      .then((res) => res.json())
      .then((data) => setEstudiantes(data))
      .catch((err) => console.error("Error al cargar estudiantes:", err));
  }, []);

  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value.toLowerCase());
  };

  const estudiantesFiltrados = estudiantes.filter((est) =>
    `${est.nombres} ${est.apellidos} ${est.dni} ${est.codigo} ${est.estado} `.toLowerCase().includes(busqueda)
  );

  const handleOpenModal = (estudiante) => {
    const estudianteConvertido = {
      ...estudiante,
      fec_nacimiento: convertirFecha(estudiante.fec_nacimiento),
    };
    setEstudianteEdit(estudianteConvertido);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEstudianteEdit(null);
  };

  const handleGuardarCambios = () => {
    fetch(`http://localhost:3001/api/estudiantes/${estudianteEdit.id}`, {
      method: "PUT", // O "PATCH" dependiendo de tus necesidades
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(estudianteEdit),
    })
      .then((res) => {
        if (!res.ok) {
          return res.text().then((text) => {
            throw new Error(text);
          });
        }
        return res.json();
      })
      .then(() => {
        setEstudiantes((prevEstudiantes) =>
          prevEstudiantes.map((estudiante) =>
            estudiante.id === estudianteEdit.id ? estudianteEdit : estudiante
          )
        );
        setShowModal(false);
        setEstudianteEdit(null);
      })
      .catch((err) => {
        console.error("Error al guardar los cambios:", err);
      });
  };
  const handleEliminar = (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este estudiante?")) {
      fetch(`http://localhost:3001/api/estudiantes/${id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (!res.ok) throw new Error("Error al eliminar el estudiante");
          // Elimina el estudiante del estado local
          setEstudiantes((prevEstudiantes) =>
            prevEstudiantes.filter((est) => est.id !== id)
          );
        })
        .catch((err) => {
          console.error(err);
          alert("No se pudo eliminar el estudiante");
        });
    }
  };
  const handleExportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(estudiantesFiltrados);  // Usamos los estudiantes filtrados
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Estudiantes");
    XLSX.writeFile(wb, "lista_estudiantes.xlsx");
  };



  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>GESTIÓN DE ESTUDIANTES</strong>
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
          <CButton color="success" onClick={handleExportToExcel}>
            Exportar a Excel
          </CButton>
          </div>

          <CTable hover responsive bordered align="middle">
            <CTableHead color="success">
              <CTableRow>
                <CTableHeaderCell scope="col" style={{ display: "none" }}>ID</CTableHeaderCell>
                <CTableHeaderCell scope="col">Código</CTableHeaderCell>
                <CTableHeaderCell scope="col">Nombres</CTableHeaderCell>
                <CTableHeaderCell scope="col">Apellidos</CTableHeaderCell>
                <CTableHeaderCell scope="col">Fecha de nacimiento</CTableHeaderCell>
                <CTableHeaderCell scope="col">DNI</CTableHeaderCell>
                <CTableHeaderCell scope="col">Género</CTableHeaderCell>
                <CTableHeaderCell scope="col">Dirección</CTableHeaderCell>
                <CTableHeaderCell scope="col">Teléfono</CTableHeaderCell>
                <CTableHeaderCell scope="col">Correo electrónico</CTableHeaderCell>
                <CTableHeaderCell scope="col">Estado</CTableHeaderCell>
                <CTableHeaderCell scope="col">Acciones</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {estudiantesFiltrados.map((estudiante) => (
                <CTableRow
                  key={estudiante.id}
                  className={selectedId === estudiante.id ? "table-primary" : ""}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setSelectedId(estudiante.id);
                    onSelectEstudiante(estudiante);
                    navegar(`/datos/apoderado/${estudiante.id}`);
                  }}
                >
                  <CTableDataCell style={{ display: "none" }}>{estudiante.id}</CTableDataCell>
                  <CTableDataCell>{estudiante.codigo}</CTableDataCell>
                  <CTableDataCell>{estudiante.nombres}</CTableDataCell>
                  <CTableDataCell>{estudiante.apellidos}</CTableDataCell>
                  <CTableDataCell>{estudiante.fec_nacimiento}</CTableDataCell>
                  <CTableDataCell>{estudiante.dni}</CTableDataCell>
                  <CTableDataCell>
                    {estudiante.sexo === "F" ? "Femenino" : estudiante.sexo === "M" ? "Masculino" : estudiante.sexo}
                  </CTableDataCell>
                  <CTableDataCell>{estudiante.direccion}</CTableDataCell>
                  <CTableDataCell>{estudiante.telefono}</CTableDataCell>
                  <CTableDataCell>{estudiante.email}</CTableDataCell>
                  <CTableDataCell>{estudiante.estado}</CTableDataCell>
                  <CTableDataCell>
                      <div className="d-flex align-items-center"> {/* Usamos d-flex para poner los botones en línea */}
                        <CButton
                          color="warning"
                          size="sm"
                          className="ms-2"
                          onClick={(e) => {
                            e.stopPropagation(); // Evita que se active el clic de fila
                            handleOpenModal(estudiante);
                          }}
                        >
                          <CIcon icon={cilPen} /> {/* Icono de lápiz */}
                        </CButton>
                        
                        <CButton
                          color="danger"
                          size="sm"
                          className="ms-2"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEliminar(estudiante.id);
                          }}
                        >
                          <CIcon icon={cilTrash} /> {/* Icono de papelera */}
                        </CButton>
                      </div>
                    </CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
          <p className="mt-2 text-body-secondary small">
            Registros del (1 al {estudiantesFiltrados.length}) total de {estudiantesFiltrados.length}
          </p>
        </CCardBody>
      </CCard>

      {/* Modal de Edición */}
      <CModal visible={showModal} onClose={handleCloseModal}>
        <CModalHeader>
          <strong>Editar Estudiante</strong>
        </CModalHeader>
        <CModalBody>
      {estudianteEdit && (
    <CForm>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <div>
          <label>Código</label>
          <CFormInput
            value={estudianteEdit.codigo}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, codigo: e.target.value })}
          />
        </div>
        <div>
          <label>Nombres</label>
          <CFormInput
            value={estudianteEdit.nombres}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, nombres: e.target.value })}
          />
        </div>
        <div>
          <label>Apellidos</label>
          <CFormInput
            value={estudianteEdit.apellidos}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, apellidos: e.target.value })}
          />
        </div>
        <div>
          <label>Fecha de nacimiento</label>
          <CFormInput
              type="date"
              value={estudianteEdit ? estudianteEdit.fec_nacimiento : ""}
              onChange={(e) => setEstudianteEdit({ ...estudianteEdit, fec_nacimiento: e.target.value })}
            />
        </div>
        <div>
          <label>DNI</label>
          <CFormInput
            value={estudianteEdit.dni}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, dni: e.target.value })}
          />
        </div>
        <div>
          <label>Género</label>
          <CFormInput
            value={estudianteEdit.sexo}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, sexo: e.target.value })}
          />
        </div>
        <div>
          <label>Dirección</label>
          <CFormInput
            value={estudianteEdit.direccion}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, direccion: e.target.value })}
          />
        </div>
        <div>
          <label>Teléfono</label>
          <CFormInput
            value={estudianteEdit.telefono}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, telefono: e.target.value })}
          />
        </div>
        <div>
          <label>Correo electrónico</label>
          <CFormInput
            value={estudianteEdit.email}
            onChange={(e) => setEstudianteEdit({ ...estudianteEdit, email: e.target.value })}
          />
        </div>
      </div>
    </CForm>
  )}
</CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={handleCloseModal}>
            Cancelar
          </CButton>
          <CButton color="primary" onClick={handleGuardarCambios}>
            Guardar Cambios
          </CButton>
        </CModalFooter>
      </CModal>
    </CCol>
  );
}
