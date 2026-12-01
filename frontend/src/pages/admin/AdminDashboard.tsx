import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Report } from '../../types';
import api from '../../services/api';
import {
  FileText,
  Clock,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Building,
  ArrowRight,
  ShieldCheck,
  Cpu
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [recentReports, setRecentReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsRes, reportsRes] = await Promise.all([
          api.get('/admin/analytics'),
          api.get('/admin/reports?limit=8')
        ]);
        setStats(analyticsRes.data.stats);
        setRecentReports(reportsRes.data.reports || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Campus Estate Management Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Administration Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">Live campus issue triage, staff allocation & AI diagnostics</p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/admin/map"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 flex items-center space-x-1.5 transition-colors"
          >
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Campus Live Map</span>
          </Link>
          <Link
            to="/admin/complaints"
            className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 transition-all"
          >
            Manage Complaints
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard
          title="Total Issues"
          value={stats?.totalReports || 0}
          icon={FileText}
          subtitle="All complaints"
          colorScheme="blue"
        />
        <StatCard
          title="Pending"
          value={stats?.pendingReports || 0}
          icon={Clock}
          subtitle="Awaiting triage"
          colorScheme="amber"
        />
        <StatCard
          title="Assigned"
          value={stats?.assignedReports || 0}
          icon={Wrench}
          subtitle="Staff notified"
          colorScheme="cyan"
        />
        <StatCard
          title="In Progress"
          value={stats?.inProgressReports || 0}
          icon={Wrench}
          subtitle="Active on-site"
          colorScheme="purple"
        />
        <StatCard
          title="Resolved"
          value={stats?.resolvedReports || 0}
          icon={CheckCircle2}
          subtitle="Completed"
          colorScheme="emerald"
        />
        <StatCard
          title="Critical Alerts"
          value={stats?.criticalReports || 0}
          icon={AlertTriangle}
          subtitle="Urgent hazard"
          colorScheme="rose"
        />
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/admin/complaints"
          className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-all group"
        >
          <div className="flex justify-between items-center">
            <span className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <FileText className="w-6 h-6" />
            </span>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
          </div>
          <h4 className="text-base font-bold text-white mt-4">Complaint Management</h4>
          <p className="text-xs text-slate-400 mt-1">Assign technicians, change priority, override AI recommendations</p>
        </Link>

        <Link
          to="/admin/analytics"
          className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all group"
        >
          <div className="flex justify-between items-center">
            <span className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <TrendingUp className="w-6 h-6" />
            </span>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
          </div>
          <h4 className="text-base font-bold text-white mt-4">Analytics & Trends</h4>
          <p className="text-xs text-slate-400 mt-1">Real-time MongoDB chart aggregations by Category, Priority & Block</p>
        </Link>

        <Link
          to="/admin/ai-model"
          className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 transition-all group"
        >
          <div className="flex justify-between items-center">
            <span className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Cpu className="w-6 h-6" />
            </span>
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
          </div>
          <h4 className="text-base font-bold text-white mt-4">DNN Model Telemetry</h4>
          <p className="text-xs text-slate-400 mt-1">MobileNetV2 accuracy, confusion matrix breakdown, FastAPI status</p>
        </Link>
      </div>

      {/* Recent Activity Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white">Live Complaint Stream</h3>
            <p className="text-xs text-slate-400">All incoming student reports from campus blocks</p>
          </div>
          <Link
            to="/admin/complaints"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
          >
            <span>Open Triage Table</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-500">Loading complaints...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 uppercase tracking-wider border-b border-slate-800 text-[10px]">
                <tr>
                  <th className="py-3 px-4">Report ID</th>
                  <th className="py-3 px-4">Issue</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Assigned Staff</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentReports.map((report) => (
                  <tr key={report._id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                      #{report.reportId}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={report.imageUrl}
                          alt={report.issueType}
                          className="w-9 h-9 rounded-lg object-cover bg-slate-950 border border-slate-800"
                        />
                        <div>
                          <p className="font-semibold text-white">{report.issueType}</p>
                          <span className="text-[10px] text-slate-400">{report.category}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">
                      {report.location.block} - {report.location.roomArea}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge type="priority" value={report.priority} />
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">
                      {report.department?.name || 'Unassigned'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">
                      {report.assignedStaffId ? (
                        <span className="font-medium text-white">{report.assignedStaffId.name}</span>
                      ) : (
                        <span className="text-amber-400 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge type="status" value={report.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to="/admin/complaints"
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-colors inline-block"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};