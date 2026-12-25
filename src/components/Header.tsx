import React from 'react';
import {
  Heart,
  Type,
  Contrast,
  UserCheck,
  HandHeart,
  Home,
  Users,
} from 'lucide-react';
import { useCareCircle } from '../context/CareCircleContext';
import type { TextSize, UserRole } from '../types';

export type AppPage = 'landing' | 'senior' | 'request' | 'volunteer' | 'family';

interface HeaderProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const {
    role,
    setRole,
    textSize,
    setTextSize,
    highContrast,
    setHighContrast,
  } = useCareCircle();

  const textSizeOptions: { value: TextSize; label: string; short: string }[] = [
    { value: 'normal', label: 'Normal text size', short: 'A' },
    { value: 'large', label: 'Large text size', short: 'A+' },
    { value: 'xlarge', label: 'Extra large text size', short: 'A++' },
  ];

  const handleRoleSwitch = (newRole: UserRole) => {
    setRole(newRole);
    onNavigate(newRole);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b-2 gentle-transition"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
      }}
    >
      {/* Top Accessibility Bar */}
      <div
        className="border-b px-4 py-2"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <Type className="w-4 h-4" aria-hidden="true" />
              Text Size:
            </span>
            <div
              className="inline-flex rounded-xl border-2 overflow-hidden"
              style={{ borderColor: 'var(--border-color)' }}
              role="group"
              aria-label="Text size"
            >
              {textSizeOptions.map((opt) => {
                const active = textSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTextSize(opt.value)}
                    aria-label={opt.label}
                    aria-pressed={active}
                    className="px-3.5 py-2 text-sm font-bold touch-target gentle-transition cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-primary)'
                        : 'var(--bg-card)',
                      color: active ? '#FFFFFF' : 'var(--text-primary)',
                    }}
                  >
                    {opt.short}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setHighContrast(!highContrast)}
            aria-pressed={highContrast}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-bold touch-target gentle-transition cursor-pointer"
            style={{
              backgroundColor: highContrast
                ? 'var(--accent-primary)'
                : 'var(--bg-card)',
              color: highContrast ? '#FFFFFF' : 'var(--text-primary)',
              borderColor: 'var(--border-color)',
            }}
          >
            <Contrast className="w-4 h-4" aria-hidden="true" />
            {highContrast ? 'High Contrast: On' : 'High Contrast: Off'}
          </button>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="inline-flex items-center gap-3 text-left touch-target cursor-pointer rounded-xl px-2 py-1"
        >
          <span
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
          >
            <Heart className="w-6 h-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-xl font-extrabold tracking-tight leading-none">
              CareCircle
            </span>
            <span
              className="block text-xs font-medium mt-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              Trusted Neighborhood Help
            </span>
          </span>
        </button>

        <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-base touch-target gentle-transition cursor-pointer border-2"
            style={{
              backgroundColor:
                currentPage === 'landing' ? 'var(--bg-subtle)' : 'transparent',
              borderColor:
                currentPage === 'landing'
                  ? 'var(--accent-primary)'
                  : 'transparent',
            }}
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            Home
          </button>

          <button
            type="button"
            onClick={() => handleRoleSwitch('senior')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-base touch-target gentle-transition cursor-pointer border-2"
            style={{
              backgroundColor:
                role === 'senior' && currentPage !== 'landing'
                  ? 'var(--accent-primary)'
                  : 'var(--bg-card)',
              color:
                role === 'senior' && currentPage !== 'landing'
                  ? '#FFFFFF'
                  : 'var(--text-primary)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            <UserCheck className="w-5 h-5" aria-hidden="true" />
            Senior / Family
          </button>

          <button
            type="button"
            onClick={() => handleRoleSwitch('family')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-base touch-target gentle-transition cursor-pointer border-2"
            style={{
              backgroundColor:
                role === 'family' && currentPage !== 'landing'
                  ? 'var(--accent-primary)'
                  : 'var(--bg-card)',
              color:
                role === 'family' && currentPage !== 'landing'
                  ? '#FFFFFF'
                  : 'var(--text-primary)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            <Users className="w-5 h-5" aria-hidden="true" />
            Family View
          </button>

          <button
            type="button"
            onClick={() => handleRoleSwitch('volunteer')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-base touch-target gentle-transition cursor-pointer border-2"
            style={{
              backgroundColor:
                role === 'volunteer' && currentPage !== 'landing'
                  ? 'var(--accent-primary)'
                  : 'var(--bg-card)',
              color:
                role === 'volunteer' && currentPage !== 'landing'
                  ? '#FFFFFF'
                  : 'var(--text-primary)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            <HandHeart className="w-5 h-5" aria-hidden="true" />
            Volunteer
          </button>
        </nav>
      </div>
    </header>
  );
};
