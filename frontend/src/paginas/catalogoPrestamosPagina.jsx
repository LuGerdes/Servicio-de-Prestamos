
import { useEffect, useState } from 'react';
import { useAuth } from '../contexto/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function CatalogoPrestamosPage() {
  const { user } = useAuth();
  const [catalogo, setCatalogo] = useState([]);
  const [misPrestamos, setMisPrestamos] = useState([]);
  const [mensaje, setMensaje] = useState('');

  // Estados para filtros
  const [busqueda, setBusqueda] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('todos'); // 'todos' | 'libro' | 'juego'
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  const cargarDatos = () => {
    fetch(`${API_URL}/api/v1/items?limit=50`)
      .then((res) => {
        if (!res.ok) throw new Error('Error HTTP');
        return res.json();
      })
      .then((res) => setCatalogo(res.data || res))
      .catch(() => setMensaje('Error al conectar con el backend (verificá que esté encendido en el puerto 3000)'));

    fetch(`${API_URL}/api/v1/prestamos?limit=50`)
      .then((res) => res.json())
      .then((res) => {
        const lista = res.data || res || [];
        const usuarioId = user?.id || 2;
        setMisPrestamos(lista.filter((p) => p.usuario?.id === usuarioId && p.estado === 'activo'));
      })
      .catch(() => {});
  };

  useEffect(() => {
    cargarDatos();
  }, [user]);

  const pedirPrestamo = async (itemId) => {
    setMensaje('');
    const res = await fetch(`${API_URL}/api/v1/prestamos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuarioId: user?.id || 2, itemId }),
    });
    const data = await res.json();

    if (!res.ok) {
      setMensaje(`Error: ${data.msg || data.error}`);
    } else {
      setMensaje('¡Préstamo registrado con éxito!');
      cargarDatos();
    }
  };

  const devolverPrestamo = async (prestamoId) => {
    setMensaje('');
    const res = await fetch(`${API_URL}/api/v1/prestamos/${prestamoId}`, {
      method: 'PATCH',
    });
    const data = await res.json();

    if (!res.ok) {
      setMensaje(`Error: ${data.msg || data.error}`);
    } else {
      setMensaje("Ítem devuelto y stock repuesto");
      cargarDatos();
    }
  };

  const catalogoFiltrado = catalogo.filter((item) => {
    const coincideTexto =
      item.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    const esLibro = item.diasPrestamo === 15 || item.tipo === 'libro';
    const coincideTipo =
      filtroTipo === 'todos' ||
      (filtroTipo === 'libro' && esLibro) ||
      (filtroTipo === 'juego' && !esLibro);

    const coincideStock = !soloDisponibles || item.stock > 0;

    return coincideTexto && coincideTipo && coincideStock;
  });

  return (
    <div className="catalog-page">
      <div className="catalog-heading">
        <div>
          <h1>Servicio de Préstamos</h1>
          <p>Catálogo de libros y juegos de mesa disponibles.</p>
        </div>
        <span className="user-badge">
          Usuario activo: <strong>{user ? `${user.nombre} (${user.rol})` : 'Juana (Cliente)'}</strong>
        </span>
      </div>

      {mensaje && (
        <div className="message-banner">
          {mensaje}
        </div>
      )}

      <section className="catalog-section">
        <div className="section-heading">
          <h2>Mis Préstamos Activos</h2>
          <span className="section-count">{misPrestamos.length}/3</span>
        </div>
        {misPrestamos.length === 0 ? (
          <p className="empty-state">No tenés préstamos activos en este momento.</p>
        ) : (
          <div className="loan-list">
            {misPrestamos.map((p) => (
              <div key={p.id} className="loan-card">
                <div>
                  <strong>{p.item?.titulo}</strong>
                  <div className="loan-due">
                    Vence: {new Date(p.fechaLimite).toLocaleDateString()}
                  </div>
                </div>
                <button onClick={() => devolverPrestamo(p.id)}>
                  Devolver
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <h2>Catálogo Disponible</h2>
          <span className="section-count">{catalogoFiltrado.length} ítems</span>
        </div>

      <div className="catalog-toolbar">
        <input
          type="text"
          placeholder="Buscar por título o descripción..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
        >
          <option value="todos">Todos los tipos</option>
          <option value="libro">Libros (15 días)</option>
          <option value="juego">Juegos de Mesa (5 días)</option>
        </select>

        <label className="availability-filter">
          <input
            type="checkbox"
            checked={soloDisponibles}
            onChange={(e) => setSoloDisponibles(e.target.checked)}
          />
          Solo con stock
        </label>
      </div>

      {catalogoFiltrado.length === 0 ? (
        <p className="empty-state">No se encontraron ítems con esos filtros.</p>
      ) : (
        <div className="catalog-grid">
          {catalogoFiltrado.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-card-header">
                <h3>{item.titulo}</h3>
                <span className="item-category">
                  {item.diasPrestamo === 15 || item.tipo === 'libro' ? 'Libro · 15 días' : 'Juego de Mesa · 5 días'}
                </span>
              </div>
              <p className="item-description">{item.descripcion}</p>
              <p className="item-meta">
                Stock disponible: <strong>{item.stock}</strong>
                {item.edadRecomendada ? ` | Edad recomendada: +${item.edadRecomendada} años` : ''}
              </p>
              <button onClick={() => pedirPrestamo(item.id)} disabled={item.stock === 0}>
                {item.stock > 0 ? 'Solicitar Préstamo' : 'Sin Stock'}
              </button>
            </div>
          ))}
        </div>
      )}
      </section>
    </div>
  );
}