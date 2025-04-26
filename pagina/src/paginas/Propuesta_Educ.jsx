import React from 'react';
import '../estilos/Propuesta_Educ.css';

const PropuestaEducativa = () => {
    return (
        <div className="propuesta-educativa">

            <header className="header_propuesta">
                <div className="header-content">
                    <h1>La mejor propuesta educativa</h1>
                    <p className="intro">
                        Somos una de las organizaciones educativas más grandes del país con 45 años de experiencia brindando una Educación de Calidad.
                    </p>
                </div>
            </header>

            <div className="content-container">
                <section className="section">
                    <div className="section-icon">🎯</div>
                    <div className="section-content">
                        <h2>Misión</h2>
                        <p>Cambiar la vida de nuestras estudiantes y colaboradores para estudios positivos por alcanzar sus sueños.</p>
                    </div>
                </section>

                <div className="divider"></div>

                <section className="section">
                    <div className="section-icon">👁️</div>
                    <div className="section-content">
                        <h2>Visión</h2>
                        <p>Hacer de la educación un medio que lleve en marcha mejor para vivir, promoviendo el cambio que nuestra sociedad muestra.</p>
                    </div>
                </section>

                <div className="divider"></div>

                <section className="section">
                    <div className="section-icon">🌟</div>
                    <div className="section-content">
                        <h2>Propósito</h2>
                        <p>Brindar una excelente educación a los alumnos, para lograr que cumplan sus sueños.</p>
                    </div>
                </section>

                <div className="divider"></div>

                <section className="section">
                    <div className="section-icon">💎</div>
                    <div className="section-content">
                        <h2>Valores</h2>
                        <ul className="valores-list">
                            <li><span className="value-icon">✨</span>Innovación</li>
                            <li><span className="value-icon">🤝</span>Respeto</li>
                            <li><span className="value-icon">🧠</span>Superación intelectual</li>
                            <li><span className="value-icon">💖</span>Sinceridad</li>
                        </ul>
                    </div>
                </section>

                <div className="divider"></div>

                <section className="section">
                    <div className="section-icon">🎓</div>
                    <div className="section-content">
                        <h2>Perfil del alumno University Schools</h2>
                        <ul className="perfil-list">
                            <li>
                                <input type="checkbox" id="valor1" checked readOnly />
                                <label htmlFor="valor1">Sólida formación en valores</label>
                            </li>
                            <li>
                                <input type="checkbox" id="valor2" checked readOnly />
                                <label htmlFor="valor2">Alto nivel académico</label>
                            </li>
                            <li>
                                <input type="checkbox" id="valor3" checked readOnly />
                                <label htmlFor="valor3">Conciencia ecológica</label>
                            </li>
                            <li>
                                <input type="checkbox" id="valor4" checked readOnly />
                                <label htmlFor="valor4">Vocación de servicio y compromiso social</label>
                            </li>
                        </ul>
                    </div>
                </section>

                <section className="section academic-levels">
                    <div className="section-icon">🏫</div>
                    <div className="section-content">
                        <h2>Desarrollamos un sólido sistema educativo</h2>
                        <p className="subtitle">del más alto nivel académico.</p>

                        <div className="levels-container">
                            <div className="level-card">
                                <h3>Inicial</h3>
                                <p>En este nivel, desarrollamos las capacidades afectivas, motrices, sociales y cognitivas que permitan al niño desenvolverse de manera asertiva.</p>
                            </div>

                            <div className="level-card">
                                <h3>Primaria</h3>
                                <p>En este nivel, establecemos las bases de una sólida formación integral; con valores y conciencia ecológica. El aprendizaje se centra en la experiencia, uso de recursos interactivos y la investigación.</p>
                            </div>

                            <div className="level-card">
                                <h3>Secundaria</h3>
                                <p>En este nivel, los estudiantes consolidan los conocimientos adquiridos con un método de aprendizaje innovador en Matemáticas, Ciencias y Letras.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default PropuestaEducativa;