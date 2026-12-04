import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVars = ['PORT', 'MONGO_URI', 'JWT_SECRET'];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing critical environment variable: ${envVar}`);
  }
}

const nodeEnv = process.env.NODE_ENV || 'development';
const rawCorsOrigin =
  process.env.CORS_ORIGIN || (nodeEnv === 'development' ? 'http://localhost:5173' : '');

const corsOrigins = rawCorsOrigin
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  nodeEnv,
  corsOrigins,
};