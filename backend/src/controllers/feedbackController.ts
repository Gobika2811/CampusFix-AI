import { Request, Response } from 'express';
import Feedback from '../models/Feedback';
import Report from '../models/Report';
import { AuthRequest } from '../middleware/authMiddleware';

export const submitFeedback = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const { reportId, rating, comment } = req.body;
    if (!reportId || !rating) {
      res.status(400).json({ message: 'reportId and rating (1-5) are required' });
      return;
    }

    const report = await Report.findById(reportId);
    if (!report) {
      res.status(404).json({ message: 'Report not found' });
      return;
    }

    const feedback = await Feedback.findOneAndUpdate(
      { reportId: report._id },
      {
        reportId: report._id,
        userId: user._id,
        rating: Number(rating),
        comment: comment || ''
      },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      message: 'Feedback submitted. Thank you for making our campus better!',
      feedback
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error submitting feedback: ' + error.message });
  }
};

export const getFeedbackForReport = async (req: Request, res: Response): Promise<void> => {
  try {
    const { reportId } = req.params;
    const feedback = await Feedback.findOne({ reportId }).populate('userId', 'name email');
    res.status(200).json({ success: true, feedback });
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving feedback' });
  }
};