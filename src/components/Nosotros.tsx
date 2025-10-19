// import React from 'react';

export default function Nosotros() {
  const ciudades = [
    'Santiago',
    'Puerto Montt',
    'Villarrica',
    'Nacimiento',
    'Viña del Mar',
    'Valparaíso',
    'Concepción'
  ];

  return (
    <main className="container">
      <div className="row">
        <div className="col-md-8">
          <h1 className="mb-4">Sobre HuertoHogar</h1>
          
          <div className="card p-4 mb-4">
            <h2>Nuestra Historia</h2>
            <p>HuertoHogar nació de la idea de conectar directamente a los productores locales con los consumidores, 
            promoviendo una alimentación saludable y sostenible. Desde nuestros inicios, nos hemos comprometido con 
            la calidad y frescura de nuestros productos.</p>
          </div>

          <div className="card p-4 mb-4">
            <h2>Nuestra Misión</h2>
            <p>Facilitar el acceso a productos frescos y orgánicos de alta calidad, apoyando a productores locales 
            y promoviendo hábitos de alimentación saludables en la comunidad.</p>
          </div>

          <div className="card p-4">
            <h2>Nuestros Valores</h2>
            <ul className="list-unstyled">
              <li className="mb-3">
                <h5>🌱 Sustentabilidad</h5>
                <p>Promovemos prácticas agrícolas sostenibles y empaques eco-amigables.</p>
              </li>
              <li className="mb-3">
                <h5>🤝 Compromiso Local</h5>
                <p>Trabajamos directamente con agricultores y productores de la región.</p>
              </li>
              <li className="mb-3">
                <h5>✨ Calidad</h5>
                <p>Garantizamos la frescura y calidad de todos nuestros productos.</p>
              </li>
              <li>
                <h5>💚 Comunidad</h5>
                <p>Fomentamos una comunidad consciente sobre la alimentación saludable.</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 mb-4">
            <h3>Nuestras Tiendas</h3>
            <ul className="list-unstyled" id="listaTiendas">
              {ciudades.map((ciudad, index) => (
                <li key={index} className="mb-2">
                  <i className="bi bi-geo-alt"></i> {ciudad}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-4">
            <h3>Contacto Directo</h3>
            <p>¿Tienes dudas o sugerencias? Contáctanos:</p>
            <p><strong>Email:</strong> contacto@huertohogar.cl</p>
            <p><strong>Horario de atención:</strong></p>
            <p>Lunes a Viernes: 9:00 - 18:00<br />
            Sábado: 9:00 - 14:00</p>
          </div>
        </div>
      </div>
    </main>
  );
}