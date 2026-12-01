import { Router } from 'express';
import { submitFeedback, getFeedbackForReport } from '../controllers/feedbackController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticate, submitFeedback);
router.get('/report/:reportId', authenticate, getFeedbackForReport);

export default router;