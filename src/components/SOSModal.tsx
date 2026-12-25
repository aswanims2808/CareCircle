import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, CheckCircle2, X } from 'lucide-react';
import { useCareCircle } from '../context/CareCircleContext';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SOSModal: React.FC<SOSModalProps> = ({ isOpen, onClose }) => {
  const { senior } = useCareCircle();
  const [familyNotified, setFamilyNotified] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-3xl border-2 p-6 sm:p-8 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-7 h-7" aria-hidden="true" />
            </span>
            <div>
              <h2 id="sos-modal-title" className="text-2xl font-extrabold">
                Urgent Help & Safety
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Immediate support options
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close urgent help dialog"
            className="touch-target rounded-xl p-2 border-2 flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div className="p-4 rounded-2xl bg-red-50 border-2 border-red-300 text-red-950">
            <p className="font-bold text-lg">Medical or Safety Emergency?</p>
            <p className="mt-1 text-base">
              If you are in immediate danger or have a medical emergency, call{' '}
              <strong>911</strong> right away.
            </p>
            <a
              href="tel:911"
              className="mt-3 inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-red-700 text-white font-extrabold text-lg touch-target"
            >
              <PhoneCall className="w-5 h-5" aria-hidden="true" />
              Call 911 Now
            </a>
          </div>

          <div
            className="p-4 rounded-2xl border-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            <p className="font-bold text-lg">Notify Your Family Contact</p>
            <p className="mt-1 text-base" style={{ color: 'var(--text-secondary)' }}>
              {senior.emergencyContactName} • {senior.emergencyContactPhone}
            </p>

            {familyNotified ? (
              <div className="mt-3 flex items-center gap-2 text-emerald-800 bg-emerald-100 px-4 py-3 rounded-xl font-bold">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                Alert sent! {senior.emergencyContactName} has been notified.
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setFamilyNotified(true)}
                className="mt-3 w-full py-3.5 px-5 rounded-xl font-bold text-white touch-target cursor-pointer gentle-transition"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Send Urgent Alert to Family
              </button>
            )}
          </div>

          <div
            className="p-4 rounded-2xl border-2"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <p className="font-bold">24/7 CareCircle Support Line</p>
            <p className="text-base mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              (800) 555-CARE — Speak with a live coordinator anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
