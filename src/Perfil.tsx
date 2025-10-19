import React, { useState } from 'react';

const Perfil: React.FC = () => {
  // Simulación de datos de perfil (en un caso real, cargar desde localStorage o contexto)
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [msg, setMsg] = useState('');

  const handleGuardar = (e: React.FormEvent) => {
    e.preventDefault();
    let m = '';
    if (nombre.trim().length < 3) m = 'El nombre debe tener al menos 3 caracteres.';
    else if (nombre.trim().length > 100) m = 'El nombre no puede superar 100 caracteres.';
    else if (tel && tel.length < 7) m = 'El teléfono debe tener al menos 7 dígitos.';
    setMsg(m || 'Perfil guardado correctamente.');
    // Aquí podrías guardar en localStorage
  };

  return (
    <main className="container">
      <section className="form">
        <h2>Mi perfil</h2>
        <form onSubmit={handleGuardar}>
          <label className="form-label" htmlFor="perNombre">Nombre</label>
          <input id="perNombre" type="text" className="form-control" value={nombre} onChange={e=>setNombre(e.target.value)} />
          <label className="form-label" htmlFor="perEmail">Email</label>
          <input id="perEmail" type="email" disabled className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
          <label className="form-label" htmlFor="perTel">Teléfono</label>
          <input id="perTel" type="tel" className="form-control" value={tel} onChange={e=>setTel(e.target.value)} />
          <button className="btn btn-success" id="btnGuardarPerfil" type="submit">Guardar</button>
          <p id="perfilMsg" className="help">{msg}</p>
        </form>
      </section>
    </main>
  );
};

export default Perfil;