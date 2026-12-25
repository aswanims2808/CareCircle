import React from 'react';
import {
  Eye,
  ShieldCheck,
  Star,
  Calendar,
  Clock,
  CheckCircle2,
  KeyRound,
  ClipboardCheck,
} from 'lucide-react';
import { useCareCircle } from '../context/CareCircleContext';
import { CategoryIcon } from '../components/CategoryIcon';
import { VolunteerBadges } from '../components/VolunteerBadges';

export const FamilyDashboard: React.FC = () => {
  const { senior, requests, volunteers } = useCareCircle();

  const seniorRequests = requests.filter((r) => r.seniorId === senior.id);
  const activeRequests = seniorRequests.filter((r) => r.status !== 'Completed');
  const completedRequests = seniorRequests.filter(
    (r) => r.status === 'Completed'
  );

  const getVolunteer = (volunteerId?: string) =>
    volunteers.find((v) => v.id === volunteerId);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-10">
      {/* Header Banner */}
      <div
        className="rounded-3xl border-2 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--accent-primary)',
        }}
      >
        <div>
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: '#FFFFFF',
            }}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Read-Only Family View
          </span>
          <h1 className="text-3xl font-extrabold">
            Care Overview for {senior.name}
          </h1>
          <p className="mt-1 text-base" style={{ color: 'var(--text-secondary)' }}>
            {senior.neighborhood} • Family Caregiver: {senior.emergencyContactName}
          </p>
        </div>
      </div>

      {/* Active Requests */}
      <section aria-labelledby="family-active-heading">
        <h2 id="family-active-heading" className="text-2xl font-extrabold mb-4">
          Active Visits &amp; Live Status
        </h2>

        {activeRequests.length === 0 ? (
          <div
            className="rounded-3xl border-2 p-8 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
            }}
          >
            <p className="text-xl font-bold">No active requests right now</p>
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

                    {/* Check-in status */}
                    <div
                      className="px-4 py-2.5 rounded-xl border-2 text-sm font-bold inline-flex items-center gap-2"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <KeyRound className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                      {req.checkedInAt
                        ? `Checked in at ${req.checkedInAt} via Visit Code`
                        : 'Awaiting volunteer arrival'}
                    </div>
                  </div>

                  {volunteer ? (
                    <div
                      className="rounded-2xl border-2 p-4 sm:p-5 space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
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
                            className="flex items-center gap-1 text-sm font-semibold mt-1"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                            {volunteer.rating} ({volunteer.completedVisits} visits)
                          </div>
                        </div>
                      </div>
                      <VolunteerBadges badges={volunteer.badges} />
                    </div>
                  ) : (
                    <p
                      className="text-base font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Awaiting a verified neighbor in {req.neighborhood} to accept.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed Visit History */}
      <section aria-labelledby="family-completed-heading">
        <h2 id="family-completed-heading" className="text-2xl font-extrabold mb-4">
          Completed Visit History
        </h2>

        {completedRequests.length === 0 ? (
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            No completed visits yet.
          </p>
        ) : (
          <div className="space-y-4">
            {completedRequests.map((req) => {
              const volunteer = getVolunteer(req.volunteerId);
              return (
                <div
                  key={req.id}
                  className="rounded-3xl border-2 p-6 space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        className="w-7 h-7 text-emerald-700 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-extrabold text-xl">{req.title}</h3>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {req.completedAt ?? req.date} • Helped by{' '}
                          {volunteer?.name ?? 'Volunteer'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {req.postVisitSummary && (
                    <div
                      className="rounded-2xl border-2 p-4 flex items-start gap-3"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <ClipboardCheck
                        className="w-5 h-5 shrink-0 mt-0.5"
                        style={{ color: 'var(--accent-primary)' }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider mb-1" style={{ color: 'var(--accent-primary)' }}>
                          Post-Visit Summary
                        </p>
                        <p className="text-base">{req.postVisitSummary}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
