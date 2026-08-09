import React from 'react';

function AboutUs() {
  return (
    <div style={{ 
      padding: '30px 20px', 
      textAlign: 'center', 
      backgroundColor: 'rgba(255, 255, 255, 0.95)', /* Fondo blanco limpio */
      borderRadius: '12px', 
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
      maxWidth: '700px',
      margin: '20px auto'
    }}>
      <h2 style={{ color: '#2e7d32', marginTop: 0, marginBottom: '12px' }}>
        Sobre Paradise Nursery
      </h2>
      <p style={{ 
        maxWidth: '600px', 
        margin: '0 auto', 
        color: '#2c3e50', /* Color oscuro para lectura clara */
        fontSize: '1.05rem',
        lineHeight: '1.6'
      }}>
        En Paradise Nursery nos apasiona conectar a las personas con la naturaleza. 
        Ofrecemos una cuidadosa selección de plantas de interior ideales para purificar 
        el aire, embellecer tus espacios y brindar serenidad a tu hogar u oficina.
      </p>
    </div>
  );
}

export default AboutUs;