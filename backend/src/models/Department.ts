import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IDepartment extends Document {
  name: string;
  description: string;
  staffIds: Types.ObjectId[];
  openComplaints: number;
  resolvedComplaints: number;
  createdAt: Date;
  updatedAt: Date;
}

const DepartmentSchema: Schema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: '' },
    staffIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    openComplaints: { type: Number, default: 0 },
    resolvedComplaints: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IDepartment>('Department', DepartmentSchema);
