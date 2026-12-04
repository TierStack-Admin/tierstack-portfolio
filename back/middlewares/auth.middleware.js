import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';

const extractBearerToken = (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.split(' ')[1] || null;
};

// Verify JWT token on protected routes
export const authenticate = (req, res, next) => {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      throw new ApiError(401, 'Authentication token missing or invalid');
    }

    req.user = jwt.verify(token, config.jwtSecret);
    next();
  } catch {
    next(new ApiError(401, 'Unauthorized: Invalid or expired token'));
  }
};

// Populate req.user if a valid token is present without blocking anonymous visitors
export const optionalAuthenticate = (req, res, next) => {
  const token = extractBearerToken(req);
  if (!token) {
    req.user = undefined;
    return next();
  }

  try {
    req.user = jwt.verify(token, config.jwtSecret);
  } catch {
    req.user = undefined;
  }
  next();
};

// Enforce role permissions (e.g., authorize('admin'))
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new ApiError(403, 'Forbidden: You do not have permission to access this resource')
      );
    }
    next();
  };
};
