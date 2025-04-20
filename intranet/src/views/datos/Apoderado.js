import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EstudianteTable from "./components/tables/EstudianteTable";
import ApoderadoDetalle from "./components/detalle/ApoderadoDetalle";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EstudianteTable />} />
        <Route path="/apoderado/:id" element={<ApoderadoDetalle />} />
      </Routes>
    </Router>
  );
}

export default App;
