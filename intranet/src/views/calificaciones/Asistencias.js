import React from 'react';

const Mantenimiento = () => {
  // Estilos en línea
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f0f0',
    color: '#333',
  };

  const contentStyle = {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    maxWidth: '600px',
    width: '100%',
  };

  const headingStyle = {
    fontSize: '2.5rem',
    color: '#f39c12',
  };

  const paragraphStyle = {
    fontSize: '1.2rem',
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h1 style={headingStyle}>¡En Mantenimiento!</h1>
        <p style={paragraphStyle}>Estamos realizando algunos trabajos de mantenimiento. Por favor, vuelve más tarde.</p>
        <p style={paragraphStyle}>¡Gracias por tu paciencia!</p>
      </div>
    </div>
  );
};

export default Mantenimiento;
