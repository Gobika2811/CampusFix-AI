import mongoose, { Schema, Document, Types } from 'mongoose';

export interface INotification extends Document {
  userId: Types.ObjectId;
  title: string;
  message: string;
  type: 'assigned' | 'in_progress' | 'resolved' | 'critical' | 'feedback' | 'duplicate' | 'general';
  relatedReportId?: Types.ObjectId;
  isRead: boolean;
  createdAt: Date;
}

const NotificationSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['assigned', 'in_progress', 'resolved', 'critical', 'feedback', 'duplicate', 'general'],
      default: 'general'
    },
    relatedReportId: { type: Schema.Types.ObjectId, ref: 'Report', default: null },
    isRead: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model<INotification>('Notification', NotificationSchema);
