import { Link, Outlet, useNavigate} from "react-router-dom";
import { useAuth } from "../contexto/AuthContext";

export default function Layout() {
    const {user, logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="app-shell">
      <header className="site-header">
        <nav className="site-nav">
          <div className="nav-main">
            <Link to="/" className="brand-link">
              Servicio de Préstamos
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Inicio</Link>
              <Link to="/items" className="nav-link">Catálogo (Ítems)</Link>
              <Link to="/prestamos" className="nav-link">Préstamos</Link>
            </div>
          </div>

          <div className="nav-actions">
            {user ? (
              <>
                <Link to="/perfil" className="nav-user-link">
                  {user.nombre} ({user.rol})
                </Link>
                <button onClick={handleLogout} className="nav-logout">
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-action-link">Ingresar</Link>
                <Link to="/registro" className="nav-action-link nav-register">Registrarse</Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="page-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <small>Servicio de Préstamos —  Lourdes Gerdes & Santiago Minor</small>
      </footer>
    </div>
    );
}