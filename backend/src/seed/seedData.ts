import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User';
import Department from '../models/Department';
import Report from '../models/Report';
import Notification from '../models/Notification';
import Feedback from '../models/Feedback';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusfix_ai';

const seedDatabase = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB:', MONGODB_URI);
    await mongoose.connect(MONGODB_URI);
    console.log('[Seed] Connected! Setting up departments (Civil merged into Furniture Maintenance)...');

    await User.deleteMany({});
    await Department.deleteMany({});
    await Report.deleteMany({});
    await Notification.deleteMany({});
    await Feedback.deleteMany({});

    console.log('[Seed] Generating password hashes...');
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const staffPassword = await bcrypt.hash('Staff@123', 10);
    const studentPassword = await bcrypt.hash('Student@123', 10);

    // 1. Create Admin
    const admin = await User.create({
      name: 'Dr. A. Ramanathan (Estate Officer)',
      email: 'admin@campusfix.edu',
      role: 'admin',
      department: 'Campus Administration',
      passwordHash: adminPassword,
      phone: '+91 98765 43210'
    });

    // 2. Create Maintenance Staff (Civil merged into Furniture Maintenance)
    console.log('[Seed] Creating Staff for all departments...');
    const electrician = await User.create({
      name: 'Rajesh Kumar (Electrician)',
      email: 'electrician@campusfix.edu',
      role: 'maintenance',
      department: 'Electrical Maintenance',
      passwordHash: staffPassword,
      phone: '+91 98401 11223'
    });

    const plumber = await User.create({
      name: 'Suresh Nair (Plumber)',
      email: 'plumber@campusfix.edu',
      role: 'maintenance',
      department: 'Plumbing',
      passwordHash: staffPassword,
      phone: '+91 98402 22334'
    });

    const carpenter = await User.create({
      name: 'Murugan C (Furniture & Carpentry Lead)',
      email: 'carpenter@campusfix.edu',
      role: 'maintenance',
      department: 'Furniture Maintenance',
      passwordHash: staffPassword,
      phone: '+91 98403 33445'
    });

    const cleaner = await User.create({
      name: 'Priya Murugan (Housekeeping Lead)',
      email: 'cleaner@campusfix.edu',
      role: 'maintenance',
      department: 'Cleaning & Sanitation',
      passwordHash: staffPassword,
      phone: '+91 98404 44556'
    });

    const techsupport = await User.create({
      name: 'Karthik S (IT Specialist)',
      email: 'techsupport@campusfix.edu',
      role: 'maintenance',
      department: 'IT Support',
      passwordHash: staffPassword,
      phone: '+91 98405 55667'
    });

    const security = await User.create({
      name: 'Arumugam K (Security Officer)',
      email: 'security@campusfix.edu',
      role: 'maintenance',
      department: 'Campus Security',
      passwordHash: staffPassword,
      phone: '+91 98407 77889'
    });

    // 3. Create Students (Default: Gobika)
    console.log('[Seed] Creating Students (Default: Gobika)...');
    await User.create([
      { 
        name: 'Gobika', 
        email: 'gobika@campusfix.edu', 
        studentId: '2024CS101', 
        department: 'Computer Science', 
        year: '3rd Year', 
        role: 'student', 
        passwordHash: studentPassword, 
        phone: '+91 91234 56701' 
      },
      { 
        name: 'Gobika', 
        email: 'student1@campusfix.edu', 
        studentId: '2024CS101', 
        department: 'Computer Science', 
        year: '3rd Year', 
        role: 'student', 
        passwordHash: studentPassword, 
        phone: '+91 91234 56701' 
      },
      { name: 'Rahul Verma', email: 'student2@campusfix.edu', studentId: '2023EC102', department: 'Electronics & Comm.', year: '3rd Year', role: 'student', passwordHash: studentPassword, phone: '+91 91234 56702' }
    ]);

    // 4. Create Departments
    console.log('[Seed] Linking Departments...');
    await Department.create([
      {
        name: 'Electrical Maintenance',
        code: 'ELEC',
        description: 'Handles fans, lights, tube fixtures, switchboards, and wiring issues across campus.',
        headName: 'Er. S. Sundararajan',
        contactEmail: 'elec.maint@campusfix.edu',
        contactPhone: '+91 98401 00001',
        staffIds: [electrician._id],
        openComplaints: 0,
        resolvedComplaints: 0
      },
      {
        name: 'Plumbing',
        code: 'PLUMB',
        description: 'Handles water supply, taps, flush tanks, washrooms, pipe leakages, and drains.',
        headName: 'Er. N. Radhakrishnan',
        contactEmail: 'plumbing@campusfix.edu',
        contactPhone: '+91 98402 00002',
        staffIds: [plumber._id],
        openComplaints: 0,
        resolvedComplaints: 0
      },
      {
        name: 'Furniture Maintenance',
        code: 'FURN',
        description: 'Handles classroom desks, chairs, tables, doors, locks, pathways, and carpentry fixtures.',
        headName: 'Mr. K. Selvam',
        contactEmail: 'furniture@campusfix.edu',
        contactPhone: '+91 98403 00003',
        staffIds: [carpenter._id],
        openComplaints: 0,
        resolvedComplaints: 0
      },
      {
        name: 'Cleaning',
        code: 'CLEAN',
        description: 'Handles waste disposal, overflowing dustbins, corridor sweeping, and sanitation.',
        headName: 'Mrs. R. Lakshmi',
        contactEmail: 'cleaning@campusfix.edu',
        contactPhone: '+91 98404 00004',
        staffIds: [cleaner._id],
        openComplaints: 0,
        resolvedComplaints: 0
      },
      {
        name: 'IT Support',
        code: 'IT',
        description: 'Handles projector issues, smart boards, laboratory computers, and network points.',
        headName: 'Mr. P. Vijayakumar',
        contactEmail: 'itsupport@campusfix.edu',
        contactPhone: '+91 98405 00005',
        staffIds: [techsupport._id],
        openComplaints: 0,
        resolvedComplaints: 0
      },
      {
        name: 'Security',
        code: 'SEC',
        description: 'Campus gates, night patrols, hazardous block barriers, and emergency escorts.',
        headName: 'Col. K. Natarajan',
        contactEmail: 'security@campusfix.edu',
        contactPhone: '+91 98407 00007',
        staffIds: [security._id],
        openComplaints: 0,
        resolvedComplaints: 0
      }
    ]);

    console.log('================================================================');
    console.log('✅ DATABASE SETUP COMPLETED (Civil merged into Furniture)!');
    console.log('1. Electrical Maintenance : electrician@campusfix.edu / Staff@123');
    console.log('2. Plumbing & Sanitation  : plumber@campusfix.edu     / Staff@123');
    console.log('3. Furniture Maintenance  : carpenter@campusfix.edu   / Staff@123');
    console.log('4. Cleaning & Sanitation  : cleaner@campusfix.edu     / Staff@123');
    console.log('5. IT Support             : techsupport@campusfix.edu / Staff@123');
    console.log('6. Campus Security        : security@campusfix.edu    / Staff@123');
    console.log('Student Account           : gobika@campusfix.edu      / Student@123');
    console.log('Admin Account             : admin@campusfix.edu       / Admin@123');
    console.log('Reports in Database       : 0 (Fresh testing state)');
    console.log('================================================================');

    process.exit(0);
  } catch (error) {
    console.error('[Seed] Error during seeding:', error);
    process.exit(1);
  }
};

seedDatabase();