import React, { useState } from "react";
import EmpleadoTable from "../../components/tables/EmpleadoTable";

export default function Empleados() {
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <EmpleadoTable onSelectEmpleado={setEmpleadoSeleccionado} />
      </div>

    </div>

  );
}
