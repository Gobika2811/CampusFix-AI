import { Router } from 'express';
import {
  createReport,
  scanImageOnly,
  getMyReports,
  getReportById,
  checkDuplicates,
  upvoteReport
} from '../controllers/reportController';
import { authenticate } from '../middleware/authMiddleware';
import { uploadReportImage } from '../middleware/uploadMiddleware';

const router = Router();

router.post('/scan', authenticate, uploadReportImage.single('image'), scanImageOnly);
router.post('/check-duplicates', authenticate, checkDuplicates);
router.post('/create', authenticate, uploadReportImage.single('image'), createReport);
router.get('/my', authenticate, getMyReports);
router.get('/:id', authenticate, getReportById);
router.post('/:id/upvote', authenticate, upvoteReport);

export default router;