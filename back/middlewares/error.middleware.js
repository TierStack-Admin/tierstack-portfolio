import multer from 'multer';
import { ApiError } from '../utils/apiError.js';
import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

const normalizeError = (err) => {
  if (err instanceof ApiError) {
    return err;
  }

  if (err instanceof multer.MulterError) {
    const message =
      err.code === 'LIMIT_FILE_SIZE' ? 'File size exceeds 10MB limit' : err.message;
    return new ApiError(400, message, true, err.stack);
  }

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((item) => item.message);
    return new ApiError(400, messages.join(', ') || 'Validation failed', true, err.stack);
  }

  if (err.name === 'CastError') {
    return new ApiError(400, 'Invalid ID format', true, err.stack);
  }

  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue || {}).join(', ');
    const message = fields
      ? `Duplicate value for ${fields}`
      : 'Duplicate resource already exists';
    return new ApiError(409, message, true, err.stack);
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return new ApiError(400, 'Invalid JSON payload', true, err.stack);
  }

  const statusCode = err.statusCode || 500;
  const message =
    config.nodeEnv === 'production' && statusCode === 500
      ? 'Internal Server Error'
      : err.message || 'Internal Server Error';

  return new ApiError(statusCode, message, false, err.stack);
};

export const errorHandler = (err, req, res, next) => {
  const error = normalizeError(err);

  logger.error(`${req.method} ${req.originalUrl} - ${error.message}`, error);

  res.status(error.statusCode).json({
    success: false,
    message: error.message,
    ...(config.nodeEnv === 'development' && { stack: error.stack }),
  });
};
