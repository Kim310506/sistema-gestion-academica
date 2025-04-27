// src/plantillas/Layout.jsx
import React from 'react';
import Header from './Header';
import Redes from './Redes';
import Footer from './Footer';
import AsistenteVirtual from '../paginas/Asisttente_Virtual';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Redes />
      <Footer/>
      <AsistenteVirtual /> {/* Aquí se añade el asistente */}
    </>
  );
};

export default Layout;
