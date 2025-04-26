import React, { useState } from "react";
import NotaTable from "../../components/tables/NotaTable";
export default function Notas() {
  const [notaSeleccionado, setNotaSeleccionado] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <NotaTable onSelectNota={setNotaSeleccionado} />
      </div>
    </div>

  );
}
