import { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validarEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { nombre, email, mensaje: msg } = formData;

    if (!nombre.trim()) {
      setMensaje('El nombre es obligatorio');
      return;
    }
    if (!validarEmail(email)) {
      setMensaje('Ingresa un correo válido');
      return;
    }
    if (msg.length < 5) {
      setMensaje('El mensaje es demasiado corto');
      return;
    }

    // Simular envío exitoso
    setMensaje('Mensaje enviado exitosamente');
    setEnviado(true);
    setFormData({
      nombre: '',
      email: '',
      mensaje: ''
    });
  };

  return (
    <main className="container">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="text-center mb-4">Contáctanos</h1>

          <div className="row mb-4">
            <div className="col-md-6">
              <div className="card p-4 h-100">
                <h3>Información de Contacto</h3>
                <p><strong>Email:</strong><br />contacto@huertohogar.cl</p>
                <p><strong>Horario de atención:</strong><br />
                Lunes a Viernes: 9:00 - 18:00<br />
                Sábado: 9:00 - 14:00</p>
                <p><strong>Oficina central:</strong><br />
                Santiago, Chile</p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card p-4 h-100">
                <h3>Síguenos</h3>
                <p>Mantente al día con nuestras novedades:</p>
                <ul className="list-unstyled">
                  <li>🌿 Instagram: @huertohogar</li>
                  <li>📘 Facebook: /huertohogarcl</li>
                  <li>🐦 Twitter: @huertohogar</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <h2 className="mb-4">Envíanos un mensaje</h2>
            
            <form className="form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="conNombre">Nombre</label>
                <input
                  type="text"
                  id="conNombre"
                  name="nombre"
                  className="form-control"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="conEmail">Correo electrónico</label>
                <input
                  type="email"
                  id="conEmail"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="conMsj">Mensaje</label>
                <textarea
                  id="conMsj"
                  name="mensaje"
                  className="form-control"
                  rows={5}
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {mensaje && (
                <div className={`alert ${enviado ? 'alert-success' : 'alert-danger'}`} role="alert">
                  {mensaje}
                </div>
              )}

              <button type="submit" className="btn btn-success">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}