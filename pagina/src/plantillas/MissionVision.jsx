import { useState } from 'react';
import '../estilos/misionvision.css';

const MissionVision = () => {
  const [activeTab, setActiveTab] = useState('mission');

  // Objeto con contenido e imágenes
  const contentTabs = {
    mission: {
      image: '/src/assets/mision.png',
      title: 'Nuestra Misión',
      text: 'Desarrollar ciudadanos, con una metodología activa basada en el desarrollo de conocimientos, capacidades, habilidades, destrezas, actitudes y valores. Desarrollamos en ellos la INVESTIGACIÓN, la generación de su SABER PROPIO manejando un perfil ETICO, formando así LÍDERES que enfrenten el mundo globalizado.'
    },
    vision: {
      image: '/src/assets/vision.png',
      title: 'Nuestra Visión',
      text: 'Formar alumnos con capacidad de decisión, capaces de enfrentar los desafíos del mundo actual con pensamiento analítico, crítico y reflexivo, comprometidos con su entorno y guiados por una sólida responsabilidad social. Se busca que sean agentes de cambio, preparados para tomar decisiones éticas.'
    }
  };

  return (
    <div className="tabs-container">
      <div className="tabs-buttons">
        <button 
          onClick={() => setActiveTab('mission')}
          className={activeTab === 'mission' ? 'active' : ''}
        >
          Nuestra Misión
        </button>
        
        <button 
          onClick={() => setActiveTab('vision')}
          className={activeTab === 'vision' ? 'active' : ''}
        >
          Nuestra Visión
        </button>
      </div>

      <div className="tab-content">
        <div className="text-content">
          <img 
            src={contentTabs[activeTab].image} 
            className="image"/>
          
          <p>{contentTabs[activeTab].text}</p>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;