import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  MapPin,
  Building2,
  Users,
  Wrench,
  BarChart3,
  Cpu,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  if (!user) return null;

  const studentLinks = [
    { to: '/student', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/report', label: 'Report Problem', icon: PlusCircle },
    { to: '/student/reports', label: 'My Reports', icon: FileText }
  ];

  const adminLinks = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard },
    { to: '/admin/complaints', label: 'Complaints', icon: FileText },
    { to: '/admin/map', label: 'Campus Map', icon: MapPin },
    { to: '/admin/departments', label: 'Departments', icon: Building2 },
    { to: '/admin/staff', label: 'Maintenance Staff', icon: Wrench },
    { to: '/admin/users', label: 'Users Directory', icon: Users },
    { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/admin/ai-model', label: 'AI Model DNN', icon: Cpu }
  ];

  const maintenanceLinks = [
    { to: '/maintenance', label: 'Assigned Tasks', icon: LayoutDashboard },
    { to: '/maintenance/in-progress', label: 'In Progress', icon: Clock },
    { to: '/maintenance/completed', label: 'Resolved History', icon: CheckCircle2 }
  ];

  let links = studentLinks;
  if (user.role === 'admin') links = adminLinks;
  if (user.role === 'maintenance') links = maintenanceLinks;

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl hidden md:flex flex-col justify-between py-6 px-4 shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div className="px-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {user.role} Portal
          </p>
        </div>

        <nav className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/student' || link.to === '/admin' || link.to === '/maintenance'}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800/80">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-xs font-semibold text-slate-300">Local MongoDB Connected</span>
        </div>
        <p className="text-[10px] text-slate-500 mt-1">campusfix_ai (Compass Ready)</p>
      </div>
    </aside>
  );
};