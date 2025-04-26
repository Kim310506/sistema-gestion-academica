import React, { useState, useEffect } from "react";

export default function GradosCursos() {
  const [grados, setGrados] = useState([]); // Estado para almacenar los grados
  const [cursos, setCursos] = useState([]); // Estado para almacenar los cursos
  const [gradoSeleccionado, setGradoSeleccionado] = useState(null); // Grado seleccionado
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null); // Curso seleccionado para ver notas

  // Fetch para obtener los grados desde la API
  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => res.json())
      .then((data) => setGrados(data)) // Guardamos los grados en el estado
      .catch((err) => console.error("Error al obtener grados:", err));
  }, []);

  // Función para cargar los cursos de un grado
  const fetchCursos = (idGrado) => {
    if (idGrado) {
      fetch(`http://localhost:3001/api/grados/${idGrado}/cursos`)
        .then((res) => res.json())
        .then((data) => setCursos(data)) // Guardamos los cursos en el estado
        .catch((err) => console.error("Error al cargar cursos:", err));
    }
  };

  // Maneja el clic en un grado
  const handleGradoClick = (idGrado) => {
    setGradoSeleccionado(idGrado); // Actualiza el grado seleccionado
    fetchCursos(idGrado); // Carga los cursos del grado seleccionado
  };

  // Obtener las notas para el curso seleccionado
  const obtenerNotas = () => {
    if (cursoSeleccionado) {
      fetch(`http://localhost:3001/api/notas/${cursoSeleccionado}`)
        .then((res) => res.json())
        .then((data) => console.log(data)) // Aquí solo lo mostramos por consola, puedes renderizarlo
        .catch((err) => console.error("Error al obtener notas:", err));
    }
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Columna de Grados */}
      <div
        style={{
          width: "200px",
          borderRight: "1px solid #ccc",
          padding: "10px",
        }}
      >
        <h5>Grados</h5>
        {grados.length > 0 ? (
          grados.map((grado) => (
            <button
              key={grado.id}
              onClick={() => handleGradoClick(grado.id)} // Cargar cursos al seleccionar un grado
              style={{
                display: "block",
                width: "100%",
                marginBottom: "5px",
                backgroundColor:
                  gradoSeleccionado === grado.id ? "#007bff" : "#f8f9fa",
                color: gradoSeleccionado === grado.id ? "white" : "black",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {grado.grado}
            </button>
          ))
        ) : (
          <p>Cargando grados...</p>
        )}
      </div>

      {/* Columna de Cursos */}
      <div style={{ flex: 1, padding: "10px" }}>
        <h5>Cursos</h5>
        {gradoSeleccionado ? (
          cursos.length > 0 ? (
            <ul>
              {cursos.map((curso) => (
                <li
                  key={curso.id}
                  style={{ cursor: "pointer", marginBottom: "10px" }}
                  onClick={() => {
                    setCursoSeleccionado(curso.id); // Establecer el curso seleccionado
                    obtenerNotas(); // Llamar a la función para obtener las notas
                  }}
                >
                  {curso.nombre}
                </li>
              ))}
            </ul>
          ) : (
            <p>No hay cursos disponibles para este grado.</p>
          )
        ) : (
          <p>Selecciona un grado para ver sus cursos.</p>
        )}

        {/* Mostrar la tabla de notas cuando un curso es seleccionado */}
        {cursoSeleccionado && (
          <div style={{ marginTop: "20px" }}>
            <h5>Notas del Curso</h5>
            {/* Aquí puedes renderizar la tabla de notas, por ejemplo: */}
            <table>
              <thead>
                <tr>
                  <th>Estudiante</th>
                  <th>PC1</th>
                  <th>PC2</th>
                  <th>PC3</th>
                  <th>PC4</th>
                  <th>EM I</th>
                  <th>EM II</th>
                  <th>EB</th>
                  <th>Promedio</th>
                </tr>
              </thead>
              <tbody>
                {/* Aquí deberías mapear las notas obtenidas desde la API */}
                <tr>
                  <td>Juan Pérez</td>
                  <td>15</td>
                  <td>18</td>
                  <td>20</td>
                  <td>19</td>
                  <td>17</td>
                  <td>18</td>
                  <td>16</td>
                  <td>18</td>
                </tr>
                <tr>
                  <td>Ana García</td>
                  <td>12</td>
                  <td>14</td>
                  <td>16</td>
                  <td>15</td>
                  <td>17</td>
                  <td>16</td>
                  <td>15</td>
                  <td>16</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
