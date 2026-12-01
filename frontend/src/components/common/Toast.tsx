import React, { useEffect } from 'react';
import { useSocket } from '../../context/SocketContext';
import { Bell, CheckCircle, AlertTriangle, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage, clearToast } = useSocket();

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        clearToast();
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, clearToast]);

  if (!toastMessage) return null;

  const getIcon = () => {
    switch (toastMessage.type) {
      case 'resolved':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-rose-400" />;
      default:
        return <Bell className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900/95 border border-slate-700 shadow-2xl rounded-2xl p-4 backdrop-blur-xl animate-bounce-short flex items-start space-x-3">
      <div className="p-2 bg-slate-800 rounded-xl border border-slate-700">{getIcon()}</div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-white">{toastMessage.title}</h4>
        <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">{toastMessage.message}</p>
      </div>
      <button
        onClick={clearToast}
        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};