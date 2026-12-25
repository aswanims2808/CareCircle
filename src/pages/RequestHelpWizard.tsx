import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/mockData';
import { CategoryIcon } from '../components/CategoryIcon';
import { VoiceInput } from '../components/VoiceInput';
import { useCareCircle } from '../context/CareCircleContext';
import type { ServiceCategory, UrgencyLevel } from '../types';

interface RequestHelpWizardProps {
  onDone: () => void;
  onCancel: () => void;
}

const TIME_WINDOWS = [
  '8:30 AM – 10:30 AM',
  '10:30 AM – 12:30 PM',
  '1:00 PM – 3:00 PM',
  '3:00 PM – 5:00 PM',
];

export const RequestHelpWizard: React.FC<RequestHelpWizardProps> = ({
  onDone,
  onCancel,
}) => {
  const { senior, addRequest } = useCareCircle();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-24');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [urgency, setUrgency] = useState<UrgencyLevel>('Flexible');
  const [neighborhood, setNeighborhood] = useState(senior.neighborhood);
  const [notes, setNotes] = useState('');
  const [familyContact, setFamilyContact] = useState(
    `${senior.emergencyContactName} — ${senior.emergencyContactPhone}`
  );
  const [error, setError] = useState<string | null>(null);

  const selectedCategoryMeta = SERVICE_CATEGORIES.find(
    (c) => c.id === category
  );

  const handleNext = () => {
    setError(null);

    if (step === 1) {
      if (!category) {
        setError('Please choose one type of help to continue.');
        return;
      }
      if (!title.trim()) {
        const meta = SERVICE_CATEGORIES.find((c) => c.id === category);
        setTitle(meta ? `${meta.label} Help` : 'Help Request');
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!date) {
        setError('Please pick a date for your visit.');
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (!neighborhood.trim()) {
        setError('Please enter your neighborhood so nearby volunteers can find you.');
        return;
      }
      setStep(4);
      return;
    }
  };

  const handleSubmit = () => {
    if (!category) return;
    addRequest({
      category,
      title: title.trim() || selectedCategoryMeta?.label || 'Help Request',
      date,
      timeWindow,
      urgency,
      neighborhood: neighborhood.trim(),
      notes: notes.trim() || 'No special notes provided.',
      familyContact: familyContact.trim() || undefined,
    });
    setStep(5);
  };

  if (step === 5) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div
          className="rounded-3xl border-2 p-8 sm:p-10 text-center"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--accent-primary)',
          }}
        >
          <span className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
          </span>
          <h1 className="text-3xl font-extrabold">Your Request Is Posted!</h1>
          <p
            className="mt-3 text-lg leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Trusted volunteers in <strong>{neighborhood}</strong> can now see
            your request for <strong>{title}</strong> on{' '}
            <strong>{date}</strong>. We will notify you as soon as someone
            accepts.
          </p>
          <button
            type="button"
            onClick={onDone}
            className="mt-8 px-8 py-4 rounded-2xl text-white font-extrabold text-lg touch-target cursor-pointer"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            Go to My Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span
            className="text-sm font-extrabold uppercase tracking-wider"
            style={{ color: 'var(--accent-primary)' }}
          >
            Step {step} of 4
          </span>
          <button
            type="button"
            onClick={onCancel}
            className="text-sm font-bold underline cursor-pointer touch-target px-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            Cancel &amp; Return
          </button>
        </div>
        <div
          className="w-full h-3 rounded-full overflow-hidden"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
          aria-hidden="true"
        >
          <div
            className="h-full gentle-transition rounded-full"
            style={{
              width: `${(step / 4) * 100}%`,
              backgroundColor: 'var(--accent-primary)',
            }}
          />
        </div>
      </div>

      {/* Main Card */}
      <div
        className="rounded-3xl border-2 p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        {error && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-2xl bg-red-50 border-2 border-red-400 text-red-900 flex items-center gap-3 font-bold"
          >
            <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Step 1: Category */}
        {step === 1 && (
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              What kind of help do you need?
            </h1>
            <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
              Tap one option below.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_CATEGORIES.map((cat) => {
                const selected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setCategory(cat.id);
                      setError(null);
                    }}
                    aria-pressed={selected}
                    className="text-left p-5 rounded-2xl border-2 flex items-start gap-4 touch-target gentle-transition cursor-pointer"
                    style={{
                      backgroundColor: selected
                        ? 'var(--bg-subtle)'
                        : 'var(--bg-card)',
                      borderColor: selected
                        ? 'var(--accent-primary)'
                        : 'var(--border-color)',
                    }}
                  >
                    <span
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: selected
                          ? 'var(--accent-primary)'
                          : 'var(--bg-subtle)',
                        color: selected ? '#FFFFFF' : 'var(--accent-primary)',
                      }}
                    >
                      <CategoryIcon category={cat.id} className="w-6 h-6" />
                    </span>
                    <div>
                      <span className="block font-extrabold text-lg">
                        {cat.label}
                      </span>
                      <span
                        className="block text-sm mt-1"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {cat.shortDesc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label htmlFor="req-title" className="block font-bold">
                  Short title for your request (optional)
                </label>
                <VoiceInput
                  onTranscript={(spoken) =>
                    setTitle((prev) =>
                      prev.trim() ? `${prev.trim()} ${spoken}` : spoken
                    )
                  }
                />
              </div>
              <input
                id="req-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Weekly grocery pickup at GreenMarket"
                className="w-full rounded-xl border-2 px-4 py-3 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>
          </div>
        )}

        {/* Step 2: Date, Time & Urgency */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                When would you like help?
              </h1>
              <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                Pick a date, time window, and how soon you need assistance.
              </p>
            </div>

            <div>
              <label htmlFor="req-date" className="block font-bold mb-2">
                Preferred Date
              </label>
              <input
                id="req-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full sm:w-72 rounded-xl border-2 px-4 py-3 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>

            <div>
              <span className="block font-bold mb-2">Preferred Time Window</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TIME_WINDOWS.map((win) => {
                  const selected = timeWindow === win;
                  return (
                    <button
                      key={win}
                      type="button"
                      onClick={() => setTimeWindow(win)}
                      aria-pressed={selected}
                      className="p-4 rounded-xl border-2 font-bold text-base touch-target cursor-pointer gentle-transition"
                      style={{
                        backgroundColor: selected
                          ? 'var(--accent-primary)'
                          : 'var(--bg-card)',
                        color: selected ? '#FFFFFF' : 'var(--text-primary)',
                        borderColor: selected
                          ? 'var(--accent-primary)'
                          : 'var(--border-color)',
                      }}
                    >
                      {win}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block font-bold mb-2">Urgency Level</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['Flexible', 'Soon', 'Urgent'] as UrgencyLevel[]).map(
                  (lvl) => {
                    const selected = urgency === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setUrgency(lvl)}
                        aria-pressed={selected}
                        className="p-4 rounded-xl border-2 font-bold text-base touch-target cursor-pointer gentle-transition"
                        style={{
                          backgroundColor: selected
                            ? 'var(--accent-primary)'
                            : 'var(--bg-card)',
                          color: selected ? '#FFFFFF' : 'var(--text-primary)',
                          borderColor: selected
                            ? 'var(--accent-primary)'
                            : 'var(--border-color)',
                        }}
                      >
                        {lvl}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Location & Notes */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                Location &amp; Helpful Details
              </h1>
              <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                Share your neighborhood and any special notes for your volunteer.
              </p>
            </div>

            <div>
              <label htmlFor="req-neighborhood" className="block font-bold mb-2">
                Neighborhood
              </label>
              <input
                id="req-neighborhood"
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="e.g. Maple Grove"
                className="w-full rounded-xl border-2 px-4 py-3 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label htmlFor="req-notes" className="block font-bold">
                  Special Notes (optional)
                </label>
                <VoiceInput
                  onTranscript={(spoken) =>
                    setNotes((prev) =>
                      prev.trim() ? `${prev.trim()} ${spoken}` : spoken
                    )
                  }
                />
              </div>
              <textarea
                id="req-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. I use a folding walker, or please ring the side doorbell."
                className="w-full rounded-xl border-2 px-4 py-3 text-base"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>

            <div>
              <label htmlFor="req-family" className="block font-bold mb-2">
                Family Member for Live Updates (optional)
              </label>
              <input
                id="req-family"
                type="text"
                value={familyContact}
                onChange={(e) => setFamilyContact(e.target.value)}
                placeholder="Name & phone or email"
                className="w-full rounded-xl border-2 px-4 py-3 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                Review Your Request
              </h1>
              <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                Please check that everything looks right before posting.
              </p>
            </div>

            <dl
              className="rounded-2xl border-2 p-5 space-y-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="font-bold">Service:</dt>
                <dd>{selectedCategoryMeta?.label}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="font-bold">Title:</dt>
                <dd>{title}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="font-bold">Date &amp; Time:</dt>
                <dd>
                  {date} • {timeWindow}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="font-bold">Urgency:</dt>
                <dd>{urgency}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="font-bold">Neighborhood:</dt>
                <dd>{neighborhood}</dd>
              </div>
              {notes && (
                <div className="pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
                  <dt className="font-bold">Notes:</dt>
                  <dd className="mt-1">{notes}</dd>
                </div>
              )}
              {familyContact && (
                <div className="pt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
                  <dt className="font-bold">Family Updates:</dt>
                  <dd className="mt-1">{familyContact}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-8 pt-6 border-t-2 flex items-center justify-between gap-4" style={{ borderColor: 'var(--border-color)' }}>
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 font-bold text-base touch-target cursor-pointer"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Next
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
              style={{ backgroundColor: 'var(--accent-cta)' }}
            >
              Submit Request
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
