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
      <a href="https://www.facebook.com/iepuniversityschool" className="facebook" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
      <a href="https://api.whatsapp.com/send?phone=51991206567" className="whatsapp" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
      <a href="https://www.instagram.com/colegiouniversityschool?igsh=MTh1NTByN242M2s5Yg%3D%3D" className="instagram" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
      <a href="https://www.youtube.com/@ColegiosUniversitySchool" className="youtube" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
      <a href="https://www.tiktok.com/@universityschoolcentral" className="tiktok" target="_blank" rel="noopener noreferrer"><FaTiktok /></a>
    </div>
  );
};

export default Redes;
