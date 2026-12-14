import { Link } from 'react-router-dom';
import { useAuth } from '../contexto/AuthContext';

export default function Home() {
  const { user } = useAuth();

  const stats = [
    { label: 'Ítems en Catálogo', valor: 9 },
    { label: 'Plazo Libros', valor: '15 días' },
    { label: 'Plazo Juegos', valor: '5 días' },
    { label: 'Máx. Préstamos', valor: 3 },
  ];

  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="hero-eyebrow">Biblioteca y juegos de mesa</span>
          <h1>Bienvenido/a{user ? `, ${user.nombre}` : ''}</h1>
          <p>Panel general de gestión de libros y juegos de mesa.</p>
        </div>
      </section>

      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <h2 className="stat-value">{s.valor}</h2>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <section className="quick-access">
        <h2>Accesos Rápidos</h2>
        <div className="quick-links">
          <Link to="/catalogo" className="button-link primary">
            Ir al Catálogo y Préstamos
          </Link>
          <Link to="/perfil" className="button-link secondary">
            Ver Mi Perfil
          </Link>
        </div>
      </section>
    </div>
  );
}