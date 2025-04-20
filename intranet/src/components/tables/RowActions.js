import React from "react";
import { FaPlus, FaEdit, FaEye, FaTrash } from "react-icons/fa";

export default function RowActions() {
  return (
    <div className="flex gap-1">
      <button className="bg-yellow-500 text-white p-1 rounded">
        <FaPlus size={12} />
      </button>
      <button className="bg-cyan-500 text-white p-1 rounded">
        <FaEdit size={12} />
      </button>
      <button className="bg-sky-500 text-white p-1 rounded">
        <FaEye size={12} />
      </button>
      <button className="bg-red-600 text-white p-1 rounded">
        <FaTrash size={12} />
      </button>
    </div>
  );
}
