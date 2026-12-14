import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexto/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export function Login() {
  const [email, setEmail] = useState('juana@gmail.com');
  const [password, setPassword] = useState('juana123');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Iniciar Sesión</h2>
        {error && <p className="auth-feedback" style={{ color: '#ef4444' }}>{error}</p>}
        <form onSubmit={handleSubmit} className="form-stack">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="primary-button" disabled={cargando}>
            {cargando ? 'Ingresando...' : 'Ingresar'}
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
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleRegistro = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(nombre, email, password);
      setEnviado(true);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Registro de Usuario</h2>
        {error && <p className="auth-feedback" style={{ color: '#ef4444' }}>{error}</p>}
        {enviado ? (
          <div className="success-panel">
            <p>Registro exitoso en memoria. Ya podés iniciar sesión.</p>
            <Link to="/login">Ir al Login</Link>
          </div>
        ) : (
          <form onSubmit={handleRegistro} className="form-stack">
            <input
              type="text"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Contraseña (mínimo 6 caracteres)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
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
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleRecuperar = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/recover-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const body = await res.json();
      setMensaje(body.msg);
    } catch {
      setMensaje('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Recuperar Contraseña</h2>
        <p className="auth-intro">Ingresá tu email para solicitar el restablecimiento:</p>
        <form onSubmit={handleRecuperar} className="form-stack">
          <input
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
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
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="auth-card">
        <p>No hay una sesión activa.</p>
        <Link to="/login">Ir a Iniciar Sesión</Link>
      </div>
    );
  }

  const rolMostrar = user.rol || user.role || '';

  return (
    <div className="profile-card">
      <h2>Perfil de Usuario</h2>
      <dl className="profile-details">
        <div className="profile-row"><dt>ID</dt><dd>{user.id}</dd></div>
        <div className="profile-row"><dt>Nombre</dt><dd>{user.nombre}</dd></div>
        <div className="profile-row"><dt>Email</dt><dd>{user.email}</dd></div>
        <div className="profile-row"><dt>Rol actual</dt><dd>{rolMostrar.toUpperCase()}</dd></div>
      </dl>

      <div className="profile-actions">
        <button
          className="secondary-button"
          onClick={() => {
            logout();
            navigate('/login');
          }}
        >
          Cerrar sesión para cambiar de cuenta
        </button>
      </div>
    </div>
  );
}