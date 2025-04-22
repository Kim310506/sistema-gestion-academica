import React, { useState } from 'react';
import './App.css';
import { FaFacebook, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { FaClipboardList, FaMoneyBill, FaIdCard, FaComments } from 'react-icons/fa';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

import NoticiasCarousel from "./plantillas/NoticiasCarousel";



export default function App() {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleSelect = (type) => {
    setSelectedCard(type);
  };

  const handleReset = () => {
    setSelectedCard(null);
  };

  const ubicaciones = {
    sede1: {
      
      direccion: "  Uchupata Mz K - 3 Lt11, Los Olivos 15306",
      src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62448.18088528437!2d-77.1594518513672!3d-11.973718899999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105cfc71b28bb01%3A0xe4642a16a3b508fb!2sIEP%20University%20School%20Los%20Olivos%20-%20Inicial%2C%20Primaria%20y%20Secundaria!5e0!3m2!1ses!2spe!4v1745204250249!5m2!1ses!2spe", // tu URL real
    },
    sede2: {
      
      direccion: "  Av. Camino Real Mz. Q Lt. 12 y 13 Prog. Viv. Santa Rosa, Carabayllo",
      src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62470.7246565312!2d-77.10314535136717!3d-11.87579489999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d1ca03917435%3A0x172d09eeb6f5b00d!2sIEP%20University%20School%20Carabayllo%20-%20Nivel%20Primaria%20y%20Secundaria!5e0!3m2!1ses!2spe!4v1745204280529!5m2!1ses!2spe", // tu URL real
    },
  };
  
  const [sedeActiva, setSedeActiva] = useState("sede1");



  

  return (
    <div className="App">


      {!selectedCard && (
        <section className="hero">
          <div className="hero-overlay">
            <h1 className="hero-title">Sé extraordinario con nosotros y construye un futuro brillante</h1>
            <p className="hero-subtitle">Formamos líderes del mañana con educación de calidad.</p>
            <a href="#nosotros" className="hero-button">Matriculate YA!</a>
          </div>
          <button className="scroll-down-button" onClick={() => {
              const nextSection = document.getElementById("nosotros");
              if (nextSection) {
                nextSection.scrollIntoView({ behavior: "smooth" });
              }
            }}>↓</button>
        </section>
      )}


      {selectedCard && (
        <section className="hero-simple">
          <div className="hero-image-wrapper">
            <a href="/">
              <img src="/src/assets/nosotrosbg.jpeg" alt="Matrícula" />
            </a>
          </div>
        </section>
      )}

      {/* Enrollment Options */}
      <section className="enrollment">
              <div className="card" onClick={() => handleSelect("nuevo")}>
                <div className="icon">＋</div>
                <div className="card-text">
                  <p className="subtitle">ALUMNO</p>
                  <p className="title">NUEVO</p>
                </div>
              </div>

              <div className="card" onClick={() => handleSelect("traslado")}>
                <div className="icon">⇄</div>
                <div className="card-text">
                  <p className="subtitle">ALUMNO</p>
                  <p className="title">TRASLADO</p>
                </div>
              </div>

              <div className="card" onClick={() => handleSelect("regular")}>
                <div className="icon">★</div>
                <div className="card-text">
                  <p className="subtitle">ALUMNO</p>
                  <p className="title">REGULAR</p>
                </div>
              </div>
            </section>


      {/* Sección Sobre Nosotros */}
      {!selectedCard && (
        <section className="about-us" id='nosotros'>
          <div className="about-us-container">
            <div className="about-us-grid">
              <div className="about-us-text">
                <h2 className="about-us-title">¿Por qué elegir <span className='spancolor'>University School?</span></h2>
                <p className="about-us-description">En University School no solo formamos estudiantes, formamos líderes con propósito. Somos una comunidad educativa comprometida con el crecimiento académico, 
                  personal y emocional de cada alumno, preparándolos para enfrentar los retos del mundo con confianza, creatividad y carácter.</p>
                <div className='icon-text'>
                  <div className='info-nosotros'>
                    <img src="/src/assets/excelencia.jpg" alt="" />
                    <p className="about-us-description">Combinamos una base académica sólida con metodologías innovadoras para formar estudiantes con habilidades críticas, comunicativas y tecnológicas, 
                      listos para afrontar los retos.</p>
                  </div>

                  <div className='info-nosotros'>
                    <img src="/src/assets/respeto.jpg" alt="" />
                    <p className="about-us-description">Nuestro enfoque educativo combina una sólida base académica con metodologías innovadoras, 
                      desarrollando habilidades críticas, comunicativas y tecnológicas.</p>
                  </div>

                </div>
                <p className="about-us-description">
                  Contamos con un equipo de profesionales comprometidos con la enseñanza y el desarrollo integral de cada estudiante. A lo largo de los años, hemos formado generaciones de estudiantes que hoy lideran en diversas áreas.
                </p>
                <p className="about-us-description">
                  ¡Únete a nosotros y forma parte de una institución que prioriza el bienestar y crecimiento académico de cada uno de sus miembros!
                </p>
              </div>
              <div className="about-us-image">
                <img src="/src/assets/sedeolivos.jpg" alt="Imagen de la institución" />
              </div>
            </div>
          </div>
        </section>
      )}



      {/* Steps Section */}
      {selectedCard && (
        <section className="steps">
          <div className="steps-container">
            <h2 className="steps-title">Proceso de matrícula: {selectedCard.toUpperCase()}</h2>
            <div className="steps-grid">
              <div className="column">
                {selectedCard === 'regular' ? (
                  <div className="step"><FaClipboardList className="step-icon" /> Inscripción:
                    <ul>
                      <li>Actualizar ficha de matrícula 2025.</li>
                    </ul>
                  </div>
                ) : (
                  <>
                    <div className="step"><FaClipboardList className="step-icon" /> Paso 1: Completar la ficha de admisión 2025.</div>
                    <div className="step"><FaMoneyBill className="step-icon" /> Paso 3:
                      <ul>
                        <li>Pago de matrícula</li>
                        <li>Firma del compromiso de matrícula</li>
                        <li>Ficha médica del estudiante</li>
                      </ul>
                    </div>
                  </>
                )}
              </div>

              <div className="column">
                {selectedCard === 'regular' ? (
                  <div className="step"><FaMoneyBill className="step-icon" /> Paso 2:
                    <ul>
                      <li>Firmar el Compromiso de matrícula 2025.</li>
                      <li>Completar y firmar la ficha médica del estudiante.</li>
                    </ul>
                  </div>
                ) : (
                  <>
                    <div className="step"><FaIdCard className="step-icon" /> Paso 2: Documentos solicitados:
                      <ul>
                        <li>DNI del alumno (ambos lados)</li>
                        <li>DNI del P.F. y/o apoderado (ambos lados)</li>
                        <li>Libreta de notas</li>
                        <li>Cartilla de vacunación</li>
                      </ul>
                    </div>
                    <div className="step"><FaComments className="step-icon" /> Paso 4:
                      <ul>
                        <li>Entrevista con padres y coordinación o psicóloga.</li>
                      </ul>
                    </div>
                  </>
                )}
              </div>
            </div>
            <button className="back-button" onClick={handleReset}>← Volver</button>
          </div>
        </section>
      )}

    {!selectedCard && (
        <section className='frase'>
          <div className='fr-text relative text-center px-8 py-6 max-w-3xl mx-auto'>

            <div className='frase-h3'>
              <FaQuoteLeft className="quote-left" />
              <h3>
                La educación es el arma más poderosa que puedes usar para cambiar el mundo.
              </h3>
              <FaQuoteRight className="quote-right" />
            </div>

            <p className='mt-4 text-sm text-gray-600'>— Nelson Mandela</p>
          </div>
        </section>
      )}





      {!selectedCard && (
        <section className='sedes' id='sede'>
          <div className="mapita">
            <iframe 
              title="Mapa del colegio"
              src={ubicaciones[sedeActiva].src}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className='info-map'>
              <div className='info-map-text'>
                <h2>Estamos cerca de ti con nuestras dos sedes</h2>
              </div>

              <div className="directions">
                {Object.entries(ubicaciones).map(([key, value]) => (
                  <button
              
                    key={key}
                    onClick={() => setSedeActiva(key)}
                    className="sede-direction"
                  >
                    <FaMapMarkerAlt className="text-blue-600 mt-1" />
                    {value.nombre}
                    <span className="text-xs text-gray-600">{value.direccion}</span>
                  </button>
                ))}
              </div>

            </div>
            
          </div>
        </section>
      )}

      {!selectedCard && (
        <section className="noticias" id="noticias">
    
            <div className="noticias-header">
              <h2 className="text-3xl font-bold text-center">Últimas<span className='spancolor'> Noticias</span></h2>
              <p className="text-center text-gray-600 mb-4">Mantente 
                informado con las noticias más relevantes de nuestra institución. <br /> Conoce todo lo que impulsa el crecimiento y la innovación en nuestra comunidad educativa.</p>
            </div>
            <div className="noticias-carousel max-w-4xl mx-auto">
            <NoticiasCarousel />
            </div>
      
        </section>
      )}


      


      {!selectedCard && (
        <section className="media">
          <div className='social'>
            <div className="social-text">
              <h2>Entérate más en nuestras redes sociales</h2>
              <div className='redes'>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="facebooks"><FaFacebook /></a>
                <a href="https://wa.me/123456789" target="_blank" rel="noopener noreferrer" className="whatsapps"><FaWhatsapp /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagrams"><FaInstagram /></a>
                <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" className="tiktoks"><SiTiktok /></a>
              </div>
            </div>
          </div>

        </section>
      )}

  

    </div>
  );
}

