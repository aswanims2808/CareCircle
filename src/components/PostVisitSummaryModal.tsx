import React, { useState } from 'react';
import { ClipboardCheck, X, CheckCircle2 } from 'lucide-react';
import type { HelpRequest } from '../types';

interface PostVisitSummaryModalProps {
  request: HelpRequest | null;
  onSubmit: (requestId: string, summary: string) => void;
  onClose: () => void;
}

const QUICK_TAGS = [
  'All items delivered',
  'Senior doing well',
  'Appointment completed on time',
];

export const PostVisitSummaryModal: React.FC<PostVisitSummaryModalProps> = ({
  request,
  onSubmit,
  onClose,
}) => {
  const [summary, setSummary] = useState('');

  if (!request) return null;

  const handleAddTag = (tag: string) => {
    setSummary((prev) => (prev.trim() ? `${prev.trim()}. ${tag}` : tag));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSummary =
      summary.trim() || 'Visit completed smoothly. Senior is doing well.';
    setSummary('');
    onSubmit(request.id, finalSummary);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-3xl border-2 p-6 sm:p-8 space-y-5 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h2 id="summary-modal-title" className="text-2xl font-extrabold">
                Post-Visit Summary
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {request.title} • {request.seniorName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close post-visit summary modal"
            className="touch-target rounded-xl p-2 border-2 flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          Share a brief update note for <strong>{request.seniorName}</strong>{' '}
          and their family caregiver.
        </p>

        <div>
          <span
            className="block text-xs font-extrabold uppercase tracking-wider mb-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            Quick Phrases
          </span>
          <div className="flex flex-wrap gap-2">
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleAddTag(tag)}
                className="px-3.5 py-2 rounded-xl border-2 text-sm font-bold touch-target cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--accent-primary)',
                  color: 'var(--accent-primary)',
                }}
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label htmlFor="summary-textarea" className="block font-bold mb-2">
              Visit Update Note
            </label>
            <textarea
              id="summary-textarea"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g. Delivered all groceries and prescriptions; everything went smoothly."
              className="w-full rounded-xl border-2 px-4 py-3 text-base"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border-2 font-bold text-base touch-target cursor-pointer"
              style={{ borderColor: 'var(--border-color)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 text-white font-extrabold text-base touch-target cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              Complete Visit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
