import { Router } from 'express';
import { register, login, getMe } from './auth.controller.js';
import { validateRegister, validateLogin } from './auth.validation.js';
import { authenticate, authorize } from '../../middlewares/auth.middleware.js';
import { authRateLimiter } from '../../middlewares/security.middleware.js';

const authRoutes = Router();

authRoutes.post(
  '/register',
  authenticate,
  authorize('admin'),
  authRateLimiter,
  validateRegister,
  register
);
authRoutes.post('/login', authRateLimiter, validateLogin, login);
authRoutes.get('/me', authenticate, getMe);

export { authRoutes };
