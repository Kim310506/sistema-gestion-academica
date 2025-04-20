import React, { useState } from "react";
import GradoTable from "../../components/tables/GradoTable";
import CursoTable from "../../components/tables/CursoTable";

export default function Grados() {
  const [gradoSeleccionado, setGradoSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <GradoTable onSelectGrado={setGradoSeleccionado} />
      </div>
      <div className="w-full lg:w-1/3">
        <CursoTable grado={gradoSeleccionado} />
      </div>
    </div>

  );
}
