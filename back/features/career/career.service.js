import { Job, Application } from './career.model.js';
import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const pickJobFields = (data) => {
  const allowed = ['title', 'department', 'location', 'type', 'description', 'requirements', 'isActive'];
  const picked = {};
  for (const key of allowed) {
    if (data[key] !== undefined) {
      picked[key] = data[key];
    }
  }
  return picked;
};

// --- JOB OPERATIONS ---

export const getAllJobs = async (includeInactive = false) => {
  const query = includeInactive ? {} : { isActive: true };
  return await Job.find(query).sort({ createdAt: -1 });
};

export const getJobById = async (id, includeInactive = false) => {
  const job = await Job.findById(id);
  if (!job || (!includeInactive && !job.isActive)) {
    throw new ApiError(404, 'Job not found');
  }
  return job;
};

export const createJob = async (jobData) => {
  return await Job.create(pickJobFields(jobData));
};

export const updateJob = async (id, updateData) => {
  const job = await Job.findByIdAndUpdate(id, pickJobFields(updateData), {
    new: true,
    runValidators: true,
  });
  if (!job) {
    throw new ApiError(404, 'Job listing not found');
  }
  return job;
};

export const deleteJob = async (id) => {
  const job = await Job.findByIdAndDelete(id);
  if (!job) {
    throw new ApiError(404, 'Job listing not found');
  }

  const applications = await Application.find({ jobId: id }).select('resumeUrl');
  await Application.deleteMany({ jobId: id });
  await Promise.all(applications.map((app) => safeDeleteFile(app.resumeUrl)));

  return job;
};

// --- APPLICATION OPERATIONS ---

export const submitApplication = async ({
  jobId,
  fullName,
  email,
  phone,
  coverLetter,
  resumeUrl,
}) => {
  const jobExists = await Job.findById(jobId);
  if (!jobExists || !jobExists.isActive) {
    throw new ApiError(400, 'Cannot apply to an inactive or non-existent job posting');
  }

  return await Application.create({
    jobId,
    fullName,
    email,
    phone,
    coverLetter,
    resumeUrl,
  });
};

export const getApplicationsForJob = async (jobId) => {
  return await Application.find({ jobId }).sort({ createdAt: -1 });
};

export const getAllApplications = async ({ status, jobId } = {}) => {
  const query = {};
  if (status) query.status = status;
  if (jobId) query.jobId = jobId;

  return await Application.find(query)
    .populate('jobId', 'title department')
    .sort({ createdAt: -1 });
};

export const updateApplicationStatus = async (appId, status) => {
  const application = await Application.findByIdAndUpdate(
    appId,
    { status },
    { new: true, runValidators: true }
  ).populate('jobId', 'title department');

  if (!application) {
    throw new ApiError(404, 'Application not found');
  }
  return application;
};

export const deleteApplication = async (appId) => {
  const application = await Application.findByIdAndDelete(appId);
  if (!application) {
    throw new ApiError(404, 'Application not found');
  }

  await safeDeleteFile(application.resumeUrl);
  return application;
};
