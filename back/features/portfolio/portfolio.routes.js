import { Router } from 'express';
import {
  getProjects,
  getProject,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from './portfolio.controller.js';
import {
  validateCreateProject,
  validateUpdateProject,
} from './portfolio.validation.js';
import {
  authenticate,
  optionalAuthenticate,
  authorize,
} from '../../middlewares/auth.middleware.js';
import { uploadImage } from '../../middlewares/upload.middleware.js';

const portfolioRoutes = Router();

// Public / Hybrid routes
portfolioRoutes.get('/', optionalAuthenticate, getProjects);
portfolioRoutes.get('/id/:id', authenticate, authorize('admin'), getProjectById);
portfolioRoutes.get('/:slug', optionalAuthenticate, getProject);

// Admin-protected routes
portfolioRoutes.post(
  '/',
  authenticate,
  authorize('admin'),
  uploadImage.single('coverImage'),
  validateCreateProject,
  createProject
);
portfolioRoutes.put(
  '/:id',
  authenticate,
  authorize('admin'),
  uploadImage.single('coverImage'),
  validateUpdateProject,
  updateProject
);
portfolioRoutes.delete('/:id', authenticate, authorize('admin'), deleteProject);

export { portfolioRoutes };
