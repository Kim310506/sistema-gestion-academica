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
  const [sueldos, setSueldos] = useState([]); // Estado para los sueldos
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [contratoActual, setContratoActual] = useState(null);
  const [nuevoContrato, setNuevoContrato] = useState({
    sueldo: "",
    fecha_inicio: "",
    fecha_fin: ""
  });
  const [selectedContrato, setSelectedContrato] = useState(null); // Para almacenar el contrato seleccionado para ver la tabla de sueldos

  const fetchContratos = () => {
    setLoading(true);
    fetch(`http://localhost:3001/api/contratos/empleado/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setContratos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar contratos:", err);
        setLoading(false);
      });
  };

  const fetchSueldos = (contratoId) => {
    fetch(`http://localhost:3001/api/contratos/${contratoId}/sueldos`)
      .then((res) => res.json())
      .then((data) => {
        setSueldos(data);
      })
      .catch((err) => {
        console.error("Error al cargar sueldos:", err);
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
    setContratoActual({ ...contrato });
    setVisible(true); // Solo abre el modal cuando se presiona el botón de editar
  };

  const handleSave = () => {
    if (contratoActual) {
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
      const contratoConEmpleado = {
        ...nuevoContrato,
        id_empleado: id
      };

      fetch(`http://localhost:3001/api/contratos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contrato: contratoConEmpleado })
      })
        .then((res) => res.json())
        .then(() => {
          setVisible(false);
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

  // Función para manejar el clic en la fila del contrato
  const handleRowClick = (contrato) => {
    setSelectedContrato(contrato.id); // Establecer el contrato seleccionado
    fetchSueldos(contrato.id); // Cargar los sueldos al hacer clic
  };

  if (loading) return <CSpinner color="primary" />;

  return (
    <>
      <div className="tables-container" style={{ display: "flex", justifyContent: "space-between" }}>
        {/* Tabla de Contratos */}
        <div style={{ flex: 1, marginRight: "20px" }}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Contratos del Empleado</strong>
              <CButton color="primary" className="float-end" onClick={() => setVisible(true)}>Crear Contrato</CButton>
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
                    <CTableRow
                      key={contrato.id}
                      onClick={() => handleRowClick(contrato)} // Mostrar la tabla de sueldos al hacer clic en la fila
                      style={{ cursor: "pointer" }}
                    >
                      <CTableDataCell>S/ {contrato.sueldo}</CTableDataCell>
                      <CTableDataCell>{contrato.fecha_inicio}</CTableDataCell>
                      <CTableDataCell>{contrato.fecha_fin}</CTableDataCell>
                      <CTableDataCell>
                        <CButton
                          color="warning"
                          size="sm"
                          className="me-2"
                          onClick={(e) => {
                            e.stopPropagation(); // Evitar que se active handleRowClick
                            handleEditClick(contrato);
                          }}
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
        </div>

        {/* Tabla de Sueldos al costado */}
        <div style={{ flex: 1 }}>
          {selectedContrato && sueldos.length > 0 && (
            <CCard className="mb-4">
              <CCardHeader>Sueldos del Contrato</CCardHeader>
              <CCardBody>
                <CTable hover bordered>
                  <CTableHead color="dark">
                    <CTableRow>
                      <CTableHeaderCell>Monto</CTableHeaderCell>
                      <CTableHeaderCell>Fecha Programada</CTableHeaderCell>
                      <CTableHeaderCell>Fecha Pagada</CTableHeaderCell>
                      <CTableHeaderCell>Estado</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {sueldos.map((sueldo) => (
                      <CTableRow key={sueldo.id}>
                        <CTableDataCell>S/ {sueldo.monto}</CTableDataCell>
                        <CTableDataCell>{sueldo.fecha_programada}</CTableDataCell>
                        <CTableDataCell>{sueldo.fecha_pagada}</CTableDataCell>
                        <CTableDataCell>{sueldo.estado}</CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              </CCardBody>
            </CCard>
          )}
        </div>
      </div>

      <CModal visible={visible} onClose={() => setVisible(false)}>
        <CModalHeader>{contratoActual ? "Editar Contrato" : "Crear Contrato"}</CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <CFormLabel>Salario</CFormLabel>
              <CFormInput
                type="number"
                name="sueldo"
                step="0.01"
                value={contratoActual ? contratoActual.sueldo : nuevoContrato.sueldo}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Fecha de Inicio</CFormLabel>
              <CFormInput
                type="date"
                name="fecha_inicio"
                value={contratoActual ? contratoActual.fecha_inicio : nuevoContrato.fecha_inicio}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Fecha de Fin</CFormLabel>
              <CFormInput
                type="date"
                name="fecha_fin"
                value={contratoActual ? contratoActual.fecha_fin : nuevoContrato.fecha_fin}
                onChange={handleChange}
              />
            </div>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setVisible(false)}>
            Cancelar
          </CButton>
          <CButton color="primary" onClick={handleSave}>
            {contratoActual ? "Guardar" : "Crear"}
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  );
}
