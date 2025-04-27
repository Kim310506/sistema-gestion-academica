import React, { useState } from 'react';
import { FaChild, FaBookOpen, FaGraduationCap, FaBrain, FaHandsHelping, FaLaptopCode, FaFlask, FaGlobe, FaPalette } from 'react-icons/fa';
import { motion } from 'framer-motion';
import '../estilos/PropuestaEdu.css';

const PropuestaEducativa = () => {
  const [activeLevel, setActiveLevel] = useState('inicial');

  const niveles = [
    { 
      id: 'inicial', 
      title: 'Inicial', 
      icon: <FaChild />, 
      color: '#77c801',
      image: '/src/assets/inicial.jpeg',
      ageRange: '3-5 años',
   
      features: [
        {
          icon: <FaBrain />,
          title: 'Desarrollo Cognitivo',
          items: [
            'Estimulación temprana multisensorial',
            'Introducción lúdica a las matemáticas',
            'Actividades de motricidad fina',
            'Programa de lectoescritura creativa'
          ]
        },
        {
          icon: <FaHandsHelping />,
          title: 'Habilidades Sociales',
          items: [
            'Programa de inteligencia emocional',
            'Talleres de resolución de conflictos',
            'Actividades grupales colaborativas',
            'Educación en valores'
          ]
        },
        {
          icon: <FaLaptopCode />,
          title: 'Tecnología Creativa',
          items: [
            'Robótica básica con bloques',
            'Apps educativas interactivas',
            'Introducción a la programación visual',
            'Realidad aumentada educativa'
          ]
        }
      ]
    },
    { 
      id: 'primaria', 
      title: 'Primaria', 
      icon: <FaBookOpen />, 
      color: '#003cba',
      image: '/src/assets/primaria.jpeg',
      ageRange: '6-12 años',
      
      features: [
        {
          icon: <FaGlobe />,
          title: 'Educación Bilingüe',
          items: [
            'Inmersión en inglés 50/50',
            'Certificaciones Cambridge',
            'Intercambios culturales',
            'Literatura internacional'
          ]
        },
        {
          icon: <FaFlask />,
          title: 'Ciencias Integradas',
          items: [
            'Laboratorios interactivos',
            'Programa de ecología aplicada',
            'Ferias científicas anuales',
            'Proyectos STEAM'
          ]
        },
        {
          icon: <FaPalette />,
          title: 'Desarrollo Artístico',
          items: [
            'Talleres de arte digital',
            'Música y orquesta escolar',
            'Teatro y expresión corporal',
            'Diseño multimedia'
          ]
        }
      ]
    },
    { 
      id: 'secundaria', 
      title: 'Secundaria', 
      icon: <FaGraduationCap />, 
      color: '#77c801',
      image: '/src/assets/secundaria.jpeg',
      ageRange: '13-18 años',
      
      features: [
        {
          icon: <FaLaptopCode />,
          title: 'Tecnología Avanzada',
          items: [
            'Programación profesional',
            'Inteligencia Artificial básica',
            'Diseño 3D e impresión',
            'Certificación CISCO'
          ]
        },
        {
          icon: <FaGlobe />,
          title: 'Liderazgo y Emprendimiento',
          items: [
            'Gestión de proyectos reales',
            'Simulaciones empresariales',
            'Orientación vocacional',
            'Programas de incubación'
          ]
        },
        {
          icon: <FaFlask />,
          title: 'Ciencias Especializadas',
          items: [
            'Laboratorio de robótica',
            'Investigación aplicada',
            'Preparación para olimpiadas',
            'Proyectos interdisciplinarios'
          ]
        }
      ]
    }
  ];

  return (
    <div className="propuesta-container">
      <div className="hero-section">
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1>Propuesta Educativa Integral</h1>
            <p className="hero-subtitle">Formando líderes innovadores para el futuro</p>
          </motion.div>

          <div className="niveles-container">
            {niveles.map((nivel) => (
              <motion.button
                key={nivel.id}
                className={`nivel-card ${activeLevel === nivel.id ? 'active' : ''}`}
                onClick={() => setActiveLevel(nivel.id)}
                style={{ '--accent-color': nivel.color }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="nivel-icon">{nivel.icon}</div>
                <h3>{nivel.title}</h3>
                <div className="active-indicator"></div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="contenido-educativo">
        {niveles.map((nivel) => 
          activeLevel === nivel.id && (
            <motion.div 
              key={nivel.id} 
              className="nivel-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="nivel-header">
                <h2>Educación {nivel.title}</h2>
                <div className="nivel-meta">
                  <span className="age-range">{nivel.ageRange}</span>
                  <span className="ratio">{nivel.ratio}</span>
                </div>
              </div>
              
              <div className="nivel-image">
                <img src={nivel.image} alt={`Educación ${nivel.title}`} />
                <div className="image-overlay"></div>
              </div>
              
              <div className="features">
                {nivel.features.map((feature, index) => (
                  <motion.div 
                    key={index} 
                    className="feature-card"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="feature-icon" style={{ color: nivel.color }}>{feature.icon}</div>
                    <h3>{feature.title}</h3>
                    <ul>
                      {feature.items.map((item, i) => (
                        <li key={i}>
                          <span className="bullet" style={{ backgroundColor: nivel.color }}></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        )}
      </div>
    </div>
  );
};

export default PropuestaEducativa;