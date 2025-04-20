import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmpleadoTable from "./components/tables/EmpleadoTable";
import ContratoDetalle from "./components/detalle/ContratoDetalle";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EmpleadoTable />} />
        <Route path="/contrato/:id" element={<ContratoDetalle />} />
      </Routes>
    </Router>
  );
}

export default App;
