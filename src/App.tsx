import React, { useState } from 'react';
import { CareCircleProvider, useCareCircle } from './context/CareCircleContext';
import { type AppPage, Header } from './components/Header';
import { LandingPage } from './pages/LandingPage';
import { SeniorDashboard } from './pages/SeniorDashboard';
import { RequestHelpWizard } from './pages/RequestHelpWizard';
import { VolunteerDashboard } from './pages/VolunteerDashboard';
import { FamilyDashboard } from './pages/FamilyDashboard';

const CareCircleAppShell: React.FC = () => {
  const { setRole, resetDemoData } = useCareCircle();
  const [page, setPage] = useState<AppPage>('landing');

  const handleRequestHelp = () => {
    setRole('senior');
    setPage('request');
  };

  const handleBecomeVolunteer = () => {
    setRole('volunteer');
    setPage('volunteer');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-3 focus:rounded-xl focus:bg-black focus:text-white focus:font-bold"
      >
        Skip to main content
      </a>

      <Header currentPage={page} onNavigate={setPage} />

      <main id="main-content" className="flex-1">
        {page === 'landing' && (
          <LandingPage
            onRequestHelp={handleRequestHelp}
            onBecomeVolunteer={handleBecomeVolunteer}
          />
        )}
        {page === 'senior' && (
          <SeniorDashboard onNewRequest={() => setPage('request')} />
        )}
        {page === 'request' && (
          <RequestHelpWizard
            onDone={() => setPage('senior')}
            onCancel={() => setPage('senior')}
          />
        )}
        {page === 'volunteer' && <VolunteerDashboard />}
        {page === 'family' && <FamilyDashboard />}
      </main>

      <footer
        className="border-t-2 py-8 px-4 mt-12"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
            CareCircle — Connecting neighbors with warmth, dignity, and trust.
          </p>
          <button
            type="button"
            onClick={resetDemoData}
            className="px-4 py-2 rounded-xl border-2 font-bold touch-target cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
            }}
          >
            Reset Demo Data
          </button>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <CareCircleProvider>
      <CareCircleAppShell />
    </CareCircleProvider>
  );
}

export default App;
