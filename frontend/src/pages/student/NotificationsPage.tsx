import React from 'react';
import { useSocket } from '../../context/SocketContext';
import { Bell, CheckCheck, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NotificationsPage: React.FC = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useSocket();

  const getIcon = (type: string) => {
    switch (type) {
      case 'resolved':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      default:
        return <Bell className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Notifications Center</h2>
          <p className="text-xs text-slate-400">Real-time alerts for assignments, status changes, and campus updates</p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-emerald-400 border border-slate-800 flex items-center space-x-1.5 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-12 text-center">
            <Bell className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-xs text-slate-400">No notifications in your inbox.</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif._id}
              onClick={() => markAsRead(notif._id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3.5 ${
                !notif.isRead
                  ? 'bg-slate-900/90 border-emerald-500/30 shadow-lg'
                  : 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-900/40'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
                {getIcon(notif.type)}
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-bold text-white">{notif.title}</h4>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{notif.message}</p>
                {notif.relatedReportId && typeof notif.relatedReportId === 'object' && (
                  <Link
                    to={`/student/reports/${notif.relatedReportId._id}`}
                    className="inline-block mt-2 text-[11px] font-semibold text-emerald-400 hover:underline"
                  >
                    View Report #{notif.relatedReportId.reportId} →
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};