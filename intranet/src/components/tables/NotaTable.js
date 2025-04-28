import React, { useState, useEffect } from "react";
import { CIcon } from '@coreui/icons-react';
import { cilSave, cilPencil } from '@coreui/icons';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButton,
  CFormInput,
  CFormSelect,
} from "@coreui/react";

export default function GradosCursos() {
  const [grados, setGrados] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [gradoSeleccionado, setGradoSeleccionado] = useState(null);
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);
  const [notas, setNotas] = useState([]);
  const [isEditing, setIsEditing] = useState(false); // Estado para habilitar/deshabilitar la edición
  const [bimestreSeleccionado, setBimestreSeleccionado] = useState("1"); // Estado para el bimestre

  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => res.json())
      .then((data) => setGrados(data))
      .catch((err) => console.error("Error al obtener grados:", err));
  }, []);

  const fetchCursos = (idGrado) => {
    if (idGrado) {
      fetch(`http://localhost:3001/api/grados/${idGrado}/cursos`)
        .then((res) => res.json())
        .then((data) => setCursos(data))
        .catch((err) => console.error("Error al cargar cursos:", err));
    }
  };

  const obtenerNotas = (idGrado, idCurso, bimestre) => {
    if (idGrado && idCurso) {
      fetch(`http://localhost:3001/api/notas/${idGrado}/${idCurso}?bimestre=${bimestre}`)
        .then((res) => res.json())
        .then((data) => {
          const notasClonadas = data.map((nota) => {
            if (!nota.id) {
              console.error('Nota sin ID:', nota); // O algún manejo de error
            }
            return {
              ...nota,
              PC1: nota.PC1 ?? "",
              PC2: nota.PC2 ?? "",
              PC3: nota.PC3 ?? "",
              PC4: nota.PC4 ?? "",
              EM1: nota.EM1 ?? "",
              EM2: nota.EM2 ?? "",
              EB: nota.EB ?? "",
              promedio: calcularPromedio(nota),
            };
          });
          setNotas(notasClonadas);
        })
        .catch((err) => console.error("Error al obtener notas:", err));
    }
  };

  const handleGradoChange = (event) => {
    const idGrado = event.target.value;
    setGradoSeleccionado(idGrado);
    setCursoSeleccionado(null);
    setNotas([]);
    fetchCursos(idGrado);
  };

  const handleCursoChange = (event) => {
    const idCurso = event.target.value;
    setCursoSeleccionado(idCurso);
    obtenerNotas(gradoSeleccionado, idCurso, bimestreSeleccionado);
  };

  const handleBimestreChange = (event) => {
    const bimestre = event.target.value;
    setBimestreSeleccionado(bimestre);
    if (gradoSeleccionado && cursoSeleccionado) {
      obtenerNotas(gradoSeleccionado, cursoSeleccionado, bimestre);
    }
  };

  const handleNotaChange = (id, campo, valor) => {
    const updatedNotas = notas.map((nota) => {
      if (nota.id === id) {
        const updatedNota = {
          ...nota,
          [campo]: valor,
          promedio: calcularPromedio({ ...nota, [campo]: valor }), // Recalculamos el promedio para ese estudiante
        };
        
        return updatedNota;
      }
      return nota;
    });
  
    setNotas(updatedNotas); // Actualizamos el estado con la nueva lista de notas
  };

  const calcularPromedio = (nota) => {
    const notasArray = [
      parseFloat(nota.PC1) || 0,
      parseFloat(nota.PC2) || 0,
      parseFloat(nota.PC3) || 0,
      parseFloat(nota.PC4) || 0,
      parseFloat(nota.EM1) || 0,
      parseFloat(nota.EM2) || 0,
      parseFloat(nota.EB) || 0,
    ];
    const suma = notasArray.reduce((acc, curr) => acc + curr, 0);
    return (suma / notasArray.length).toFixed(2); // Calculamos el promedio
  };

  const handleEditClick = () => {
    if (isEditing) {
      // Enviar todas las notas modificadas a la API
      notas.forEach((nota) => {
        actualizarNota(nota.id, nota);
      });
    }
    setIsEditing(!isEditing); // Cambiar el estado de edición
  };

  const actualizarNota = (id, notaActualizada) => {
    const url = `http://localhost:3001/api/notas/${id}`; // Asegúrate de que esta URL sea válida

    fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(notaActualizada),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Nota actualizada:", data); // Verificar la respuesta
      })
      .catch((err) => console.error("Error al actualizar la nota:", err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
      <div style={{ marginBottom: "20px", backgroundColor: "#fff", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)" }}>
        <label htmlFor="gradoSelect" style={{ fontWeight: "bold" }}>Seleccione un Grado:</label>
        <select
          id="gradoSelect"
          value={gradoSeleccionado || ""}
          onChange={handleGradoChange}
          style={{ marginLeft: "10px", padding: "10px", fontSize: "14px", borderRadius: "5px", border: "1px solid #ddd" }}
        >
          <option value="">Seleccione...</option>
          {grados.map((grado) => (
            <option key={grado.id} value={grado.id}>
              {grado.grado}
            </option>
          ))}
        </select>

        {gradoSeleccionado && (
          <>
            <label htmlFor="cursoSelect" style={{ marginLeft: "20px", fontWeight: "bold" }}>
              Seleccione un Curso:
            </label>
            <select
              id="cursoSelect"
              value={cursoSeleccionado || ""}
              onChange={handleCursoChange}
              style={{ marginLeft: "10px", padding: "10px", fontSize: "14px", borderRadius: "5px", border: "1px solid #ddd" }}
            >
              <option value="">Seleccione...</option>
              {cursos.map((curso) => (
                <option key={curso.id_curso} value={curso.id_curso}>
                  {curso.curso}
                </option>
              ))}
            </select>

            <label htmlFor="bimestreSelect" style={{ marginLeft: "20px", fontWeight: "bold" }}>
              Seleccione un Bimestre:
            </label>
            <select
              id="bimestreSelect"
              value={bimestreSeleccionado}
              onChange={handleBimestreChange}
              style={{ marginLeft: "10px", padding: "10px", fontSize: "14px", borderRadius: "5px", border: "1px solid #ddd" }}
            >
              <option value="1">Bimestre I</option>
              <option value="2">Bimestre II</option>
              <option value="3">Bimestre III</option>
              <option value="4">Bimestre IV</option>
            </select>
          </>
        )}
      </div>

      {cursoSeleccionado && (
        <div>
          <CButton
            color="primary"
            onClick={handleEditClick}
            style={{
              marginBottom: "10px",
              fontSize: "16px",
              padding: "10px 20px",
              borderRadius: "5px",
              transition: "all 0.3s",
            }}
            className={isEditing ? "btn-success" : "btn-warning"}
          >
            <CIcon icon={isEditing ? cilSave : cilPencil} style={{ marginRight: "8px" }} />
            {isEditing ? "Guardar" : "Editar"}
          </CButton>

          <h5 style={{ fontWeight: "bold", marginBottom: "15px" }}>Notas del Curso - Bimestre {bimestreSeleccionado}</h5>
          <CTable bordered hover responsive>
            <CTableHead color="success">
              <CTableRow>
                <CTableHeaderCell>Estudiante</CTableHeaderCell>
                <CTableHeaderCell>PC1</CTableHeaderCell>
                <CTableHeaderCell>PC2</CTableHeaderCell>
                <CTableHeaderCell>PC3</CTableHeaderCell>
                <CTableHeaderCell>PC4</CTableHeaderCell>
                <CTableHeaderCell>EM I</CTableHeaderCell>
                <CTableHeaderCell>EM II</CTableHeaderCell>
                <CTableHeaderCell>EB</CTableHeaderCell>
                <CTableHeaderCell>Promedio</CTableHeaderCell>
              </CTableRow>
            </CTableHead>
            <CTableBody>
              {notas.length > 0 ? (
                notas.map((nota) => (
                  <CTableRow key={nota.id}>
                    <CTableDataCell>{nota.estudiante}</CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.PC1}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "PC1", e.target.value)
                          }
                          style={{ padding: "5px", fontSize: "14px", borderRadius: "5px", width: "80px" }}
                        />
                      ) : (
                        <span>{nota.PC1}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.PC2}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "PC2", e.target.value)
                          }
                        />
                      ) : (
                        <span>{nota.PC2}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.PC3}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "PC3", e.target.value)
                          }
                        />
                      ) : (
                        <span>{nota.PC3}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.PC4}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "PC4", e.target.value)
                          }
                        />
                      ) : (
                        <span>{nota.PC4}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.EM1}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "EM1", e.target.value)
                          }
                        />
                      ) : (
                        <span>{nota.EM1}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.EM2}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "EM2", e.target.value)
                          }
                        />
                      ) : (
                        <span>{nota.EM2}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>
                      {isEditing ? (
                        <input
                          type="number"
                          value={nota.EB}
                          onChange={(e) =>
                            handleNotaChange(nota.id, "EB", e.target.value)
                          }
                        />
                      ) : (
                        <span>{nota.EB}</span>
                      )}
                    </CTableDataCell>

                    <CTableDataCell>{nota.promedio}</CTableDataCell>
                  </CTableRow>
                ))
              ) : (
                <CTableRow>
                  <CTableDataCell colSpan={9}>No se encontraron notas</CTableDataCell>
                </CTableRow>
              )}
            </CTableBody>
          </CTable>
        </div>
      )}
    </div>
  );
}
