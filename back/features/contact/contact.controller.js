import * as contactService from './contact.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';
import { safeDeleteFile, toPublicUploadPath } from '../../utils/file.util.js';

// --- GENERAL INQUIRY CONTROLLERS ---

export const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await contactService.createInquiry(req.validatedBody);
    new ApiResponse(201, inquiry, 'Inquiry submitted successfully').send(res);
  } catch (error) {
    next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    const { status } = req.query;
    const inquiries = await contactService.getInquiries({ status });
    new ApiResponse(200, inquiries).send(res);
  } catch (error) {
    next(error);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    const inquiry = await contactService.updateInquiryStatus(req.params.id, req.validatedBody);
    new ApiResponse(200, inquiry, 'Inquiry status updated').send(res);
  } catch (error) {
    next(error);
  }
};

export const deleteInquiry = async (req, res, next) => {
  try {
    await contactService.deleteInquiry(req.params.id);
    new ApiResponse(200, null, 'Inquiry deleted successfully').send(res);
  } catch (error) {
    next(error);
  }
};

// --- SERVICE REQUEST CONTROLLERS ---

export const createServiceRequest = async (req, res, next) => {
  try {
    const payload = {
      ...req.validatedBody,
      ...(req.file && {
        attachmentUrl: toPublicUploadPath(req.file.filename),
        attachmentName: req.file.originalname,
      }),
    };
    const request = await contactService.createServiceRequest(payload);
    new ApiResponse(201, request, 'Service request submitted successfully').send(res);
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

export const getServiceRequests = async (req, res, next) => {
  try {
    const { status } = req.query;
    const requests = await contactService.getServiceRequests({ status });
    new ApiResponse(200, requests).send(res);
  } catch (error) {
    next(error);
  }
};

export const getServiceRequestById = async (req, res, next) => {
  try {
    const request = await contactService.getServiceRequestById(req.params.id);
    new ApiResponse(200, request).send(res);
  } catch (error) {
    next(error);
  }
};

export const updateServiceRequestStatus = async (req, res, next) => {
  try {
    const request = await contactService.updateServiceRequestStatus(
      req.params.id,
      req.validatedBody
    );
    new ApiResponse(200, request, 'Service request status updated').send(res);
  } catch (error) {
    next(error);
  }
};

export const deleteServiceRequest = async (req, res, next) => {
  try {
    await contactService.deleteServiceRequest(req.params.id);
    new ApiResponse(200, null, 'Service request deleted successfully').send(res);
  } catch (error) {
    next(error);
  }
};

