import Notification from '../models/Notification';
import { getIO } from '../config/socket';
import { Types } from 'mongoose';

export interface CreateNotificationParams {
  userId: string | Types.ObjectId;
  title: string;
  message: string;
  type: 'assigned' | 'in_progress' | 'resolved' | 'critical' | 'feedback' | 'duplicate' | 'general';
  relatedReportId?: string | Types.ObjectId;
}

export const sendNotification = async (params: CreateNotificationParams) => {
  try {
    const notification = await Notification.create({
      userId: params.userId,
      title: params.title,
      message: params.message,
      type: params.type,
      relatedReportId: params.relatedReportId || null
    });

    try {
      const io = getIO();
      io.to(`user_${params.userId.toString()}`).emit('new_notification', notification);
    } catch (e) {
      // Socket.IO optional
    }

    return notification;
  } catch (error) {
    console.error('[NotificationService] Error creating notification:', error);
    return null;
  }
};

export const broadcastToRole = (role: 'admin' | 'maintenance', event: string, data: any) => {
  try {
    const io = getIO();
    io.to(`role_${role}`).emit(event, data);
  } catch (e) {
    // Socket silent
  }
};