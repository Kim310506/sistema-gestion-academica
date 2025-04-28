import * as XLSX from 'xlsx';
import React, { useEffect, useState } from "react";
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

export default function EmpleadoTable({ onSelectEmpleado }) {
  const [empleados, setEmpleados] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [empleadoEdit, setEmpleadoEdit] = useState(null);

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
    fetch("http://localhost:3001/api/empleados")
      .then((res) => res.json())
      .then((data) => setEmpleados(data))
      .catch((err) => console.error("Error al cargar empleados:", err));
  }, []);

  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value.toLowerCase());
  };

  const empleadosFiltrados = empleados.filter((emp) =>
    `${emp.nombres} ${emp.apellidos} ${emp.dni} ${emp.cargo} ${emp.estado}`.toLowerCase().includes(busqueda)
  );

  const handleOpenModal = (empleado) => {
    const empleadoConvertido = {
      ...empleado,
      fec_nacimiento: convertirFecha(empleado.fec_nacimiento),
    };
    setEmpleadoEdit(empleadoConvertido);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEmpleadoEdit(null);
  };

  const handleGuardarCambios = () => {
    fetch(`http://localhost:3001/api/empleados/${empleadoEdit.id}`, {
      method: "PUT", // O "PATCH" dependiendo de tus necesidades
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(empleadoEdit),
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
        setEmpleados((prevEmpleados) =>
          prevEmpleados.map((empleado) =>
            empleado.id === empleadoEdit.id ? empleadoEdit : empleado
          )
        );
        setShowModal(false);
        setEmpleadoEdit(null);
      })
      .catch((err) => {
        console.error("Error al guardar los cambios:", err);
      });
  };

  const handleEliminar = (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este empleado?")) {
      fetch(`http://localhost:3001/api/empleados/${id}`, {
        method: "DELETE",
      })
        .then((res) => {
          if (!res.ok) throw new Error("Error al eliminar el empleado");
          // Elimina el empleado del estado local
          setEmpleados((prevEmpleados) =>
            prevEmpleados.filter((emp) => emp.id !== id)
          );
        })
        .catch((err) => {
          console.error(err);
          alert("No se pudo eliminar el empleado");
        });
    }
  };

  const handleExportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(empleadosFiltrados);  // Usamos los empleados filtrados
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Empleados");
    XLSX.writeFile(wb, "lista_empleados.xlsx");
  };

  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>GESTIÓN DE EMPLEADOS</strong>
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
                <CTableHeaderCell scope="col">Nombres</CTableHeaderCell>
                <CTableHeaderCell scope="col">Apellidos</CTableHeaderCell>
                <CTableHeaderCell scope="col">Fecha de nacimiento</CTableHeaderCell>
                <CTableHeaderCell scope="col">DNI</CTableHeaderCell>
                <CTableHeaderCell scope="col">Género</CTableHeaderCell>
                <CTableHeaderCell scope="col">Dirección</CTableHeaderCell>
                <CTableHeaderCell scope="col">Teléfono</CTableHeaderCell>
                <CTableHeaderCell scope="col">Correo electrónico</CTableHeaderCell>
                <CTableHeaderCell scope="col">Tipo de Cuenta</CTableHeaderCell>
                <CTableHeaderCell scope="col">N° Cuenta</CTableHeaderCell>
                <CTableHeaderCell scope="col">Cargo</CTableHeaderCell>
                <CTableHeaderCell scope="col">Estado</CTableHeaderCell>
                <CTableHeaderCell scope="col">Acciones</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {empleadosFiltrados.map((empleado) => (
                <CTableRow
                  key={empleado.id}
                  className={selectedId === empleado.id ? "table-primary" : ""}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setSelectedId(empleado.id);
                    onSelectEmpleado(empleado);
                    navegar(`/datos/contrato/${empleado.id}`);
                  }}
                >
                  <CTableDataCell style={{ display: "none" }}>{empleado.id}</CTableDataCell>
                  <CTableDataCell>{empleado.nombres}</CTableDataCell>
                  <CTableDataCell>{empleado.apellidos}</CTableDataCell>
                  <CTableDataCell>{empleado.fec_nacimiento}</CTableDataCell>
                  <CTableDataCell>{empleado.dni}</CTableDataCell>
                  <CTableDataCell>
                    {empleado.sexo === "F" ? "Femenino" : empleado.sexo === "M" ? "Masculino" : empleado.sexo}
                  </CTableDataCell>
                  <CTableDataCell>{empleado.direccion}</CTableDataCell>
                  <CTableDataCell>{empleado.telefono}</CTableDataCell>
                  <CTableDataCell>{empleado.email}</CTableDataCell>
                  <CTableDataCell>{empleado.tipo_cuenta}</CTableDataCell>
                  <CTableDataCell>{empleado.num_cuenta}</CTableDataCell>
                  <CTableDataCell>{empleado.cargo}</CTableDataCell>
                  <CTableDataCell>{empleado.estado}</CTableDataCell>
                  <CTableDataCell>
                    <CButton
                      color="primary"
                      size="sm"
                      className="ms-2"
                      onClick={(e) => {
                        e.stopPropagation(); // Evita que se active el clic de fila
                        handleOpenModal(empleado);
                      }}
                    >
                      Editar
                    </CButton>
                    <CButton
                      color="danger"
                      size="sm"
                      className="ms-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEliminar(empleado.id);
                      }}
                    >
                      Eliminar
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
          <p className="mt-2 text-body-secondary small">
            Registros del (1 al {empleadosFiltrados.length}) total de {empleadosFiltrados.length}
          </p>
        </CCardBody>
      </CCard>

      {/* Modal de Edición */}
      <CModal visible={showModal} onClose={handleCloseModal}>
        <CModalHeader>
          <strong>Editar Empleado</strong>
        </CModalHeader>
        <CModalBody>
          {empleadoEdit && (
            <CForm>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <div>
                  <label>Nombres</label>
                  <CFormInput
                    value={empleadoEdit.nombres}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, nombres: e.target.value })}
                  />
                </div>
                <div>
                  <label>Apellidos</label>
                  <CFormInput
                    value={empleadoEdit.apellidos}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, apellidos: e.target.value })}
                  />
                </div>
                <div>
                  <label>Fecha de nacimiento</label>
                  <CFormInput
                    type="date"
                    value={empleadoEdit ? empleadoEdit.fec_nacimiento : ""}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, fec_nacimiento: e.target.value })}
                  />
                </div>
                <div>
                  <label>DNI</label>
                  <CFormInput
                    value={empleadoEdit.dni}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, dni: e.target.value })}
                  />
                </div>
                <div>
                  <label>Género</label>
                  <CFormInput
                    value={empleadoEdit.sexo}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, sexo: e.target.value })}
                  />
                </div>
                <div>
                  <label>Dirección</label>
                  <CFormInput
                    value={empleadoEdit.direccion}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, direccion: e.target.value })}
                  />
                </div>
                <div>
                  <label>Teléfono</label>
                  <CFormInput
                    value={empleadoEdit.telefono}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, telefono: e.target.value })}
                  />
                </div>
                <div>
                  <label>Correo electrónico</label>
                  <CFormInput
                    value={empleadoEdit.email}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, email: e.target.value })}
                  />
                </div>
                <div>
                  <label>Tipo de Cuenta</label>
                  <CFormInput
                    value={empleadoEdit.tipo_cuenta}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, tipo_cuenta: e.target.value })}
                  />
                </div>
                <div>
                  <label>N° Cuenta</label>
                  <CFormInput
                    value={empleadoEdit.num_cuenta}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, num_cuenta: e.target.value })}
                  />
                </div>
                <div>
                  <label>Cargo</label>
                  <CFormInput
                    value={empleadoEdit.cargo}
                    onChange={(e) => setEmpleadoEdit({ ...empleadoEdit, cargo: e.target.value })}
                  />
                </div>
              </div>
            </CForm>
          )}
        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={handleCloseModal}>Cancelar</CButton>
          <CButton color="primary" onClick={handleGuardarCambios}>Guardar cambios</CButton>
        </CModalFooter>
      </CModal>
    </CCol>
  );
}
