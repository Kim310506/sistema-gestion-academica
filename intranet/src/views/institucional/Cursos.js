import React, { useState } from "react";
import CursoTable from "../../components/tables/CursoTable";

export default function Cursos() {
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-1/3">
        <CursoTable curso={cursoSeleccionado} />
      </div>
    </div>

  );
}
