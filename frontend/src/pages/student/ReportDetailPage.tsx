import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TimelineView } from '../../components/reports/TimelineView';
import { FeedbackModal } from '../../components/reports/FeedbackModal';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Report } from '../../types';
import api from '../../services/api';
import {
  ArrowLeft,
  MapPin,
  Building,
  User as UserIcon,
  Phone,
  Star,
  CheckCircle2
} from 'lucide-react';

export const ReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [hasFeedback, setHasFeedback] = useState(false);

  const fetchReport = async () => {
    try {
      const res = await api.get(`/reports/${id}`);
      setReport(res.data.report);

      try {
        const fbRes = await api.get(`/feedback/report/${res.data.report._id}`);
        if (fbRes.data.feedback) setHasFeedback(true);
      } catch (e) {
        // No feedback yet
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center text-xs text-slate-500">Loading complaint details...</div>;
  }

  if (!report) {
    return (
      <div className="py-20 text-center">
        <h3 className="text-base font-bold text-white">Report Not Found</h3>
        <Link to="/student" className="text-xs text-emerald-400 mt-2 inline-block">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/student/reports"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Reports</span>
        </Link>

        <div className="flex items-center space-x-2">
          <StatusBadge type="priority" value={report.priority} />
          <StatusBadge type="status" value={report.status} />
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Images & Info Cards */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400">#{report.reportId}</span>
                <h2 className="text-2xl font-extrabold text-white mt-0.5">{report.issueType}</h2>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                {Math.round(report.aiConfidence * 100)}% AI Verified
              </span>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 aspect-[16/10]">
              <img
                src={report.imageUrl}
                alt={report.issueType}
                className="w-full h-full object-cover"
              />
            </div>

            {report.description && (
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                {report.description}
              </p>
            )}
          </div>

          {report.status === 'Resolved' && (
            <div className="rounded-3xl bg-emerald-950/20 border border-emerald-500/30 p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Resolution Proof & Technician Notes</span>
                </h3>
                {!hasFeedback && (
                  <button
                    onClick={() => setShowFeedbackModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 flex items-center space-x-1"
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>Rate Fix</span>
                  </button>
                )}
              </div>

              {report.resolutionImages && report.resolutionImages.length > 0 && (
                <div className="rounded-2xl overflow-hidden border border-emerald-500/20 aspect-[16/9] bg-slate-950">
                  <img
                    src={report.resolutionImages[0]}
                    alt="Resolution Proof"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="text-xs text-slate-300">
                {report.resolutionNotes || 'Maintenance completed successfully according to standard operating procedures.'}
              </p>
            </div>
          )}
        </div>

        {/* Right: Timeline & Metadata */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
            <h4 className="text-sm font-bold text-white">Campus Routing Details</h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {report.location.block} - {report.location.floor}
                  </p>
                  <p className="text-slate-400">{report.location.roomArea}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Building className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {report.department?.name || 'General Maintenance'}
                  </p>
                  <p className="text-slate-400">Category: {report.category}</p>
                </div>
              </div>

              {report.assignedStaffId && (
                <div className="flex items-start space-x-3 pt-2 border-t border-slate-800">
                  <UserIcon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">{report.assignedStaffId.name}</p>
                    <p className="text-slate-400 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" />
                      <span>{report.assignedStaffId.phone || 'Contact via Desk'}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4">
            <h4 className="text-sm font-bold text-white">Live Tracking Timeline</h4>
            <TimelineView timeline={report.timeline || []} currentStatus={report.status} />
          </div>
        </div>
      </div>

      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        reportId={report._id}
        reportUniqueId={report.reportId}
        onSubmitted={() => setHasFeedback(true)}
      />
    </div>
  );
};