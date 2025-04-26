import React, { useState } from "react";
import PensionTable from "../../components/tables/PensionTable";

export default function Pension() {

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4">
      <div className="w-full lg:w-2/3">
        <PensionTable />
      </div>

    </div>

  );
}
