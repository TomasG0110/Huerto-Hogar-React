import React from 'react';

const Catalogo: React.FC = () => {
  return (
    <main className="container">
      <section className="controls card">
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
          <div>
            <label className="form-label" htmlFor="q">Buscar</label>
            <input id="q" type="text" placeholder="Nombre o código" className="form-control" />
          </div>
          <div>
            <label className="form-label" htmlFor="categoria">Categoría</label>
            <select id="categoria" className="form-select"><option value="">Todas</option></select>
          </div>
          <div style={{alignSelf:'end'}}>
            <button className="btn btn-success" id="btnLimpiar">Limpiar</button>
          </div>
        </div>
      </section>
      <section>
        <h2>Catálogo</h2>
        <div className="row row-cols-2 row-cols-sm-2 row-cols-md-3 g-3" id="gridProductos"></div>
      </section>
    </main>
  );
};

export default Catalogo;