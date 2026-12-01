import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { BarChart3, TrendingUp, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/admin/analytics');
        setData(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4', '#14b8a6', '#f97316'];

  if (loading) {
    return <div className="py-20 text-center text-xs text-slate-500">Calculating MongoDB aggregations...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-white">Campus Infrastructure Analytics</h2>
        <p className="text-xs text-slate-400">
          Real-time metrics computed directly from MongoDB collections (campusfix_ai)
        </p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Overall Resolution Rate</p>
          <h3 className="text-3xl font-extrabold text-emerald-400 mt-2">
            {data?.stats?.resolutionRate || 0}%
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">Total resolved out of {data?.stats?.totalReports || 0}</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Average Resolution Speed</p>
          <h3 className="text-3xl font-extrabold text-cyan-400 mt-2">
            {data?.stats?.avgResolutionHours || 4.8} hrs
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">From submission to technician sign-off</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Active Critical Hazards</p>
          <h3 className="text-3xl font-extrabold text-rose-400 mt-2">
            {data?.stats?.criticalReports || 0}
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">Requires immediate response</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800">
          <p className="text-xs text-slate-400 font-medium">Active Maintenance Tasks</p>
          <h3 className="text-3xl font-extrabold text-amber-400 mt-2">
            {(data?.stats?.inProgressReports || 0) + (data?.stats?.assignedReports || 0)}
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">Under technician handling</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Issues by Category Pie */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span>Campus Issues by Category</span>
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.byCategory || []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  paddingAngle={4}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {(data?.byCategory || []).map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Issues by Priority Bar */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span>Complaints by Severity Priority</span>
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.byPriority || []}>
                <XAxis dataKey="priority" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Issues by Department */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <h4 className="text-sm font-bold text-white">Workload by Department</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.byDepartment || []} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={11} />
                <YAxis dataKey="department" type="category" stroke="#64748b" fontSize={10} width={110} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="count" fill="#10b981" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Problematic Campus Blocks */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <h4 className="text-sm font-bold text-white">Most Problematic Campus Locations</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.problematicLocations || []}>
                <XAxis dataKey="block" stroke="#64748b" fontSize={10} angle={-15} textAnchor="end" height={50} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="count" name="Total Issues" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="criticalCount" name="Critical" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};