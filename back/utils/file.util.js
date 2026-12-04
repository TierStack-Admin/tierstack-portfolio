import fs from 'fs';
import path from 'path';
import { UPLOADS_DIR } from '../config/paths.js';
import { logger } from './logger.js';

export const toPublicUploadPath = (filename) => {
  if (!filename) return '';
  return `uploads/${path.basename(String(filename))}`;
};

export const safeDeleteFile = async (filePath) => {
  if (!filePath || typeof filePath !== 'string') return;

  try {
    const normalized = filePath.replace(/\\/g, '/').replace(/^\/+/, '');
    const relative = normalized.startsWith('uploads/')
      ? normalized.slice('uploads/'.length)
      : normalized;

    const resolvedTarget = path.isAbsolute(filePath)
      ? path.resolve(filePath)
      : path.resolve(UPLOADS_DIR, relative);

    const resolvedBase = path.resolve(UPLOADS_DIR);
    if (!resolvedTarget.startsWith(`${resolvedBase}${path.sep}`)) {
      logger.warn(`Blocked file deletion outside uploads directory: ${filePath}`);
      return;
    }

    await fs.promises.unlink(resolvedTarget);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      logger.error(`Failed to delete file (${filePath}): ${error.message}`);
    }
  }
};

