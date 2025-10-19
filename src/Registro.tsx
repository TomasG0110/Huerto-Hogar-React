import React, { useState } from 'react';

const emailRegex = /^.+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/;
const rutRegex = /^\d{7,8}[\dkK]$/;
const telRegex = /^\+?\d[\d\s-]{6,}$/;

const Registro: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [rut, setRut] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [acepta, setAcepta] = useState(false);
  const [msg, setMsg] = useState('');
  const [rutInvalid, setRutInvalid] = useState(false);

  const handleRegistro = (e: React.FormEvent) => {
    e.preventDefault();
    setRutInvalid(false);
    let m = '';
    if (nombre.trim().length < 3) m = 'El nombre debe tener al menos 3 caracteres.';
    else if (nombre.trim().length > 100) m = 'El nombre no puede superar 100 caracteres.';
    else if (!rut.trim() || !rutRegex.test(rut.trim())) {
      m = 'RUT inválido. Debe ser solo números y dígito verificador, sin puntos ni guion.';
      setRutInvalid(true);
    }
    else if (email.length > 100) m = 'El email no puede superar 100 caracteres.';
    else if (!emailRegex.test(email)) m = 'Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.';
    else if (!telRegex.test(tel)) m = 'Teléfono inválido.';
    else if (pass.length < 4 || pass.length > 10) m = 'La contraseña debe tener entre 4 y 10 caracteres.';
    else if (pass !== pass2) m = 'Las contraseñas no coinciden.';
    setMsg(m);
    if (!m) {
      alert('Registro exitoso');
      // Aquí podrías guardar el usuario en localStorage o redirigir
    }
  };

  return (
    <main className="container">
      <section className="form">
        <h2>Crear cuenta</h2>
        <form onSubmit={handleRegistro} style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24,alignItems:'start'}}>
          <div>
            <label className="form-label" htmlFor="regNombre">Nombre</label>
            <input id="regNombre" type="text" autoComplete="name" className="form-control" value={nombre} onChange={e=>setNombre(e.target.value)} />
            <label className="form-label" htmlFor="regRut">RUT</label>
            <input id="regRut" type="text" autoComplete="off" className={`form-control${rutInvalid ? ' is-invalid' : ''}`} required pattern="^\d{7,8}[\dkK]$" placeholder="12345678K" value={rut} onChange={e=>setRut(e.target.value)} />
            <label className="form-label" htmlFor="regEmail">Email</label>
            <input id="regEmail" type="email" autoComplete="email" className="form-control" required value={email} onChange={e=>setEmail(e.target.value)} />
            <label className="form-label" htmlFor="regTel">Teléfono</label>
            <input id="regTel" type="tel" autoComplete="tel" className="form-control" required pattern="\+?\d[\d\s-]{6,}" value={tel} onChange={e=>setTel(e.target.value)} />
            <label className="form-label" htmlFor="regPass">Contraseña</label>
            <input id="regPass" type="password" autoComplete="new-password" className="form-control" required minLength={4} maxLength={10} value={pass} onChange={e=>setPass(e.target.value)} />
            <label className="form-label" htmlFor="regPass2">Repite contraseña</label>
            <input id="regPass2" type="password" autoComplete="new-password" className="form-control" required minLength={4} maxLength={10} value={pass2} onChange={e=>setPass2(e.target.value)} />
            <div className="form-check my-3">
              <input className="form-check-input" type="checkbox" id="aceptaTerminos" checked={acepta} onChange={e=>setAcepta(e.target.checked)} />
              <label className="form-check-label" htmlFor="aceptaTerminos">Acepto los <a href="#">términos y condiciones</a></label>
            </div>
            <button className="btn btn-success mt-3" id="btnRegistro" type="submit" disabled={!acepta}>Registrarme</button>
            <p id="regMsg" className="error">{msg}</p>
          </div>
          <div>
            <p><strong>Ventajas</strong></p>
            <ul>
              <li>Compra rápida y segura</li>
              <li>Historial de pedidos</li>
              <li>Ofertas exclusivas</li>
              <li>Acceso a novedades</li>
            </ul>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Registro;