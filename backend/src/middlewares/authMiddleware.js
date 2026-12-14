const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secreto_desarrollo_cambiar';

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ msg: 'Token no proporcionado', code: 401, data: null });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ msg: 'Token inválido o expirado', code: 401, data: null });
  }
}

function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        msg: 'Acceso denegado: permisos insuficientes',
        code: 403,
        data: null,
      });
    }
    return next();
  };
}

module.exports = { authenticateToken, authorizeRoles };