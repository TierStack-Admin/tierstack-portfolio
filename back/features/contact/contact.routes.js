import { Router } from 'express';
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
  deleteInquiry,
  createServiceRequest,
  getServiceRequests,
  getServiceRequestById,
  updateServiceRequestStatus,
  deleteServiceRequest,
} from './contact.controller.js';
import {
  validateGeneralInquiry,
  validateServiceRequest,
  validateInquiryStatus,
  validateServiceRequestStatus,
} from './contact.validation.js';
import { authenticate, authorize } from '../../middlewares/auth.middleware.js';
import { contactRateLimiter } from '../../middlewares/security.middleware.js';
import { uploadDocument } from '../../middlewares/upload.middleware.js';

const contactRoutes = Router();

// Public submission routes
contactRoutes.post('/inquiries', contactRateLimiter, validateGeneralInquiry, createInquiry);
contactRoutes.post(
  '/service-requests',
  contactRateLimiter,
  uploadDocument.single('attachment'),
  validateServiceRequest,
  createServiceRequest
);

// Admin inquiry routes
contactRoutes.get('/inquiries', authenticate, authorize('admin'), getInquiries);
contactRoutes.patch(
  '/inquiries/:id/status',
  authenticate,
  authorize('admin'),
  validateInquiryStatus,
  updateInquiryStatus
);
contactRoutes.delete('/inquiries/:id', authenticate, authorize('admin'), deleteInquiry);

// Admin service request routes
contactRoutes.get('/service-requests', authenticate, authorize('admin'), getServiceRequests);
contactRoutes.get('/service-requests/:id', authenticate, authorize('admin'), getServiceRequestById);
contactRoutes.patch(
  '/service-requests/:id/status',
  authenticate,
  authorize('admin'),
  validateServiceRequestStatus,
  updateServiceRequestStatus
);
contactRoutes.delete('/service-requests/:id', authenticate, authorize('admin'), deleteServiceRequest);

export { contactRoutes };

