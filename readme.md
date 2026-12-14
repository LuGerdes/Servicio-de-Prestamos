# Sistema de Préstamos

Aplicación full-stack para consultar un catálogo de libros y juegos de mesa, solicitar préstamos y registrar devoluciones.

El proyecto utiliza una API REST desarrollada con Node.js y Express y una interfaz web desarrollada con React y Vite. Los datos se mantienen en memoria: al reiniciar el servidor se pierden los préstamos, devoluciones y cambios realizados sobre el catálogo.

## Integrantes

- Gerdes Lourddes
- Minor Santiago
- Ho Fu Te

## Funcionalidades implementadas

### Catálogo

- Lista ítems con paginación, búsqueda, ordenamiento y límite de resultados.
- Permite consultar el detalle de un ítem por ID.
- Permite crear, editar y eliminar ítems desde la API.
- Crea libros y juegos de mesa mediante `ItemFactory`.
- Controla el stock disponible al prestar y devolver.
- Reconoce un plazo de 15 días para los libros y de 5 días para los juegos de mesa.

### Préstamos

- Permite crear préstamos para el usuario cliente con ID `2`.
- Impide que un administrador solicite préstamos.
- Impide repetir un préstamo activo del mismo ítem para el mismo usuario.
- Limita a 3 los préstamos activos de un usuario.
- Impide prestar ítems sin stock.
- Permite devolver préstamos y reponer automáticamente una unidad en el stock.
- Permite consultar préstamos por ID y listar el historial con filtros y paginación.

### Interfaz web

- Muestra el catálogo y los préstamos activos del usuario Juana.
- Permite buscar por título o descripción.
- Permite filtrar por tipo de ítem y por disponibilidad.
- Permite solicitar préstamos y devolverlos.
- Consume la API mediante `fetch`.

## Tecnologías

- **Backend:** Node.js, Express 5 y CORS
- **Frontend:** React 19 y Vite 8
- **Configuración:** dotenv
- **Pruebas:** Jest
- **Calidad de código:** ESLint
- **Gestión de paquetes:** npm

## Requisitos

- Node.js
- npm

Puedes comprobar las herramientas disponibles con:

```bash
node --version
npm --version
```

## Instalación y ejecución

### Requisitos previos

- Git
- Node.js (versión LTS compatible con Vite 8) y npm

Comprueba que estén instalados:

```bash
git --version
node --version
npm --version
```

### 1. Clonar el repositorio

```bash
git clone https://github.com/LuGerdes/Servicio-de-Prestamos.git
cd Servicio-de-Prestamos
```

### 2. Crear el archivo de entorno del backend

Crea un archivo llamado `.env` en la raíz del proyecto, junto a `package.json`, con esta configuración:

```env
PORT=3000
NODE_ENV=development
```

`PORT` es opcional; si no se define, la API usa el puerto `3000`. El archivo `.env` no debe subirse al repositorio.

El frontend ya usa `http://localhost:3000` por defecto. Si necesitas configurar otra URL para la API, crea `frontend/.env.local` con:

```env
VITE_API_URL=http://localhost:3000
```

### 3. Instalar las dependencias

Desde la raíz del proyecto, instala primero las dependencias del backend y las herramientas de desarrollo:

```bash
npm install
```

Instala después las dependencias del frontend:

```bash
cd frontend
npm install
cd ..
```

### 4. Iniciar el proyecto

Abre una terminal en la raíz del proyecto e inicia el backend:

```bash
npm start
```

La API quedará disponible en `http://localhost:3000` (o en el puerto definido en `.env`).

Abre una segunda terminal en la raíz del proyecto para iniciar el frontend:

```bash
cd frontend
npm run dev
```

Vite mostrará la dirección local de la interfaz, normalmente `http://localhost:5173`. Mantén ambas terminales abiertas mientras uses la aplicación.

## Datos iniciales

Al iniciar el backend se cargan estos datos:

- Usuario administrador: ID `1`, nombre `Felipe Admin`.
- Usuario cliente: ID `2`, nombre `Juana Cliente`.
- 9 ítems de demostración: IDs `101` a `109`.
- Ejemplos sin stock: el ítem `109`, `Harry Potter y la Piedra Filosofal`.

La interfaz trabaja como usuario cliente con ID `2`.

## API REST

Todas las rutas de catálogo y préstamos comienzan con `/api/v1`.

### Ítems

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/v1/items` | Lista el catálogo con paginación, búsqueda y ordenamiento. |
| `GET` | `/api/v1/items/:id` | Obtiene un ítem por ID. |
| `POST` | `/api/v1/items` | Crea un ítem. |
| `PUT` | `/api/v1/items/:id` | Edita un ítem existente. |
| `DELETE` | `/api/v1/items/:id` | Elimina un ítem existente. |

### Préstamos

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/v1/prestamos` | Lista todos los préstamos con paginación, búsqueda y ordenamiento. |
| `GET` | `/api/v1/prestamos/:id` | Obtiene un préstamo por ID. |
| `POST` | `/api/v1/prestamos` | Crea un préstamo. |
| `PATCH` | `/api/v1/prestamos/:id` | Marca el préstamo como devuelto y repone el stock. |
| `DELETE` | `/api/v1/prestamos/:id` | Responde que la eliminación fue simulada. No elimina el registro. |

### Consulta de ítems

El listado acepta los parámetros opcionales `page`, `limit`, `sortBy`, `order` y `search`.

```text
GET /api/v1/items?page=1&limit=10&sortBy=id&order=asc&search=rayuela
```

Ejemplo de creación:

```bash
curl -X POST http://localhost:3000/api/v1/items \
  -H "Content-Type: application/json" \
  -d '{"tipo":"libro","titulo":"Ficciones","descripcion":"Relatos de Jorge Luis Borges","stock":2,"edadRecomendada":14}'
```

### Consulta de préstamos

El listado admite `page`, `limit`, `sortBy`, `order` y `search`.

```text
GET /api/v1/prestamos?page=1&limit=10&sortBy=id&order=desc&search=juana
```

Ejemplo de préstamo:

```bash
curl -X POST http://localhost:3000/api/v1/prestamos \
  -H "Content-Type: application/json" \
  -d '{"usuarioId":2,"itemId":101}'
```

Ejemplo de devolución:

```bash
curl -X PATCH http://localhost:3000/api/v1/prestamos/1
```

Las respuestas exitosas usan `msg`, `code` y, cuando corresponde, `data`. Los errores controlados devuelven información en formato JSON con el campo `msg`.

## Scripts disponibles

Desde la raíz:

```bash
npm start       # inicia la API
npm run demo    # ejecuta una simulación por consola
npm test        # ejecuta las pruebas Jest
npm run lint    # analiza el backend con ESLint
npm run check   # ejecuta lint y pruebas
```

Desde `frontend/`:

```bash
npm run dev     # servidor de desarrollo
npm run build   # compilación de producción
npm run lint    # análisis del frontend
npm run preview # sirve la compilación producida
```

## Pruebas

Las pruebas cubren el catálogo y las reglas principales de préstamos:

- Alta de libros mediante `ItemFactory`.
- Restricción de permisos para agregar ítems.
- Descuento y reposición de stock.
- Préstamos sin stock.
- Restricción de préstamos para administradores.

Ejecuta toda la verificación del backend con:

```bash
npm run check
```

## Arquitectura

```text
backend/src/
├── models/
│   ├── ItemFactory.js
│   ├── items.js
│   ├── libro.js
│   ├── juegoDeMesa.js
│   ├── prestamo.js
│   └── usuario.js
├── services/
│   ├── catalogoService.js
│   ├── prestamoService.js
│   └── usuarioService.js
├── tests/
│   ├── CatalogoService.test.js
│   └── PrestamoService.test.js
├── index.js
└── server.js

frontend/src/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

- `ItemFactory` instancia libros o juegos de mesa.
- `Libro` y `JuegoDeMesa` heredan el comportamiento común de `Item`.
- `CatalogoService` administra el catálogo y las altas con permisos de administrador.
- `UsuarioService` registra y consulta usuarios en memoria.
- `PrestamoService` aplica las reglas de stock, vencimiento y límite de préstamos.
- `Prestamo` calcula la fecha límite y registra la devolución.
- `server.js` expone los endpoints REST y carga los datos iniciales.
- `App.jsx` presenta el catálogo, los filtros y las acciones del usuario cliente.

## Persistencia y alcance actual

No existe una base de datos ni persistencia en disco. Los datos vuelven a los valores iniciales al reiniciar el backend.

Además, las rutas actuales incluyen algunas operaciones simuladas:

- `DELETE /api/v1/prestamos/:id` no elimina realmente el préstamo.
- Las operaciones de alta, edición y baja de ítems no exigen autenticación por JWT; el backend usa al administrador cargado internamente para crear ítems.
- No hay rutas REST públicas para registrar o eliminar usuarios.
