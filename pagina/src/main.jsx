// src/main.jsx o src/index.jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';
import Layout from '../src/plantillas/Layout';
import App from './App';
import Prouesta from '../src/paginas/Propuesta_Educ';
import Nosotros from '../src/paginas/Nosotros';
import Contacto from '../src/paginas/Contacto';

import Reglamento from './paginas/ReglamentoInterno';
import PropuestaEducativa from './paginas/PropuestEdu';

import Reglamento from '../src/paginas/Reglamento';
import Sedes from '../src/paginas/Sedes';


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<App />} />
          <Route path="propuesta" element={<Prouesta />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="reglamento" element={<Reglamento />} />
          <Route path="sedes" element={<Sedes />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="reglamento" element={<Reglamento />} />
          <Route path="propuestaeducativa" element={<PropuestaEducativa />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
