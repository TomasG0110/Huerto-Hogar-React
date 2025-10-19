import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = login(email, password);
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
            <h1 className="text-center mb-4">Ingresar</h1>
            
            <form className="form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="logEmail">Correo electrónico</label>
                <input
                  type="email"
                  id="logEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="logPass">Contraseña</label>
                <input
                  type="password"
                  id="logPass"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control"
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
                  Ingresar
                </button>
                <Link to="/registro" className="btn btn-outline-success">
                  Crear cuenta
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}