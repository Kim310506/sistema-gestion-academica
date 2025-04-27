import React from 'react';
import MissionVision from "../plantillas/MissionVision";
import '../estilos/Nosotros.css'; // Asegúrate de crear este archivo o incluir en tu global

const Nosotros = () => {
    return (


        <div className="nosotros-page">

            <section className="nosotros-hero">
                <div className="hero-image-wrapper">
                
                </div>
                <div className='nosotros-text'>
                    Sobre Nosotros
                </div>
            </section>




            <section className="nosotros-contenido">
                <div className="container">

                    <div className="quienes-somos">
                        <h2>¿Quiénes somos?</h2>
                        <p>
                            Somos una institución educativa comprometida con la formación integral de nuestros estudiantes.
                            Nuestro objetivo es brindar una educación de calidad que prepare a los alumnos para enfrentar los
                            retos del futuro con valores, conocimientos y habilidades.
                        </p>
                    </div>
                    <div>
                        <MissionVision /></div>

                    <div className="columnas-mision-vision">
                        <div className="columna">
                            <div className="imagen-contenedor">
                                <img src="/src/assets/mision.png" alt="Misión" />
                            </div>
                            <h2>Nuestra misión</h2>
                            <p>
                                Formar personas íntegras, críticas y creativas, capaces de transformar positivamente su entorno a través
                                de una educación centrada en el respeto, la excelencia y la innovación.
                            </p>
                        </div>

                        <div className="columna">
                            <div className="imagen-contenedor">
                                <img src="/src/assets/vision.png" alt="Visión" />
                            </div>
                            <h2>Nuestra visión</h2>
                            <p>
                                Ser una institución líder en educación, reconocida por su compromiso con el desarrollo académico,
                                social y emocional de sus estudiantes.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            <section className='valores'>
                <div className="container">
                    <h2>Nuestros Valores</h2>
                    <p className='value-text'>En nuestra institución, los valores son la base que guía cada una de nuestras acciones. Creemos firmemente que educar no solo implica
                         transmitir conocimientos, sino también formar personas íntegras, responsables y comprometidas con su entorno. Fomentamos el respeto, 
                         la responsabilidad, la excelencia y la innovación como principios esenciales para construir una comunidad educativa sólida y preparada 
                         para los desafíos del mañana.</p>
                    <div className="valores-grid">
                        <div className="valor-item">
                            <h3>Respeto</h3>
                            <p>Fomentamos un ambiente de respeto mutuo entre alumnos, profesores y comunidad educativa.</p>
                        </div>
                        <div className="valor-item">
                            <h3>Responsabilidad</h3>
                            <p>Enseñamos a nuestros estudiantes a asumir sus decisiones y acciones con responsabilidad.</p>
                        </div>
                        <div className="valor-item">
                            <h3>Excelencia</h3>
                            <p>Promovemos la excelencia académica y personal en todos los ámbitos de la vida.</p>
                        </div>
                        <div className="valor-item">
                            <h3>Innovación</h3>
                            <p>Impulsamos el pensamiento crítico, la creatividad y el uso de nuevas tecnologías en el aprendizaje.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="testimonios">
                <div className="container">
                    <h2>Testimonios</h2>
                    <p className='tes-text'>Las voces de nuestros alumnos, padres y egresados reflejan el impacto increíble de nuestro compromiso educativo. Cada testimonio es una muestra de los valores, el esfuerzo y la excelencia que nos caracterizan.</p>
                    <div className="testimonios-grid">
                        <div className="testimonio-item">
                            <p>"Estudiar aquí ha sido una de las mejores decisiones de mi vida. Gracias a la excelente formación recibida, he logrado mis metas profesionales."</p>
                            <span>- María Gómez, exalumna</span>
                        </div>
                        <div className="testimonio-item">
                            <p>"La pasión de los profesores y el enfoque humano de la institución hacen la diferencia."</p>
                            <span>- Juan Pérez, padre de familia</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Nosotros;
