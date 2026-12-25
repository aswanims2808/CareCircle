import React, { useState } from 'react';
import { KeyRound, AlertCircle, X, CheckCircle2 } from 'lucide-react';
import type { HelpRequest } from '../types';

interface OtpCheckInModalProps {
  request: HelpRequest | null;
  onVerify: (requestId: string) => void;
  onClose: () => void;
}

export const OtpCheckInModal: React.FC<OtpCheckInModalProps> = ({
  request,
  onVerify,
  onClose,
}) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!request) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = code.trim();

    if (trimmed.length !== 4) {
      setError('Please enter the 4-digit visit code from the senior.');
      return;
    }

    if (request.checkInCode && trimmed !== request.checkInCode) {
      setError(
        'That code does not match. Please ask the senior to read their 4-digit Visit Check-In Code again.'
      );
      return;
    }

    setCode('');
    onVerify(request.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="otp-modal-title"
    >
      <div
        className="w-full max-w-md rounded-3xl border-2 p-6 sm:p-8 space-y-5 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <KeyRound className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h2 id="otp-modal-title" className="text-2xl font-extrabold">
                Visit Check-In Code
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {request.title}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close check-in modal"
            className="touch-target rounded-xl p-2 border-2 flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
          Ask <strong>{request.seniorName}</strong> for their 4-digit Visit
          Check-In Code to start the visit.
        </p>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-red-50 border-2 border-red-400 text-red-900 flex items-start gap-2.5 font-bold text-sm"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="otp-input" className="block font-bold mb-2">
              4-Digit Visit Code
            </label>
            <input
              id="otp-input"
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 4829"
              className="w-full rounded-xl border-2 px-4 py-3 text-2xl font-extrabold tracking-widest text-center touch-target"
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              Verify &amp; Start Visit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
