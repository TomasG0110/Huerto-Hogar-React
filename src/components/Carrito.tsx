import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

interface Producto {
  codigo: string;
  nombre: string;
  precio: number;
}

export default function Carrito() {
  const { cart, updateCartItem, removeFromCart } = useApp();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    const nuevoTotal = Object.entries(cart).reduce((acc, [codigo, cantidad]) => {
      const producto = productos.find(p => p.codigo === codigo);
      return acc + (producto ? producto.precio * cantidad : 0);
    }, 0);
    setTotal(nuevoTotal);
  }, [cart, productos]);

  const formatoPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(precio);
  };

  return (
    <main className="container">
      <section>
        <h2>Carrito</h2>
        <div className="card shadow-sm p-3">
          <table className="table table-striped table-bordered align-middle" id="tablaCarrito">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(cart).length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center">El carrito está vacío</td>
                </tr>
              ) : (
                Object.entries(cart).map(([codigo, cantidad]) => {
                  const producto = productos.find(p => p.codigo === codigo);
                  if (!producto) return null;
                  const subtotal = producto.precio * cantidad;
                  return (
                    <tr key={codigo}>
                      <td>{producto.nombre} <span className="help">({codigo})</span></td>
                      <td>{formatoPrecio(producto.precio)}</td>
                      <td>
                        <button onClick={() => updateCartItem(codigo, Math.max(1, cantidad - 1))}>-</button>
                        <span style={{padding:'0 8px'}}>{cantidad}</span>
                        <button onClick={() => updateCartItem(codigo, cantidad + 1)}>+</button>
                      </td>
                      <td>{formatoPrecio(subtotal)}</td>
                      <td>
                        <button className="ghost" onClick={() => removeFromCart(codigo)}>Quitar</button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>Total</td>
                <td id="total">{formatoPrecio(total)}</td>
                <td></td>
              </tr>
            </tfoot>
          </table>
          <div className="controls" style={{justifyContent:'flex-end',marginTop:12}}>
            <Link className="btn btn-success" to="/pedido">Confirmar pedido</Link>
          </div>
        </div>
      </section>
    </main>
  );
}