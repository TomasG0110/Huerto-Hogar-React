import React, { useState } from 'react';

const Pedido: React.FC = () => {
  const [fecha, setFecha] = useState('');
  const [direccion, setDireccion] = useState('');
  const [comentarios, setComentarios] = useState('');
  const [msg, setMsg] = useState('');

  const handleConfirmar = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí podrías guardar el carrito como pedido confirmado en localStorage
    setMsg('Pedido confirmado.');
    // window.location.href = 'confirmacion.html';
  };

  return (
    <main className="container">
      <section className="form">
        <h2>Pedido y Informacion entrega</h2>
        <div style={{height:24}}></div>
        <form style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}} onSubmit={handleConfirmar}>
          <div>
            <label className="form-label" htmlFor="fecha">Fecha preferida de entrega</label>
            <input type="date" id="fecha" className="form-control" value={fecha} onChange={e=>setFecha(e.target.value)} />
            <p className="help">Selecciona cualquier día a partir de mañana.</p>
            <label className="form-label" htmlFor="direccion">Dirección</label>
            <input id="direccion" type="text" placeholder="Calle, número, comuna" className="form-control" value={direccion} onChange={e=>setDireccion(e.target.value)} />
            <label className="form-label" htmlFor="comentarios">Comentarios</label>
            <input id="comentarios" type="text" placeholder="Instrucciones para el repartidor" className="form-control" value={comentarios} onChange={e=>setComentarios(e.target.value)} />
            <button className="btn btn-success" id="confirmarPedido" type="submit">Confirmar</button>
            <p id="msgPedido" className="help">{msg}</p>
          </div>
          <div>
            <h3>Estado</h3>
            <ul id="estadoPedido">
              <li>Carrito creado</li>
              <li>Pedido confirmado</li>
              <li>En preparación</li>
              <li>En camino</li>
              <li>Entregado</li>
            </ul>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Pedido;