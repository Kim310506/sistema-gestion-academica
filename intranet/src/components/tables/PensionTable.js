import React, { useEffect, useState } from "react";
import { CCard, CCardBody, CCardHeader, CCol, CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow, CFormInput, CButton } from "@coreui/react";
import axios from 'axios';  // Asegúrate de importar axios
import CIcon from '@coreui/icons-react';
import { cilPen, cilTrash } from '@coreui/icons'; 
export default function PensionTable() {
  const [pensiones, setPensiones] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  // Lógica de búsqueda
  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value.toLowerCase());
  };

  // Función para manejar el cambio en el checkbox
  const handleCheckboxChange = (id, estado) => {
    const fechaActual = new Date();
    const fechaLocal = fechaActual.getFullYear() + '-' + 
                       String(fechaActual.getMonth() + 1).padStart(2, '0') + '-' + 
                       String(fechaActual.getDate()).padStart(2, '0'); 

    const nuevoEstado = estado === 'Pendiente' ? 'Pagado' : 'Pendiente';
    const nuevaFecha = nuevoEstado === 'Pagado' ? fechaLocal : null; // Asigna la fecha actual si es 'Pagado', o borra la fecha si es 'Pendiente'

    // Verifica si realmente ha cambiado el estado
    const nuevasPensiones = pensiones.map((pension) =>
      pension.id === id ? { 
        ...pension, 
        estado: nuevoEstado,
        fecha: nuevaFecha
      } : pension
    );

    // Solo actualiza el estado si hubo un cambio real
    const pensionesChanged = !nuevasPensiones.every((pension, index) => pension === pensiones[index]);
    if (pensionesChanged) {
        setPensiones(nuevasPensiones);
    }

    // Realiza la actualización en la base de datos
    axios.put(`http://localhost:3001/api/pension/${id}`, { 
      estado: nuevoEstado,
      fecha: nuevaFecha
    })
    .then(response => {
      // Verifica la respuesta del servidor
      console.log("Respuesta del servidor:", response);
    })
    .catch(error => {
      // Verifica si hay algún error en la solicitud
      console.error("Error al actualizar el estado de la pensión:", error);
    });
  };

  // Filtrar las pensiones según la búsqueda
  const pensionesFiltradas = pensiones.filter((pension) => {
    const texto = `${pension.id_matricula} ${pension.monto} ${pension.fecha} ${pension.nombres} ${pension.apellidos} ${pension.mes} ${pension.grado} ${pension.estado}`.toLowerCase();
    return texto.includes(busqueda);
  });

  // Verificar y actualizar el estado de vencimiento
  const actualizarEstadoVencimiento = () => {
    const fechaActual = new Date();

    // Verificar si hay cambios antes de actualizar
    const nuevasPensiones = pensiones.map((pension) => {
      const fechaPension = new Date(pension.mes); // Asegúrate de que `pension.mes` sea una fecha válida
      if (fechaActual > fechaPension && pension.estado !== 'Pagado' && pension.estado !== 'Vencido') {
        return { ...pension, estado: 'Vencido' }; // Cambiar estado a "Vencido" si la fecha actual es mayor
      }
      return pension;
    });

    // Solo actualiza el estado si hay cambios
    const pensionesChanged = !nuevasPensiones.every((pension, index) => pension === pensiones[index]);
    if (pensionesChanged) {
        setPensiones(nuevasPensiones);
    }
  };

  // Cargar pensiones al montar el componente
  useEffect(() => {
    fetch("http://localhost:3001/api/pension")
      .then((res) => res.json())
      .then((data) => setPensiones(data))
      .catch((err) => console.error("Error al cargar las pensiones:", err));
  }, []); // Solo se ejecuta una vez al montar el componente

  // Verificar el vencimiento solo cuando se actualiza el estado de las pensiones
  useEffect(() => {
    if (pensiones.length > 0) {
      actualizarEstadoVencimiento(); // Solo verifica el vencimiento después de cargar las pensiones
    }
  }, [pensiones]); // Este useEffect solo se ejecuta cuando cambia el estado de 'pensiones'

  return (
    <CCol xs={12}>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>GESTIÓN DE PENSIONES</strong>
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
            <CButton color="success">
              Exportar a Excel
            </CButton>
          </div>

          <CTable hover responsive bordered align="middle">
            <CTableHead color="success">
              <CTableRow>
                <CTableHeaderCell scope="col"></CTableHeaderCell>
                <CTableHeaderCell scope="col" style={{ display: "none" }}>ID</CTableHeaderCell>
                <CTableHeaderCell scope="col">Grado</CTableHeaderCell>
                <CTableHeaderCell scope="col">Nombres y Apellidos</CTableHeaderCell>
                <CTableHeaderCell scope="col">Monto</CTableHeaderCell>
                <CTableHeaderCell scope="col">Fecha</CTableHeaderCell>
                <CTableHeaderCell scope="col">Mes</CTableHeaderCell>
                <CTableHeaderCell scope="col">Estado</CTableHeaderCell>
                <CTableHeaderCell scope="col">Acciones</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {pensionesFiltradas.map((pension) => (
                <CTableRow key={pension.id}>
                  <CTableDataCell>
                    <input
                      type="checkbox"
                      checked={pension.estado === 'Pagado'}
                      onChange={() => handleCheckboxChange(pension.id, pension.estado)}
                    />
                  </CTableDataCell>
                  <CTableDataCell style={{ display: "none" }}>{pension.id}</CTableDataCell>
                  <CTableDataCell>{pension.grado}</CTableDataCell>
                  <CTableDataCell>{`${pension.nombres} ${pension.apellidos}`}</CTableDataCell>
                  <CTableDataCell>{pension.monto}</CTableDataCell>
                  <CTableDataCell>{pension.fecha ? pension.fecha : ''}</CTableDataCell>
                  <CTableDataCell>
                    {new Date(pension.mes)
                        .toLocaleDateString('es-ES', { month: 'long' })
                        .replace(/^\w/, (c) => c.toUpperCase())}
                  </CTableDataCell>
                  <CTableDataCell>{pension.estado}</CTableDataCell>
                  <CTableDataCell>
                     <CButton
                        color="warning"
                        size="sm"
                        className="ms-2"
                        onClick={(e) => {
                        e.stopPropagation(); // Evita que se active el clic de fila
                        handleOpenModal(pension);
                            }}
                        >
                       <CIcon icon={cilPen} />
                        </CButton>
                    <CButton color="danger" size="sm" className="ms-2">
                      <CIcon icon={cilTrash} />
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              ))}
            </CTableBody>
          </CTable>
          <p className="mt-2 text-body-secondary small">
            Registros del (1 al {pensionesFiltradas.length}) total de {pensionesFiltradas.length}
          </p>
        </CCardBody>
      </CCard>
      
    </CCol>
  );
}
