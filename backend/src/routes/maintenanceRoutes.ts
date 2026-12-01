import { Router } from 'express';
import {
  getAssignedTasks,
  startWork,
  resolveTask
} from '../controllers/maintenanceController';
import { authenticate, authorize } from '../middleware/authMiddleware';
import { uploadResolutionImage } from '../middleware/uploadMiddleware';

const router = Router();

router.use(authenticate);
router.use(authorize('maintenance', 'admin'));

router.get('/tasks', getAssignedTasks);
router.patch('/tasks/:id/start', startWork);
router.patch('/tasks/:id/resolve', uploadResolutionImage.single('resolutionImage'), resolveTask);

export default router;