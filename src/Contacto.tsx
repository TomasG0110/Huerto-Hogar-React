import React, { useState } from 'react';

const emailRegex = /^.+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/;

const Contacto: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [msj, setMsj] = useState('');
  const [msg, setMsg] = useState('');

  const handleContacto = (e: React.FormEvent) => {
    e.preventDefault();
    let m = '';
    if (!nombre) m = 'El nombre es requerido.';
    else if (nombre.length > 100) m = 'El nombre no puede superar 100 caracteres.';
    else if (email.length > 100) m = 'El email no puede superar 100 caracteres.';
    else if (!emailRegex.test(email)) m = 'Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) m = 'Email inválido.';
    else if (!msj) m = 'El comentario es requerido.';
    else if (msj.length > 500) m = 'El comentario no puede superar 500 caracteres.';
    setMsg(m);
    if (!m) {
      alert('Mensaje enviado correctamente.');
    }
  };

  return (
    <main className="container">
      <section className="form">
        <h2>Contacto</h2>
        <form onSubmit={handleContacto}>
          <label className="form-label" htmlFor="conNombre">Nombre</label>
          <input id="conNombre" type="text" className="form-control" required maxLength={100} value={nombre} onChange={e=>setNombre(e.target.value)} />
          <label className="form-label" htmlFor="conEmail">Email</label>
          <input id="conEmail" type="email" className="form-control" maxLength={100} required value={email} onChange={e=>setEmail(e.target.value)} />
          <label className="form-label" htmlFor="conMsj">Mensaje</label>
          <input id="conMsj" type="text" placeholder="¿En qué podemos ayudarte?" className="form-control" required maxLength={500} value={msj} onChange={e=>setMsj(e.target.value)} />
          <div style={{height:32}}></div>
          <button className="btn btn-success mt-3" id="btnContacto" type="submit">Enviar</button>
          <p id="conMsg" className="help">{msg}</p>
        </form>
      </section>
    </main>
  );
};

export default Contacto;