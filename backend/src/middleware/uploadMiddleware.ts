import multer from 'multer';
import path from 'path';
import fs from 'fs';

const getStorage = (subfolder: string) => {
  const uploadPath = path.join(__dirname, '../../uploads', subfolder);
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  return multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, uploadPath);
    },
    filename: (_req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
      cb(null, `${subfolder}-${uniqueSuffix}${ext}`);
    }
  });
};

const fileFilter = (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (JPG, JPEG, PNG, WEBP) are allowed.'));
  }
};

export const uploadReportImage = multer({
  storage: getStorage('reports'),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter
});

export const uploadResolutionImage = multer({
  storage: getStorage('resolutions'),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter
});

export const uploadProfileImage = multer({
  storage: getStorage('profiles'),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter
});