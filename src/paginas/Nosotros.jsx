import React from 'react';
import '../estilos/Nosotros.css'; // Asegúrate de crear este archivo o incluir en tu global

const Nosotros = () => {
    return (


        <div className="nosotros-page">

            <section className="nosotros-hero">
                <div className="hero-image-wrapper">
                    <div>
                        <img src="/src/assets/5.png" alt="Matrícula" />
                    </div>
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

                    <div className="columnas-mision-vision">
                        <div className="columna">
                            <div className="imagen-contenedor">
                                <img src="/src/assets/6.png" alt="Misión" />
                            </div>
                            <h2>Nuestra misión</h2>
                            <p>
                                Formar personas íntegras, críticas y creativas, capaces de transformar positivamente su entorno a través
                                de una educación centrada en el respeto, la excelencia y la innovación.
                            </p>
                        </div>

                        <div className="columna">
                            <div className="imagen-contenedor">
                                <img src="/src/assets/publico-objetivo.png" alt="Visión" />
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

        </div>
    );
};

export default Nosotros;
