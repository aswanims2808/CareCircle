import React from 'react';
import { ShieldCheck, HeartPulse, Award, Sparkles } from 'lucide-react';

interface VolunteerBadgesProps {
  badges: string[];
}

function getBadgeIcon(badge: string) {
  const lower = badge.toLowerCase();
  if (lower.includes('verified')) {
    return <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  if (lower.includes('first aid')) {
    return <HeartPulse className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  if (lower.includes('visits')) {
    return <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export const VolunteerBadges: React.FC<VolunteerBadgesProps> = ({ badges }) => {
  if (!badges || badges.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5" aria-label="Volunteer badges">
      {badges.map((badge) => (
        <span
          key={badge}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold border"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--accent-primary)',
            color: 'var(--accent-primary)',
          }}
        >
          {getBadgeIcon(badge)}
          {badge}
        </span>
      ))}
    </div>
  );
};
