import React, { useState, useEffect } from "react";
import { CIcon } from '@coreui/icons-react';
import { cilSave, cilPencil } from '@coreui/icons'; // íconos de guardar y editar
import {
  CButton,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from "@coreui/react";

export default function Calendario() {
  const [grados, setGrados] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [gradoSeleccionado, setGradoSeleccionado] = useState("");
  const [cursoSeleccionados, setCursoSeleccionados] = useState({});
  const [modoEdicion, setModoEdicion] = useState(false);

  // Cargar grados desde la API
  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => res.json())
      .then((data) => setGrados(data))
      .catch((err) => console.error("Error al obtener grados:", err));
  }, []);
useEffect(() => {
  if (!gradoSeleccionado) return;

  const fetchHorarios = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/horarios/${gradoSeleccionado}`);
      const data = await response.json();

      // Mapea los horarios y crea las claves con el formato hora-día
      const cursosPreseleccionados = {};
      data.forEach((item) => {
        const key = `${item.hora}-${item.dia}`;  // Hora y día combinados
        cursosPreseleccionados[key] = item.id_grado_curso;  // Asignamos el id del curso
      });

      console.log("Cursos preseleccionados:", cursosPreseleccionados);
      setCursoSeleccionados(cursosPreseleccionados);  // Guardamos el estado
    } catch (error) {
      console.error("Error al cargar horarios:", error);
    }
  };

  fetchHorarios();
}, [gradoSeleccionado]);



  const diasMap = {
    "L": 1,
    "M": 2,
    "X": 3,
    "J": 4,
    "V": 5
  };
  
  // Cargar cursos del grado seleccionado
  const fetchCursos = (idGrado) => {
    if (idGrado) {
      fetch(`http://localhost:3001/api/grados/${idGrado}/cursos`)
        .then((res) => res.json())
        .then((data) => setCursos(data))
        .catch((err) => console.error("Error al cargar cursos:", err));
    }
  };

 // Cargar cursos asignados (los que ya están en la base de datos)
 const fetchCursosAsignados = (idGradoCurso) => {
    if (idGradoCurso) {
      fetch(`http://localhost:3001/api/horarios/${idGradoCurso}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.message) {
            console.error(data.message);  // Si no se encuentran horarios, muestra un mensaje
            return;
          }
          console.log("Datos recibidos de la API:", data);
          const cursosAsignados = data.reduce((acc, item) => {
            acc[`${item.hora}-${item.dia}`] = item.id_grado_curso; // Guardamos id de curso asignado
            return acc;
          }, {});
  
          // Aquí estás asegurándote de que los cursos asignados se guardan correctamente en el estado
          setCursoSeleccionados(cursosAsignados);
        })
        .catch((err) => console.error("Error al cargar cursos asignados:", err));
    }
  };
  
  

  const handleGradoChange = (e) => {
    const idGrado = e.target.value;  // id_grado del grado seleccionado
    setGradoSeleccionado(idGrado);
    setCursoSeleccionados({}); // Reinicia cursos seleccionados
  
    // Llamamos a fetchCursos para cargar los cursos del grado seleccionado
    fetchCursos(idGrado);
  
    // Aquí debes obtener el id_grado_curso, no el id_grado
    const idGradoCurso = obtenerIdGradoCursoPorGrado(idGrado);  // Función que debes crear
    fetchCursosAsignados(idGradoCurso);  // Cargar cursos asignados con id_grado_curso
    setModoEdicion(false); // Reinicia modo edición al cambiar de grado
  };
  
  // Función para obtener el id_grado_curso por id_grado
  const obtenerIdGradoCursoPorGrado = (idGrado) => {
    // Aquí deberías tener la lógica que te permite obtener el id_grado_curso
    // Esto dependerá de cómo estés estructurando los datos en tu backend
    // Por ejemplo, puede ser que necesites un mapping de grados a cursos:
    const gradoCurso = grados.find(grado => grado.id === idGrado);
    return gradoCurso ? gradoCurso.id_grado_curso : null; // Esto asume que tienes un id_grado_curso en el objeto de grado
  };
  

  // Manejar el cambio de curso
  const handleCursoChange = (horaIndex, dia, e) => {
    const cursoId = e.target.value;
    setCursoSeleccionados((prev) => ({
      ...prev,
      [`${horaIndex}-${dia}`]: cursoId,
    }));
  };

  // Cambiar entre modo edición y visualización
  const toggleModoEdicion = () => {
    if (modoEdicion) {
      guardarCambios();
    } else {
      setModoEdicion(true);
    }
  };

  // Guardar cambios en la base de datos
  const guardarCambios = () => {
    const datosAGuardar = Object.entries(cursoSeleccionados).map(
      ([key, idCurso]) => {
        const [horaIndex, diaLetra] = key.split("-");
        return {
          id_grado_curso: idCurso,
          hora: parseInt(horaIndex, 10),
          dia: diasMap[diaLetra],
        };
      }
    );

    console.log("Datos a guardar:", datosAGuardar);

    fetch("http://localhost:3001/api/horarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datosAGuardar),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Guardado con éxito:", data);
        alert("Cambios guardados correctamente.");
        setModoEdicion(false);
      })
      .catch((err) => {
        console.error("Error al guardar:", err);
        alert("Hubo un error al guardar los cambios.");
      });
  };

  const dias = ["L", "M", "X", "J", "V"];
  const horarios = [
    "8:00 - 9:25",
    "9:25 - 10:50",
    "10:50 - 11:10",
    "11:10 - 12:45",
    "12:45 - 14:00",
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
      {/* Selección de Grado */}
      <div style={{ marginBottom: "20px", backgroundColor: "#fff", padding: "15px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)" }}>
        <label htmlFor="gradoSelect">Seleccione un Grado:</label>
        <select
          id="gradoSelect"
          value={gradoSeleccionado}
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
      </div>

      {/* Tabla de horarios */}
      {gradoSeleccionado && (
        <>
          <CButton
            color={modoEdicion ? "success" : "primary"}
            onClick={toggleModoEdicion}
            style={{ marginBottom: "15px" }}
          >
            <CIcon icon={modoEdicion ? cilSave : cilPencil} style={{ marginRight: "8px" }} />
            {modoEdicion ? "Guardar Cambios" : "Editar Horario"}
          </CButton>

          <CTable bordered hover responsive>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell>Hora/Día</CTableHeaderCell>
                {dias.map((dia) => (
                  <CTableHeaderCell key={dia}>{dia}</CTableHeaderCell>
                ))}
              </CTableRow>
            </CTableHead>
            <CTableBody>
  {horarios.map((hora, indexHora) => (
  <CTableRow key={hora}>
    <CTableDataCell>{hora}</CTableDataCell>
    {hora === "10:50 - 11:10" ? (
      <CTableDataCell
        colSpan={5}
        style={{ textAlign: "center", backgroundColor: "#f0ad4e" }}
      >
        RECESO
      </CTableDataCell>
    ) : (
      dias.map((dia) => (
        <CTableDataCell key={`${indexHora}-${dia}`}>
         {modoEdicion ? (
  <select
    value={cursoSeleccionados[`${indexHora + 1}-${dia}`] || ""}
    onChange={(e) => handleCursoChange(indexHora + 1, dia, e)}
    style={{ width: "100%", padding: "5px" }}
  >
    <option value="">Seleccione Curso</option>
    {cursos.map((curso) => (
      <option key={curso.id_curso} value={curso.id_curso}>
        {curso.curso}
      </option>
    ))}
  </select>
) : (
  // Modo visualización: mostramos el curso asignado si existe
  cursos.find(
    (curso) =>
      curso.id_curso === parseInt(cursoSeleccionados[`${indexHora + 1}-${dia}`])
  )?.curso || "Sin Curso"
)}

        </CTableDataCell>
      ))
    )}
  </CTableRow>
))}

</CTableBody>

          </CTable>
        </>
      )}
    </div>
  );
}
