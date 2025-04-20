import React, { useEffect, useState } from "react";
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
} from "@coreui/react";

import RowActions from "./RowActions";

export default function GradoTable({ onSelectGrado }) {
  const [grados, setGrados] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => res.json())
      .then((data) => setGrados(data))
      .catch((err) => console.error("Error al cargar grados:", err));
  }, []);

  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>GESTIÓN DE GRADOS</strong>
        </CCardHeader>
        <CCardBody>
  <div className="d-flex justify-content-between mb-3">
    <CFormInput
      type="text"
      placeholder="Ingresar dato a buscar"
      className="me-2"
      style={{ maxWidth: "300px" }}
    />
    <CButton color="danger">
      + Nuevo Registro
    </CButton>
  </div>

  <CTable hover responsive bordered align="middle">
    <CTableHead color="warning">
      <CTableRow>
        <CTableHeaderCell scope="col">ID</CTableHeaderCell>
        <CTableHeaderCell scope="col">Grado</CTableHeaderCell>
        <CTableHeaderCell scope="col">Aula</CTableHeaderCell>
        <CTableHeaderCell scope="col">Sección</CTableHeaderCell>
        <CTableHeaderCell scope="col">Vacantes</CTableHeaderCell>
        <CTableHeaderCell scope="col">Acción</CTableHeaderCell>
      </CTableRow>
    </CTableHead>
    <CTableBody>
      {grados.map((grado) => (
        <CTableRow
          key={grado.id}
          className={selectedId === grado.id ? "table-primary" : ""}
          style={{ cursor: "pointer" }}
          onClick={() => {
            setSelectedId(grado.id);
            onSelectGrado(grado);
          }}
        >
          <CTableDataCell>{grado.id}</CTableDataCell>
          <CTableDataCell>{grado.grado}</CTableDataCell>
          <CTableDataCell>{grado.aula}</CTableDataCell>
          <CTableDataCell>{grado.seccion}</CTableDataCell>
          <CTableDataCell>{grado.vacantes}</CTableDataCell>
          <CTableDataCell>
            <RowActions />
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
    </CCol>
  );
}
