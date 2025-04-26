import React, { useState } from "react";
import { CCard, CCardBody, CCardHeader, CCol, CForm, CFormInput, CButton, CFormSelect } from "@coreui/react";
import { useNavigate } from "react-router-dom";

export default function RegistrarEmpleado() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    fec_nacimiento: "",
    dni: "",
    email: "",
    sexo: "",
    telefono: "",
    direccion: "",
    tipo_cuenta: "",
    num_cuenta: "",
    cargo: "",
    sueldo: "",
    fecha_inicio: "",
    fecha_fin: ""
  });
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Validación opcional de campos vacíos
    for (const campo in formData) {
      if (formData[campo] === "") {
        alert(`Por favor complete el campo: ${campo}`);
        return;
      }
    }
  
    // Envío de datos al backend
    fetch("http://localhost:3001/api/empleados", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al registrar empleado");
        return res.json();
      })
      .then(() => {
        alert("Empleado registrado correctamente");
        navigate("/dashboard");
      })
      .catch((err) => {
        console.error(err);
        alert("Hubo un error al registrar empleado");
      });
  };
  
  return (
    <CCol xs={12}>
      <CCard>
        <CCardHeader>
          <strong>Formulario de Registro de Empleado</strong>
        </CCardHeader>
        <CCardBody>
        <CForm onSubmit={handleSubmit}>
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
    {/* Datos personales */}
    <div>
      <CFormInput name="nombres" label="Nombres" value={formData.nombres} onChange={handleChange} />
    </div>
    <div>
      <CFormInput name="apellidos" label="Apellidos" value={formData.apellidos} onChange={handleChange} />
    </div>
    <div>
      <CFormInput name="fec_nacimiento" type="date" label="Fecha de Nacimiento" value={formData.fec_nacimiento} onChange={handleChange} />
    </div>
    <div>
      <CFormInput name="dni" label="DNI" value={formData.dni} onChange={handleChange} />
    </div>
    <div>
      <CFormInput name="email" type="email" label="Email" value={formData.email} onChange={handleChange} />
    </div>
    <div>
      <CFormSelect name="sexo" label="Género" value={formData.sexo} onChange={handleChange}>
        <option value="">Seleccione Género</option>
        <option value="M">Masculino</option>
        <option value="F">Femenino</option>
      </CFormSelect>
    </div>
    <div>
      <CFormInput name="telefono" label="Teléfono" value={formData.telefono} onChange={handleChange} />
    </div>
    <div>
      <CFormInput name="direccion" label="Dirección" value={formData.direccion} onChange={handleChange} />
    </div>
    <div>
      <CFormSelect name="tipo_cuenta" label="Tipo de Cuenta" value={formData.tipo_cuenta} onChange={handleChange}>
        <option value="">Seleccione Tipo de Cuenta</option>
        <option value="BCP">BCP</option>
        <option value="Interbank">Interbank</option>
        <option value="Scotiabank">Scotiabank</option>
        <option value="BBVA">BBVA</option>
      </CFormSelect>
    </div>
    <div>
      <CFormInput name="num_cuenta" label="Número de Cuenta" value={formData.num_cuenta} onChange={handleChange} />
    </div>
    <div>
      <CFormSelect name="cargo" label="Cargo" value={formData.cargo} onChange={handleChange}>
        <option value="">Seleccione Cargo</option>
        <option value="Docente">Docente</option>
        <option value="Secretario">Secretario(a)</option>
        <option value="Administrador">Administrador(a)</option>
        <option value="Auxiliar">Auxiliar</option>
      </CFormSelect>
    </div>

    {/* Datos del contrato */}
    <div>
      <CFormInput
        name="sueldo"
        type="number"
        label="Sueldo"
        value={formData.sueldo}
        onChange={handleChange}
      />
    </div>
    <div>
      <CFormInput
        name="fecha_inicio"
        type="date"
        label="Fecha de Inicio de Contrato"
        value={formData.fecha_inicio}
        onChange={handleChange}
      />
    </div>
    <div>
      <CFormInput
        name="fecha_fin"
        type="date"
        label="Fecha de Fin de Contrato"
        value={formData.fecha_fin}
        onChange={handleChange}
      />
    </div>
  </div>

  <div style={{ marginTop: "20px", textAlign: "right" }}>
    <CButton type="submit" color="primary">Registrar</CButton>
  </div>
</CForm>
        </CCardBody>
      </CCard>
    </CCol>
  );
}
