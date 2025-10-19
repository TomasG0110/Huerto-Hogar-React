import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Registro() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    nombre: '',
    rut: '',
    email: '',
    tel: '',
    pass: '',
    pass2: ''
  });
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.pass !== formData.pass2) {
      setMensaje('Las contraseñas no coinciden');
      return;
    }

    const { pass2, ...userData } = formData;
    const result = register(userData);

    if (result.success) {
      navigate('/perfil');
    } else {
      setMensaje(result.message);
    }
  };

  return (
    <main className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4">
            <h1 className="text-center mb-4">Crear cuenta</h1>
            
            <form className="form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="regNombre">Nombre completo</label>
                <input
                  type="text"
                  id="regNombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Ingrese su nombre completo"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="regRut">RUT</label>
                <input
                  type="text"
                  id="regRut"
                  name="rut"
                  value={formData.rut}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Ej: 12345678-9"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="regEmail">Correo electrónico</label>
                <input
                  type="email"
                  id="regEmail"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="ejemplo@correo.com"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="regTel">Teléfono</label>
                <input
                  type="tel"
                  id="regTel"
                  name="tel"
                  value={formData.tel}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Ej: +56912345678"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="regPass">Contraseña</label>
                <input
                  type="password"
                  id="regPass"
                  name="pass"
                  value={formData.pass}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Mínimo 6 caracteres"
                  required
                />
                <small className="help">Mínimo 6 caracteres</small>
              </div>

              <div className="mb-3">
                <label htmlFor="regPass2">Confirmar contraseña</label>
                <input
                  type="password"
                  id="regPass2"
                  name="pass2"
                  value={formData.pass2}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Repita la contraseña"
                  required
                />
              </div>

              {mensaje && (
                <div className="alert alert-danger" role="alert">
                  {mensaje}
                </div>
              )}

              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-success">
                  Crear cuenta
                </button>
                <Link to="/login" className="btn btn-outline-primary">
                  Ya tengo una cuenta
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}