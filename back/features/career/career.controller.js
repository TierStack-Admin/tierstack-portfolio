import * as careerService from './career.service.js';
import { ApiResponse } from '../../utils/apiResponse.js';
import { safeDeleteFile, toPublicUploadPath } from '../../utils/file.util.js';

// --- JOBS CONTROLLERS ---

export const getJobs = async (req, res, next) => {
  try {
    const includeInactive = req.user?.role === 'admin';
    const jobs = await careerService.getAllJobs(includeInactive);
    new ApiResponse(200, jobs).send(res);
  } catch (error) {
    next(error);
  }
};

export const getJob = async (req, res, next) => {
  try {
    const includeInactive = req.user?.role === 'admin';
    const job = await careerService.getJobById(req.params.id, includeInactive);
    new ApiResponse(200, job).send(res);
  } catch (error) {
    next(error);
  }
};

export const createJob = async (req, res, next) => {
  try {
    const job = await careerService.createJob(req.validatedBody);
    new ApiResponse(201, job, 'Job created successfully').send(res);
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const job = await careerService.updateJob(req.params.id, req.validatedBody);
    new ApiResponse(200, job, 'Job updated successfully').send(res);
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    await careerService.deleteJob(req.params.id);
    new ApiResponse(200, null, 'Job deleted successfully').send(res);
  } catch (error) {
    next(error);
  }
};

// --- APPLICATION CONTROLLERS ---

export const applyForJob = async (req, res, next) => {
  try {
    const { fullName, email, phone, coverLetter } = req.validatedBody;
    const application = await careerService.submitApplication({
      jobId: req.params.id,
      fullName,
      email,
      phone,
      coverLetter,
      resumeUrl: toPublicUploadPath(req.file.filename),
    });
    new ApiResponse(201, application, 'Application submitted successfully').send(res);
  } catch (error) {
    await safeDeleteFile(req.file?.path);
    next(error);
  }
};

export const getJobApplications = async (req, res, next) => {
  try {
    const applications = await careerService.getApplicationsForJob(req.params.id);
    new ApiResponse(200, applications).send(res);
  } catch (error) {
    next(error);
  }
};

export const getAllApplications = async (req, res, next) => {
  try {
    const { status, jobId } = req.query;
    const applications = await careerService.getAllApplications({ status, jobId });
    new ApiResponse(200, applications).send(res);
  } catch (error) {
    next(error);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const application = await careerService.updateApplicationStatus(
      req.params.appId,
      req.validatedBody.status
    );
    new ApiResponse(200, application, 'Application status updated').send(res);
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    await careerService.deleteApplication(req.params.appId);
    new ApiResponse(200, null, 'Application deleted successfully').send(res);
  } catch (error) {
    next(error);
  }
};
