import React, { useState } from "react";
import { useEffect } from "react"; // ya debe estar probablemente
import { CFormSelect } from '@coreui/react';
import Select from 'react-select';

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
  const [formDataMatricula, setFormDataMatricula] = useState({
    estudiante: '',
    grado: '',
    pago: '',
    pension: '',
    fecha: ''
  });
  const [grados, setGrados] = useState([]);
  const gradoOptions = grados.map((grado) => ({
    value: grado.id,
    label: `${grado.aula} - ${grado.grado} - SECCIÓN ${grado.seccion} - ${grado.nivel?.toUpperCase() || ''}`,
  }));
  useEffect(() => {
    fetch("http://localhost:3001/api/grados")
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener los grados");
        return res.json();
      })
      .then((data) => {
        setGrados(data); // Asumiendo que `data` es un array de objetos con propiedades como id y nombre
      })
      .catch((err) => {
        console.error("Error al cargar grados:", err);
      });
}, []);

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
  const handleChangeUsuario = (e) => {
    const { name, value } = e.target;
    setFormUsuario(prev => ({ ...prev, [name]: value }));
  };
  
  const handleChangeMatricula = (e) => {
    const { name, value } = e.target;
    setFormDataMatricula((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      estudiante: formData,
      apoderados: apoderados,
      matricula:  formDataMatricula,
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
        alert("Matrícula registrada correctamente");
        navigate("/dashboard"); // Redirige si quieres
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

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "15px",
        marginTop: "15px"
      }}
    >
      <div>
        <CFormInput name="codigo" label="Código" value={formData.codigo} onChange={handleChange} required />
      </div>
      <div>
        <CFormInput name="nombres" label="Nombres" value={formData.nombres} onChange={handleChange} required />
      </div>

      <div>
        <CFormInput name="apellidos" label="Apellidos" value={formData.apellidos} onChange={handleChange} required />
      </div>
      <div>
        <CFormInput type="date" name="fec_nacimiento" label="Fecha de nacimiento" value={formData.fec_nacimiento} onChange={handleChange} required />
      </div>

      <div>
        <CFormInput name="dni" label="DNI" value={formData.dni} onChange={handleChange} required />
      </div>
      <div>
        <CFormInput name="sexo" label="Género (M/F)" value={formData.sexo} onChange={handleChange} required />
      </div>

      <div>
        <CFormInput name="direccion" label="Dirección" value={formData.direccion} onChange={handleChange} />
      </div>
      <div>
        <CFormInput name="telefono" label="Teléfono" value={formData.telefono} onChange={handleChange} />
      </div>

      <div>
        <CFormInput name="email" label="Correo electrónico" value={formData.email} onChange={handleChange} />
      </div>
    </div>
  </div>
)}
            {/* Paso 2: Formulario de Apoderados */}
            {currentStep === 2 && (
  <div>
    <strong>Formulario del Apoderado:</strong>

    {apoderados.map((apoderado, index) => (
      <div key={index} style={{ marginTop: "20px" }}>
<strong style={{ marginBottom: "10px", color: "red", fontSize: "15px", display: "block" }}>
  Apoderado {index + 1}:
</strong>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
          }}
        >
          <div>
            <CFormInput
              name="nombres"
              label="Nombres del Apoderado"
              value={apoderado.nombres}
              onChange={(e) => handleApoderadoChange(index, e)}
              required
            />
          </div>
          <div>
            <CFormInput
              name="apellidos"
              label="Apellidos del Apoderado"
              value={apoderado.apellidos}
              onChange={(e) => handleApoderadoChange(index, e)}
              required
            />
          </div>

          <div>
            <CFormInput
              name="dni"
              label="DNI del Apoderado"
              value={apoderado.dni}
              onChange={(e) => handleApoderadoChange(index, e)}
              required
            />
          </div>
          <div>
            <CFormInput
              name="direccion"
              label="Dirección del Apoderado"
              value={apoderado.direccion}
              onChange={(e) => handleApoderadoChange(index, e)}
            />
          </div>

          <div>
            <CFormInput
              name="telefono"
              label="Teléfono del Apoderado"
              value={apoderado.telefono}
              onChange={(e) => handleApoderadoChange(index, e)}
            />
          </div>
          <div>
            <CFormInput
              name="email"
              label="Correo del Apoderado"
              value={apoderado.email}
              onChange={(e) => handleApoderadoChange(index, e)}
            />
          </div>

          <div>
            <CFormInput
              name="parentezco"
              label="Parentesco"
              value={apoderado.parentezco}
              onChange={(e) => handleApoderadoChange(index, e)}
              required
            />
          </div>
        </div>
      </div>
    ))}

    <div className="mt-3">
      <CButton color="secondary" onClick={addApoderado}>
        +
      </CButton>
    </div>
  </div>
)}
            <div className="mt-3">
 
            {/* Botones de navegación */}
<div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px" }}>
  {currentStep === 1 && (
    <CButton
      color="primary"
      onClick={() => setCurrentStep(2)}  // Avanzar al formulario de apoderado
    >
      Next
    </CButton>
  )}
</div>


{currentStep === 2 && (
  <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
    <CButton
      color="secondary"
      onClick={() => setCurrentStep(1)}
    >
      Back
    </CButton>

    <CButton
      color="primary"
      onClick={() => setCurrentStep(3)}
    >
      Next
    </CButton>
  </div>
)}
{/* Paso 3: Formulario de Matrícula */}
{currentStep === 3 && (
  <div>
    <strong>Formulario de Matrícula:</strong>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "15px",
        marginTop: "15px"
      }}
    >
      <div>
  <CFormInput
    label="Estudiante"
    value={`${formData.nombres} ${formData.apellidos}`}
    disabled
  />
</div>

<div>
  <label style={{marginBottom: "5px", display: "block" }}>
    Grado
  </label>
  <Select
  name="grado"
  options={gradoOptions}
  value={gradoOptions.find(option => option.value === formDataMatricula.grado)}
  onChange={(selectedOption) => {
    handleChangeMatricula({
      target: {
        name: 'grado',
        value: selectedOption ? selectedOption.value : '', // Guarda solo el ID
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
          step="0.01" // Permite decimales
          label="Monto"
          value={formDataMatricula.monto}
          onChange={handleChangeMatricula}
        />
      </div>

      <div>
        <CFormInput
          name="pension"
          type="number"
          step="0.01" // Permite decimales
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
    value={formDataMatricula.fecha} // Valor predeterminado de la fecha de hoy
    onChange={handleChangeMatricula}
    placeholder="Seleccione una fecha" // Placeholder visible si no hay valor
  />
</div>
<div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "20px" }}>
    <CButton
      color="secondary"
      onClick={() => setCurrentStep(2)}
    >
      Back
    </CButton>

    <CButton
      type="submit"
      color="primary"
    >
      Finalizar
    </CButton>
  </div>
  </div>
  </div>
)}
</div>
          </CForm>
        </CCardBody>
      </CCard>
    </CCol>
  );
}
