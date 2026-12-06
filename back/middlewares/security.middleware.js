import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';

export const helmetMiddleware = helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
});

export const corsMiddleware = cors({
  origin: (origin, callback) => {
    if (!origin) {
      if (config.nodeEnv !== 'production') {
        return callback(null, true);
      }
      return callback(new ApiError(403, 'CORS policy: Origin header is required'));
    }

    if (config.corsOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new ApiError(403, 'CORS policy: Origin not allowed'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

const createRateLimiter = (max, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message },
  });

export const apiRateLimiter = createRateLimiter(
  100,
  'Too many requests from this IP, please try again after 15 minutes.'
);

export const authRateLimiter = createRateLimiter(
  10,
  'Too many authentication attempts, please try again after 15 minutes.'
);

export const contactRateLimiter = createRateLimiter(
  15,
  'Too many contact submissions from this IP, please try again after 15 minutes.'
);

