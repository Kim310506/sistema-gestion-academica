import React, { useState } from "react";
import EstudianteTable from "../../components/tables/EstudianteTable";

export default function Estudiantes() {
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <EstudianteTable onSelectEstudiante={setEstudianteSeleccionado} />
      </div>

    </div>

  );
}
