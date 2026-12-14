const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { z } = require('zod');

const JWT_SECRET = process.env.JWT_SECRET || 'secreto_desarrollo_cambiar';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

// Esquemas de validación de entrada
const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Formato de email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

const registerSchema = z.object({
  nombre: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().trim().toLowerCase().email('Formato de email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

function createAuthController(usuariosMock) {
  const login = async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        msg: 'Datos de entrada inválidos',
        code: 400,
        data: parsed.error.flatten().fieldErrors,
      });
    }

    const { email, password } = parsed.data;
    const user = usuariosMock.find((u) => u.email === email);

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ msg: 'Credenciales inválidas', code: 401, data: null });
    }

    const token = jwt.sign(
      { sub: user.id, nombre: user.nombre, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(200).json({
      msg: 'Login exitoso',
      code: 200,
      data: {
        token,
        user: { id: user.id, nombre: user.nombre, email: user.email, role: user.role },
      },
    });
  };

  const register = async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        msg: 'Datos de registro inválidos',
        code: 400,
        data: parsed.error.flatten().fieldErrors,
      });
    }

    const { nombre, email, password } = parsed.data;
    if (usuariosMock.some((u) => u.email === email)) {
      return res.status(409).json({ msg: 'El email ya se encuentra registrado', code: 409, data: null });
    }

    const nuevoUsuario = {
      id: usuariosMock.length + 1,
      nombre,
      email,
      passwordHash: await bcrypt.hash(password, 10),
      role: 'cliente',
    };
    usuariosMock.push(nuevoUsuario);

    return res.status(201).json({
      msg: 'Usuario registrado exitosamente',
      code: 201,
      data: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
        role: nuevoUsuario.role,
      },
    });
  };

  const recoverPassword = (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ msg: 'El email es obligatorio', code: 400, data: null });
    }
    return res.status(200).json({
      msg: 'Si el correo existe, se enviaron instrucciones de recuperación (simulado)',
      code: 200,
      data: { email },
    });
  };

  const getProfile = (req, res) => {
    return res.status(200).json({
      msg: 'Perfil autenticado',
      code: 200,
      data: req.user,
    });
  };

  return { login, register, recoverPassword, getProfile };
}

module.exports = createAuthController;