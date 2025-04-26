import React from 'react';
import '../estilos/Reglamento.css';

const Reglamento = () => {
    return (
        <div className="reglamento-page">

            <section className="reglamento-hero">
                <div className="hero-image-wrapper">
                    {/* Puedes agregar una imagen de fondo aquí si deseas */}
                </div>
                <div className='reglamento-text'>
                    Reglamento Interno
                </div>
            </section>

            <section className="reglamento-contenido">
                <div className="container">

                    <div className="introduccion-reglamento">
                        <h2>Normas Generales</h2>
                        <p>
                            En la IEP University Schools, promovemos un ambiente de respeto, responsabilidad y excelencia. Nuestro reglamento interno
                            establece las normas que garantizan la convivencia armónica y el desarrollo integral de todos los miembros de nuestra
                            comunidad educativa, asegurando así un entorno seguro y propicio para el aprendizaje y crecimiento de cada estudiante.
                        </p>
                    </div>

                    <div className="reglamento-secciones">

                        <div className="seccion">
                            <h3>Asistencia y Puntualidad</h3>
                            <p>
                                Todos los estudiantes tienen la responsabilidad de asistir puntualmente a sus clases y actividades académicas. La asistencia regular
                                es crucial para el aprovechamiento óptimo del plan de estudios y para la integración activa en las dinámicas de la clase. Las tardanzas
                                y faltas injustificadas afectarán el rendimiento académico y la disciplina del estudiante. Las faltas recurrentes serán evaluadas
                                por la dirección del establecimiento, y dependiendo de la gravedad, se podrán aplicar sanciones, tales como advertencias, suspensión
                                temporal o, en casos extremos, la expulsión.
                            </p>
                        </div>

                        <div className="seccion">
                            <h3>Respeto y Convivencia</h3>
                            <p>
                                En la IEP University Schools, creemos que el respeto es la base de toda interacción positiva. Fomentamos un ambiente de tolerancia,
                                comprensión y apoyo mutuo entre todos los miembros de la comunidad educativa: estudiantes, docentes, personal administrativo y padres
                                de familia. No se tolerarán comportamientos agresivos, violentos, discriminatorios ni de acoso en ninguna de sus formas, ya sea verbal,
                                físico o psicológico. El incumplimiento de esta norma no solo perjudica a la persona afectada, sino que también altera el entorno
                                educativo y comunitario. El respeto es fundamental para garantizar la armonía y la seguridad dentro de la institución.
                            </p>
                        </div>

                        <div className="seccion">
                            <h3>Uso de Uniforme y Presentación Personal</h3>
                            <p>
                                El uso del uniforme institucional es obligatorio durante toda la jornada escolar, como una forma de fomentar la identidad
                                institucional y garantizar la igualdad entre todos los estudiantes. Además, el uniforme debe estar siempre limpio, en buen estado
                                y adecuado a las normativas de presentación personal. Se espera que los estudiantes cuiden su higiene personal, evitando
                                comportamientos o actitudes que puedan resultar inapropiados. La presentación personal también abarca el uso adecuado del
                                uniforme deportivo en las clases de educación física, y la prohibición de accesorios que no estén permitidos, como
                                joyería excesiva o maquillaje.
                            </p>
                        </div>

                        <div className="seccion">
                            <h3>Cuidado del Entorno</h3>
                            <p>
                                Cada estudiante es responsable del cuidado y conservación de las instalaciones del centro educativo, así como de los materiales
                                que se le proporcionan para el desarrollo de las actividades académicas. Es esencial que los estudiantes mantengan el orden
                                dentro de las aulas, pasillos y otras áreas comunes, colaborando con la limpieza y el mantenimiento de los espacios. Los daños
                                intencionales a la infraestructura, al mobiliario o a los recursos tecnológicos serán sancionados, y el estudiante será
                                responsable de reponer lo dañado. Esta norma se extiende al respeto por las áreas exteriores del colegio, como los patios,
                                jardines y otras zonas recreativas.
                            </p>
                        </div>

                        <div className="seccion">
                            <h3>Uso de Tecnología</h3>
                            <p>
                                En un mundo cada vez más digital, la tecnología es una herramienta valiosa para el aprendizaje. Sin embargo, su uso debe ser
                                responsable y siempre bajo la supervisión de un docente. El uso de dispositivos electrónicos (como teléfonos móviles, tabletas
                                y computadoras) está permitido únicamente con fines educativos y con la autorización expresa del docente encargado. El uso
                                de celulares, en particular, está prohibido durante las clases, salvo cuando sea necesario para la realización de actividades
                                específicas. Se deben respetar las normas de uso de la tecnología, evitando el acceso a contenidos inapropiados, el uso indebido
                                de las redes sociales o la distracción durante las actividades académicas.
                            </p>
                        </div>

                        <div className="seccion">
                            <h3>Sanciones</h3>
                            <p>
                                El incumplimiento de las normas establecidas en el reglamento interno puede dar lugar a una serie de medidas disciplinarias
                                progresivas, las cuales se aplicarán dependiendo de la naturaleza y gravedad de la infracción. Las sanciones comienzan con
                                advertencias verbales, seguidas de amonestaciones escritas si el comportamiento persiste. En casos más graves, como la
                                violencia o el acoso, se pueden aplicar sanciones mayores, que incluyen la suspensión temporal del estudiante. En situaciones
                                extremas de conducta inaceptable, se podrá recurrir a la expulsión del estudiante del centro educativo. El objetivo de estas
                                sanciones es promover un ambiente de respeto y responsabilidad, garantizando el bienestar de toda la comunidad.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default Reglamento;
