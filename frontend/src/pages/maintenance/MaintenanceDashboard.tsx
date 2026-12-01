import React, { useEffect, useState } from 'react';
import { TaskResolveModal } from './TaskResolveModal';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Report } from '../../types';
import api from '../../services/api';
import {
  Wrench,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Play,
  Check,
  MapPin,
  User as UserIcon,
  Phone,
  Layers
} from 'lucide-react';

export const MaintenanceDashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedTaskToResolve, setSelectedTaskToResolve] = useState<Report | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/maintenance/tasks', {
        params: { status: statusFilter }
      });
      setTasks(res.data.tasks || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [statusFilter]);

  const handleStartWork = async (taskId: string) => {
    try {
      await api.patch(`/maintenance/tasks/${taskId}/start`);
      fetchTasks();
    } catch (e) {
      console.error(e);
    }
  };

  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const assignedCount = tasks.filter((t) => t.status === 'Assigned').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const resolvedCount = tasks.filter((t) => t.status === 'Resolved').length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-white">Technician Maintenance Work Order Queue</h2>
        <p className="text-xs text-slate-400">
          Manage work orders in your trade division, commence repairs, and upload after-fix proof photos
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          title="Open Work Orders"
          value={assignedCount + pendingCount}
          icon={Clock}
          subtitle="Awaiting action"
          colorScheme="amber"
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          icon={Wrench}
          subtitle="Currently working"
          colorScheme="cyan"
        />
        <StatCard
          title="Completed Fixes"
          value={resolvedCount}
          icon={CheckCircle2}
          subtitle="Resolved & verified"
          colorScheme="emerald"
        />
      </div>

      {/* Task Filter Tabs */}
      <div className="flex flex-wrap gap-2 p-3 rounded-2xl bg-slate-900 border border-slate-800">
        {['All', 'Assigned', 'Pending', 'In Progress', 'Resolved'].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              statusFilter === tab
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tasks Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs text-slate-500">Loading technician work orders...</div>
      ) : tasks.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-slate-900 border border-slate-800 p-8 space-y-2">
          <Wrench className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm font-semibold text-slate-400">No work orders in this category.</p>
          <p className="text-xs text-slate-500">New student complaints in your department will appear here automatically.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                  <img
                    src={task.imageUrl}
                    alt={task.issueType}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[10px] font-mono font-bold text-emerald-400 border border-slate-800">
                      #{task.reportId}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <StatusBadge type="priority" value={task.priority} />
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-bold text-white">{task.issueType}</h4>
                      <span className="text-[11px] text-slate-400 font-medium">{task.category}</span>
                    </div>
                    <StatusBadge type="status" value={task.status} />
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2">{task.description || 'No additional student description.'}</p>

                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-1 text-slate-300">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-semibold">{task.location.block}</span> - {task.location.roomArea}
                    </p>
                    {task.reporterId && (
                      <p className="flex items-center gap-1.5 text-slate-400">
                        <UserIcon className="w-3.5 h-3.5 text-slate-500" />
                        <span>Student: {task.reporterId.name} ({task.reporterId.studentId || 'Student'})</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 border-t border-slate-800/80 flex items-center gap-2 mt-3">
                {task.status === 'Pending' && (
                  <button
                    onClick={() => handleStartWork(task._id)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center justify-center space-x-1.5 shadow-md shadow-blue-500/20"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Claim & Start Work</span>
                  </button>
                )}

                {task.status === 'Assigned' && (
                  <button
                    onClick={() => handleStartWork(task._id)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center justify-center space-x-1.5 shadow-md shadow-blue-500/20"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Start Work</span>
                  </button>
                )}

                {task.status === 'In Progress' && (
                  <button
                    onClick={() => setSelectedTaskToResolve(task)}
                    className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all flex items-center justify-center space-x-1.5 shadow-md shadow-emerald-500/20"
                  >
                    <Check className="w-4 h-4" />
                    <span>Mark Resolved</span>
                  </button>
                )}

                {task.status === 'Resolved' && (
                  <div className="w-full py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-semibold text-center border border-emerald-500/20">
                    ✓ Fix Completed & Verified
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Resolution Modal */}
      <TaskResolveModal
        isOpen={!!selectedTaskToResolve}
        onClose={() => setSelectedTaskToResolve(null)}
        report={selectedTaskToResolve}
        onResolved={fetchTasks}
      />
    </div>
  );
};