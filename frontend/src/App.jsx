import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [vista, setVista] = useState('login'); // login | registro | recuperar | home | items | prestamos | perfil
  const [usuario, setUsuario] = useState({ id: 2, nombre: 'Juana', email: 'juana@mail.com', rol: 'cliente' });
  const [mensaje, setMensaje] = useState('');

  // Estados para Ítems (Santiago Minor)
  const [items, setItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [busquedaItems, setBusquedaItems] = useState('');
  const [paginaItems, setPaginaItems] = useState(1);
  const [limiteItems, setLimiteItems] = useState(5);
  const [itemSeleccionado, setItemSeleccionado] = useState(null);

  // Estados para Préstamos (Lourdes Gerdes)
  const [prestamos, setPrestamos] = useState([]);
  const [totalPrestamos, setTotalPrestamos] = useState(0);
  const [busquedaPrestamos, setBusquedaPrestamos] = useState('');
  const [paginaPrestamos, setPaginaPrestamos] = useState(1);
  const [limitePrestamos, setLimitePrestamos] = useState(5);
  const [prestamoSeleccionado, setPrestamoSeleccionado] = useState(null);

  const cargarItems = () => {
    fetch(`${API_URL}/api/v1/items?page=${paginaItems}&limit=${limiteItems}&search=${busquedaItems}`)
      .then((res) => res.json())
      .then((res) => {
        setItems(res.data || []);
        setTotalItems(res.total || 0);
      })
      .catch(() => setMensaje('Error al conectar con el backend'));
  };

  const cargarPrestamos = () => {
    fetch(`${API_URL}/api/v1/prestamos?page=${paginaPrestamos}&limit=${limitePrestamos}&search=${busquedaPrestamos}`)
      .then((res) => res.json())
      .then((res) => {
        setPrestamos(res.data || []);
        setTotalPrestamos(res.total || 0);
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (vista !== 'login' && vista !== 'registro' && vista !== 'recuperar') {
      cargarItems();
      cargarPrestamos();
    }
  }, [vista, paginaItems, limiteItems, busquedaItems, paginaPrestamos, limitePrestamos, busquedaPrestamos]);

  const exportarReporte = (nombreArchivo, filas) => {
    const contenido = filas.map((f) => JSON.stringify(f)).join('\n');
    const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = nombreArchivo;
    link.click();
    setMensaje(`Reporte ${nombreArchivo} descargado.`);
  };

  // --- VISTAS DE AUTENTICACIÓN SIMULADAS ---
  if (vista === 'login' || vista === 'registro' || vista === 'recuperar') {
    return (
      <div style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', border: '1px solid #444', borderRadius: '8px', fontFamily: 'sans-serif' }}>
        <h2>Servicio de Préstamos</h2>
        <p style={{ color: '#aaa' }}>
          {vista === 'login' && 'Iniciar Sesión (Simulado)'}
          {vista === 'registro' && 'Registro de Nuevo Socio'}
          {vista === 'recuperar' && 'Recuperar Contraseña'}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMensaje('Sesión iniciada correctamente.');
            setVista('home');
          }}
          style={{ display: 'grid', gap: '0.75rem' }}
        >
          {vista === 'registro' && <input placeholder="Nombre completo" required style={{ padding: '0.5rem' }} />}
          <input type="email" defaultValue="juana@mail.com" placeholder="Correo electrónico" required style={{ padding: '0.5rem' }} />
          {vista !== 'recuperar' && <input type="password" defaultValue="123456" placeholder="Contraseña" required style={{ padding: '0.5rem' }} />}
          <button type="submit" style={{ padding: '0.6rem', cursor: 'pointer' }}>
            {vista === 'login' ? 'Ingresar' : vista === 'registro' ? 'Crear cuenta' : 'Enviar enlace de recuperación'}
          </button>
        </form>

        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
          <button onClick={() => setVista('login')}>Login</button>
          <button onClick={() => setVista('registro')}>Registrarse</button>
          <button onClick={() => setVista('recuperar')}>Olvidé mi clave</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif' }}>
      {/* HEADER Y MENÚ */}
      <header style={{ background: '#1a202c', color: '#fff', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>Sistema de Préstamos</strong>
        <nav style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => { setVista('home'); setItemSeleccionado(null); setPrestamoSeleccionado(null); }}>Home</button>
          <button onClick={() => { setVista('items'); setItemSeleccionado(null); }}>Ítems (Santiago)</button>
          <button onClick={() => { setVista('prestamos'); setPrestamoSeleccionado(null); }}>Préstamos (Lourdes)</button>
          <button onClick={() => setVista('perfil')}>Mi Perfil</button>
          <button onClick={() => setVista('login')}>Salir</button>
        </nav>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main style={{ flex: 1, maxWidth: '960px', width: '100%', margin: '0 auto', padding: '2rem' }}>
        {mensaje && (
          <div style={{ padding: '0.75rem', marginBottom: '1rem', background: '#2d3748', color: '#fff', borderRadius: '6px' }}>
            {mensaje}
          </div>
        )}

        {/* HOME / DASHBOARD */}
        {vista === 'home' && (
          <div>
            <h1>Panel Principal (Dashboard)</h1>
            <p>Bienvenido/a, <strong>{usuario.nombre}</strong> ({usuario.rol})</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
              <div style={{ border: '1px solid #555', padding: '1rem', borderRadius: '8px' }}>
                <h3>Ítems en Catálogo</h3>
                <p style={{ fontSize: '1.8rem', margin: 0 }}>{totalItems}</p>
              </div>
              <div style={{ border: '1px solid #555', padding: '1rem', borderRadius: '8px' }}>
                <h3>Préstamos Registrados</h3>
                <p style={{ fontSize: '1.8rem', margin: 0 }}>{totalPrestamos}</p>
              </div>
              <div style={{ border: '1px solid #555', padding: '1rem', borderRadius: '8px' }}>
                <h3>Accesos Rápidos</h3>
                <button onClick={() => setVista('items')}>Ver Catálogo</button>{' '}
                <button onClick={() => setVista('prestamos')}>Ver Préstamos</button>
              </div>
            </div>
          </div>
        )}

        {/* PERFIL */}
        {vista === 'perfil' && (
          <div>
            <h1>Perfil de Usuario</h1>
            <p><strong>Nombre:</strong> {usuario.nombre}</p>
            <p><strong>Email:</strong> {usuario.email}</p>
            <p><strong>Rol activo:</strong> {usuario.rol}</p>
            <button onClick={() => setUsuario({ ...usuario, rol: usuario.rol === 'cliente' ? 'admin' : 'cliente' })}>
              Cambiar Rol Simulado (Cliente / Admin)
            </button>
          </div>
        )}

        {vista === 'items' && !itemSeleccionado && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1>Catálogo de Ítems</h1>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => exportarReporte('reporte_items.xlsx', items)}>Exportar Reporte (.xlsx)</button>
                <button onClick={() => setItemSeleccionado({ nuevo: true, titulo: '', descripcion: '', stock: 1, tipo: 'libro' })}>
                  + Nuevo Ítem
                </button>
              </div>
            </div>

            <p>{totalItems} registros encontrados</p>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <input
                placeholder="Buscar por título o descripción..."
                value={busquedaItems}
                onChange={(e) => { setBusquedaItems(e.target.value); setPaginaItems(1); }}
                style={{ flex: 1, padding: '0.5rem' }}
              />
              <select value={limiteItems} onChange={(e) => setLimiteItems(Number(e.target.value))}>
                <option value={5}>5 por página</option>
                <option value={10}>10 por página</option>
              </select>
            </div>

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título</th>
                  <th>Descripción</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.id}>
                    <td>{it.id}</td>
                    <td>{it.titulo}</td>
                    <td>{it.descripcion}</td>
                    <td>{it.stock}</td>
                    <td>
                      <button onClick={() => setItemSeleccionado(it)}>Ver / Editar</button>{' '}
                      <button
                        onClick={async () => {
                          await fetch(`${API_URL}/api/v1/prestamos`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ usuarioId: 2, itemId: it.id })
                          });
                          setMensaje(`Préstamo solicitado para "${it.titulo}"`);
                          cargarItems();
                          cargarPrestamos();
                        }}
                        disabled={it.stock === 0}
                      >
                        Pedir Préstamo
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
              <button disabled={paginaItems <= 1} onClick={() => setPaginaItems(paginaItems - 1)}>Anterior</button>
              <span>Página {paginaItems}</span>
              <button disabled={paginaItems * limiteItems >= totalItems} onClick={() => setPaginaItems(paginaItems + 1)}>Siguiente</button>
            </div>
          </div>
        )}

        {/* DETALLE / FORMULARIO DE ÍTEM */}
        {vista === 'items' && itemSeleccionado && (
          <div>
            <button onClick={() => setItemSeleccionado(null)}>← Volver al listado</button>
            <h2>{itemSeleccionado.nuevo ? 'Nuevo Ítem' : `Detalle del Ítem #${itemSeleccionado.id}`}</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const metodo = itemSeleccionado.nuevo ? 'POST' : 'PUT';
                const url = itemSeleccionado.nuevo ? `${API_URL}/api/v1/items` : `${API_URL}/api/v1/items/${itemSeleccionado.id}`;
                await fetch(url, {
                  method: metodo,
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(itemSeleccionado)
                });
                setMensaje('Ítem guardado correctamente.');
                setItemSeleccionado(null);
                cargarItems();
              }}
              style={{ display: 'grid', gap: '0.75rem', maxWidth: '450px' }}
            >
              <label>Título:
                <input value={itemSeleccionado.titulo} onChange={(e) => setItemSeleccionado({ ...itemSeleccionado, titulo: e.target.value })} required style={{ width: '100%', padding: '0.4rem' }} />
              </label>
              <label>Descripción:
                <input value={itemSeleccionado.descripcion} onChange={(e) => setItemSeleccionado({ ...itemSeleccionado, descripcion: e.target.value })} required style={{ width: '100%', padding: '0.4rem' }} />
              </label>
              <label>Stock:
                <input type="number" value={itemSeleccionado.stock} onChange={(e) => setItemSeleccionado({ ...itemSeleccionado, stock: Number(e.target.value) })} required style={{ width: '100%', padding: '0.4rem' }} />
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="submit">Guardar</button>
                {!itemSeleccionado.nuevo && (
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch(`${API_URL}/api/v1/items/${itemSeleccionado.id}`, { method: 'DELETE' });
                      setMensaje('Ítem eliminado.');
                      setItemSeleccionado(null);
                      cargarItems();
                    }}
                  >
                    Eliminar
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {vista === 'prestamos' && !prestamoSeleccionado && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1>Gestión de Préstamos</h1>
              <button onClick={() => exportarReporte('reporte_prestamos.pdf', prestamos)}>Exportar Reporte (.pdf)</button>
            </div>

            <p>{totalPrestamos} préstamos encontrados</p>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <input
                placeholder="Buscar por ítem, usuario o estado..."
                value={busquedaPrestamos}
                onChange={(e) => { setBusquedaPrestamos(e.target.value); setPaginaPrestamos(1); }}
                style={{ flex: 1, padding: '0.5rem' }}
              />
              <select value={limitePrestamos} onChange={(e) => setLimitePrestamos(Number(e.target.value))}>
                <option value={5}>5 por página</option>
                <option value={10}>10 por página</option>
              </select>
            </div>

            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Ítem</th>
                  <th>Socio</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {prestamos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.item?.titulo}</td>
                    <td>{p.usuario?.nombre}</td>
                    <td>{p.estado}</td>
                    <td>
                      <button onClick={() => setPrestamoSeleccionado(p)}>Ver Detalle</button>{' '}
                      {p.estado === 'activo' && (
                        <button
                          onClick={async () => {
                            await fetch(`${API_URL}/api/v1/prestamos/${p.id}`, { method: 'PATCH' });
                            setMensaje('Préstamo devuelto.');
                            cargarPrestamos();
                            cargarItems();
                          }}
                        >
                          Devolver
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
              <button disabled={paginaPrestamos <= 1} onClick={() => setPaginaPrestamos(paginaPrestamos - 1)}>Anterior</button>
              <span>Página {paginaPrestamos}</span>
              <button disabled={paginaPrestamos * limitePrestamos >= totalPrestamos} onClick={() => setPaginaPrestamos(paginaPrestamos + 1)}>Siguiente</button>
            </div>
          </div>
        )}

        {/* DETALLE DE PRÉSTAMO */}
        {vista === 'prestamos' && prestamoSeleccionado && (
          <div>
            <button onClick={() => setPrestamoSeleccionado(null)}>← Volver a préstamos</button>
            <h2>Detalle del Préstamo #{prestamoSeleccionado.id}</h2>
            <p><strong>Ítem:</strong> {prestamoSeleccionado.item?.titulo}</p>
            <p><strong>Socio:</strong> {prestamoSeleccionado.usuario?.nombre}</p>
            <p><strong>Estado:</strong> {prestamoSeleccionado.estado}</p>
            <p><strong>Fecha Límite:</strong> {new Date(prestamoSeleccionado.fechaLimite).toLocaleDateString()}</p>
            <button
              onClick={async () => {
                await fetch(`${API_URL}/api/v1/prestamos/${prestamoSeleccionado.id}`, { method: 'DELETE' });
                setMensaje('Registro eliminado.');
                setPrestamoSeleccionado(null);
                cargarPrestamos();
              }}
            >
              Eliminar Registro
            </button>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{ background: '#1a202c', color: '#aaa', textAlign: 'center', padding: '1rem' }}>
        Servicio de Préstamos · Proyecto Final (Lourdes Gerdes & Santiago Minor)
      </footer>
    </div>
  );
}

export default App;