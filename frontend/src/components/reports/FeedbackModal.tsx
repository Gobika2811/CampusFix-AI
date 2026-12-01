import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Star, Send } from 'lucide-react';
import api from '../../services/api';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportId: string;
  reportUniqueId: string;
  onSubmitted?: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  reportId,
  reportUniqueId,
  onSubmitted
}) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/feedback', {
        reportId,
        rating,
        comment
      });
      setSubmitted(true);
      if (onSubmitted) onSubmitted();
      setTimeout(() => {
        onClose();
        setSubmitted(false);
      }, 1500);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate Maintenance Service" maxWidth="max-w-md">
      {submitted ? (
        <div className="text-center py-6">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center text-xl font-bold">
            ✓
          </div>
          <h4 className="text-base font-bold text-white mt-3">Feedback Received!</h4>
          <p className="text-xs text-slate-400 mt-1">
            Thank you for helping us maintain campus standards.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-slate-300">
            How satisfied are you with the resolution of report <strong className="text-white">#{reportUniqueId}</strong>?
          </p>

          <div className="flex justify-center space-x-2 py-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 text-2xl transition-transform hover:scale-125 focus:outline-none"
              >
                <Star
                  className={`w-7 h-7 ${
                    (hoverRating || rating) >= star
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-600'
                  }`}
                />
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Comments or Additional Feedback
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="e.g. Prompt fix, technician was polite..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center space-x-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{loading ? 'Submitting...' : 'Submit Review'}</span>
          </button>
        </form>
      )}
    </Modal>
  );
};