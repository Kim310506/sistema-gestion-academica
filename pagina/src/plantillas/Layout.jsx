// src/plantillas/Layout.jsx
import React from 'react';
import Header from './Header';
import Redes from './Redes';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Redes />
      <Footer/>
    </>
  );
};

export default Layout;
