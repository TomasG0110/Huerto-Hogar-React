import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Perfil() {
  const navigate = useNavigate();
  const { user, updateProfile, logout } = useAuth();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    tel: ''
  });
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFormData({
      nombre: user.nombre,
      email: user.email,
      tel: user.tel
    });
  }, [user, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = updateProfile(formData);
    setMensaje(result.message);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <main className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4">
            <h1 className="text-center mb-4">Mi Perfil</h1>
            
            <form className="form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="perNombre">Nombre completo</label>
                <input
                  type="text"
                  id="perNombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="perEmail">Correo electrónico</label>
                <input
                  type="email"
                  id="perEmail"
                  value={formData.email}
                  className="form-control"
                  disabled
                />
                <small className="help">El correo no se puede modificar</small>
              </div>

              <div className="mb-3">
                <label htmlFor="perTel">Teléfono</label>
                <input
                  type="tel"
                  id="perTel"
                  name="tel"
                  value={formData.tel}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              {mensaje && (
                <div className={`alert ${mensaje === 'Perfil actualizado' ? 'alert-success' : 'alert-danger'}`} role="alert">
                  {mensaje}
                </div>
              )}

              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-success">
                  Guardar cambios
                </button>
                <button type="button" onClick={handleLogout} className="btn btn-outline-danger">
                  Cerrar sesión
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}