import React from 'react';
import '../estilos/Footer.css';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>Institución Educativa</h2>
          <p>Formando líderes del mañana</p>
        </div>

        <div className="footer-links">
          <h3>Enlaces</h3>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-contacto">
          <h3>Contacto</h3>
          <p><FaEnvelope /> contacto@institucion.edu</p>
          <p><FaPhone /> +51 123 456 789</p>
          <div className="footer-redes">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Institución Educativa. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
