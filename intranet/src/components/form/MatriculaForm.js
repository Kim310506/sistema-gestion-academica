import React, { useState, useEffect } from "react";
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CButton,
} from "@coreui/react";
import Select from "react-select";
import { useNavigate } from "react-router-dom";

export default function RegistrarEstudiante() {
  const navigate = useNavigate();

  const [formDataMatricula, setFormDataMatricula] = useState({
    estudiante: '',
    grado: '',
    pago: '',
    pension: '',
    fecha: ''
  });

  const [grados, setGrados] = useState([]);
  const [estudiantes, setEstudiantes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener los grados");
        return res.json();
      })
      .then((data) => setGrados(data))
      .catch((err) => console.error("Error al cargar grados:", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3001/api/estudiantes")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener los estudiantes");
        return res.json();
      })
      .then((data) => setEstudiantes(data))
      .catch((err) => console.error("Error al cargar estudiantes:", err));
  }, []);

  const gradoOptions = grados.map((grado) => ({
    value: grado.id,
    label: `${grado.aula} - ${grado.grado} - SECCIÓN ${grado.seccion} - ${grado.nivel?.toUpperCase() || ''}`
  }));

  const estudianteOptions = estudiantes.map((est) => ({
    value: est.id,
    label: `${est.nombres} ${est.apellidos}`
  }));

  const handleChangeMatricula = (e) => {
    const { name, value } = e.target;
    setFormDataMatricula(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Asegúrate de que el formato de los datos sea el esperado para la consulta SQL
    const { estudiante, grado, pago, pension, fecha } = formDataMatricula;
  
    const data = {
      id_estudiante: estudiante,
      id_grado: grado,
      pago: pago,
      pension: pension,
      fecha: fecha,
    };
  
    // Hacemos la solicitud POST al backend
    fetch("http://localhost:3001/api/matricula", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al registrar matrícula");
        return res.json();
      })
      .then(() => {
        alert("Matrícula registrada correctamente");
        navigate("/dashboard"); // Redirigir después de la inserción
      })
      .catch((err) => {
        console.error("Error al registrar matrícula:", err);
        alert("Hubo un error al registrar la matrícula");
      });
  };
  

  return (
    <CCol xs={12}>
      <CCard>
        <CCardHeader><strong>Formulario de Matrícula</strong></CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>

              <div>
                <label style={{ marginBottom: "5px", display: "block" }}>Estudiante</label>
                <Select
                  name="estudiante"
                  options={estudianteOptions}
                  value={estudianteOptions.find(option => option.value === formDataMatricula.estudiante)}
                  onChange={(selectedOption) => {
                    handleChangeMatricula({
                      target: {
                        name: "estudiante",
                        value: selectedOption ? selectedOption.value : "",
                      },
                    });
                  }}
                  placeholder="Seleccione un estudiante..."
                  isClearable
                />
              </div>

              <div>
                <label style={{ marginBottom: "5px", display: "block" }}>Grado</label>
                <Select
                  name="grado"
                  options={gradoOptions}
                  value={gradoOptions.find(option => option.value === formDataMatricula.grado)}
                  onChange={(selectedOption) => {
                    handleChangeMatricula({
                      target: {
                        name: "grado",
                        value: selectedOption ? selectedOption.value : "",
                      },
                    });
                  }}
                  placeholder="Seleccione un grado..."
                  isClearable
                />
              </div>

              <div>
                <CFormInput
                  name="pago"
                  type="number"
                  step="0.01"
                  label="Monto"
                  value={formDataMatricula.pago}
                  onChange={handleChangeMatricula}
                />
              </div>

              <div>
                <CFormInput
                  name="pension"
                  type="number"
                  step="0.01"
                  label="Pensión"
                  value={formDataMatricula.pension}
                  onChange={handleChangeMatricula}
                />
              </div>

              <div>
                <CFormInput
                  type="date"
                  name="fecha"
                  label="Fecha de Matrícula"
                  value={formDataMatricula.fecha}
                  onChange={handleChangeMatricula}
                />
              </div>
            </div>

            <div style={{ marginTop: "20px", textAlign: "right" }}>
              <CButton type="submit" color="primary">
                Finalizar Matrícula
              </CButton>
            </div>
          </CForm>
        </CCardBody>
      </CCard>
    </CCol>
  );
}
