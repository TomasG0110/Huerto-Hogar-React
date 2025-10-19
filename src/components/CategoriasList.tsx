import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CategoriasList() {
  const [categorias, setCategorias] = useState<string[]>([]);

  useEffect(() => {
    const cargarCategorias = async () => {
      try {
        const resp = await fetch('/data/productos.json');
        const productos = await resp.json();
  const cats = [...new Set(productos.map((p: { categoria: string }) => p.categoria))] as string[];
  setCategorias(cats);
      } catch (error) {
        console.error('Error cargando categorías:', error);
      }
    };
    
    cargarCategorias();
  }, []);

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
      {categorias.map(cat => (
        <article key={cat} className="card">
          <span className="badge">{cat}</span>
          <h3>{cat}</h3>
          <p className="help">Ver productos</p>
          <Link className="btn" to={`/catalogo?cat=${encodeURIComponent(cat)}`}>Explorar</Link>
        </article>
      ))}
    </div>
  );
}