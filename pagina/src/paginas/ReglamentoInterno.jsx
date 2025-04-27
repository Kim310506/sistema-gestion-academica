import React, { useState } from 'react';
import '../estilos/Reglamento.css';

const Reglamento = () => {
  const [activeTab, setActiveTab] = useState('principios');

  const tabs = [
    { id: 'principios', title: 'Principios Generales' },
    { id: 'acceso', title: 'Acceso a la Plataforma' },
    { id: 'responsabilidades', title: 'Responsabilidades' },
    { id: 'contenido', title: 'Normas de Contenido' },
    { id: 'privacidad', title: 'Privacidad y Seguridad' },
    { id: 'sanciones', title: 'Régimen Sancionatorio' }
  ];

  return (
    <div className="reglamento-container">
      <div className="encabezado">
        <p>Reglamento Interno de la Plataforma Digital</p>
      </div>

      <div className="tabs-container">
        <div className="tabs-header">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.title}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {/* Sección Principios Generales */}
          {activeTab === 'principios' && (
            <section className="regulation-section">
              <h2 className="section-title">Principios Generales</h2>
              <div className="article">
                <span className="article-number">Artículo 1.1</span>
                La plataforma digital de University School es un espacio oficial para la gestión académica, comunicación institucional y desarrollo de actividades educativas bajo los valores de excelencia, integridad y respeto mutuo.
              </div>
              <div className="article">
                <span className="article-number">Artículo 1.2</span>
                Todos los usuarios deben mantener conducta ética, respetuosa y profesional en todas las interacciones digitales, preservando la dignidad de los miembros de la comunidad educativa.
              </div>
              <div className="article">
                <span className="article-number">Artículo 1.3</span>
                El incumplimiento de este reglamento será sancionado según la gravedad de la falta y el reglamento disciplinario institucional, pudiendo aplicarse medidas correctivas o disciplinarias según corresponda.
              </div>
            </section>
          )}

          {/* Sección Acceso a la Plataforma */}
          {activeTab === 'acceso' && (
            <section className="regulation-section">
              <h2 className="section-title">Acceso a la Plataforma</h2>
              <div className="article">
                <span className="article-number">Artículo 2.1</span>
                Cada miembro de la comunidad educativa recibirá credenciales únicas e intransferibles para el acceso al sistema, las cuales deberán ser actualizadas periódicamente según los protocolos de seguridad institucionales.
              </div>
              <div className="article">
                <span className="article-number">Artículo 2.2</span>
                Está estrictamente prohibido compartir usuarios, contraseñas o permitir acceso a terceros ajenos a la institución. Cualquier vulneración de este principio será considerada falta grave.
              </div>
              <div className="article">
                <span className="article-number">Artículo 2.3</span>
                El acceso deberá realizarse exclusivamente mediante los canales oficiales autorizados por el departamento de TI. Queda prohibido el uso de métodos alternativos o modificaciones al sistema de autenticación.
              </div>
            </section>
          )}

          {/* Sección Responsabilidades */}
          {activeTab === 'responsabilidades' && (
            <section className="regulation-section">
              <h2 className="section-title">Responsabilidades del Usuario</h2>
              <div className="article">
                <span className="article-number">Artículo 3.1</span>
                Los usuarios son responsables directos de toda actividad realizada con sus credenciales de acceso, incluyendo publicaciones, interacciones y modificaciones de contenido.
              </div>
              <div className="article">
                <span className="article-number">Artículo 3.2</span>
                Deberán notificar inmediatamente al soporte técnico cualquier actividad sospechosa, acceso no autorizado o vulneración de seguridad detectada en el sistema.
              </div>
              <div className="article">
                <span className="article-number">Artículo 3.3</span>
                Queda estrictamente prohibido el uso de la plataforma para fines comerciales, políticos, actividades ilegales o cualquier propósito ajeno a los objetivos académicos institucionales.
              </div>
            </section>
          )}

          {/* Sección Normas de Contenido */}
          {activeTab === 'contenido' && (
            <section className="regulation-section">
              <h2 className="section-title">Normas de Contenido</h2>
              <div className="article">
                <span className="article-number">Artículo 4.1</span>
                Todo contenido publicado debe respetar los derechos de autor y propiedad intelectual, citando fuentes y autores correspondientes según los estándares académicos internacionales.
              </div>
              <div className="article">
                <span className="article-number">Artículo 4.2</span>
                Se prohíbe terminantemente publicar material difamatorio, obsceno, discriminatorio, que incite a la violencia o que atente contra la integridad moral de cualquier miembro de la comunidad.
              </div>
              <div className="article">
                <span className="article-number">Artículo 4.3</span>
                Los recursos educativos compartidos deben mantener relación directa con las actividades académicas institucionales y estar debidamente catalogados según las normas de catalogación digital de la biblioteca universitaria.
              </div>
            </section>
          )}

          {/* Sección Privacidad y Seguridad */}
          {activeTab === 'privacidad' && (
            <section className="regulation-section">
              <h2 className="section-title">Privacidad y Seguridad</h2>
              <div className="article">
                <span className="article-number">Artículo 5.1</span>
                La institución garantiza la protección de datos personales según la Ley Orgánica de Protección de Datos vigente, implementando medidas técnicas y organizativas para asegurar la confidencialidad de la información sensible.
              </div>
              <div className="article">
                <span className="article-number">Artículo 5.2</span>
                Los usuarios deben mantener estricta confidencialidad sobre información sensible a la que tengan acceso, incluyendo datos personales de otros usuarios, calificaciones académicas y documentos institucionales internos.
              </div>
              <div className="article">
                <span className="article-number">Artículo 5.3</span>
                Queda terminantemente prohibido realizar ingeniería inversia, modificaciones no autorizadas al código fuente, o cualquier intento de vulnerar los sistemas de seguridad de la plataforma.
              </div>
            </section>
          )}

          {/* Sección Régimen Sancionatorio */}
          {activeTab === 'sanciones' && (
            <section className="regulation-section">
              <h2 className="section-title">Régimen Sancionatorio</h2>
              <div className="article">
                <span className="article-number">Artículo 6.1</span>
                Las infracciones serán clasificadas en tres categorías: leves (amonestación verbal), graves (suspensión temporal) y muy graves (suspensión permanente), según su naturaleza, intencionalidad e impacto en la comunidad.
              </div>
              <div className="article">
                <span className="article-number">Artículo 6.2</span>
                Las sanciones aplicables incluyen desde amonestación escrita hasta suspensión permanente de la cuenta, con posibilidad de acciones legales en casos de graves afectaciones a la integridad del sistema o sus usuarios.
              </div>
              <div className="article">
                <span className="article-number">Artículo 6.3</span>
                Los usuarios tendrán derecho a apelar cualquier sanción mediante el procedimiento establecido en el reglamento disciplinario institucional, presentando su descargo por escrito dentro de los 5 días hábiles posteriores a la notificación.
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reglamento;