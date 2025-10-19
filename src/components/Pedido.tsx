import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface Producto {
  codigo: string;
  nombre: string;
  precio: number;
}

export default function Pedido() {
  const navigate = useNavigate();
  const { cart, clearCart, user } = useApp();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [fecha, setFecha] = useState('');
  const [direccion, setDireccion] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);
  
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (Object.keys(cart).length === 0) {
      navigate('/carrito');
      return;
    }

    const cargarProductos = async () => {
      try {
        const resp = await fetch('/data/productos.json');
        const data = await resp.json();
        setProductos(data);
      } catch (error) {
        console.error('Error cargando productos:', error);
      }
    };
    cargarProductos();

    // Establecer fecha mínima como mañana
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    const fechaMinima = manana.toISOString().split('T')[0];
    setFecha(fechaMinima);
  }, [cart, navigate, user]);

  const formatoPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(precio);
  };

  const calcularTotal = () => {
    return Object.entries(cart).reduce((acc, [codigo, cantidad]) => {
      const producto = productos.find(p => p.codigo === codigo);
      return acc + (producto ? producto.precio * cantidad : 0);
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fecha) {
      setMensaje('Selecciona una fecha de entrega');
      return;
    }
    if (!direccion.trim()) {
      setMensaje('Ingresa una dirección de entrega');
      return;
    }

    // Simular confirmación del pedido
    setPedidoConfirmado(true);
    setMensaje('Pedido confirmado. Estado: En preparación');
    clearCart();
  };

  if (!user || Object.keys(cart).length === 0) return null;

  return (
    <main className="container">
      <div className="row">
        <div className="col-md-8">
          <div className="card p-4 mb-4">
            <h1>Confirmar Pedido</h1>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="fecha">Fecha de entrega</label>
                <input
                  type="date"
                  id="fecha"
                  className="form-control"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="direccion">Dirección de entrega</label>
                <input
                  type="text"
                  id="direccion"
                  className="form-control"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  placeholder="Calle, número, depto/casa, comuna"
                  required
                />
              </div>

              <h3 className="mt-4">Resumen del pedido</h3>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cantidad</th>
                      <th>Precio</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(cart).map(([codigo, cantidad]) => {
                      const producto = productos.find(p => p.codigo === codigo);
                      if (!producto) return null;
                      const subtotal = producto.precio * cantidad;
                      return (
                        <tr key={codigo}>
                          <td>{producto.nombre}</td>
                          <td>{cantidad}</td>
                          <td>{formatoPrecio(producto.precio)}</td>
                          <td>{formatoPrecio(subtotal)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3}><strong>Total</strong></td>
                      <td><strong>{formatoPrecio(calcularTotal())}</strong></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {mensaje && (
                <div className={`alert ${pedidoConfirmado ? 'alert-success' : 'alert-danger'}`}>
                  {mensaje}
                </div>
              )}

              {!pedidoConfirmado && (
                <button type="submit" className="btn btn-success">
                  Confirmar Pedido
                </button>
              )}
            </form>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4">
            <h3>Estado del Pedido</h3>
            <ul className="list-unstyled" id="estadoPedido">
              <li style={{
                color: pedidoConfirmado ? 'var(--green)' : '',
                fontWeight: pedidoConfirmado ? '700' : '400'
              }}>✓ Pedido recibido</li>
              <li style={{
                color: pedidoConfirmado ? 'var(--green)' : '',
                fontWeight: pedidoConfirmado ? '700' : '400'
              }}>✓ Validación</li>
              <li style={{
                color: pedidoConfirmado ? 'var(--green)' : '',
                fontWeight: pedidoConfirmado ? '700' : '400'
              }}>✓ En preparación</li>
              <li>○ En ruta</li>
              <li>○ Entregado</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}