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
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* HEADER Y MENÚ */}
      <header style={{ background: '#1e293b', color: '#fff', padding: '1rem 2rem' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link to="/" style={{ color: '#fff', fontWeight: 'bold', textDecoration: 'none' }}>
              Servicio de Préstamos
            </Link>
            <Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Inicio</Link>
            <Link to="/items" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Catálogo (Ítems)</Link>
            <Link to="/prestamos" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Préstamos</Link>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            {user ? (
              <>
                <Link to="/perfil" style={{ color: '#38bdf8', textDecoration: 'none' }}>
                  {user.nombre} ({user.rol})
                </Link>
                <button onClick={handleLogout} style={{ cursor: 'pointer', padding: '0.3rem 0.7rem' }}>
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Ingresar</Link>
                <Link to="/registro" style={{ color: '#38bdf8', textDecoration: 'none' }}>Registrarse</Link>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main style={{ flex: 1, padding: '2rem', maxWidth: '1100px', width: '100%', margin: '0 auto' }}>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer style={{ background: '#f1f5f9', textAlign: 'center', padding: '1rem', borderTop: '1px solid #e2e8f0' }}>
        <small>Servicio de Préstamos —  Lourdes Gerdes & Santiago Minor</small>
      </footer>
    </div>
    );
}