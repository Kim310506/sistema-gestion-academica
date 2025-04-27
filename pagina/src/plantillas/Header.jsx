// src/plantillas/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';
import '../estilos/header.css';

const Header = () => {
  return (
    <>
      <header className="header">
        <div className="logo">
          <Link to="/">
            <img className='logoimg' src="/src/assets/logo university.png" alt="Logo" />
          </Link>
        </div>
        <nav className="nav">

        <Link to="/">INICIO</Link>
          <Link to="/propuestaeducativa">PROPUESTA EDUCATIVA</Link>
          <Link to="/nosotros">NOSOTROS</Link>
          <Link to="/Reglamento">REGLAMENTO INTERNO</Link>

          <Link to="/propuesta">PROPUESTA EDUCATIVA</Link>
          <Link to="/nosotros">NOSOTROS</Link>
          <Link to="/reglamento">REGLAMENTO INTERNO</Link>
          <Link to="/sedes">SEDES</Link>

          <Link to="/contacto">CONTÁCTANOS</Link>
          <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">
            <FaUser className="user-icon" />
          </a>

        </nav>
      </header>
    </>

  );
};

export default Header;
