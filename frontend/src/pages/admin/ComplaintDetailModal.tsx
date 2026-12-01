import React, { useState, useEffect } from 'react';
import { Modal } from '../../components/common/Modal';
import { StatusBadge } from '../../components/common/StatusBadge';
import { TimelineView } from '../../components/reports/TimelineView';
import { Report, User, Department } from '../../types';
import api from '../../services/api';
import {
  MapPin,
  Building,
  User as UserIcon,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Save
} from 'lucide-react';

interface ComplaintDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: Report | null;
  onUpdated: () => void;
}

export const ComplaintDetailModal: React.FC<ComplaintDetailModalProps> = ({
  isOpen,
  onClose,
  report,
  onUpdated
}) => {
  if (!report) return null;

  const [staffList, setStaffList] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [selectedStaff, setSelectedStaff] = useState(report.assignedStaffId?._id || '');
  const [selectedDept, setSelectedDept] = useState(report.department?._id || '');
  const [selectedPriority, setSelectedPriority] = useState(report.priority);
  const [selectedStatus, setSelectedStatus] = useState(report.status);
  const [adminNotes, setAdminNotes] = useState(report.adminNotes || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchStaffAndDepts = async () => {
      try {
        const [usersRes, deptsRes] = await Promise.all([
          api.get('/admin/users?role=maintenance'),
          api.get('/departments')
        ]);
        setStaffList(usersRes.data.users || []);
        setDepartments(deptsRes.data.departments || []);
      } catch (e) {
        console.error(e);
      }
    };
    if (isOpen) fetchStaffAndDepts();
  }, [isOpen]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (selectedStaff && selectedStaff !== report.assignedStaffId?._id) {
        await api.patch(`/admin/reports/${report._id}/assign`, {
          staffId: selectedStaff,
          departmentId: selectedDept || undefined,
          priority: selectedPriority,
          adminNotes
        });
      } else {
        await api.patch(`/admin/reports/${report._id}/status`, {
          status: selectedStatus,
          priority: selectedPriority,
          departmentId: selectedDept || undefined,
          adminNotes
        });
      }
      onUpdated();
      onClose();
    } catch (e: any) {
      alert(e.response?.data?.message || 'Error updating report');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Triage Complaint #${report.reportId}`} maxWidth="max-w-4xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Photo & Student details */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
            <img
              src={report.imageUrl}
              alt={report.issueType}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3">
              <StatusBadge type="priority" value={report.priority} />
            </div>
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-emerald-400 border border-slate-800">
                {Math.round(report.aiConfidence * 100)}% AI Confidence
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Reporter</span>
              <span className="font-bold text-white">{report.reporterId?.name || 'Student'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Roll ID</span>
              <span className="font-mono text-slate-300">{report.reporterId?.studentId || 'N/A'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Department & Year</span>
              <span className="text-slate-300">{report.reporterId?.department || 'Engineering'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Location</span>
              <span className="text-slate-300 font-semibold">{report.location.block} - {report.location.roomArea}</span>
            </div>
          </div>

          {report.description && (
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs">
              <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">Student Description:</span>
              <p className="text-slate-300">{report.description}</p>
            </div>
          )}

          {/* Resolution Photo if available */}
          {report.resolutionImages && report.resolutionImages.length > 0 && (
            <div className="p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 text-xs space-y-2">
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>After Resolution Proof</span>
              </span>
              <img
                src={report.resolutionImages[0]}
                alt="Resolution proof"
                className="w-full h-36 object-cover rounded-xl border border-slate-800"
              />
              <p className="text-slate-300">{report.resolutionNotes}</p>
            </div>
          )}
        </div>

        {/* Right Col: Admin Controls & Timeline */}
        <div className="lg:col-span-6 space-y-5">
          <form onSubmit={handleSave} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Admin Actions & Dispatch</h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Override Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Assigned">Assigned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Override Priority</label>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Assign Maintenance Technician</label>
              <select
                value={selectedStaff}
                onChange={(e) => setSelectedStaff(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              >
                <option value="">-- Select Technician --</option>
                {staffList.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name} ({s.department || 'Maintenance'})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Admin Internal Notes</label>
              <textarea
                rows={2}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Internal directions for staff..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center space-x-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Apply Changes & Notify Staff'}</span>
            </button>
          </form>

          {/* Timeline */}
          <div>
            <h5 className="text-xs font-bold text-slate-400 mb-2">History & Status Log</h5>
            <TimelineView timeline={report.timeline || []} currentStatus={report.status} />
          </div>
        </div>
      </div>
    </Modal>
  );
};