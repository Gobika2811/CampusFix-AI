import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Report } from '../../types';
import api from '../../services/api';
import { Search, PlusCircle, ArrowUpRight } from 'lucide-react';

export const MyReportsPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [search, setSearch] = useState('');

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reports/my', {
        params: {
          status: statusFilter,
          priority: priorityFilter,
          search
        }
      });
      setReports(res.data.reports || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [statusFilter, priorityFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchReports();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white">My Campus Complaints</h2>
          <p className="text-xs text-slate-400">View and track all campus infrastructure complaints you filed</p>
        </div>

        <Link
          to="/student/report"
          className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 transition-all flex items-center space-x-1.5"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Report</span>
        </Link>
      </div>

      {/* Tabs & Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Pending', 'Assigned', 'In Progress', 'Resolved'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                statusFilter === tab
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & Priority Filter */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Report ID, Issue, or Location..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
          >
            <option value="All">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Reports Grid */}
      {loading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading complaints...</div>
      ) : reports.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-sm font-semibold text-slate-400">No matching reports found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <div
              key={report._id}
              className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-xl hover:border-slate-700 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                  <img
                    src={report.imageUrl}
                    alt={report.issueType}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[10px] font-mono font-bold text-emerald-400 border border-slate-800">
                      #{report.reportId}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <StatusBadge type="priority" value={report.priority} />
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex justify-between items-start">
                    <h4 className="text-base font-bold text-white">{report.issueType}</h4>
                    <StatusBadge type="status" value={report.status} />
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2">{report.description || 'No extra notes.'}</p>

                  <div className="pt-2 text-xs text-slate-400 space-y-1">
                    <p>
                      📍 <strong className="text-slate-300">{report.location.block}</strong> - {report.location.roomArea}
                    </p>
                    <p>🏢 {report.department?.name || 'Department Triage'}</p>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-800/80 flex items-center justify-between mt-3">
                <span className="text-[10px] text-slate-500">
                  {new Date(report.createdAt).toLocaleDateString()}
                </span>
                <Link
                  to={`/student/reports/${report._id}`}
                  className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
                >
                  <span>Track Timeline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};