import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useAsistenteVirtual = () => {
    const navigate = useNavigate();
    const [mensajes, setMensajes] = useState([
        { texto: '¡Hola! Soy el asistente virtual de la escuela. ¿En qué puedo ayudarte hoy?', remitente: 'bot' }
    ]);
    const [valorInput, setValorInput] = useState('');

    const manejarEnvioMensaje = () => {
        if (valorInput.trim() === '') return;

        // Agregar mensaje del usuario
        setMensajes(prev => [...prev, { texto: valorInput, remitente: 'usuario' }]);

        // Procesar la respuesta del bot
        const respuestaBot = obtenerRespuestaBot(valorInput);
        setTimeout(() => {
            setMensajes(prev => [...prev, {
                texto: respuestaBot.texto,
                remitente: 'bot',
                acciones: respuestaBot.acciones
            }]);
        }, 500);

        setValorInput('');
    };

    const obtenerRespuestaBot = (inputUsuario) => {
        const input = inputUsuario.toLowerCase();

        if (input.includes('contacto') || input.includes('contactos') || input.includes('contactar')) {
            return {
                texto: `Puedes contactarnos a través de:`,
                acciones: [
                    {
                        texto: "📝 Formulario de Contacto",
                        accion: () => navigate('/contacto')
                    },
                    {
                        texto: "📞 Llamar al +51 991206567",
                        accion: () => window.open('tel:+51991206567')
                    },
                    {
                        texto: "💬 Contactar por WhatsApp",
                        accion: () => window.open('https://api.whatsapp.com/send?phone=991206567')
                    },
                    {
                        texto: "📍 Calle Uchupata Mz K-3 Lt11. Urb. Los Naranjos, Los Olivos",
                        accion: () => window.open('https://www.google.com/maps/place/IEP+University+School+Los+Olivos+-+Inicial,+Primaria+y+Secundaria/@-11.9737189,-77.0858091,17z/data=!3m1!4b1!4m6!3m5!1s0x9105cfc71b28bb01:0xe4642a16a3b508fb!8m2!3d-11.9737189!4d-77.0832342!16s%2Fg%2F11w21ln9bb?hl=es&entry=ttu&g_ep=EgoyMDI1MDQyMy4wIKXMDSoASAFQAw%3D%3D')
                    }
                ]
            };
        }
        else if (input.includes('propuesta') || input.includes('educativa') || input.includes('pedagógica')) {
            return {
                texto: `Nuestra propuesta educativa se basa en una formación integral que combina excelencia académica con valores humanos. Ofrecemos:`,
                acciones: [
                    {
                        texto: "🏫 Ver Inicial",
                        accion: () => navigate('/propuestaeducativa')
                    },
                    {
                        texto: "📚 Ver Primaria",
                        accion: () => navigate('/propuestaeducativa')
                    },
                    {
                        texto: "🎓 Ver Secundaria",
                        accion: () => navigate('/propuestaeducativa')
                    }
                ]
            };
        }
        else if (input.includes('sedes') || input.includes('ubicación') || input.includes('dónde están')) {
            return {
                texto: `Contamos con las siguientes sedes:`,
                acciones: [
                    {
                        texto: "🏢 Sede Los Olivos",
                        accion: () => navigate('/sedes')
                    },
                    {
                        texto: "🏫 Sede Carabayllo",
                        accion: () => navigate('/sedes')
                    }
                ]
            };
        }
        else if (input.includes('reglamento') || input.includes('normas') || input.includes('reglas')) {
            return {
                texto: `El reglamento interno establece las normas de convivencia escolar.`,
                acciones: [
                    {
                        texto: "📜 Ver Reglamento Completo",
                        accion: () => navigate('/reglamento')
                    }
                ]
            };
        }
        else if (input.includes('hola') || input.includes('buenos días') || input.includes('buenas tardes')) {
            return {
                texto: '¡Hola! ¿En qué puedo ayudarte hoy?',
                acciones: []
            };
        }
        else {
            return {
                texto: 'Disculpa, no entendí tu consulta. ¿Podrías reformularla? Puedo ayudarte con información sobre:',
                acciones: [
                    { texto: "📞 Contactos", accion: () => obtenerRespuestaBot('contacto') },
                    { texto: "🏫 Propuesta Educativa", accion: () => obtenerRespuestaBot('propuesta') },
                    { texto: "📍 Sedes", accion: () => obtenerRespuestaBot('sedes') },
                    { texto: "📜 Reglamento", accion: () => obtenerRespuestaBot('reglamento') }
                ]
            };
        }
    };

    return {
        mensajes,
        valorInput,
        setValorInput,
        manejarEnvioMensaje
    };
};