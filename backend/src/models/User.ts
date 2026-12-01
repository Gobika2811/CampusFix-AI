import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  studentId?: string;
  department?: string;
  year?: string;
  role: 'student' | 'admin' | 'maintenance';
  passwordHash: string;
  profileImage?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    studentId: { type: String, default: '' },
    department: { type: String, default: '' },
    year: { type: String, default: '' },
    role: {
      type: String,
      enum: ['student', 'admin', 'maintenance'],
      default: 'student'
    },
    passwordHash: { type: String, required: true },
    profileImage: { type: String, default: '' },
    phone: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
