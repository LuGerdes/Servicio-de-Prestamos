import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexto/AuthContext';
import Layout from './componentes/layout';
import Home from './paginas/home';
import CatalogoPrestamosPage from './paginas/catalogoPrestamosPagina';
import { Login, Registro, RecuperarPassword, Perfil } from './paginas/authPaginas';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/recuperar" element={<RecuperarPassword />} />

          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/items" element={<CatalogoPrestamosPage />} />
            <Route path="/catalogo" element={<CatalogoPrestamosPage />} />
            <Route path="/prestamos" element={<CatalogoPrestamosPage />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;