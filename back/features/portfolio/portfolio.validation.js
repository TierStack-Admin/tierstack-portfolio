import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const generateSlug = (value) =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const parseTechnologies = (raw) => {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (!Array.isArray(parsed)) throw new Error();
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      } catch {
        throw new ApiError(400, 'technologies must be a valid JSON array or comma-separated string');
      }
    }
    return trimmed.split(',').map((item) => item.trim()).filter(Boolean);
  }

  throw new ApiError(400, 'technologies must be an array or comma-separated string');
};

const parseBoolean = (val, fieldName) => {
  if (typeof val === 'boolean') return val;
  if (val === 'true') return true;
  if (val === 'false') return false;
  throw new ApiError(400, `${fieldName} must be a boolean`);
};

const buildProjectPayload = (body, isUpdate) => {
  const payload = {};
  for (const field of ['title', 'summary', 'description']) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== 'string' || !body[field].trim()) {
        throw new ApiError(400, `${field} must be a non-empty string`);
      }
      payload[field] = body[field].trim();
    } else if (!isUpdate) {
      throw new ApiError(400, `${field} is required`);
    }
  }

  if (body.slug !== undefined) {
    if (typeof body.slug !== 'string' || !generateSlug(body.slug)) {
      throw new ApiError(400, 'slug must be a valid URL-safe string');
    }
    payload.slug = generateSlug(body.slug);
  } else if (!isUpdate && payload.title) {
    const autoSlug = generateSlug(payload.title);
    if (!autoSlug) throw new ApiError(400, 'Unable to generate valid slug from title');
    payload.slug = autoSlug;
  }

  for (const optField of ['client', 'liveUrl', 'githubUrl']) {
    if (body[optField] !== undefined) {
      if (typeof body[optField] !== 'string') {
        throw new ApiError(400, `${optField} must be a string`);
      }
      payload[optField] = body[optField].trim();
    }
  }

  if (body.technologies !== undefined) {
    payload.technologies = parseTechnologies(body.technologies);
  }
  if (body.isFeatured !== undefined) {
    payload.isFeatured = parseBoolean(body.isFeatured, 'isFeatured');
  }
  if (body.isPublished !== undefined) {
    payload.isPublished = parseBoolean(body.isPublished, 'isPublished');
  }

  return payload;
};

export const validateCreateProject = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'Cover image is required');
    }
    req.validatedBody = buildProjectPayload(req.body || {}, false);
    next();
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

export const validateUpdateProject = async (req, res, next) => {
  try {
    const payload = buildProjectPayload(req.body || {}, true);
    if (Object.keys(payload).length === 0 && !req.file) {
      throw new ApiError(400, 'Please provide at least one field or cover image to update');
    }
    req.validatedBody = payload;
    next();
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

