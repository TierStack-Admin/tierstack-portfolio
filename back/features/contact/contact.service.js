import { GeneralInquiry, ServiceRequest } from './contact.model.js';
import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const INQUIRY_FIELDS = ['fullName', 'email', 'subject', 'message'];
const SERVICE_REQUEST_FIELDS = [
  'fullName', 'workEmail', 'companyName', 'phoneNumber', 'role',
  'projectType', 'timeline', 'budgetRange', 'projectSummary',
  'servicesNeeded', 'targetPlatforms', 'architecturePreference',
  'specsUrl', 'repositoryUrl', 'attachmentUrl', 'attachmentName',
  'additionalNotes', 'preferredContactMethod', 'requiresNda',
];

const pickFields = (data, allowed) => {
  const picked = {};
  for (const field of allowed) {
    if (data[field] !== undefined) picked[field] = data[field];
  }
  return picked;
};

// --- GENERAL INQUIRY OPERATIONS ---

export const createInquiry = async (data) => {
  return await GeneralInquiry.create(pickFields(data, INQUIRY_FIELDS));
};

export const getInquiries = async ({ status } = {}) => {
  const query = status ? { status } : {};
  return await GeneralInquiry.find(query).sort({ createdAt: -1 });
};

export const updateInquiryStatus = async (id, { status, adminNotes }) => {
  const update = { status, ...(adminNotes !== undefined && { adminNotes }) };
  const inquiry = await GeneralInquiry.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  return inquiry;
};

export const deleteInquiry = async (id) => {
  const inquiry = await GeneralInquiry.findByIdAndDelete(id);
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  return inquiry;
};

// --- SERVICE REQUEST OPERATIONS ---

export const createServiceRequest = async (data) => {
  return await ServiceRequest.create(pickFields(data, SERVICE_REQUEST_FIELDS));
};

export const getServiceRequests = async ({ status } = {}) => {
  const query = status ? { status } : {};
  return await ServiceRequest.find(query).sort({ createdAt: -1 });
};

export const getServiceRequestById = async (id) => {
  const request = await ServiceRequest.findById(id);
  if (!request) throw new ApiError(404, 'Service request not found');
  return request;
};

export const updateServiceRequestStatus = async (id, { status, adminNotes }) => {
  const update = { status, ...(adminNotes !== undefined && { adminNotes }) };
  const request = await ServiceRequest.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });
  if (!request) throw new ApiError(404, 'Service request not found');
  return request;
};

export const deleteServiceRequest = async (id) => {
  const request = await ServiceRequest.findByIdAndDelete(id);
  if (!request) throw new ApiError(404, 'Service request not found');
  if (request.attachmentUrl) await safeDeleteFile(request.attachmentUrl);
  return request;
};

