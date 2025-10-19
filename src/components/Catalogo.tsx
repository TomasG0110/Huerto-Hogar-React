import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useSearchParams } from 'react-router-dom';

interface Producto {
  codigo: string;
  nombre: string;
  categoria: string;
  precio: number;
  origen: string;
  stock: number;
  img?: string;
}

export default function Catalogo() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useApp();
  
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(searchParams.get('cat') || '');

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const resp = await fetch('/data/productos.json');
        const data = await resp.json();
        setProductos(data);
  const cats = [...new Set(data.map((p: Producto) => p.categoria))] as string[];
  setCategorias(cats);
      } catch (error) {
        console.error('Error cargando productos:', error);
      }
    };
    
    cargarProductos();
  }, []);

  useEffect(() => {
    if (categoriaSeleccionada) {
      setSearchParams({ cat: categoriaSeleccionada });
    } else {
      setSearchParams({});
    }
  }, [categoriaSeleccionada, setSearchParams]);

  const productosFiltrados = productos.filter(p => {
    const matchCategoria = !categoriaSeleccionada || p.categoria === categoriaSeleccionada;
    const searchTerm = busqueda.toLowerCase();
    const matchBusqueda = !searchTerm || 
      p.nombre.toLowerCase().includes(searchTerm) || 
      p.codigo.toLowerCase().includes(searchTerm);
    return matchCategoria && matchBusqueda;
  });

  const formatoPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(precio);
  };

  const handleAgregar = (codigo: string, event: React.MouseEvent<HTMLButtonElement>) => {
    addToCart(codigo);
    const button = event.currentTarget;
    button.classList.add('btn-success');
    button.textContent = '¡Agregado!';
    setTimeout(() => {
      button.classList.remove('btn-success');
      button.textContent = 'Agregar';
    }, 900);

    // Mensaje flotante
    const toast = document.createElement('div');
    toast.textContent = 'Producto agregado al carrito';
    toast.style.cssText = `
      position: fixed;
      top: 24px;
      right: 24px;
      background: #198754;
      color: #fff;
      padding: 12px 24px;
      border-radius: 8px;
      box-shadow: 0 2px 8px #0002;
      z-index: 9999;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 1200);
  };

  return (
    <main className="container">
      <h1>Catálogo de Productos</h1>
      
      <div className="controls mb-4">
        <input
          type="text"
          placeholder="Buscar por nombre o código..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          style={{maxWidth: 300}}
        />
        
        <select 
          value={categoriaSeleccionada}
          onChange={e => setCategoriaSeleccionada(e.target.value)}
          style={{maxWidth: 200}}
        >
          <option value="">Todas las categorías</option>
          {categorias.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        <button 
          className="btn" 
          onClick={() => {
            setBusqueda('');
            setCategoriaSeleccionada('');
          }}
        >
          Limpiar filtros
        </button>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3" id="gridProductos">
        {productosFiltrados.map(p => (
          <article key={p.codigo} className="card">
            <span className="badge">{p.categoria}</span>
            <img 
              src={p.img && p.img.trim() ? p.img : '/assets/img/default-fruta.png'} 
              alt={p.nombre}
              style={{width:100, height:100, objectFit:'cover', display:'block', margin:'0 auto 8px'}}
            />
            <h3>{p.nombre}</h3>
            <div className="price">{formatoPrecio(p.precio)}</div>
            <p className="help">Origen: {p.origen} · Stock: {p.stock}</p>
            <div className="controls">
              <button onClick={(e) => handleAgregar(p.codigo, e)}>Agregar</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}