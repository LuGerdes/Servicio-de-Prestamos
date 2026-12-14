require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const createAuthRouter = require('./routes/authRoutes');
const { authenticateToken, authorizeRoles } = require('./middlewares/authMiddleware');

const CatalogoService = require('./services/catalogoService');
const PrestamoService = require('./services/prestamoService');
const UsuarioService = require('./services/usuarioService');
const Usuario = require('./models/usuario');

const app = express();
app.use(cors());
app.use(express.json());

const catalogoService = new CatalogoService();
const usuarioService = new UsuarioService();
const prestamoService = new PrestamoService();

// Datos iniciales de prueba (Mock)
const admin = new Usuario(1, 'Felipe Admin', 'admin@gmail.com', 'admin');
const cliente = new Usuario(2, 'Juana Cliente', 'juana@gmail.com', 'cliente');
usuarioService.registrarUsuario(admin);
usuarioService.registrarUsuario(cliente);

const usuariosMock = [
  {
    id: 1,
    nombre: 'Felipe Admin',
    email: 'admin@gmail.com',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin',
  },
  {
    id: 2,
    nombre: 'Juana Cliente',
    email: 'juana@gmail.com',
    passwordHash: bcrypt.hashSync('juana123', 10),
    role: 'cliente',
  },
];

app.use('/api/v1/auth', createAuthRouter(usuariosMock));

catalogoService.agregarItem(admin, 'libro', {
  id: 101,
  titulo: 'Rayuela',
  descripcion: 'Novela de Julio Cortázar',
  stock: 3,
  edadRecomendada: 16
});

catalogoService.agregarItem(admin, 'juego', {
  id: 102,
  titulo: 'Catan',
  descripcion: 'Juego de estrategia y comercio',
  stock: 2,
  edadRecomendada: 10
});

catalogoService.agregarItem(admin, 'libro', {
  id: 103,
  titulo: 'El Principito',
  descripcion: 'Novela de Antoine de Saint-Exupéry',
  stock: 5,
  edadRecomendada: 8
});

catalogoService.agregarItem(admin, 'juego', {
  id: 104,
  titulo: 'Ajedrez',
  descripcion: 'Juego de tablero de estrategia',
  stock: 4,
  edadRecomendada: 6
});

catalogoService.agregarItem(admin, 'libro', {
  id: 105,
  titulo: '1984',
  descripcion: 'Novela de George Orwell',
  stock: 2,
  edadRecomendada: 14
});

catalogoService.agregarItem(admin, 'juego', {
  id: 106,
  titulo: 'Monopoly',
  descripcion: 'Juego de mesa de estrategia y finanzas',
  stock: 1,
  edadRecomendada: 8
});

catalogoService.agregarItem(admin, 'libro', {
  id: 107,
  titulo: 'Cien Años de Soledad',
  descripcion: 'Novela de Gabriel García Márquez',
  stock: 4,
  edadRecomendada: 16
});

catalogoService.agregarItem(admin, 'juego', {
  id: 108,
  titulo: 'Scrabble',
  descripcion: 'Juego de palabras y vocabulario (version en español)',
  stock: 2,
  edadRecomendada: 10
});

catalogoService.agregarItem(admin, 'libro', {
  id: 109,
  titulo: 'Harry Potter y la Piedra Filosofal',
  descripcion: 'Novela de J.K. Rowling',
  stock: 0,
  edadRecomendada: 10
});


// Función auxiliar para filtrar, ordenar y paginar listas
function paginarYFiltrar(lista, query, campoBusqueda) {
  let resultado = [...lista];
  const { page = 1, limit = 10, sortBy = 'id', order = 'asc', search = '' } = query;

  if (search) {
    const termino = search.toLowerCase();
    resultado = resultado.filter((el) =>
      String(campoBusqueda(el)).toLowerCase().includes(termino)
    );
  }

  resultado.sort((a, b) => {
    const valA = a[sortBy] ?? '';
    const valB = b[sortBy] ?? '';
    if (valA < valB) return order === 'desc' ? 1 : -1;
    if (valA > valB) return order === 'desc' ? -1 : 1;
    return 0;
  });

  const total = resultado.length;
  const pagina = Number(page);
  const limite = Number(limit);
  const inicio = (pagina - 1) * limite;
  const data = resultado.slice(inicio, inicio + limite);

  return { data, total, page: pagina, limit: limite };
}



// Listar con paginado, orden y búsqueda
app.get('/api/v1/items', (req, res) => {
  const catalogo = catalogoService.obtenerCatalogo();
  const paginado = paginarYFiltrar(catalogo, req.query, (i) => `${i.titulo} ${i.descripcion}`);
  res.status(200).json({ msg: 'Ok', code: 200, ...paginado });
});

// Detalle por ID
app.get('/api/v1/items/:id', (req, res) => {
  const item = catalogoService.obtenerCatalogo().find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ msg: 'Ítem no encontrado', code: 404, data: null });
  res.status(200).json({ msg: 'Ok', code: 200, data: item });
});

// Alta de ítem
app.post('/api/v1/items', (req, res) => {
  try {
    const { tipo = 'libro', titulo, descripcion, stock = 1, edadRecomendada = 12 } = req.body;
    const nuevoId = Date.now();
    const creado = catalogoService.agregarItem(admin, tipo, {
      id: nuevoId,
      titulo,
      descripcion,
      stock: Number(stock),
      edadRecomendada: Number(edadRecomendada)
    });
    res.status(201).json({ msg: 'Ítem creado', code: 201, data: creado });
  } catch (error) {
    res.status(400).json({ msg: error.message, code: 400, data: null });
  }
});

// Edición de ítem
app.put('/api/v1/items/:id', (req, res) => {
  const item = catalogoService.obtenerCatalogo().find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ msg: 'Ítem no encontrado', code: 404, data: null });
  Object.assign(item, req.body);
  res.status(200).json({ msg: 'Ítem actualizado', code: 200, data: item });
});

// Baja de ítem
app.delete('/api/v1/items/:id', (req, res) => {
  const lista = catalogoService.obtenerCatalogo();
  const index = lista.findIndex((i) => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ msg: 'Ítem no encontrado', code: 404, data: null });
  lista.splice(index, 1);
  res.status(200).json({ msg: 'Ítem eliminado', code: 200, data: null });
});


// Listar préstamos con paginado, orden y búsqueda
app.get('/api/v1/prestamos', (req, res) => {
  const prestamos = prestamoService.consultarPrestamos(admin);
  const paginado = paginarYFiltrar(
    prestamos,
    req.query,
    (p) => `${p.item?.titulo} ${p.usuario?.nombre} ${p.estado}`
  );
  res.status(200).json({ msg: 'Ok', code: 200, ...paginado });
});

// Detalle de préstamo por ID
app.get('/api/v1/prestamos/:id', (req, res) => {
  const todos = prestamoService.obtenerTodosLosPrestamos(admin);
  const prestamo = todos.find((p) => p.id === Number(req.params.id));
  if (!prestamo) return res.status(404).json({ msg: 'Préstamo no encontrado', code: 404, data: null });
  res.status(200).json({ msg: 'Ok', code: 200, data: prestamo });
});

// Alta de préstamo
app.post('/api/v1/prestamos', (req, res) => {
  try {
    const { usuarioId = 2, itemId } = req.body;
    const usuario = usuarioService.buscarPorId(Number(usuarioId));
    const item = catalogoService.obtenerCatalogo().find((i) => i.id === Number(itemId));
    const prestamo = prestamoService.solicitarPrestamo(usuario, item);
    res.status(201).json({ msg: 'Préstamo registrado', code: 201, data: prestamo });
  } catch (error) {
    res.status(400).json({ msg: error.message, code: 400, data: null });
  }
});

// Edición / Devolución de préstamo
app.patch('/api/v1/prestamos/:id', (req, res) => {
  try {
    const devuelto = prestamoService.devolverPrestamo(Number(req.params.id));
    res.status(200).json({ msg: 'Préstamo actualizado/devuelto', code: 200, data: devuelto });
  } catch (error) {
    res.status(400).json({ msg: error.message, code: 400, data: null });
  }
});

// Baja de préstamo
app.delete('/api/v1/prestamos/:id', (req, res) => {
  res.status(200).json({ msg: 'Préstamo eliminado (simulado)', code: 200, data: null });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});