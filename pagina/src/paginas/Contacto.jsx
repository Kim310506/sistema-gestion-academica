import React, { useState } from 'react';
import '../estilos/Contacto.css';
import { FaFacebook, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';

const Contacto = () => {
    const [formData, setFormData] = useState({
        nombre: '',
        correo: '',
        celular: '',
        mensaje: ''
    });

    const [mensajeStatus, setMensajeStatus] = useState(''); // Nuevo estado

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:3001/api/contacto', { // Cambiado a /api/contacto
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setMensajeStatus('¡Mensaje enviado correctamente!');
                setFormData({ nombre: '', correo: '', celular: '', mensaje: '' });
            } else {
                setMensajeStatus('Hubo un error al enviar el mensaje.');
            }
        } catch (error) {
            console.error('Error:', error);
            setMensajeStatus('Hubo un error al enviar el mensaje.');
        }
    };

    return (
        <div className="contacto-page">
            {/* HERO */}
            <section className="contacto-hero">
                <div className="hero-image-wrapper">
                    <div>
                        <img src="/src/assets/5.png" alt="Contacto" />
                    </div>
                </div>
            </section>

            {/* FORMULARIO */}
            <section className="contacto-contenido">
                <div className="contenedor-contacto">
                    <div className="columna-redes">
                        <h2>¡Conéctate con nosotros!</h2>
                        <div className="iconos-redes">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="facebooks"><FaFacebook /></a>
                            <a href="https://wa.me/123456789" target="_blank" rel="noopener noreferrer" className="whatsapps"><FaWhatsapp /></a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagrams"><FaInstagram /></a>
                            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" className="tiktoks"><SiTiktok /></a>
                        </div>
                    </div>

                    <div className="columna-formulario">
                        <h2>Contáctanos</h2>
                        <form onSubmit={handleSubmit}>
                            <label>Nombre completo</label>
                            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />

                            <label>Correo electrónico</label>
                            <input type="email" name="correo" value={formData.correo} onChange={handleChange} required />

                            <label>Número de celular</label>
                            <input type="tel" name="celular" value={formData.celular} onChange={handleChange} required />

                            <label>Escribe tu mensaje aquí</label>
                            <textarea name="mensaje" rows="5" value={formData.mensaje} onChange={handleChange} required></textarea>

                            <button type="submit">Enviar mensaje</button>

                            {mensajeStatus && <p className="mensaje-status">{mensajeStatus}</p>}
                        </form>
                    </div>
                </div>
            </section>

            {/* MAPA */}
            <section className="mapa-contacto">
                <iframe
                    title="Ubicación del Colegio University School"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.740018547798!2d-77.07435898567022!3d-11.982625191518379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105cfc71b28bb01%3A0xe4642a16a3b508fb!2sIEP%20University%20School%20Los%20Olivos!5e0!3m2!1ses!2spe!4v1714060449337!5m2!1ses!2spe"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: '10px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />

            </section>
        </div>
    );
};

export default Contacto;
