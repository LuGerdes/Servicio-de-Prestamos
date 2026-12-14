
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
    fetch("${API_URL}/api/v1/items?limit=50")
      .then((res) => {
        if (!res.ok) throw new Error('Error HTTP');
        return res.json();
      })
      .then((res) => setCatalogo(res.data || res))
      .catch(() => setMensaje('Error al conectar con el backend (verificá que esté encendido en el puerto 3000)'));

    fetch("${API_URL}/api/v1/prestamos?limit=50")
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
    const res = await fetch("${API_URL}/api/v1/prestamos", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuarioId: user?.id || 2, itemId }),
    });
    const data = await res.json();

    if (!res.ok) {
      setMensaje("Error: ${data.msg || data.error}");
    } else {
      setMensaje('¡Préstamo registrado con éxito!');
      cargarDatos();
    }
  };

  const devolverPrestamo = async (prestamoId) => {
    setMensaje('');
    const res = await fetch("${API_URL}/api/v1/prestamos/${prestamoId}", {
      method: 'PATCH',
    });
    const data = await res.json();

    if (!res.ok) {
      setMensaje("Error: ${data.msg || data.error}");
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
    <div>
      <h1>Servicio de Préstamos</h1>
      <p>
        Usuario activo: <strong>{user ? `${user.nombre} (${user.rol})` : 'Juana (Cliente)'}</strong>
      </p>

      {mensaje && (
        <div style={{ padding: '0.75rem', marginBottom: '1rem', background: '#2d3748', color: '#fff', borderRadius: '6px' }}>
          {mensaje}
        </div>
      )}

      <h2>Mis Préstamos Activos ({misPrestamos.length}/3)</h2>
      {misPrestamos.length === 0 ? (
        <p style={{ color: '#888' }}>No tenés préstamos activos en este momento.</p>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '2rem' }}>
          {misPrestamos.map((p) => (
            <div key={p.id} style={{ border: '1px solid #4a5568', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{p.item?.titulo}</strong>
                <div style={{ fontSize: '0.9rem', color: '#64748b' }}>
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

      <h2>Catálogo Disponible ({catalogoFiltrado.length})</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Buscar por título o descripción..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc', flex: '1', minWidth: '200px' }}
        />

        <select
          value={filtroTipo}
          onChange={(e) => setFiltroTipo(e.target.value)}
          style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}
        >
          <option value="todos">Todos los tipos</option>
          <option value="libro">Libros (15 días)</option>
          <option value="juego">Juegos de Mesa (5 días)</option>
        </select>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={soloDisponibles}
            onChange={(e) => setSoloDisponibles(e.target.checked)}
          />
          Solo con stock
        </label>
      </div>

      {catalogoFiltrado.length === 0 ? (
        <p style={{ color: '#888' }}>No se encontraron ítems con esos filtros.</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {catalogoFiltrado.map((item) => (
            <div key={item.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>{item.titulo}</h3>
                <span style={{ fontSize: '0.85rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: '#e2e8f0', color: '#1a202c' }}>
                  {item.diasPrestamo === 15 || item.tipo === 'libro' ? 'Libro · 15 días' : 'Juego de Mesa · 5 días'}
                </span>
              </div>
              <p>{item.descripcion}</p>
              <p>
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
    </div>
  );
}