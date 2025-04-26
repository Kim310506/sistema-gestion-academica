import React from 'react';
import '../estilos/Footer.css';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  return (
    
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <img src="/src/assets/logosinfondo.png" alt="" />
          <h2>Institución Educativa</h2>
          <p>Formando líderes del mañana</p>
        </div>

        <div className="footer-links">
          <h3>Enlaces</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li> <Link to="/propuesta">Propuesta Educativa</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-contacto">
          <h3>Contacto</h3>
          <p><FaEnvelope /> 
          secretaria.academica@universityschool.edu.pe</p>
          <p><FaEnvelope />admision2023@universityschool.edu.pe</p>
          <p><FaPhone /> +51 917 586 853</p>
          <p><FaPhone /> +51 991 206 567</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} University School. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
