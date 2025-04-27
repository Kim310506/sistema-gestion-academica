import { useState } from 'react';
import '../estilos/Asistente_Virtual.css';
import { useAsistenteVirtual } from '../js/AsistenteVirtualLogic';

const Asistente_Virtual = () => {
    const [mostrarChat, setMostrarChat] = useState(false);
    const {
        mensajes,
        valorInput,
        setValorInput,
        manejarEnvioMensaje
    } = useAsistenteVirtual();

    return (
        <div className="asistente-container">
            <button
                className={`floating-button ${mostrarChat ? 'active' : ''}`}
                onClick={() => setMostrarChat(!mostrarChat)}
            >
                {mostrarChat ? '×' : '💬'}
            </button>

            {mostrarChat && (
                <div className="chat-window">
                    <div className="chat-header">
                        <h3>Asistente  Virtual</h3>
                    </div>

                    <div className="chat-messages">
                        {mensajes.map((mensaje, index) => (
                            <div key={index} className={`message ${mensaje.remitente}`}>
                                <div>{mensaje.texto}</div>
                                {mensaje.acciones && mensaje.acciones.length > 0 && (
                                    <div className="acciones-bot">
                                        {mensaje.acciones.map((accion, i) => (
                                            <button
                                                key={i}
                                                className="boton-accion"
                                                onClick={accion.accion}
                                            >
                                                {accion.texto}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="chat-input-container">
                        <input
                            type="text"
                            value={valorInput}
                            onChange={(e) => setValorInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && manejarEnvioMensaje()}
                            placeholder="Escribe tu pregunta..."
                        />
                        <button onClick={manejarEnvioMensaje}>Enviar</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Asistente_Virtual;