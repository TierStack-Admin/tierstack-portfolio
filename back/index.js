import express from 'express';
import { config } from './config/env.js';
import { connectDB } from './config/db.js';
import { UPLOADS_DIR } from './config/paths.js';
import {
  helmetMiddleware,
  corsMiddleware,
  apiRateLimiter,
} from './middlewares/security.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { ApiError } from './utils/apiError.js';
import { logger } from './utils/logger.js';

import { authRoutes } from './features/auth/auth.routes.js';
import { careerRoutes } from './features/career/career.routes.js';
import { portfolioRoutes } from './features/portfolio/portfolio.routes.js';
import { contactRoutes } from './features/contact/contact.routes.js';
import { blogRoutes } from './features/blog/blog.routes.js';

const app = express();

// 1. Connect to Database
connectDB();

// 2. Security & Health Check (mounted before CORS so uptime probes work without Origin)
app.use(helmetMiddleware);
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Backend server is active' });
});

// 3. Global Middlewares
app.use(corsMiddleware);
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// 4. Static Uploads Serving
app.use('/uploads', express.static(UPLOADS_DIR));

// 5. Rate-Limited Feature Routes
app.use('/api/v1', apiRateLimiter);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/career', careerRoutes);
app.use('/api/v1/portfolio', portfolioRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/blog', blogRoutes);

// 6. 404 Catch-All Middleware
app.use((req, res, next) => {
  next(new ApiError(404, 'Route not found'));
});

// 7. Global Error Handling Middleware (MUST be last)
app.use(errorHandler);

// 8. Start Server
app.listen(config.port, () => {
  logger.info(`Server running in ${config.nodeEnv} mode on port ${config.port}`);
});
