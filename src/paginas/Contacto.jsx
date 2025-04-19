import React from 'react';
import '../estilos/Contacto.css';
import { FaFacebook, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

const Contacto = () => {
    return (
        <div className="contacto-page">
            <section className="contacto-hero">
                <div className="hero-image-wrapper">
                    <div>
                        <img src="/src/assets/5.png" alt="Contacto" />
                    </div>
                </div>
            </section>

            <section className="contacto-contenido">
                <div className="contenedor-contacto">
                    <div className="columna-redes">
                        <h2>¡Conéctate con nosotros!</h2>
                        <div className="iconos-redes">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="facebooks">
                                <FaFacebook />
                            </a>
                            <a href="https://wa.me/123456789" target="_blank" rel="noopener noreferrer" className="whatsapps">
                                <FaWhatsapp />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagrams">
                                <FaInstagram />
                            </a>
                            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" className="tiktoks">
                                <SiTiktok />
                            </a>
                        </div>
                    </div>

                    <div className="columna-formulario">
                        <h2>Contáctanos</h2>
                        <form>
                            <label>Nombre completo</label>
                            <input type="text" name="nombre" required />

                            <label>Correo electrónico</label>
                            <input type="email" name="correo" required />

                            <label>Número de celular</label>
                            <input type="tel" name="celular" required />

                            <label>Escribe tu mensaje aquí</label>
                            <textarea name="mensaje" rows="5" required></textarea>

                            <button type="submit">Enviar mensaje</button>
                        </form>
                    </div>
                </div>
            </section>

            <section className="mapa-contacto">
                <iframe
                    title="Ubicación del Colegio Nuestra Señora de Guadalupe"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.933447372872!2d-77.042754!3d-12.056098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8c9f1b7b7b7%3A0x1a2b3c4d5e6f7g8h!2sColegio%20Nuestra%20Se%C3%B1ora%20de%20Guadalupe!5e0!3m2!1ses-419!2spe!4v1610000000000!5m2!1ses-419!2spe"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: '10px' }}
                    allowFullScreen=""
                    loading="lazy"
                ></iframe>
            </section>

        </div>
    );
};

export default Contacto;

