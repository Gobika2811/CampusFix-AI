import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Report } from '../../types';
import api from '../../services/api';
import {
  PlusCircle,
  FileText,
  Clock,
  Wrench,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get('/reports/my');
        setReports(res.data.reports || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const totalReports = reports.length;
  const pendingReports = reports.filter((r) => r.status === 'Pending').length;
  const inProgressReports = reports.filter((r) => r.status === 'In Progress' || r.status === 'Assigned').length;
  const resolvedReports = reports.filter((r) => r.status === 'Resolved').length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border border-emerald-500/20 p-6 sm:p-8 shadow-2xl">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Student Portal active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {user?.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {user?.department} • {user?.year} • Roll ID: {user?.studentId || 'N/A'}
            </p>
          </div>

          <Link
            to="/student/report"
            className="px-6 py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 flex items-center space-x-2 shrink-0"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Report a Problem</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Reports"
          value={totalReports}
          icon={FileText}
          subtitle="All logged campus issues"
          colorScheme="blue"
        />
        <StatCard
          title="Pending Triage"
          value={pendingReports}
          icon={Clock}
          subtitle="Awaiting admin assignment"
          colorScheme="amber"
        />
        <StatCard
          title="In Progress"
          value={inProgressReports}
          icon={Wrench}
          subtitle="Technicians on-site"
          colorScheme="cyan"
        />
        <StatCard
          title="Resolved Fixes"
          value={resolvedReports}
          icon={CheckCircle2}
          subtitle="Completed campus fixes"
          colorScheme="emerald"
        />
      </div>

      {/* Recent Reports Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-base font-bold text-white">My Recent Campus Reports</h3>
            <p className="text-xs text-slate-400">Track current status and real-time maintenance timelines</p>
          </div>
          <Link
            to="/student/reports"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-500">Loading complaints...</div>
        ) : reports.length === 0 ? (
          <div className="py-16 text-center">
            <AlertCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-white">No campus issues reported yet</h4>
            <p className="text-xs text-slate-400 mt-1">Notice any broken facility or hazard? Help keep campus clean & safe.</p>
            <Link
              to="/student/report"
              className="mt-4 inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Report First Issue</span>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 uppercase tracking-wider border-b border-slate-800 text-[10px]">
                <tr>
                  <th className="py-3 px-4">Report ID</th>
                  <th className="py-3 px-4">Issue</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {reports.slice(0, 6).map((report) => (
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
                    <td className="py-3.5 px-4">
                      <StatusBadge type="status" value={report.status} />
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to={`/student/reports/${report._id}`}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition-colors inline-block"
                      >
                        Track Timeline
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