import React, { useState, useRef } from 'react';
import { Modal } from '../../components/common/Modal';
import { Report } from '../../types';
import api from '../../services/api';
import { Camera, CheckCircle2, Upload, AlertCircle } from 'lucide-react';

interface TaskResolveModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: Report | null;
  onResolved: () => void;
}

export const TaskResolveModal: React.FC<TaskResolveModalProps> = ({
  isOpen,
  onClose,
  report,
  onResolved
}) => {
  if (!report) return null;

  const [resolutionNotes, setResolutionNotes] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleResolveSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append('resolutionImage', selectedFile);
      }
      formData.append('resolutionNotes', resolutionNotes || 'Repairs completed and tested.');

      await api.patch(`/maintenance/tasks/${report._id}/resolve`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      onResolved();
      onClose();
    } catch (e: any) {
      alert(e.response?.data?.message || 'Error resolving task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Resolve Issue #${report.reportId}`} maxWidth="max-w-xl">
      <form onSubmit={handleResolveSubmit} className="space-y-5">
        <div>
          <h4 className="text-sm font-bold text-white">{report.issueType}</h4>
          <p className="text-xs text-slate-400">
            {report.location.block} - {report.location.roomArea}
          </p>
        </div>

        {/* Upload After-Repair Photo */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            After-Repair Photo Proof (Recommended)
          </label>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/jpg, image/webp"
            className="hidden"
          />

          {!preview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-2xl p-6 text-center cursor-pointer bg-slate-950/60 transition-colors"
            >
              <Camera className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="text-xs font-semibold text-white mt-2">Click to Upload Resolution Photo</p>
              <p className="text-[10px] text-slate-500">Capture repaired fan, fixed leak, or cleaned space</p>
            </div>
          ) : (
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
              <img src={preview} alt="Resolution Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setPreview('');
                }}
                className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-slate-950/80 text-[10px] font-semibold text-white border border-slate-700"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {/* Resolution Notes */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Work Done & Technician Notes
          </label>
          <textarea
            rows={3}
            required
            value={resolutionNotes}
            onChange={(e) => setResolutionNotes(e.target.value)}
            placeholder="e.g. Replaced capacitor, tested for 15 mins. Working normally."
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 transition-all flex items-center space-x-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{loading ? 'Submitting...' : 'Mark Issue as Resolved'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};