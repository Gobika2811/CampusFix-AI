import { Request, Response } from 'express';
import Report from '../models/Report';
import Department from '../models/Department';
import Notification from '../models/Notification';
import { AuthRequest } from '../middleware/authMiddleware';
import { analyzeImageWithAI } from '../services/aiService';
import { checkForDuplicateReports } from '../services/duplicateService';
import { sendNotification, broadcastToRole } from '../services/notificationService';
import path from 'path';

export const scanImageOnly = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: 'No image uploaded.' });
      return;
    }

    const filePath = req.file.path;
    const originalName = req.file.originalname;
    const aiResult = await analyzeImageWithAI(filePath, originalName);

    const relativeUrl = `/uploads/reports/${path.basename(filePath)}`;

    res.status(200).json({
      success: true,
      imageUrl: relativeUrl,
      aiResult
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Image analysis failed: ' + error.message });
  }
};

export const checkDuplicates = async (req: Request, res: Response): Promise<void> => {
  try {
    const { block, floor, issueType, category } = req.body;
    if (!block || !issueType) {
      res.status(400).json({ message: 'Block and issueType are required.' });
      return;
    }

    const result = await checkForDuplicateReports(block, floor || '', issueType, category || '');
    res.status(200).json({ success: true, ...result });
  } catch (error: any) {
    res.status(500).json({ message: 'Duplicate check failed: ' + error.message });
  }
};

export const createReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const {
      issueType,
      category,
      priority,
      departmentName,
      block,
      floor,
      roomArea,
      locationDescription,
      description,
      latitude,
      longitude,
      aiConfidence,
      existingImageUrl
    } = req.body;

    let imageUrl = existingImageUrl || '';
    let aiAlternatives: any[] = [];
    let detectedConfidence = aiConfidence ? parseFloat(aiConfidence) : 0.94;

    if (req.file) {
      imageUrl = `/uploads/reports/${path.basename(req.file.path)}`;
      if (!issueType) {
        const aiScan = await analyzeImageWithAI(req.file.path, req.file.originalname);
        detectedConfidence = aiScan.confidence;
        aiAlternatives = aiScan.alternatives;
      }
    }

    if (!imageUrl) {
      res.status(400).json({ message: 'Image is required for campus problem reporting.' });
      return;
    }

    // Match department based on submitted/AI departmentName or category
    let departmentDoc = await Department.findOne({
      name: { $regex: new RegExp(departmentName || category || 'General Maintenance', 'i') }
    });

    if (!departmentDoc) {
      departmentDoc = await Department.findOne();
    }

    // Auto-assign primary technician from department if available
    let assignedStaffId = null;
    let initialStatus: 'Pending' | 'Assigned' = 'Pending';
    if (departmentDoc && departmentDoc.staffIds && departmentDoc.staffIds.length > 0) {
      assignedStaffId = departmentDoc.staffIds[0];
      initialStatus = 'Assigned';
    }

    // Generate formatted Unique Report ID: CF-YYYY-XXXXX
    const year = new Date().getFullYear();
    const count = await Report.countDocuments();
    const sequence = String(count + 1).padStart(5, '0');
    const reportId = `CF-${year}-${sequence}`;

    const report = await Report.create({
      reportId,
      reporterId: user._id,
      imageUrl,
      description: description || '',
      issueType: issueType || 'Broken Fan',
      category: category || 'Electrical Maintenance',
      aiConfidence: detectedConfidence,
      priority: priority || 'Medium',
      department: departmentDoc?._id || null,
      assignedStaffId: assignedStaffId,
      location: {
        block: block || 'Block A',
        floor: floor || '1st Floor',
        roomArea: roomArea || 'Corridor',
        description: locationDescription || ''
      },
      latitude: latitude ? parseFloat(latitude) : 13.0827 + (Math.random() - 0.5) * 0.005,
      longitude: longitude ? parseFloat(longitude) : 80.2707 + (Math.random() - 0.5) * 0.005,
      status: initialStatus,
      aiAnalyzed: true,
      aiAlternatives,
      timeline: [
        {
          status: 'Submitted',
          timestamp: new Date(),
          updatedBy: user._id,
          notes: 'Report submitted by student with AI image analysis.'
        }
      ]
    });

    if (assignedStaffId) {
      report.timeline.push({
        status: 'Assigned',
        timestamp: new Date(),
        notes: `Automatically routed & assigned to ${departmentDoc?.name} technician team.`
      });
      await report.save();
    }

    if (departmentDoc) {
      await Department.findByIdAndUpdate(departmentDoc._id, { $inc: { openComplaints: 1 } });
    }

    // Notify student
    await sendNotification({
      userId: user._id,
      title: 'Complaint Registered Successfully',
      message: `Your report #${report.reportId} for ${report.issueType} at ${report.location.block} has been registered and routed to ${departmentDoc?.name || 'Maintenance'}.`,
      type: 'submitted',
      relatedReportId: report._id
    });

    // Notify admin
    await broadcastToRole('admin', {
      title: `New ${report.priority} Issue Reported`,
      message: `Issue #${report.reportId}: ${report.issueType} at ${report.location.block} - ${report.location.roomArea}.`,
      type: 'submitted',
      relatedReportId: report._id
    });

    // Notify maintenance staff team
    await broadcastToRole('maintenance', {
      title: `New Work Order: ${report.issueType}`,
      message: `New complaint #${report.reportId} assigned in ${report.location.block} - ${report.location.roomArea}.`,
      type: 'assigned',
      relatedReportId: report._id
    });

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully.',
      report
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating report: ' + error.message });
  }
};

export const getMyReports = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const { status, category } = req.query;
    const query: any = { reporterId: user._id };

    if (status && status !== 'All') {
      query.status = status;
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    const reports = await Report.find(query)
      .populate('department', 'name code')
      .populate('assignedStaffId', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error retrieving user reports: ' + error.message });
  }
};

export const getReportById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const report = await Report.findById(id)
      .populate('reporterId', 'name email studentId department')
      .populate('department', 'name code headName contactPhone')
      .populate('assignedStaffId', 'name email phone department')
      .populate('upvotes.userId', 'name studentId');

    if (!report) {
      res.status(404).json({ message: 'Report not found.' });
      return;
    }

    res.status(200).json({
      success: true,
      report
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching report details: ' + error.message });
  }
};

export const upvoteReport = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    const report = await Report.findById(id);
    if (!report) {
      res.status(404).json({ message: 'Report not found' });
      return;
    }

    const alreadyUpvoted = report.upvotes.some((u) => u.userId.toString() === user._id.toString());
    if (alreadyUpvoted) {
      report.upvotes = report.upvotes.filter((u) => u.userId.toString() !== user._id.toString());
    } else {
      report.upvotes.push({
        userId: user._id,
        timestamp: new Date()
      });
    }

    await report.save();

    res.status(200).json({
      success: true,
      upvoted: !alreadyUpvoted,
      upvoteCount: report.upvotes.length
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error upvoting report: ' + error.message });
  }
};