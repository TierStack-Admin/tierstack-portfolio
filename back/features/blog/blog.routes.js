import { Router } from 'express';
import {
  getPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from './blog.controller.js';
import { validateCreatePost, validateUpdatePost } from './blog.validation.js';
import {
  authenticate,
  optionalAuthenticate,
  authorize,
} from '../../middlewares/auth.middleware.js';
import { uploadImage } from '../../middlewares/upload.middleware.js';

const blogRoutes = Router();

// Public / Hybrid routes (static /id/:id mounted before /:slug)
blogRoutes.get('/', optionalAuthenticate, getPosts);
blogRoutes.get('/id/:id', authenticate, authorize('admin'), getPostById);
blogRoutes.get('/:slug', optionalAuthenticate, getPostBySlug);

// Admin-protected routes
blogRoutes.post(
  '/',
  authenticate,
  authorize('admin'),
  uploadImage.single('coverImage'),
  validateCreatePost,
  createPost
);
blogRoutes.put(
  '/:id',
  authenticate,
  authorize('admin'),
  uploadImage.single('coverImage'),
  validateUpdatePost,
  updatePost
);
blogRoutes.delete('/:id', authenticate, authorize('admin'), deletePost);

export { blogRoutes };

