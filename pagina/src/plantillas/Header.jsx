// src/plantillas/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';  // Importamos el ícono de "Usuario"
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
          <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">
            <FaUser className="user-icon" />
          </a>
      </nav>
    </header>
  );
};

export default Header;
