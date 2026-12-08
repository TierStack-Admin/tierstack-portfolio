import { BLOG_CATEGORIES } from './blog.model.js';
import { ApiError } from '../../utils/apiError.js';
import { safeDeleteFile } from '../../utils/file.util.js';

const generateSlug = (value) =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const computeReadTime = (content) => {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

const parseBoolean = (val, fieldName) => {
  if (typeof val === 'boolean') return val;
  if (val === 'true') return true;
  if (val === 'false') return false;
  throw new ApiError(400, `${fieldName} must be a boolean`);
};

const buildPostPayload = (body, isUpdate) => {
  const payload = {};

  for (const field of ['title', 'excerpt', 'content']) {
    if (body[field] !== undefined) {
      if (typeof body[field] !== 'string' || !body[field].trim()) {
        throw new ApiError(400, `${field} must be a non-empty string`);
      }
      payload[field] = field === 'content' ? body[field].trim() : body[field].trim();
    } else if (!isUpdate) {
      throw new ApiError(400, `${field} is required`);
    }
  }

  if (body.category !== undefined) {
    if (!BLOG_CATEGORIES.includes(body.category)) {
      throw new ApiError(400, `category must be one of: ${BLOG_CATEGORIES.join(', ')}`);
    }
    payload.category = body.category;
  } else if (!isUpdate) {
    throw new ApiError(400, 'category is required');
  }

  if (body.slug !== undefined) {
    const cleanSlug = typeof body.slug === 'string' ? generateSlug(body.slug) : '';
    if (!cleanSlug) throw new ApiError(400, 'slug must be a valid URL-safe string');
    payload.slug = cleanSlug;
  } else if (!isUpdate && payload.title) {
    const autoSlug = generateSlug(payload.title);
    if (!autoSlug) throw new ApiError(400, 'Unable to generate valid slug from title');
    payload.slug = autoSlug;
  }

  if (body.authorName !== undefined) {
    if (typeof body.authorName !== 'string') {
      throw new ApiError(400, 'authorName must be a string');
    }
    if (body.authorName.trim()) payload.authorName = body.authorName.trim();
  }

  if (body.isPublished !== undefined) {
    payload.isPublished = parseBoolean(body.isPublished, 'isPublished');
  }

  if (payload.content !== undefined) {
    payload.readTimeMinutes = computeReadTime(payload.content);
  }

  return payload;
};

export const validateCreatePost = async (req, res, next) => {
  try {
    req.validatedBody = buildPostPayload(req.body || {}, false);
    next();
  } catch (error) {
    if (req.file?.path) await safeDeleteFile(req.file.path);
    next(error);
  }
};

export const validateUpdatePost = async (req, res, next) => {
  try {
    const payload = buildPostPayload(req.body || {}, true);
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

