import React from 'react';
import { TimelineEntry } from '../../types';
import { CheckCircle2, Clock, Wrench, Sparkles, Send } from 'lucide-react';

interface TimelineViewProps {
  timeline: TimelineEntry[];
  currentStatus: string;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ timeline }) => {
  const getStepIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'submitted':
        return <Send className="w-4 h-4 text-blue-400" />;
      case 'ai analyzed':
        return <Sparkles className="w-4 h-4 text-emerald-400" />;
      case 'assigned':
        return <Clock className="w-4 h-4 text-amber-400" />;
      case 'in progress':
        return <Wrench className="w-4 h-4 text-indigo-400" />;
      case 'resolved':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
      {timeline.map((entry, idx) => (
        <div key={idx} className="relative group">
          <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
            {getStepIcon(entry.status)}
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-3.5 rounded-2xl">
            <div className="flex justify-between items-center">
              <h5 className="text-xs font-bold text-white capitalize">{entry.status}</h5>
              <span className="text-[10px] font-mono text-slate-400">
                {new Date(entry.timestamp).toLocaleString([], {
                  dateStyle: 'short',
                  timeStyle: 'short'
                })}
              </span>
            </div>
            {entry.notes && <p className="text-xs text-slate-300 mt-1">{entry.notes}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};