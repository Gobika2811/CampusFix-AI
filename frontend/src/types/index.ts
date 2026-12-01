export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'admin' | 'maintenance';
  studentId?: string;
  department?: string;
  year?: string;
  phone?: string;
  profileImage?: string;
  createdAt: string;
}

export interface TimelineEntry {
  status: string;
  timestamp: string;
  updatedBy?: {
    _id: string;
    name: string;
    role: string;
  };
  notes?: string;
}

export interface Location {
  block: string;
  floor: string;
  roomArea: string;
  description?: string;
}

export interface AlternativePrediction {
  issueType: string;
  category: string;
  confidence: number;
  priority: string;
  department: string;
}

export interface Report {
  _id: string;
  reportId: string;
  reporterId: User;
  imageUrl: string;
  description: string;
  issueType: string;
  category: string;
  aiConfidence: number;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  department?: {
    _id: string;
    name: string;
    description?: string;
  };
  location: Location;
  latitude?: number;
  longitude?: number;
  assignedStaffId?: User;
  status: 'Pending' | 'Assigned' | 'In Progress' | 'Resolved' | 'Rejected';
  duplicateGroupId?: string;
  aiAnalyzed: boolean;
  aiAlternatives?: AlternativePrediction[];
  timeline: TimelineEntry[];
  adminNotes?: string;
  resolutionNotes?: string;
  resolutionImages: string[];
  resolvedAt?: string;
  upvotes?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  _id: string;
  name: string;
  description: string;
  staffIds: User[];
  openComplaints: number;
  resolvedComplaints: number;
  createdAt: string;
}

export interface Notification {
  _id: string;
  userId: string;
  title: string;
  message: string;
  type: 'assigned' | 'in_progress' | 'resolved' | 'critical' | 'feedback' | 'duplicate' | 'general';
  relatedReportId?: Report | string;
  isRead: boolean;
  createdAt: string;
}

export interface Feedback {
  _id: string;
  reportId: string;
  userId: User;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AIModelMetrics {
  architecture: string;
  serviceStatus: 'Connected' | 'Offline';
  inputResolution: string;
  numClasses: number;
  testMetrics: {
    accuracy: string;
    precision: string;
    recall: string;
    f1Score: string;
    testSetSize: number;
  };
  classPerformance: Array<{
    class: string;
    accuracy: number;
    precision: number;
    recall: number;
  }>;
}