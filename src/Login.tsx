import React, { useState } from 'react';

const emailRegex = /^.+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/;
const adminEmail = 'admin@huertohogar.cl';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [msg, setMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let m = '';
    if (email.length > 100) m = 'El email no puede superar 100 caracteres.';
    else if (!(email === adminEmail || emailRegex.test(email))) m = 'Solo se permiten correos @duoc.cl, @profesor.duoc.cl, @gmail.com o el correo de administrador.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) m = 'Email inválido.';
    else if (!pass) m = 'Ingrese la contraseña.';
    else if (pass.length < 4 || pass.length > 10) m = 'La contraseña debe tener entre 4 y 10 caracteres.';
    setMsg(m);
    if (!m) {
      if(email === adminEmail && pass === 'admin123') {
        alert('Bienvenido, administrador.');
        // window.location.href = 'admin.html';
        return;
      }
      alert('Login exitoso');
    }
  };

  return (
    <main className="container">
      <section className="form">
        <h2>Ingresar</h2>
        <form onSubmit={handleLogin}>
          <label className="form-label" htmlFor="logEmail">Email</label>
          <input id="logEmail" type="email" autoComplete="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
          <label className="form-label" htmlFor="logPass">Contraseña</label>
          <input id="logPass" type="password" autoComplete="current-password" className="form-control" required minLength={4} maxLength={10} value={pass} onChange={e=>setPass(e.target.value)} />
          <button className="btn btn-success" id="btnLogin" type="submit">Ingresar</button>
          <p id="loginMsg" className="error">{msg}</p>
        </form>
      </section>
    </main>
  );
};

export default Login;