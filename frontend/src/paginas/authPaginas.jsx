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
    <div style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input type="email" placeholder="Correo electrónico" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña (simulada)" defaultValue="123456" required />
        <select value={rol} onChange={(e) => setRol(e.target.value)}>
          <option value="admin">Ingresar como Administrador</option>
          <option value="cliente">Ingresar como Socio / Cliente</option>
        </select>
        <button type="submit" style={{ padding: '0.7rem', background: '#2563eb', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Ingresar
        </button>
      </form>
      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
        <Link to="/recuperar">¿Olvidaste tu contraseña?</Link>
        <Link to="/registro">Crear cuenta</Link>
      </div>
    </div>
  );
}

export function Registro() {
  const [enviado, setEnviado] = useState(false);

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <h2>Registro de Usuario</h2>
      {enviado ? (
        <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: '6px' }}>
          <p> Registro simulado exitoso. Ya podés iniciar sesión.</p>
          <Link to="/login">Ir al Login</Link>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setEnviado(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" placeholder="Nombre completo" required />
          <input type="email" placeholder="Correo electrónico" required />
          <input type="password" placeholder="Contraseña" required />
          <button type="submit" style={{ padding: '0.7rem', background: '#059669', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Registrarse
          </button>
        </form>
      )}
      <p><Link to="/login">Ya tengo cuenta</Link></p>
    </div>
  );
}

export function RecuperarPassword() {
  const [mensaje, setMensaje] = useState('');

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <h2>Recuperar Contraseña</h2>
      <p>Ingresá tu email para simular el envío de recuperación:</p>
      <form onSubmit={(e) => { e.preventDefault(); setMensaje('📧 Se envió un enlace simulado a tu correo.'); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input type="email" placeholder="tu@email.com" required />
        <button type="submit" style={{ padding: '0.7rem', background: '#2563eb', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Enviar instrucciones
        </button>
      </form>
      {mensaje && <p style={{ color: '#059669', marginTop: '1rem' }}>{mensaje}</p>}
      <p><Link to="/login">Volver al Login</Link></p>
    </div>
  );
}

export function Perfil() {
  const { user, loginSimulado } = useAuth();

  if (!user) {
    return (
      <div>
        <p>No hay una sesión activa.</p>
        <Link to="/login">Ir a Iniciar Sesión</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '500px', margin: '1rem auto', border: '1px solid #cbd5e1', padding: '1.5rem', borderRadius: '8px' }}>
      <h2>Perfil de Usuario</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Nombre:</strong> {user.nombre}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Rol actual:</strong> {user.rol.toUpperCase()}</p>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
        <button onClick={() => loginSimulado('admin@mail.com', 'admin')}>Cambiar a Admin</button>
        <button onClick={() => loginSimulado('juana@mail.com', 'cliente')}>Cambiar a Cliente</button>
      </div>
    </div>
  );
}