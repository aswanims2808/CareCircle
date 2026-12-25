import React, { useState } from 'react';
import {
  ShieldCheck,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  MessageCircle,
  SlidersHorizontal,
  UserCog,
  Upload,
  AlertCircle,
} from 'lucide-react';
import { useCareCircle } from '../context/CareCircleContext';
import { SERVICE_CATEGORIES } from '../data/mockData';
import { CategoryIcon } from '../components/CategoryIcon';
import type { HelpRequest, ServiceCategory } from '../types';
import { ChatDrawer } from '../components/ChatDrawer';
import { ReadAloudButton } from '../components/ReadAloudButton';
import { VolunteerBadges } from '../components/VolunteerBadges';
import { OtpCheckInModal } from '../components/OtpCheckInModal';
import { PostVisitSummaryModal } from '../components/PostVisitSummaryModal';

export const VolunteerDashboard: React.FC = () => {
  const {
    currentVolunteer,
    updateVolunteerProfile,
    requests,
    acceptRequest,
    updateRequestStatus,
  } = useCareCircle();

  const [activeTab, setActiveTab] = useState<'browse' | 'commitments' | 'profile'>('browse');
  const [categoryFilter, setCategoryFilter] = useState<ServiceCategory | 'all'>('all');
  const [maxDistance, setMaxDistance] = useState<number>(5);
  const [dateFilter, setDateFilter] = useState<string>('');
  const [selectedRequest, setSelectedRequest] = useState<HelpRequest | null>(null);
  const [acceptedConfirmation, setAcceptedConfirmation] = useState<string | null>(null);
  const [activeChatRequest, setActiveChatRequest] = useState<HelpRequest | null>(null);
  const [otpRequest, setOtpRequest] = useState<HelpRequest | null>(null);
  const [summaryRequest, setSummaryRequest] = useState<HelpRequest | null>(null);

  // Profile form state
  const [nameInput, setNameInput] = useState(currentVolunteer.name);
  const [neighborhoodInput, setNeighborhoodInput] = useState(
    currentVolunteer.neighborhood
  );
  const [photoInput, setPhotoInput] = useState(currentVolunteer.photoUrl);
  const [radiusInput, setRadiusInput] = useState(currentVolunteer.radiusMiles);
  const [bioInput, setBioInput] = useState(currentVolunteer.bio);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);

  const openRequests = requests.filter((r) => {
    if (r.status !== 'Open') return false;
    if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
    if (r.distanceMiles > maxDistance) return false;
    if (dateFilter && r.date !== dateFilter) return false;
    return true;
  });

  const myCommitments = requests.filter(
    (r) => r.volunteerId === currentVolunteer.id
  );

  const handleAccept = (req: HelpRequest) => {
    acceptRequest(req.id);
    setSelectedRequest(null);
    setAcceptedConfirmation(req.title);
    setActiveTab('commitments');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setProfileError('Please choose an image file (PNG, JPG, or WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoInput(reader.result);
        setProfileError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    if (!nameInput.trim()) {
      setProfileError('Please enter your name.');
      return;
    }
    if (!neighborhoodInput.trim()) {
      setProfileError('Please enter your neighborhood.');
      return;
    }

    updateVolunteerProfile({
      name: nameInput.trim(),
      neighborhood: neighborhoodInput.trim(),
      photoUrl: photoInput.trim() || currentVolunteer.photoUrl,
      radiusMiles: radiusInput,
      bio: bioInput.trim() || currentVolunteer.bio,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const toggleService = (cat: ServiceCategory) => {
    const exists = currentVolunteer.services.includes(cat);
    const updated = exists
      ? currentVolunteer.services.filter((s) => s !== cat)
      : [...currentVolunteer.services, cat];
    updateVolunteerProfile({ services: updated });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-8">
      {/* Volunteer Header */}
      <div
        className="rounded-3xl border-2 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex items-center gap-4">
          <img
            src={currentVolunteer.photoUrl}
            alt={currentVolunteer.name}
            className="w-16 h-16 rounded-2xl object-cover border-2"
            style={{ borderColor: 'var(--accent-primary)' }}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                {currentVolunteer.name}
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${
                  currentVolunteer.verificationStatus === 'Verified'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                {currentVolunteer.verificationStatus} Volunteer
              </span>
            </div>
            <p className="text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
              {currentVolunteer.neighborhood} • Within {currentVolunteer.radiusMiles} miles
            </p>
            <div className="mt-2">
              <VolunteerBadges badges={currentVolunteer.badges} />
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Volunteer sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'browse'}
            onClick={() => setActiveTab('browse')}
            className="px-4 py-3 rounded-xl font-bold text-base border-2 touch-target cursor-pointer"
            style={{
              backgroundColor:
                activeTab === 'browse' ? 'var(--accent-primary)' : 'var(--bg-card)',
              color: activeTab === 'browse' ? '#FFFFFF' : 'var(--text-primary)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            Open Requests ({openRequests.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'commitments'}
            onClick={() => setActiveTab('commitments')}
            className="px-4 py-3 rounded-xl font-bold text-base border-2 touch-target cursor-pointer"
            style={{
              backgroundColor:
                activeTab === 'commitments'
                  ? 'var(--accent-primary)'
                  : 'var(--bg-card)',
              color:
                activeTab === 'commitments' ? '#FFFFFF' : 'var(--text-primary)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            My Commitments ({myCommitments.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            onClick={() => setActiveTab('profile')}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-bold text-base border-2 touch-target cursor-pointer"
            style={{
              backgroundColor:
                activeTab === 'profile' ? 'var(--accent-primary)' : 'var(--bg-card)',
              color: activeTab === 'profile' ? '#FFFFFF' : 'var(--text-primary)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            <UserCog className="w-5 h-5" aria-hidden="true" />
            Profile
          </button>
        </div>
      </div>

      {/* Confirmation Banner */}
      {acceptedConfirmation && (
        <div
          role="status"
          className="rounded-2xl border-2 border-emerald-500 bg-emerald-50 text-emerald-950 p-5 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" aria-hidden="true" />
            <p className="font-bold text-lg">
              Thank you! You accepted “{acceptedConfirmation}”. You can now
              message the senior and update your status below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAcceptedConfirmation(null)}
            className="px-4 py-2 rounded-xl font-bold border-2 border-emerald-700 cursor-pointer touch-target"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: Browse Open Requests */}
      {activeTab === 'browse' && (
        <div className="space-y-6">
          {/* Filters */}
          <div
            className="rounded-2xl border-2 p-5 flex flex-wrap items-end gap-4"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex items-center gap-2 font-extrabold text-base mr-2">
              <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
              Filter:
            </div>

            <div>
              <label htmlFor="filter-cat" className="block text-sm font-bold mb-1">
                Category
              </label>
              <select
                id="filter-cat"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as ServiceCategory | 'all')
                }
                className="rounded-xl border-2 px-3.5 py-2.5 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <option value="all">All Categories</option>
                {SERVICE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-dist" className="block text-sm font-bold mb-1">
                Max Distance
              </label>
              <select
                id="filter-dist"
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="rounded-xl border-2 px-3.5 py-2.5 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <option value={2}>Within 2 miles</option>
                <option value={5}>Within 5 miles</option>
                <option value={10}>Within 10 miles</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-date" className="block text-sm font-bold mb-1">
                Date
              </label>
              <input
                id="filter-date"
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="rounded-xl border-2 px-3.5 py-2.5 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>

            {dateFilter && (
              <button
                type="button"
                onClick={() => setDateFilter('')}
                className="px-4 py-2.5 rounded-xl border-2 font-bold text-sm touch-target cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                Clear Date
              </button>
            )}
          </div>

          {/* Request List */}
          {openRequests.length === 0 ? (
            <div
              className="rounded-3xl border-2 p-8 text-center"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            >
              <p className="text-xl font-bold">No open requests match your filters</p>
              <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                Try widening your distance or clearing the date filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {openRequests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-3xl border-2 p-6 flex flex-col justify-between gap-4"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <CategoryIcon category={req.category} className="w-4 h-4" />
                        {
                          SERVICE_CATEGORIES.find((c) => c.id === req.category)
                            ?.label
                        }
                      </span>
                      <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                        {req.urgency}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold">{req.title}</h2>
                    <p
                      className="text-sm font-semibold mt-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Requested by {req.seniorName}
                    </p>

                    <div
                      className="mt-3 space-y-1.5 text-sm font-semibold"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <p className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        {req.date} • {req.timeWindow}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        {req.neighborhood} ({req.distanceMiles} mi away)
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <ReadAloudButton
                      text={`${req.title} for ${req.seniorName} in ${req.neighborhood}. ${req.date}, ${req.timeWindow}. ${req.notes}`}
                      label="Read request aloud"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedRequest(req)}
                      className="flex-1 py-3.5 px-5 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    >
                      View Details &amp; Accept
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: My Commitments */}
      {activeTab === 'commitments' && (
        <div className="space-y-5">
          {myCommitments.length === 0 ? (
            <div
              className="rounded-3xl border-2 p-8 text-center"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            >
              <p className="text-xl font-bold">No commitments yet</p>
              <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                Browse open requests to lend a hand to a neighbor nearby.
              </p>
            </div>
          ) : (
            myCommitments.map((req) => (
              <div
                key={req.id}
                className="rounded-3xl border-2 p-6 space-y-4"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      Status: {req.status}
                    </span>
                    <h2 className="text-xl font-extrabold">{req.title}</h2>
                    <p
                      className="text-base mt-1"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      For <strong>{req.seniorName}</strong> • {req.neighborhood}
                    </p>
                    <p
                      className="text-sm font-semibold mt-1 flex items-center gap-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <Clock className="w-4 h-4" aria-hidden="true" />
                      {req.date} • {req.timeWindow}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveChatRequest(req)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-bold text-base touch-target cursor-pointer"
                    style={{
                      borderColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    Message Senior
                  </button>
                </div>

                {/* Status Progression & Check-In / Check-Out */}
                <div
                  className="pt-4 border-t-2 flex flex-wrap items-center justify-between gap-3"
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <div className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>
                    {req.checkedInAt && <span>Checked in: {req.checkedInAt} </span>}
                    {req.checkedOutAt && <span>• Completed: {req.checkedOutAt}</span>}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {req.status === 'Accepted' && (
                      <button
                        type="button"
                        onClick={() => updateRequestStatus(req.id, 'On the Way')}
                        className="px-5 py-3 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-cta)' }}
                      >
                        Check In: I’m On the Way
                      </button>
                    )}
                    {req.status === 'On the Way' && (
                      <button
                        type="button"
                        onClick={() => setOtpRequest(req)}
                        className="px-5 py-3 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                      >
                        Enter Visit Code to Start
                      </button>
                    )}
                    {req.status === 'In Progress' && (
                      <button
                        type="button"
                        onClick={() => setSummaryRequest(req)}
                        className="px-5 py-3 rounded-xl bg-emerald-700 text-white font-extrabold text-base touch-target cursor-pointer"
                      >
                        Check Out: Mark Completed
                      </button>
                    )}
                    {req.status === 'Completed' && (
                      <span className="inline-flex items-center gap-2 text-emerald-800 font-bold">
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        Visit Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: Volunteer Profile & Onboarding */}
      {activeTab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="rounded-3xl border-2 p-6 sm:p-8 space-y-6"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div>
            <h2 className="text-2xl font-extrabold">Volunteer Profile &amp; Preferences</h2>
            <p className="text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
              Update your name, neighborhood, profile picture, and preferences.
            </p>
          </div>

          {profileError && (
            <div
              role="alert"
              className="p-4 rounded-2xl bg-red-50 border-2 border-red-400 text-red-900 flex items-center gap-3 font-bold"
            >
              <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{profileError}</span>
            </div>
          )}

          {/* Profile Picture Upload & Preview */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src={photoInput || currentVolunteer.photoUrl}
              alt={`${nameInput || currentVolunteer.name} preview`}
              className="w-20 h-20 rounded-2xl object-cover border-2 shrink-0"
              style={{ borderColor: 'var(--accent-primary)' }}
            />
            <div className="flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="vol-photo-upload"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-bold text-base touch-target cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Upload className="w-5 h-5" aria-hidden="true" />
                  Upload Photo
                </label>
                <input
                  id="vol-photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </div>
              <div>
                <label htmlFor="vol-photo-url" className="block text-sm font-bold mb-1">
                  Or paste an image URL
                </label>
                <input
                  id="vol-photo-url"
                  type="url"
                  value={photoInput}
                  onChange={(e) => setPhotoInput(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full rounded-xl border-2 px-4 py-2.5 text-base touch-target"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="vol-name" className="block font-bold mb-2">
                Full Name
              </label>
              <input
                id="vol-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border-2 px-4 py-3 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>

            <div>
              <label htmlFor="vol-neighborhood" className="block font-bold mb-2">
                Neighborhood
              </label>
              <input
                id="vol-neighborhood"
                type="text"
                value={neighborhoodInput}
                onChange={(e) => setNeighborhoodInput(e.target.value)}
                placeholder="e.g. Maple Grove"
                className="w-full rounded-xl border-2 px-4 py-3 text-base touch-target"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              />
            </div>
          </div>

          <div>
            <span className="block font-bold mb-2">Services You Offer</span>
            <div className="flex flex-wrap gap-2.5">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = currentVolunteer.services.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleService(cat.id)}
                    aria-pressed={active}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 font-bold text-sm touch-target cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-primary)'
                        : 'var(--bg-card)',
                      color: active ? '#FFFFFF' : 'var(--text-primary)',
                      borderColor: 'var(--accent-primary)',
                    }}
                  >
                    <CategoryIcon category={cat.id} className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="vol-radius" className="block font-bold mb-2">
              Neighborhood Radius (miles)
            </label>
            <input
              id="vol-radius"
              type="number"
              min={1}
              max={25}
              value={radiusInput}
              onChange={(e) => setRadiusInput(Number(e.target.value))}
              className="w-36 rounded-xl border-2 px-4 py-3 text-base touch-target"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>

          <div>
            <label htmlFor="vol-bio" className="block font-bold mb-2">
              Short Introduction for Seniors
            </label>
            <textarea
              id="vol-bio"
              rows={3}
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              className="w-full rounded-xl border-2 px-4 py-3 text-base"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="px-7 py-3.5 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Save Profile
            </button>
            {profileSaved && (
              <span className="text-emerald-800 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                Saved!
              </span>
            )}
          </div>
        </form>
      )}

      {/* Request Details Modal */}
      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="req-detail-title"
        >
          <div
            className="w-full max-w-lg rounded-3xl border-2 p-6 sm:p-8 space-y-5 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div>
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-2"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                {selectedRequest.urgency} Request
              </span>
              <h2 id="req-detail-title" className="text-2xl font-extrabold">
                {selectedRequest.title}
              </h2>
              <p className="text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
                For <strong>{selectedRequest.seniorName}</strong> in{' '}
                {selectedRequest.neighborhood} ({selectedRequest.distanceMiles} mi away)
              </p>
            </div>

            <div
              className="rounded-2xl border-2 p-4 space-y-2 text-base"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
              }}
            >
              <p>
                <strong>When:</strong> {selectedRequest.date} •{' '}
                {selectedRequest.timeWindow}
              </p>
              <p>
                <strong>Notes:</strong> {selectedRequest.notes}
              </p>
              {selectedRequest.familyContact && (
                <p>
                  <strong>Family Contact:</strong> {selectedRequest.familyContact}
                </p>
              )}
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="px-6 py-3.5 rounded-xl border-2 font-bold text-base touch-target cursor-pointer"
                style={{ borderColor: 'var(--border-color)' }}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleAccept(selectedRequest)}
                className="px-7 py-3.5 rounded-xl text-white font-extrabold text-base touch-target cursor-pointer"
                style={{ backgroundColor: 'var(--accent-cta)' }}
              >
                Accept Request
              </button>
            </div>
          </div>
        </div>
      )}

      <ChatDrawer
        request={activeChatRequest}
        onClose={() => setActiveChatRequest(null)}
      />
      <OtpCheckInModal
        request={otpRequest}
        onVerify={(id) => {
          updateRequestStatus(id, 'In Progress');
          setOtpRequest(null);
        }}
        onClose={() => setOtpRequest(null)}
      />
      <PostVisitSummaryModal
        request={summaryRequest}
        onSubmit={(id, summary) => {
          updateRequestStatus(id, 'Completed', summary);
          setSummaryRequest(null);
        }}
        onClose={() => setSummaryRequest(null)}
      />
    </div>
  );
};
