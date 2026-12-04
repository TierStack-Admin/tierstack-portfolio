import { Router } from 'express';
import {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
  getJobApplications,
  getAllApplications,
  updateApplicationStatus,
  deleteApplication,
} from './career.controller.js';
import {
  validateCreateJob,
  validateUpdateJob,
  validateApplicationPayload,
  validateApplicationStatus,
} from './career.validation.js';
import {
  authenticate,
  optionalAuthenticate,
  authorize,
} from '../../middlewares/auth.middleware.js';
import { uploadDocument } from '../../middlewares/upload.middleware.js';

const careerRoutes = Router();

// Admin application routes (mounted before :id to prevent route collision)
careerRoutes.get('/applications', authenticate, authorize('admin'), getAllApplications);
careerRoutes.patch(
  '/applications/:appId/status',
  authenticate,
  authorize('admin'),
  validateApplicationStatus,
  updateApplicationStatus
);
careerRoutes.delete('/applications/:appId', authenticate, authorize('admin'), deleteApplication);

// Public / Hybrid routes
careerRoutes.get('/', optionalAuthenticate, getJobs);
careerRoutes.get('/:id', optionalAuthenticate, getJob);
careerRoutes.post(
  '/:id/apply',
  uploadDocument.single('resume'),
  validateApplicationPayload,
  applyForJob
);

// Admin-protected job routes
careerRoutes.post('/', authenticate, authorize('admin'), validateCreateJob, createJob);
careerRoutes.put('/:id', authenticate, authorize('admin'), validateUpdateJob, updateJob);
careerRoutes.delete('/:id', authenticate, authorize('admin'), deleteJob);
careerRoutes.get('/:id/applications', authenticate, authorize('admin'), getJobApplications);

export { careerRoutes };
