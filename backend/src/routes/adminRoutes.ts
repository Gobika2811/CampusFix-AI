import { Router } from 'express';
import {
  getAllReports,
  assignStaff,
  updateReportStatusAndPriority,
  getAnalytics,
  getAIModelInfo,
  getAllUsers
} from '../controllers/adminController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);
router.use(authorize('admin'));

router.get('/reports', getAllReports);
router.patch('/reports/:id/assign', assignStaff);
router.patch('/reports/:id/status', updateReportStatusAndPriority);
router.get('/analytics', getAnalytics);
router.get('/ai-model', getAIModelInfo);
router.get('/users', getAllUsers);

export default router;