import { Request, Response } from 'express';
import Department from '../models/Department';
import User from '../models/User';

export const getAllDepartments = async (_req: Request, res: Response): Promise<void> => {
  try {
    const departments = await Department.find()
      .populate('staffIds', 'name email role phone')
      .sort({ name: 1 });
    res.status(200).json({ success: true, departments });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching departments: ' + error.message });
  }
};

export const createDepartment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description } = req.body;
    if (!name) {
      res.status(400).json({ message: 'Department name is required' });
      return;
    }
    const dept = await Department.create({ name, description });
    res.status(201).json({ success: true, department: dept });
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating department' });
  }
};