import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CIcon from '@coreui/icons-react';
import { cilPen, cilTrash } from '@coreui/icons'; // Importa los iconos de CoreUI
import {
  CCard, CCardBody, CCardHeader,
  CTable, CTableHead, CTableRow, CTableHeaderCell, CTableBody, CTableDataCell,
  CSpinner, CButton, CModal, CModalBody, CModalHeader, CModalFooter, CFormInput, CFormLabel, CForm
} from "@coreui/react";

export default function ContratoEmpleado() {
  const { id } = useParams(); // ID del empleado
  const [contratos, setContratos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [visible, setVisible] = useState(false); // Estado que controla la visibilidad del modal
  const [contratoActual, setContratoActual] = useState(null);
  const [nuevoContrato, setNuevoContrato] = useState({
    sueldo: "",
    fecha_inicio: "",
    fecha_fin: ""
  });

  const fetchContratos = () => {
    setLoading(true);
    fetch(`http://localhost:3001/api/contratos/empleado/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length === 0) {
          // Si no hay contratos, puedes mostrar un mensaje o mantener la tabla vacía
          setContratos([]);
        } else {
          setContratos(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar contratos:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchContratos();
  }, [id]);

  const handleDelete = (contratoId) => {
    if (!window.confirm("¿Estás seguro de eliminar este contrato?")) return;

    fetch(`http://localhost:3001/api/contratos/${contratoId}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then(() => fetchContratos())
      .catch((err) => {
        console.error(err);
        alert("Error al eliminar contrato.");
      });
  };

  const handleEditClick = (contrato) => {
    setContratoActual({ ...contrato }); // Clonamos para no modificar directamente
    setVisible(true); // Mostrar el modal de edición
  };
  const handleSave = () => {
    if (contratoActual) {
      // Actualización del contrato
      fetch(`http://localhost:3001/api/contratos/${contratoActual.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contrato: contratoActual })
      })
        .then((res) => res.json())
        .then(() => {
          setVisible(false);
          fetchContratos();
        })
        .catch((err) => {
          console.error(err);
          alert("Error al actualizar el contrato.");
        });
    } else {
      // Creación de un nuevo contrato
      const contratoConEmpleado = {
        ...nuevoContrato,
        id_empleado: id // Asignamos el id del empleado que se obtiene desde los parámetros de la URL
      };

      fetch(`http://localhost:3001/api/contratos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contrato: contratoConEmpleado })
      })
        .then((res) => res.json())
        .then(() => {
          setVisible(false); // Cerrar el modal al guardar
          fetchContratos();
        })
        .catch((err) => {
          console.error(err);
          alert("Error al crear el contrato.");
        });
    }
  };
  const handleChange = (e) => {
    if (contratoActual) {
      setContratoActual({
        ...contratoActual,
        [e.target.name]: e.target.value
      });
    } else {
      setNuevoContrato({
        ...nuevoContrato,
        [e.target.name]: e.target.value
      });
    }
  };


  if (loading) return <CSpinner color="primary" />;

  return (
    <>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>Contratos del Empleado</strong>
          {/* Botón que al presionarlo abrirá el modal */}
          <CButton
            color="primary"
            className="float-end"
            onClick={() => {
              setContratoActual(null); // Limpiar datos previos de contrato
              setVisible(true); // Mostrar el modal
            }}
          >
            Crear Contrato
          </CButton>
        </CCardHeader>
        <CCardBody>
          <CTable hover bordered>
            <CTableHead color="dark">
              <CTableRow>
                <CTableHeaderCell>Salario</CTableHeaderCell>
                <CTableHeaderCell>Fecha Inicio</CTableHeaderCell>
                <CTableHeaderCell>Fecha Fin</CTableHeaderCell>
                <CTableHeaderCell>Acciones</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {contratos.map((contrato) => (
                <CTableRow key={contrato.id}>
                  <CTableDataCell>S/ {contrato.sueldo}</CTableDataCell>
                  <CTableDataCell>{contrato.fecha_inicio}</CTableDataCell>
                  <CTableDataCell>{contrato.fecha_fin}</CTableDataCell>
                  <CTableDataCell>
                    <CButton
                      color="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEditClick(contrato)}
                    >
                      <CIcon icon={cilPen} />
                    </CButton>
                    <CButton
                      color="danger"
                      size="sm"
                      onClick={() => handleDelete(contrato.id)}
                    >
                     <CIcon icon={cilTrash} />
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
        </CCardBody>
      </CCard>

      {/* Modal de Creación/Edición */}
      <CModal visible={visible} onClose={() => setVisible(false)}>
        <CModalHeader>{contratoActual ? "Editar Contrato" : "Crear Contrato"}</CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <CFormLabel>Salario</CFormLabel>
              <CFormInput
                name="sueldo"
                type="number"
                step="0.01" // Permite decimales
                value={contratoActual ? contratoActual.sueldo : nuevoContrato.sueldo}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Fecha Inicio</CFormLabel>
              <CFormInput
                name="fecha_inicio"
                type="date"
                value={contratoActual ? contratoActual.fecha_inicio : nuevoContrato.fecha_inicio}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Fecha Fin</CFormLabel>
              <CFormInput
                name="fecha_fin"
                type="date"
                value={contratoActual ? contratoActual.fecha_fin : nuevoContrato.fecha_fin}
                onChange={handleChange}
              />
            </div>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setVisible(false)}>Cancelar</CButton>
          <CButton color="primary" onClick={handleSave}>Guardar</CButton>
        </CModalFooter>
      </CModal>
    </>
  );
}
