import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Header(){
  const location = useLocation();
  const { user } = useApp();

  return (
    <header className="site">
      <div className="container nav">
        <div className="brand">
          <img src="/assets/img/huerto_hogar.jpeg" alt="Logo HuertoHogar" style={{height:40,width:'auto',marginRight:8}} />
          <Link to="/">HuertoHogar</Link>
        </div>
        <nav className="navbar navbar-expand-lg">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex flex-row justify-content-end w-100">
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/' ? ' active' : ''}`} to="/">Inicio</Link></li>
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/catalogo' ? ' active' : ''}`} to="/catalogo">Catálogo</Link></li>
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/carrito' ? ' active' : ''}`} to="/carrito">Carrito</Link></li>
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/pedido' ? ' active' : ''}`} to="/pedido">Pedido</Link></li>
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/nosotros' ? ' active' : ''}`} to="/nosotros">Nosotros</Link></li>
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/blog' ? ' active' : ''}`} to="/blog">Blog</Link></li>
            <li className="nav-item"><Link className={`nav-link${location.pathname === '/contacto' ? ' active' : ''}`} to="/contacto">Contacto</Link></li>
            {!user ? (
              <>
                <li className="nav-item"><Link className={`nav-link${location.pathname === '/login' ? ' active' : ''}`} to="/login">Ingresar</Link></li>
                <li className="nav-item"><Link className={`nav-link${location.pathname === '/registro' ? ' active' : ''}`} to="/registro">Registro</Link></li>
              </>
            ) : (
              <li className="nav-item"><Link className={`nav-link${location.pathname === '/perfil' ? ' active' : ''}`} to="/perfil">Perfil</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
