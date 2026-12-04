import { ApiError } from '../../utils/apiError.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = ['admin', 'user'];

export const validateRegister = (req, res, next) => {
  const { name, email, password, role } = req.body || {};

  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return next(new ApiError(400, 'Please provide valid name, email, and password'));
  }

  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!trimmedName || !normalizedEmail || !password) {
    return next(new ApiError(400, 'Please provide name, email, and password'));
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return next(new ApiError(400, 'Please provide a valid email address'));
  }

  if (password.length < 6) {
    return next(new ApiError(400, 'Password must be at least 6 characters long'));
  }

  if (role !== undefined && !ALLOWED_ROLES.includes(role)) {
    return next(new ApiError(400, 'Invalid role specified'));
  }

  req.body = {
    name: trimmedName,
    email: normalizedEmail,
    password,
    role: role ?? 'user',
  };
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return next(new ApiError(400, 'Please provide email and password'));
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !password) {
    return next(new ApiError(400, 'Please provide email and password'));
  }

  req.body = { email: normalizedEmail, password };
  next();
};
