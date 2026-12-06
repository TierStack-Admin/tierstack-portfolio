import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INQUIRY_STATUSES = ['New', 'In Review', 'Replied', 'Archived'];
const SERVICE_REQUEST_STATUSES = ['New', 'In Review', 'Contacted', 'Closed'];
const CONTACT_METHODS = ['email', 'phone', 'video'];

const requireString = (val, field) => {
  if (typeof val !== 'string' || !val.trim()) {
    throw new ApiError(400, `${field} is required`);
  }
  return val.trim();
};

const optionalString = (val, field) => {
  if (val === undefined || val === null) return undefined;
  if (typeof val !== 'string') throw new ApiError(400, `${field} must be a string`);
  return val.trim();
};

const parseStringArray = (raw, field) => {
  if (raw === undefined) return undefined;
  if (Array.isArray(raw)) return raw.map((item) => String(item).trim()).filter(Boolean);
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (!Array.isArray(parsed)) throw new Error();
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      } catch {
        throw new ApiError(400, `${field} must be a valid array`);
      }
    }
    return trimmed.split(',').map((item) => item.trim()).filter(Boolean);
  }
  throw new ApiError(400, `${field} must be an array or comma-separated string`);
};

const parseBoolean = (val, field) => {
  if (val === undefined) return undefined;
  if (typeof val === 'boolean') return val;
  if (val === 'true') return true;
  if (val === 'false') return false;
  throw new ApiError(400, `${field} must be a boolean`);
};

const validateOptionalUrl = (val, field) => {
  const cleaned = optionalString(val, field);
  if (!cleaned) return cleaned;
  try {
    const parsed = new URL(cleaned);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error();
    return cleaned;
  } catch {
    throw new ApiError(400, `${field} must be a valid http:// or https:// URL`);
  }
};

export const validateGeneralInquiry = (req, res, next) => {
  try {
    const body = req.body || {};
    const email = requireString(body.email, 'email').toLowerCase();
    if (!EMAIL_REGEX.test(email)) throw new ApiError(400, 'Please provide a valid email address');

    const subject = optionalString(body.subject, 'subject');
    req.validatedBody = {
      fullName: requireString(body.fullName, 'fullName'),
      email,
      message: requireString(body.message, 'message'),
      ...(subject !== undefined && { subject }),
    };
    next();
  } catch (error) {
    next(error);
  }
};

export const validateServiceRequest = async (req, res, next) => {
  try {
    const body = req.body || {};
    const workEmail = requireString(body.workEmail, 'workEmail').toLowerCase();
    if (!EMAIL_REGEX.test(workEmail)) {
      throw new ApiError(400, 'Please provide a valid work email address');
    }

    const method = optionalString(body.preferredContactMethod, 'preferredContactMethod') || 'email';
    if (!CONTACT_METHODS.includes(method)) {
      throw new ApiError(400, `preferredContactMethod must be one of: ${CONTACT_METHODS.join(', ')}`);
    }

    const payload = {
      fullName: requireString(body.fullName, 'fullName'),
      workEmail,
      projectType: requireString(body.projectType, 'projectType'),
      preferredContactMethod: method,
      requiresNda: parseBoolean(body.requiresNda, 'requiresNda') ?? false,
    };

    const optFields = [
      'companyName', 'phoneNumber', 'role', 'timeline', 'budgetRange',
      'projectSummary', 'architecturePreference', 'additionalNotes',
    ];
    for (const field of optFields) {
      const val = optionalString(body[field], field);
      if (val !== undefined) payload[field] = val;
    }

    const specsUrl = validateOptionalUrl(body.specsUrl, 'specsUrl');
    const repositoryUrl = validateOptionalUrl(body.repositoryUrl, 'repositoryUrl');
    if (specsUrl !== undefined) payload.specsUrl = specsUrl;
    if (repositoryUrl !== undefined) payload.repositoryUrl = repositoryUrl;

    const servicesNeeded = parseStringArray(body.servicesNeeded, 'servicesNeeded');
    const targetPlatforms = parseStringArray(body.targetPlatforms, 'targetPlatforms');
    if (servicesNeeded !== undefined) payload.servicesNeeded = servicesNeeded;
    if (targetPlatforms !== undefined) payload.targetPlatforms = targetPlatforms;

    req.validatedBody = payload;
    next();
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

const createStatusValidator = (allowedStatuses) => (req, res, next) => {
  try {
    const { status, adminNotes } = req.body || {};
    if (!allowedStatuses.includes(status)) {
      throw new ApiError(400, `status must be one of: ${allowedStatuses.join(', ')}`);
    }
    const notes = optionalString(adminNotes, 'adminNotes');
    req.validatedBody = { status, ...(notes !== undefined && { adminNotes: notes }) };
    next();
  } catch (error) {
    next(error);
  }
};

export const validateInquiryStatus = createStatusValidator(INQUIRY_STATUSES);
export const validateServiceRequestStatus = createStatusValidator(SERVICE_REQUEST_STATUSES);

