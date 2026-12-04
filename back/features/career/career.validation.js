import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];
const APPLICATION_STATUSES = ['Pending', 'Reviewed', 'Rejected', 'Accepted'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const requireString = (val, name) => {
  if (typeof val !== 'string' || !val.trim()) {
    throw new ApiError(400, `${name} must be a non-empty string`);
  }
  return val.trim();
};

const parseRequirements = (requirements) => {
  if (!Array.isArray(requirements)) {
    throw new ApiError(400, 'Requirements must be an array of non-empty strings');
  }
  return requirements.map((item) => requireString(item, 'Each requirement'));
};

const validateJobFields = (body, isUpdate) => {
  const payload = {};
  for (const field of ['title', 'department', 'description']) {
    if (body[field] !== undefined) payload[field] = requireString(body[field], field);
    else if (!isUpdate) throw new ApiError(400, `${field} is required`);
  }

  if (body.location !== undefined) payload.location = requireString(body.location, 'location');
  else if (!isUpdate) payload.location = 'Remote';

  if (body.type !== undefined) {
    if (!JOB_TYPES.includes(body.type)) {
      throw new ApiError(400, `type must be one of: ${JOB_TYPES.join(', ')}`);
    }
    payload.type = body.type;
  }

  if (body.requirements !== undefined) payload.requirements = parseRequirements(body.requirements);

  if (body.isActive !== undefined) {
    if (typeof body.isActive !== 'boolean') throw new ApiError(400, 'isActive must be a boolean');
    payload.isActive = body.isActive;
  }

  return payload;
};

export const validateCreateJob = (req, res, next) => {
  try {
    req.validatedBody = validateJobFields(req.body || {}, false);
    next();
  } catch (error) {
    next(error);
  }
};

export const validateUpdateJob = (req, res, next) => {
  try {
    const payload = validateJobFields(req.body || {}, true);
    if (Object.keys(payload).length === 0) {
      throw new ApiError(400, 'Please provide at least one valid field to update');
    }
    req.validatedBody = payload;
    next();
  } catch (error) {
    next(error);
  }
};

export const validateApplicationPayload = async (req, res, next) => {
  try {
    if (!req.file) throw new ApiError(400, 'Resume file is required');

    const { fullName, email, phone, coverLetter } = req.body || {};
    const cleanEmail = requireString(email, 'email').toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      throw new ApiError(400, 'Please provide a valid email address');
    }
    if (phone !== undefined && typeof phone !== 'string') {
      throw new ApiError(400, 'phone must be a string');
    }
    if (coverLetter !== undefined && typeof coverLetter !== 'string') {
      throw new ApiError(400, 'coverLetter must be a string');
    }

    req.validatedBody = {
      fullName: requireString(fullName, 'fullName'),
      email: cleanEmail,
      ...(phone !== undefined && { phone: phone.trim() }),
      ...(coverLetter !== undefined && { coverLetter: coverLetter.trim() }),
    };
    next();
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

export const validateApplicationStatus = (req, res, next) => {
  const { status } = req.body || {};
  if (!APPLICATION_STATUSES.includes(status)) {
    return next(new ApiError(400, `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`));
  }
  req.validatedBody = { status };
  next();
};
