// src/plantillas/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../estilos/header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <img src="/src/assets/6.gif" alt="Logo" />
        </Link>
      </div>
      <nav className="nav">
        <a href="#">PROPUESTA EDUCATIVA</a>
        <a href="#">SEDES</a>
        <a href="#">REGLAMENTO INTERNO</a>
        <a href="#">BLOG</a>
        <Link to="/contacto">CONTÁCTANOS</Link> {/* ✅ Aquí se usa Link */}
        <Link to="/nosotros">NOSOTROS</Link> {/* ✅ Aquí se usa Link */}
      </nav>
    </header>
  );
};

export default Header;
