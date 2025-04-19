import React from 'react';
import {
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaTiktok
} from 'react-icons/fa';
import '../estilos/redes.css'; // Puedes personalizar su estilo aquí

const Redes = () => {
  return (
    <div className="social-bar">
      <a href="#" className="facebook" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
      <a href="#" className="whatsapp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
      <a href="#" className="instagram" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
      <a href="#" className="youtube" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
      <a href="#" className="tiktok" target="_blank" rel="noopener noreferrer"><FaTiktok /></a>
    </div>
  );
};

export default Redes;
