const express = require('express');
const createAuthController = require('../controllers/authController');
const { authenticateToken } = require('../middlewares/authMiddleware');

function createAuthRouter(usuariosMock) {
  const router = express.Router();
  const authController = createAuthController(usuariosMock);

  router.post('/login', authController.login);
  router.post('/register', authController.register);
  router.post('/recover-password', authController.recoverPassword);
  router.get('/profile', authenticateToken, authController.getProfile);

  return router;
}

module.exports = createAuthRouter;