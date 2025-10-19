import { useState } from 'react';

interface BlogPost {
  id: number;
  titulo: string;
  fecha: string;
  imagen: string;
  resumen: string;
  contenido: string;
  categoria: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    titulo: "Beneficios de los Productos Orgánicos",
    fecha: "15 de Octubre, 2025",
    imagen: "/assets/img/Tomates.webp",
    resumen: "Descubre por qué los alimentos orgánicos son mejores para tu salud y el medio ambiente.",
    contenido: `Los productos orgánicos son cultivados sin pesticidas sintéticos ni fertilizantes químicos, 
    lo que los hace más saludables para el consumo y más amigables con el medio ambiente. Estudios han 
    demostrado que contienen más antioxidantes y menos residuos de pesticidas que los productos convencionales.`,
    categoria: "Salud"
  },
  {
    id: 2,
    titulo: "Guía de Cultivo Urbano",
    fecha: "12 de Octubre, 2025",
    imagen: "/assets/img/lechuga-hidroponica.jpeg",
    resumen: "Aprende a crear tu propio huerto en casa, incluso si vives en un departamento.",
    contenido: `El cultivo urbano es una excelente manera de producir tus propios alimentos frescos, 
    incluso en espacios reducidos. Con técnicas como el cultivo vertical y la hidroponía, puedes 
    maximizar el espacio disponible y disfrutar de verduras frescas todo el año.`,
    categoria: "Cultivo"
  },
  {
    id: 3,
    titulo: "Recetas Saludables de Temporada",
    fecha: "10 de Octubre, 2025",
    imagen: "/assets/img/Manza_fuji.jpg",
    resumen: "Deliciosas recetas utilizando productos frescos de temporada.",
    contenido: `Aprovechar los productos de temporada no solo es más económico, sino que también 
    asegura el mejor sabor y valor nutricional. Te presentamos algunas recetas fáciles y saludables 
    que puedes preparar con los productos disponibles esta temporada.`,
    categoria: "Recetas"
  }
];

export default function Blog() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('');
  const [postSeleccionado, setPostSeleccionado] = useState<BlogPost | null>(null);

  const categorias = [...new Set(posts.map(post => post.categoria))];
  
  const postsFiltrados = categoriaSeleccionada 
    ? posts.filter(post => post.categoria === categoriaSeleccionada)
    : posts;

  return (
    <main className="container">
      <div className="row">
        <div className="col-md-3">
          <div className="card p-4 mb-4">
            <h3>Categorías</h3>
            <div className="list-group">
              <button 
                className={`list-group-item list-group-item-action ${!categoriaSeleccionada ? 'active' : ''}`}
                onClick={() => setCategoriaSeleccionada('')}
              >
                Todas
              </button>
              {categorias.map(cat => (
                <button
                  key={cat}
                  className={`list-group-item list-group-item-action ${categoriaSeleccionada === cat ? 'active' : ''}`}
                  onClick={() => setCategoriaSeleccionada(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-9">
          <h1 className="mb-4">Blog HuertoHogar</h1>

          {postSeleccionado ? (
            <div className="card p-4">
              <button 
                className="btn btn-link mb-3"
                onClick={() => setPostSeleccionado(null)}
              >
                ← Volver al listado
              </button>
              <h2>{postSeleccionado.titulo}</h2>
              <p className="text-muted">{postSeleccionado.fecha} · {postSeleccionado.categoria}</p>
              <img 
                src={postSeleccionado.imagen} 
                alt={postSeleccionado.titulo}
                className="img-fluid rounded mb-3"
                style={{maxHeight: 400, width: '100%', objectFit: 'cover'}}
              />
              <div className="mt-3">
                {postSeleccionado.contenido.split('\n').map((parrafo, idx) => (
                  <p key={idx}>{parrafo.trim()}</p>
                ))}
              </div>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 g-4">
              {postsFiltrados.map(post => (
                <div key={post.id} className="col">
                  <div className="card h-100">
                    <img 
                      src={post.imagen} 
                      alt={post.titulo}
                      className="card-img-top"
                      style={{height: 200, objectFit: 'cover'}}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{post.titulo}</h5>
                      <p className="text-muted small">{post.fecha} · {post.categoria}</p>
                      <p className="card-text">{post.resumen}</p>
                      <button 
                        className="btn btn-outline-success"
                        onClick={() => setPostSeleccionado(post)}
                      >
                        Leer más
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}