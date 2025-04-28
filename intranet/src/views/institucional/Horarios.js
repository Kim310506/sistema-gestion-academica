import React, { useState } from "react";
import HorarioTable from "../../components/tables/HorarioTable";
export default function Horarios() {
  const [horarioSeleccionado, setHorarioSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <HorarioTable />
      </div>
    </div>

  );
}
