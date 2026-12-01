import { Router, Response } from 'express';
import Notification from '../models/Notification';
import { authenticate, AuthRequest } from '../middleware/authMiddleware';

const router = Router();

router.use(authenticate);

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const user = req.user;
    const notifications = await Notification.find({ userId: user?._id })
      .populate('relatedReportId', 'reportId issueType status')
      .sort({ createdAt: -1 })
      .limit(30);

    const unreadCount = await Notification.countDocuments({ userId: user?._id, isRead: false });

    res.status(200).json({ success: true, count: notifications.length, unreadCount, notifications });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching notifications' });
  }
});

router.patch('/:id/read', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await Notification.findOneAndUpdate({ _id: id, userId: req.user?._id }, { isRead: true });
    res.status(200).json({ success: true, message: 'Notification marked as read' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating notification' });
  }
});

router.patch('/read-all', async (req: AuthRequest, res: Response) => {
  try {
    await Notification.updateMany({ userId: req.user?._id, isRead: false }, { isRead: true });
    res.status(200).json({ success: true, message: 'All notifications marked as read' });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating notifications' });
  }
});

export default router;