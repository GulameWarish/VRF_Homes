import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    cb(null, `file-${uniqueSuffix}${ext}`);
  }
});

const createFileFilter = (allowedRegex, errorMsg) => (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedRegex.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error(errorMsg), false);
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: createFileFilter(
    /^\.(jpg|jpeg|png|webp|svg|pdf|doc|docx)$/,
    'Only image, PDF, and document files are permitted!'
  )
});

// Strict filter for public quote attachments (excludes SVG to prevent stored XSS)
export const attachmentUpload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit for public attachments
  fileFilter: createFileFilter(
    /^\.(jpg|jpeg|png|webp|pdf|doc|docx)$/,
    'Only JPG, PNG, WEBP, PDF, and DOC/DOCX files are permitted!'
  )
});
