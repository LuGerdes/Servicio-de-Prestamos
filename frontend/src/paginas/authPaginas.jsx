import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexto/AuthContext';

export function Login() {
  const [email, setEmail] = useState('admin@mail.com');
  const [rol, setRol] = useState('admin');
  const { loginSimulado } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    loginSimulado(email, rol);
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit} className="form-stack">
          <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Contraseña (simulada)" defaultValue="123456" required />
          <select value={rol} onChange={(e) => setRol(e.target.value)}>
            <option value="admin">Ingresar como Administrador</option>
            <option value="cliente">Ingresar como Socio / Cliente</option>
          </select>
          <button type="submit" className="primary-button">
            Ingresar
          </button>
        </form>
        <div className="form-links">
          <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
          <Link to="/registro">Crear cuenta</Link>
        </div>
      </div>
    </div>
  );
}

export function Registro() {
  const [enviado, setEnviado] = useState(false);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Registro de Usuario</h2>
        {enviado ? (
          <div className="success-panel">
            <p> Registro simulado exitoso. Ya podés iniciar sesión.</p>
            <Link to="/login">Ir al Login</Link>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} className="form-stack">
            <input type="text" placeholder="Nombre completo" required />
            <input type="email" placeholder="Correo electrónico" required />
            <input type="password" placeholder="Contraseña" required />
            <button type="submit" className="primary-button">
              Registrarse
            </button>
          </form>
        )}
        <p className="auth-bottom-link"><Link to="/login">Ya tengo cuenta</Link></p>
      </div>
    </div>
  );
}

export function RecuperarPassword() {
  const [mensaje, setMensaje] = useState('');

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Recuperar Contraseña</h2>
        <p className="auth-intro">Ingresá tu email para simular el envío de recuperación:</p>
        <form onSubmit={(e) => { e.preventDefault(); setMensaje('Se envió un enlace simulado a tu correo.'); }} className="form-stack">
          <input type="email" placeholder="tu@email.com" required />
          <button type="submit" className="primary-button">
            Enviar instrucciones
          </button>
        </form>
        {mensaje && <p className="auth-feedback">{mensaje}</p>}
        <p className="auth-bottom-link"><Link to="/login">Volver al Login</Link></p>
      </div>
    </div>
  );
}

export function Perfil() {
  const { user, loginSimulado } = useAuth();

  if (!user) {
    return (
      <div className="auth-card">
        <p>No hay una sesión activa.</p>
        <Link to="/login">Ir a Iniciar Sesión</Link>
      </div>
    );
  }

  return (
    <div className="profile-card">
      <h2>Perfil de Usuario</h2>
      <dl className="profile-details">
        <div className="profile-row"><dt>ID</dt><dd>{user.id}</dd></div>
        <div className="profile-row"><dt>Nombre</dt><dd>{user.nombre}</dd></div>
        <div className="profile-row"><dt>Email</dt><dd>{user.email}</dd></div>
        <div className="profile-row"><dt>Rol actual</dt><dd>{user.rol.toUpperCase()}</dd></div>
      </dl>

      <div className="profile-actions">
        <button className="secondary-button" onClick={() => loginSimulado('admin@mail.com', 'admin')}>Cambiar a Admin</button>
        <button className="secondary-button" onClick={() => loginSimulado('juana@mail.com', 'cliente')}>Cambiar a Cliente</button>
      </div>
    </div>
  );
}