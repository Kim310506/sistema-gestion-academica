import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CIcon from '@coreui/icons-react';
import { cilPen, cilTrash } from '@coreui/icons'; 
import {
  CCard,
  CCardBody,
  CCardHeader,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CSpinner,
  CFormInput,
  CButton,
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CFormLabel,
  CForm
} from "@coreui/react";

export default function ApoderadoDetalle() {
  const { id } = useParams(); // ID del estudiante
  const [apoderados, setApoderados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); // Estado para el filtro de búsqueda
  const [modalVisible, setModalVisible] = useState(false); // Control de la visibilidad del modal
  const [selectedApoderado, setSelectedApoderado] = useState(null); // Apoderado seleccionado
  const navigate = useNavigate();
  const [newApoderado, setNewApoderado] = useState({
    nombres: "",
    apellidos: "",
    dni: "",
    telefono: "",
    email: "",
    parentezco: ""
  });
  const fetchApoderados= () => {
    setLoading(true);
    fetch(`http://localhost:3001/api/apoderados/estudiante/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length === 0) {
          setApoderados([]);
        } else {
          setApoderados(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar apoderados:", err);
        setLoading(false);
      });
  };
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3001/api/apoderados/estudiante/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length === 0) {
          // Si no hay apoderados, puedes mostrar un mensaje o mantener la lista vacía
          setApoderados([]);
        } else {
          setApoderados(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar apoderados:", err);
        setLoading(false);
      });
  }, [id]);


  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleEdit = (apoderadoId) => {
    const apoderado = apoderados.find((a) => a.id === apoderadoId);
    setSelectedApoderado(apoderado); // Establecer el apoderado seleccionado
    setModalVisible(true); // Mostrar el modal
  };

  const handleCloseModal = () => {
    setModalVisible(false); // Cerrar el modal
    setSelectedApoderado(null); // Limpiar el apoderado seleccionado
  };

  // Filtrado de apoderados según el texto de búsqueda
  const filteredApoderados = apoderados.filter((apoderado) => {
    return (
      (apoderado.nombres?.toLowerCase().includes(search.toLowerCase()) || false) ||
      (apoderado.apellidos?.toLowerCase().includes(search.toLowerCase()) || false) ||
      (apoderado.dni?.includes(search) || false)
    );
  });

  const handleSave = () => {
    if (selectedApoderado) {
      // Actualizar apoderado existente
      fetch(`http://localhost:3001/api/apoderados/${selectedApoderado.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedApoderado),
      })
        .then((res) => res.json())
        .then(() => {
          setModalVisible(false);
          setApoderados((prev) =>
            prev.map((apo) => (apo.id === selectedApoderado.id ? selectedApoderado : apo))
          );
          setSelectedApoderado(null);
        })
        .catch((err) => {
          console.error(err);
          alert("Error al actualizar apoderado.");
        });
    } else {
      // Crear nuevo apoderado
      const apoderadoConEstudiante = {
        ...newApoderado,
        id_estudiante: id, // Asegúrate de que tienes este id del estudiante
      };

      fetch(`http://localhost:3001/api/apoderados/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apoderadoConEstudiante),
      })
        .then((res) => res.json())
        .then((data) => {
          setModalVisible(false);
          fetchApoderados();

        })
        .catch((err) => {
          console.error(err);
          alert("Error al crear apoderado.");
        });
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    if (selectedApoderado) {
      setSelectedApoderado({ ...selectedApoderado, [name]: value });
    } else {
      setNewApoderado({ ...newApoderado, [name]: value });
    }
  };

  const handleDelete = (apoderadoId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este apoderado?")) {
      fetch(`http://localhost:3001/api/apoderados/${apoderadoId}`, {
        method: 'DELETE',
      })
        .then((response) => {
          if (response.ok) {
            // Actualizar la lista de apoderados eliminando el apoderado
            setApoderados((prevApoderados) =>
              prevApoderados.filter((apoderado) => apoderado.id !== apoderadoId)
            );
            console.log("Apoderado eliminado correctamente");
          } else {
            console.error("Error al eliminar el apoderado");
          }
        })
        .catch((error) => {
          console.error("Error al eliminar el apoderado:", error);
        });
    }
  };

  return (
    <CCard className="mb-4">
      <CCardHeader>
        <strong>Apoderados del Estudiante</strong>
         <CButton
                    color="primary"
                    className="float-end"
                    onClick={() => {
                      setSelectedApoderado(null);
                      setModalVisible(true);
                    }}
                  >
                    Crear Apoderado
                  </CButton>
      </CCardHeader>
      <CCardBody>
        <CFormInput
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Buscar apoderado por nombre, apellido o DNI"
          className="mb-3"
        />
        <CTable hover responsive bordered>
          <CTableHead color="success">
            <CTableRow>
              <CTableHeaderCell>Nombre</CTableHeaderCell>
              <CTableHeaderCell>DNI</CTableHeaderCell>
              <CTableHeaderCell>Teléfono</CTableHeaderCell>
              <CTableHeaderCell>Email</CTableHeaderCell>
              <CTableHeaderCell>Parentesco</CTableHeaderCell>
              <CTableHeaderCell>Acciones</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {filteredApoderados.map((apoderado) => (
              <CTableRow key={apoderado.id}>
                <CTableDataCell>{apoderado.nombres} {apoderado.apellidos}</CTableDataCell>
                <CTableDataCell>{apoderado.dni}</CTableDataCell>
                <CTableDataCell>{apoderado.telefono}</CTableDataCell>
                <CTableDataCell>{apoderado.email}</CTableDataCell>
                <CTableDataCell>
                  {apoderado.parentezco === "mama" ? "Mamá" :
                   apoderado.parentezco === "papa" ? "Papá" :
                   apoderado.parentezco === "abuela" ? "Abuela" :
                   apoderado.parentezco.charAt(0).toUpperCase() + apoderado.parentezco.slice(1).toLowerCase()}
                </CTableDataCell>
                <CTableDataCell>
                  <CButton color="warning" size="sm" className="ms-2"onClick={() => handleEdit(apoderado.id)}>
                  <CIcon icon={cilPen} />
                  </CButton>
                  <CButton color="danger" size="sm" className="ms-2"onClick={() => handleDelete(apoderado.id)}>
                  <CIcon icon={cilTrash} />
                  </CButton>
                </CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CCardBody>

      {/* Modal para crear o editar apoderado */}
      <CModal visible={modalVisible} onClose={handleCloseModal}>
        <CModalHeader>
          <h5>{selectedApoderado ? "Editar Apoderado" : "Crear Apoderado"}</h5>
        </CModalHeader>
        <CModalBody>
          <CForm>
            <div className="mb-3">
              <CFormLabel>Nombre</CFormLabel>
              <CFormInput
                name="nombres"
                value={selectedApoderado ? selectedApoderado.nombres : newApoderado.nombres}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Apellido</CFormLabel>
              <CFormInput
                name="apellidos"
                value={selectedApoderado ? selectedApoderado.apellidos : newApoderado.apellidos}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>DNI</CFormLabel>
              <CFormInput
                name="dni"
                value={selectedApoderado ? selectedApoderado.dni : newApoderado.dni}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Teléfono</CFormLabel>
              <CFormInput
                name="telefono"
                value={selectedApoderado ? selectedApoderado.telefono : newApoderado.telefono}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Email</CFormLabel>
              <CFormInput
                name="email"
                value={selectedApoderado ? selectedApoderado.email : newApoderado.email}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Parentesco</CFormLabel>
              <CFormInput
                name="parentezco"
                value={selectedApoderado ? selectedApoderado.parentezco : newApoderado.parentezco}
                onChange={handleChange}
              />
            </div>
          </CForm>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={handleCloseModal}>
            Cancelar
          </CButton>
          <CButton color="primary" onClick={handleSave}>
            Guardar
          </CButton>
        </CModalFooter>
      </CModal>

    </CCard>
  );
}
