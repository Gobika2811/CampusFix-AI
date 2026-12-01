import React from 'react';

interface BadgeProps {
  type: 'status' | 'priority' | 'role';
  value: string;
  className?: string;
}

export const StatusBadge: React.FC<BadgeProps> = ({ type, value, className = '' }) => {
  const getBadgeStyle = () => {
    switch (type) {
      case 'status':
        switch (value) {
          case 'Pending':
            return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
          case 'Assigned':
            return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
          case 'In Progress':
            return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 animate-pulse';
          case 'Resolved':
            return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
          case 'Rejected':
            return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
          default:
            return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
        }
      case 'priority':
        switch (value) {
          case 'Critical':
            return 'bg-red-500/20 text-red-400 border-red-500/40 font-semibold';
          case 'High':
            return 'bg-orange-500/20 text-orange-400 border-orange-500/40 font-medium';
          case 'Medium':
            return 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30';
          case 'Low':
            return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
          default:
            return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
        }
      case 'role':
        switch (value) {
          case 'admin':
            return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
          case 'maintenance':
            return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
          case 'student':
            return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
          default:
            return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
        }
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border ${getBadgeStyle()} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-75"></span>
      {value}
    </span>
  );
};