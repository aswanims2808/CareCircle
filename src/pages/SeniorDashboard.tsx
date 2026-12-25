import React, { useState } from 'react';
import {
  Plus,
  AlertTriangle,
  ShieldCheck,
  Star,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  CheckCircle2,
  KeyRound,
  ClipboardCheck,
} from 'lucide-react';
import { useCareCircle } from '../context/CareCircleContext';
import { CategoryIcon } from '../components/CategoryIcon';
import type { HelpRequest } from '../types';
import { ChatDrawer } from '../components/ChatDrawer';
import { SOSModal } from '../components/SOSModal';
import { ReadAloudButton } from '../components/ReadAloudButton';
import { VolunteerBadges } from '../components/VolunteerBadges';

interface SeniorDashboardProps {
  onNewRequest: () => void;
}

export const SeniorDashboard: React.FC<SeniorDashboardProps> = ({
  onNewRequest,
}) => {
  const { senior, requests, volunteers } = useCareCircle();
  const [activeChatRequest, setActiveChatRequest] =
    useState<HelpRequest | null>(null);
  const [sosOpen, setSosOpen] = useState(false);

  const myRequests = requests.filter((r) => r.seniorId === senior.id);
  const activeRequests = myRequests.filter((r) => r.status !== 'Completed');
  const pastRequests = myRequests.filter((r) => r.status === 'Completed');

  const getVolunteer = (volunteerId?: string) =>
    volunteers.find((v) => v.id === volunteerId);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-10">
      {/* Top Greeting & Urgent Help Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <h1 className="text-3xl font-extrabold">
            Welcome back, {senior.name}
          </h1>
          <p className="mt-1 text-lg" style={{ color: 'var(--text-secondary)' }}>
            {senior.neighborhood} • Family contact: {senior.emergencyContactName}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSosOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-red-700 text-white font-extrabold text-base touch-target shadow-sm cursor-pointer"
          >
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            Need Urgent Help?
          </button>

          <button
            type="button"
            onClick={onNewRequest}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-white font-extrabold text-base touch-target shadow-sm cursor-pointer"
            style={{ backgroundColor: 'var(--accent-cta)' }}
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            Request Help
          </button>
        </div>
      </div>

      {/* Active Requests */}
      <section aria-labelledby="active-requests-heading">
        <h2 id="active-requests-heading" className="text-2xl font-extrabold mb-4">
          Your Active Requests
        </h2>

        {activeRequests.length === 0 ? (
          <div
            className="rounded-3xl border-2 p-8 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
            }}
          >
            <p className="text-xl font-bold">You have no active requests</p>
            <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
              Need groceries, a ride, or a friendly visit? Tap “Request Help”
              anytime.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {activeRequests.map((req) => {
              const volunteer = getVolunteer(req.volunteerId);
              return (
                <div
                  key={req.id}
                  className="rounded-3xl border-2 p-6 space-y-5"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <CategoryIcon category={req.category} className="w-7 h-7" />
                      </span>
                      <div>
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-1.5"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          Status: {req.status}
                        </span>
                        <h3 className="text-xl font-extrabold">{req.title}</h3>
                        <div
                          className="mt-1.5 flex flex-wrap items-center gap-4 text-sm font-semibold"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" aria-hidden="true" />
                            {req.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-4 h-4" aria-hidden="true" />
                            {req.timeWindow}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ReadAloudButton
                      text={`${req.title}. Scheduled for ${req.date}, ${req.timeWindow}. ${req.notes}`}
                      label="Read request details aloud"
                    />
                  </div>

                  {/* One-Time Visit Check-In Code */}
                  {req.checkInCode &&
                    (req.status === 'Accepted' || req.status === 'On the Way') && (
                      <div
                        className="rounded-2xl border-2 p-4 flex flex-wrap items-center justify-between gap-3"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--accent-primary)',
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <KeyRound
                            className="w-6 h-6 shrink-0"
                            style={{ color: 'var(--accent-primary)' }}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-extrabold text-lg">
                              Visit Check-In Code:{' '}
                              <span className="tracking-widest">
                                {req.checkInCode}
                              </span>
                            </p>
                            <p
                              className="text-sm"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              Share this code when your volunteer arrives
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                  {/* Matched Volunteer Card */}
                  {volunteer ? (
                    <div
                      className="rounded-2xl border-2 p-4 sm:p-5 space-y-4"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={volunteer.photoUrl}
                            alt={volunteer.name}
                            className="w-16 h-16 rounded-2xl object-cover border-2"
                            style={{ borderColor: 'var(--accent-primary)' }}
                          />
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-extrabold text-lg">
                                {volunteer.name}
                              </span>
                              {volunteer.verified && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                  Verified
                                </span>
                              )}
                            </div>
                            <div
                              className="flex items-center gap-3 text-sm font-semibold mt-1"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              <span className="inline-flex items-center gap-1">
                                <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                                {volunteer.rating} ({volunteer.completedVisits} visits)
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={`tel:${volunteer.phone}`}
                            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border-2 font-bold text-base touch-target"
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              borderColor: 'var(--accent-primary)',
                              color: 'var(--accent-primary)',
                            }}
                          >
                            <Phone className="w-5 h-5" aria-hidden="true" />
                            Call
                          </a>
                          <button
                            type="button"
                            onClick={() => setActiveChatRequest(req)}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-base touch-target cursor-pointer"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                          >
                            <MessageCircle className="w-5 h-5" aria-hidden="true" />
                            Message
                          </button>
                        </div>
                      </div>
                      <VolunteerBadges badges={volunteer.badges} />
                    </div>
                  ) : (
                    <div
                      className="rounded-2xl border-2 p-4 text-base font-medium"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Waiting for a verified neighbor in {req.neighborhood} to
                      accept this request.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Past Completed Visits */}
      <section aria-labelledby="past-visits-heading">
        <h2 id="past-visits-heading" className="text-2xl font-extrabold mb-4">
          Past Completed Visits
        </h2>

        {pastRequests.length === 0 ? (
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            No completed visits yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastRequests.map((req) => {
              const volunteer = getVolunteer(req.volunteerId);
              return (
                <div
                  key={req.id}
                  className="rounded-2xl border-2 p-5 flex items-start gap-4"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <CheckCircle2
                    className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-extrabold text-lg">{req.title}</h3>
                    <p
                      className="text-sm mt-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {req.completedAt ?? req.date} • Helped by{' '}
                      {volunteer?.name ?? 'Volunteer'}
                    </p>
                    {req.postVisitSummary && (
                      <p
                        className="mt-2 text-sm flex items-start gap-1.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <ClipboardCheck
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{req.postVisitSummary}</span>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <ChatDrawer
        request={activeChatRequest}
        onClose={() => setActiveChatRequest(null)}
      />
      <SOSModal isOpen={sosOpen} onClose={() => setSosOpen(false)} />
    </div>
  );
};
