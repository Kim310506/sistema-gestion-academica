import React from 'react';
import '../estilos/Sedes.css';
import { FaMapMarkerAlt } from 'react-icons/fa';

export default function Sedes() {
    const sedes = [
        {
            nombre: "Los Olivos",
            direccion: "Uchupata Mz K - 3 Lt11, Los Olivos 15306",
            descripcion: "Nuestra sede en Los Olivos cuenta con modernos ambientes para Inicial, Primaria y Secundaria, con fácil acceso para las familias del distrito.",
            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.740018547798!2d-77.07435898567022!3d-11.982625191518379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105cfc71b28bb01%3A0xe4642a16a3b508fb!2sIEP%20University%20School%20Los%20Olivos!5e0!3m2!1ses!2spe!4v1714060449337!5m2!1ses!2spe",
        },
        {
            nombre: "Carabayllo",
            direccion: "Av. Camino Real Mz. Q Lt. 12 y 13 Prog. Viv. Santa Rosa, Carabayllo",
            descripcion: "Ubicada en una zona tranquila, esta sede ofrece educación de calidad en los niveles de Primaria y Secundaria, con enfoque en valores y liderazgo.",
            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62355.85318172393!2d-77.06014063349999!3d-11.887203799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d1ca03917435%3A0x172d09eeb6f5b00d!2sIEP%20University%20School%20Carabayllo!5e0!3m2!1ses!2spe!4v1714060606939!5m2!1ses!2spe",
        },
    ];

    return (
        <div className="sedes-page">
            <section className="sedes-hero">
                <div className="hero-image-wrapper">
                    <img 
                        src="/src/assets/sedes-banner.jpg" 
                        alt="Banner de nuestras sedes"
                        className="hero-img"
                    />
                </div>
                <div className="sedes-text">
                    Nuestras Sedes
                </div>
            </section>

            <div className="sedes-grid">
                {sedes.map((sede, index) => (
                    <div key={index} className="sede-card">
                        <div className="sede-info">
                            <h2 className="sede-nombre"><FaMapMarkerAlt /> {sede.nombre}</h2>
                            <p className="sede-direccion">{sede.direccion}</p>
                        </div>
                        <div className="mapa-wrapper">
                            <iframe
                                title={`Mapa de ${sede.nombre}`}
                                src={sede.src}
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                            ></iframe>
                        </div>
                        <div className="sede-info">
                            <p className="sede-descripcion">{sede.descripcion}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
