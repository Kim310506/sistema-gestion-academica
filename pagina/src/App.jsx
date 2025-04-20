import React, { useState } from 'react';
import './App.css';

import { FaClipboardList, FaMoneyBill, FaIdCard, FaComments } from 'react-icons/fa';


export default function App() {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleSelect = (type) => {
    setSelectedCard(type);
  };

  const handleReset = () => {
    setSelectedCard(null);
  };

  return (
    <div className="App">


      {!selectedCard && (
        <section className="hero">
          <div className="hero-carousel">
            <div className="carousel">
              <div className="slides">
                <div className="slide-img"><img src="/src/assets/1.webp" alt="Imagen 1" /></div>
                <div className="slide-img"><img src="/src/assets/2.webp" alt="Imagen 2" /></div>
                <div className="slide-img"><img src="/src/assets/3.png" alt="Imagen 3" /></div>
              </div>
            </div>
          </div>
        </section>
      )}


      {selectedCard && (
        <section className="hero-simple">
          <div className="hero-image-wrapper">
            <a href="/">
              <img src="/src/assets/5.png" alt="Matrícula" />
            </a>
          </div>
        </section>
      )}


      {/* Sección Sobre Nosotros */}
      {!selectedCard && (
        <section className="about-us">
          <div className="about-us-container">
            <div className="about-us-grid">
              <div className="about-us-text">
                <h2 className="about-us-title">Sobre Nosotros</h2>
                <p className="about-us-description">
                  En [Nombre de la institución], nos dedicamos a proporcionar una educación de calidad a todos nuestros estudiantes, preparándolos para un futuro lleno de éxito. Nuestra misión es fomentar un ambiente de aprendizaje inclusivo, donde cada alumno pueda desarrollar su máximo potencial.
                </p>
                <p className="about-us-description">
                  Contamos con un equipo de profesionales comprometidos con la enseñanza y el desarrollo integral de cada estudiante. A lo largo de los años, hemos formado generaciones de estudiantes que hoy lideran en diversas áreas.
                </p>
                <p className="about-us-description">
                  ¡Únete a nosotros y forma parte de una institución que prioriza el bienestar y crecimiento académico de cada uno de sus miembros!
                </p>
              </div>
              <div className="about-us-image">
                <img src="/src/assets/4.png" alt="Imagen de la institución" />
              </div>
            </div>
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
            <p className="desc">(actual)</p>
          </div>
        </div>
      </section>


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
    </div>
  );
}

