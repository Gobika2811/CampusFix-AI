import { Request, Response } from 'express';
import Report from '../models/Report';
import Department from '../models/Department';
import { AuthRequest } from '../middleware/authMiddleware';
import { sendNotification, broadcastToRole } from '../services/notificationService';
import path from 'path';

export const getAssignedTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const { status } = req.query;

    // Find technician department
    const userDept = await Department.findOne({
      $or: [
        { staffIds: user._id },
        { name: { $regex: new RegExp(user.department || '', 'i') } }
      ]
    });

    const orConditions: any[] = [{ assignedStaffId: user._id }];
    
    if (userDept) {
      orConditions.push({ department: userDept._id });
    }
    if (user.department) {
      const keyword = user.department.split(' ')[0];
      if (keyword.length > 3) {
        orConditions.push({ category: { $regex: new RegExp(keyword, 'i') } });
        orConditions.push({ issueType: { $regex: new RegExp(keyword, 'i') } });
      }
    }

    const query: any = { $or: orConditions };
    if (status && status !== 'All') {
      query.status = status;
    }

    const tasks = await Report.find(query)
      .populate('reporterId', 'name email phone studentId department')
      .populate('department', 'name')
      .populate('assignedStaffId', 'name email phone')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching assigned tasks: ' + error.message });
  }
};

export const startWork = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const report = await Report.findById(id);
    if (!report) {
      res.status(404).json({ message: 'Task not found.' });
      return;
    }

    report.assignedStaffId = user._id;
    report.status = 'In Progress';
    report.timeline.push({
      status: 'In Progress',
      timestamp: new Date(),
      updatedBy: user._id,
      notes: `Technician ${user.name} has commenced maintenance repair work.`
    });

    await report.save();

    // Notify student
    await sendNotification({
      userId: report.reporterId,
      title: 'Work Started on Your Complaint',
      message: `Technician ${user.name} has begun repair work on issue #${report.reportId}.`,
      type: 'in_progress',
      relatedReportId: report._id
    });

    res.status(200).json({
      success: true,
      message: 'Task marked as In Progress.',
      report
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating task: ' + error.message });
  }
};

export const resolveTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { resolutionNotes } = req.body;
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const report = await Report.findById(id);
    if (!report) {
      res.status(404).json({ message: 'Task not found.' });
      return;
    }

    if (!report.assignedStaffId) {
      report.assignedStaffId = user._id;
    }

    let resolutionImageUrl = '';
    if (req.file) {
      resolutionImageUrl = `/uploads/resolutions/${path.basename(req.file.path)}`;
      report.resolutionImages.push(resolutionImageUrl);
    }

    report.status = 'Resolved';
    report.resolvedAt = new Date();
    report.resolutionNotes = resolutionNotes || 'Maintenance and testing completed successfully.';

    report.timeline.push({
      status: 'Resolved',
      timestamp: new Date(),
      updatedBy: user._id,
      notes: `Issue resolved by ${user.name}. Resolution: ${report.resolutionNotes}`
    });

    await report.save();

    if (report.department) {
      await Department.findByIdAndUpdate(report.department, {
        $inc: { openComplaints: -1, resolvedComplaints: 1 }
      });
    }

    // Notify student to review and rate
    await sendNotification({
      userId: report.reporterId,
      title: 'Issue Resolved! 🎉',
      message: `Your report #${report.reportId} has been marked as resolved by ${user.name}. Please verify and rate the service!`,
      type: 'resolved',
      relatedReportId: report._id
    });

    res.status(200).json({
      success: true,
      message: 'Task resolved successfully!',
      report
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error resolving task: ' + error.message });
  }
};