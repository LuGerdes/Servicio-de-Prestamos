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
    <div>
      <h1>Bienvenido/a{user ? `, ${user.nombre}` : ''}</h1>
      <p>Panel general de gestión de libros y juegos de mesa.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', margin: '2rem 0' }}>
        {stats.map((s) => (
          <div key={s.label} style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.8rem' }}>{s.valor}</h2>
            <span style={{ color: '#64748b' }}>{s.label}</span>
          </div>
        ))}
      </div>

      <h3>Accesos Rápidos</h3>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/catalogo" style={{ padding: '0.8rem 1.2rem', background: '#2563eb', color: '#fff', borderRadius: '6px', textDecoration: 'none' }}>
          Ir al Catálogo y Préstamos
        </Link>
        <Link to="/perfil" style={{ padding: '0.8rem 1.2rem', background: '#475569', color: '#fff', borderRadius: '6px', textDecoration: 'none' }}>
          Ver Mi Perfil
        </Link>
      </div>
    </div>
  );
}