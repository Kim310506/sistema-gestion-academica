import React, { useState } from "react";
import AsistenciaTable from "../../components/tables/AsistenciaTable";
export default function Asistencia() {
  const [asistenciaSeleccionado, setAsistenciaSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <AsistenciaTable />
      </div>
    </div>

  );
}
