import React, { useState } from "react";
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CButton,
} from "@coreui/react";
import { useNavigate } from "react-router-dom";

export default function RegistrarEstudiante() {
  const [formData, setFormData] = useState({
    codigo: "",
    nombres: "",
    apellidos: "",
    fec_nacimiento: "",
    dni: "",
    sexo: "",
    direccion: "",
    telefono: "",
    email: "",
    estado: "Activo",
  });

  const [apoderados, setApoderados] = useState([
    { nombres: "", apellidos: "", dni: "", direccion: "", telefono: "", email: "", parentezco: "" },
  ]);

  const [currentStep, setCurrentStep] = useState(1);  // Controla en qué paso del formulario estamos
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApoderadoChange = (index, e) => {
    const { name, value } = e.target;
    const newApoderados = [...apoderados];
    newApoderados[index][name] = value;
    setApoderados(newApoderados);
  };

  const addApoderado = () => {
    setApoderados([...apoderados, { nombres: "", apellidos: "", dni: "", direccion: "", telefono: "", email: "", parentezco: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      estudiante: formData,
      apoderados: apoderados,
    };

    fetch("http://localhost:3001/api/estudiantes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al registrar");
        return res.json();
      })
      .then(() => {
        alert("Estudiante y apoderados registrados correctamente");
        navigate("/"); // Redirige si quieres
      })
      .catch((err) => {
        console.error(err);
        alert("Hubo un error al registrar");
      });
  };

  return (
    <CCol xs={12}>
      <CCard>
        <CCardHeader>
          <strong>Registrar Estudiante</strong>
        </CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit}>
            {/* Paso 1: Formulario del estudiante */}
            {currentStep === 1 && (
              <div>
                <strong>Formulario del Estudiante:</strong>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                  <CFormInput name="codigo" label="Código" value={formData.codigo} onChange={handleChange} required />
                  <CFormInput name="nombres" label="Nombres" value={formData.nombres} onChange={handleChange} required />
                  <CFormInput name="apellidos" label="Apellidos" value={formData.apellidos} onChange={handleChange} required />
                  <CFormInput type="date" name="fec_nacimiento" label="Fecha de nacimiento" value={formData.fec_nacimiento} onChange={handleChange} required />
                  <CFormInput name="dni" label="DNI" value={formData.dni} onChange={handleChange} required />
                  <CFormInput name="sexo" label="Género (M/F)" value={formData.sexo} onChange={handleChange} required />
                  <CFormInput name="direccion" label="Dirección" value={formData.direccion} onChange={handleChange} />
                  <CFormInput name="telefono" label="Teléfono" value={formData.telefono} onChange={handleChange} />
                  <CFormInput name="email" label="Correo electrónico" value={formData.email} onChange={handleChange} />
                </div>
              </div>
            )}

            {/* Paso 2: Formulario de Apoderados */}
            {currentStep === 2 && (
              <div>
                <h5 className="mt-4">Apoderados</h5>
                {apoderados.map((apoderado, index) => (
                  <div key={index} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
                    <CFormInput
                      name="nombres"
                      label="Nombres del Apoderado"
                      value={apoderado.nombres}
                      onChange={(e) => handleApoderadoChange(index, e)}
                      required
                    />
                    <CFormInput
                      name="apellidos"
                      label="Apellidos del Apoderado"
                      value={apoderado.apellidos}
                      onChange={(e) => handleApoderadoChange(index, e)}
                      required
                    />
                    <CFormInput
                      name="dni"
                      label="DNI del Apoderado"
                      value={apoderado.dni}
                      onChange={(e) => handleApoderadoChange(index, e)}
                      required
                    />
                    <CFormInput
                      name="direccion"
                      label="Dirección del Apoderado"
                      value={apoderado.direccion}
                      onChange={(e) => handleApoderadoChange(index, e)}
                    />
                    <CFormInput
                      name="telefono"
                      label="Teléfono del Apoderado"
                      value={apoderado.telefono}
                      onChange={(e) => handleApoderadoChange(index, e)}
                    />
                    <CFormInput
                      name="email"
                      label="Correo del Apoderado"
                      value={apoderado.email}
                      onChange={(e) => handleApoderadoChange(index, e)}
                    />
                    <CFormInput
                      name="parentezco"
                      label="Parentesco"
                      value={apoderado.parentezco}
                      onChange={(e) => handleApoderadoChange(index, e)}
                      required
                    />
                  </div>
                ))}

                <div className="mt-3">
                  <CButton color="secondary" onClick={addApoderado}>
                    Añadir más apoderados
                  </CButton>
                </div>
              </div>
            )}

            {/* Botones de navegación */}
            <div className="mt-3">
              {currentStep === 1 && (
                <CButton
                  color="primary"
                  onClick={() => setCurrentStep(2)}  // Avanzar al formulario de apoderado
                >
                  Next
                </CButton>
              )}

              {currentStep === 2 && (
                <>
                  <CButton
                    color="secondary"
                    onClick={() => setCurrentStep(1)}  // Regresar al formulario de estudiante
                  >
                    Back
                  </CButton>

                  <CButton
                    type="submit"
                    color="primary"
                  >
                    Registrar Estudiante y Apoderados
                  </CButton>
                </>
              )}
            </div>
          </CForm>
        </CCardBody>
      </CCard>
    </CCol>
  );
}
