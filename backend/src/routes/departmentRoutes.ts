import { Router } from 'express';
import { getAllDepartments, createDepartment } from '../controllers/departmentController';
import { authenticate, authorize } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getAllDepartments);
router.post('/', authenticate, authorize('admin'), createDepartment);

export default router;