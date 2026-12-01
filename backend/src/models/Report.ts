import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ITimelineEntry {
  status: string;
  timestamp: Date;
  updatedBy?: Types.ObjectId | string;
  notes?: string;
}

export interface ILocation {
  block: string;
  floor: string;
  roomArea: string;
  description?: string;
}

export interface IReport extends Document {
  reportId: string;
  reporterId: Types.ObjectId;
  imageUrl: string;
  description: string;
  issueType: string;
  category: string;
  aiConfidence: number;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  department: Types.ObjectId | string;
  location: ILocation;
  latitude?: number;
  longitude?: number;
  assignedStaffId?: Types.ObjectId;
  status: 'Pending' | 'Assigned' | 'In Progress' | 'Resolved' | 'Rejected';
  duplicateGroupId?: string;
  aiAnalyzed: boolean;
  aiAlternatives?: Array<{
    issueType: string;
    category: string;
    confidence: number;
    priority: string;
    department: string;
  }>;
  timeline: ITimelineEntry[];
  adminNotes?: string;
  resolutionNotes?: string;
  resolutionImages: string[];
  resolvedAt?: Date;
  upvotes: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema: Schema = new Schema(
  {
    reportId: { type: String, required: true, unique: true, index: true },
    reporterId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    imageUrl: { type: String, required: true },
    description: { type: String, default: '' },
    issueType: {
      type: String,
      required: true,
      enum: [
        'Broken Fan',
        'Broken Light',
        'Water Leakage',
        'Damaged Furniture',
        'Dustbin Overflow',
        'Damaged Door',
        'Damaged Pathway',
        'Electrical Issue',
        'Washroom Issue',
        'Other'
      ]
    },
    category: { type: String, required: true },
    aiConfidence: { type: Number, default: 0.9 },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },
    department: { type: Schema.Types.ObjectId, ref: 'Department' },
    location: {
      block: { type: String, required: true },
      floor: { type: String, required: true },
      roomArea: { type: String, required: true },
      description: { type: String, default: '' }
    },
    latitude: { type: Number, default: 13.0827 },
    longitude: { type: Number, default: 80.2707 },
    assignedStaffId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    status: {
      type: String,
      enum: ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Rejected'],
      default: 'Pending',
      index: true
    },
    duplicateGroupId: { type: String, default: null },
    aiAnalyzed: { type: Boolean, default: true },
    aiAlternatives: [
      {
        issueType: String,
        category: String,
        confidence: Number,
        priority: String,
        department: String
      }
    ],
    timeline: [
      {
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        updatedBy: { type: Schema.Types.Mixed },
        notes: { type: String, default: '' }
      }
    ],
    adminNotes: { type: String, default: '' },
    resolutionNotes: { type: String, default: '' },
    resolutionImages: [{ type: String }],
    resolvedAt: { type: Date, default: null },
    upvotes: [{ type: Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export default mongoose.model<IReport>('Report', ReportSchema);
