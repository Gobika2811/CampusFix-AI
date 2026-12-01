import React from 'react';
import { AlertTriangle, Users, ArrowRight } from 'lucide-react';
import { Report } from '../../types';

interface DuplicateWarningProps {
  duplicateReport: Report;
  duplicateCount: number;
  onFollow: () => void;
  onSubmitAnyway: () => void;
}

export const DuplicateWarning: React.FC<DuplicateWarningProps> = ({
  duplicateReport,
  duplicateCount,
  onFollow,
  onSubmitAnyway
}) => {
  return (
    <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 backdrop-blur-xl">
      <div className="flex items-start space-x-3.5">
        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
            Similar Issue Already Reported Active!
          </h4>
          <p className="text-xs text-slate-300 mt-1">
            An active report for <span className="font-semibold text-white">{duplicateReport.issueType}</span> at{' '}
            <span className="font-semibold text-white">
              {duplicateReport.location.block} - {duplicateReport.location.roomArea}
            </span>{' '}
            is already recorded.
          </p>

          <div className="mt-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-slate-300">
              <Users className="w-4 h-4 text-amber-400" />
              <span>
                <strong className="text-white">{duplicateCount} student{duplicateCount > 1 ? 's' : ''}</strong> currently tracking this problem
              </span>
            </div>
            <span className="text-xs font-mono text-slate-400">#{duplicateReport.reportId}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onFollow}
              className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all flex items-center space-x-1.5 shadow-md shadow-amber-500/20"
            >
              <span>Follow & Upvote Existing Report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onSubmitAnyway}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 font-semibold text-xs border border-slate-700 transition-colors"
            >
              Submit as New Separate Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};