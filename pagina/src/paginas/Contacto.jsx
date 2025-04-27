
import React from 'react';
import { useState } from 'react';
import '../estilos/Contacto.css';
import { FaFacebook, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contacto = () => {


    const ubicaciones = {
        sede1: {

            direccion: "Uchupata Mz K - 3 Lt11, Los Olivos 15306",
            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62448.18088528437!2d-77.1594518513672!3d-11.973718899999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105cfc71b28bb01%3A0xe4642a16a3b508fb!2sIEP%20University%20School%20Los%20Olivos%20-%20Inicial%2C%20Primaria%20y%20Secundaria!5e0!3m2!1ses!2spe!4v1745204250249!5m2!1ses!2spe", // tu URL real
        },
        sede2: {

            direccion: "Av. Camino Real Mz. Q Lt. 12 y 13 Prog. Viv. Santa Rosa, Carabayllo",
            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62470.7246565312!2d-77.10314535136717!3d-11.87579489999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d1ca03917435%3A0x172d09eeb6f5b00d!2sIEP%20University%20School%20Carabayllo%20-%20Nivel%20Primaria%20y%20Secundaria!5e0!3m2!1ses!2spe!4v1745204280529!5m2!1ses!2spe", // tu URL real
        },
    };

    const [sedeActiva, setSedeActiva] = useState("sede1");

    return (
        <div className="contacto-page">

            <section className="contacto-hero">
                <div className="hero-image-wrapper">

                        <img src="\src\assets\media background.jpeg" alt="Contacto" />

                    <h1 className='title-contacto'>Contactanos</h1>

                </div>
            </section>

            <section className="contacto-contenido">
                <div className="contenedor-contacto">

                    <div className="columna-info">
                        <h2>Información de contacto</h2>
                        <div className="iconos">
                            <div className="data">
                                <div className="icon-bg">
                                    <FaMapMarkerAlt className="icono" />
                                </div>
                                <a className="dat-link" href="https://goo.gl/maps/oXfF5exk6ah168fx5" title="Dirección" target="_blank">
                                    Av. Los Olivos 123, Lima, Perú
                                </a>
                            </div>
                            <div className="data">
                                <div className="icon-bg">
                                    <FaPhoneAlt className="icono" />
                                </div>
                                <a className="dat-link" href="tel:+51 987 654 321" title="Teléfono" target="_blank">
                                    +51 987 654 321
                                </a>
                            </div>
                            <div className="data">
                                <div className="icon-bg">
                                    <FaEnvelope className="icono" />
                                </div>
                                <a className="dat-link" href="mailto:contacto@colegioejemplo.edu.pe" title="Correo" target="_blank">
                                    contacto@colegioejemplo.edu.pe
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="columna-formulario">
                        <h2>Envíanos un mensaje</h2>
                        <form action="https://formsubmit.co/edgar.0bazan.4@gmail.com" method="POST">
                            <label>Nombre completo</label>
                            <input type="text" name="nombre" required />

                            <label>Correo electrónico</label>
                            <input type="email" name="correo" required />

                            <label>Número de celular</label>
                            <input type="tel" name="celular" required />

                            <label>Mensaje</label>
                            <textarea name="mensaje" rows="5" required ></textarea>

                            <input type="hidden" name="_captcha" value="false" />
                            <button type="submit">Enviar mensaje</button>
                        </form>
                    </div>
                </div>
            </section>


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

        </div>
    );
};

export default Contacto;