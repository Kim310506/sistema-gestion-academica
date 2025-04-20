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
} from "@coreui/react";

export default function CursoTable() {
  const [cursos, setCursos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/cursos")
      .then((res) => res.json())
      .then((data) => setCursos(data))
      .catch((err) => console.error("Error al cargar cursos:", err));
  }, []);

  return (
    <div className="mt-4">
      <CCard>
        <CCardHeader>
          <strong>LISTA DE CURSOS</strong>
        </CCardHeader>
        <CCardBody>
          <CTable hover responsive bordered align="middle">
            <CTableHead color="light">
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
                    <CTableDataCell>{curso.curso}</CTableDataCell>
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
    </div>
  );
}
