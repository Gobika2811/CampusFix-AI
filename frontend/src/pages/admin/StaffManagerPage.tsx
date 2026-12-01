import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User } from '../../types';
import api from '../../services/api';
import { Wrench, Phone, Mail, CheckCircle2, UserPlus, Search, Building2, Shield } from 'lucide-react';

export const StaffManagerPage: React.FC = () => {
  const [staff, setStaff] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users?role=maintenance');
      setStaff(res.data.users || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const filteredStaff = staff.filter((tech) => {
    const matchesSearch =
      tech.name.toLowerCase().includes(search.toLowerCase()) ||
      tech.email.toLowerCase().includes(search.toLowerCase()) ||
      (tech.department && tech.department.toLowerCase().includes(search.toLowerCase())) ||
      (tech.phone && tech.phone.includes(search));

    const matchesDept =
      departmentFilter === 'All' || tech.department === departmentFilter;

    return matchesSearch && matchesDept;
  });

  const uniqueDepartments = Array.from(
    new Set(staff.map((s) => s.department).filter(Boolean))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Maintenance Technician Staff Directory</h2>
          <p className="text-xs text-slate-400">
            Registered on-ground technicians assigned to electrical, plumbing, civil, cleaning & IT duties ({staff.length} total)
          </p>
        </div>

        <Link
          to="/register?role=maintenance"
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center space-x-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register New Staff</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setDepartmentFilter('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              departmentFilter === 'All'
                ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All Trades ({staff.length})
          </button>
          {uniqueDepartments.map((dept) => (
            <button
              key={dept}
              onClick={() => setDepartmentFilter(dept as string)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                departmentFilter === dept
                  ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search technician by name, trade, email, or phone number..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Staff Cards Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs text-slate-500">Loading technician directory from database...</div>
      ) : filteredStaff.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-slate-900 border border-slate-800 p-8 space-y-3">
          <Wrench className="w-10 h-10 text-slate-600 mx-auto" />
          <h4 className="text-base font-bold text-white">No Maintenance Staff Found</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {search || departmentFilter !== 'All'
              ? 'No staff members match the selected search criteria.'
              : 'No maintenance staff members are registered yet in the system.'}
          </p>
          <Link
            to="/register?role=maintenance"
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Register a Technician</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStaff.map((tech) => (
            <div
              key={tech._id}
              className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-lg">
                    {tech.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-bold text-white truncate">{tech.name}</h4>
                    <p className="text-xs text-blue-400 font-semibold truncate">
                      {tech.department || 'Maintenance Unit'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{tech.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>{tech.phone ? tech.phone : <span className="text-slate-500 italic">Not provided</span>}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Active On-Duty</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  Joined: {new Date(tech.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};