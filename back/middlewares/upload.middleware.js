import multer from 'multer';
import path from 'path';
import { UPLOADS_DIR } from '../config/paths.js';
import { ApiError } from '../utils/apiError.js';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const IMAGE_MIME_MAP = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const DOCUMENT_MIME_MAP = {
  ...IMAGE_MIME_MAP,
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const createFileFilter = (mimeMap, errorMessage) => (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const expectedMime = mimeMap[ext];

  if (expectedMime && file.mimetype === expectedMime) {
    return cb(null, true);
  }

  cb(new ApiError(400, errorMessage));
};

const createUploader = (mimeMap, errorMessage) =>
  multer({
    storage,
    fileFilter: createFileFilter(mimeMap, errorMessage),
    limits: { fileSize: MAX_FILE_SIZE },
  });

export const uploadImage = createUploader(
  IMAGE_MIME_MAP,
  'Invalid image type. Only JPG, JPEG, PNG, and WEBP files are allowed.'
);

export const uploadDocument = createUploader(
  DOCUMENT_MIME_MAP,
  'Invalid file type. Only JPG, JPEG, PNG, WEBP, PDF, DOC, and DOCX files are allowed.'
);

export const upload = uploadDocument;
