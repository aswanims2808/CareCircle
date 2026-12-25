import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Bell,
  PhoneCall,
  ClipboardList,
  Users,
  Smile,
  Quote,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/mockData';
import { CategoryIcon } from '../components/CategoryIcon';

interface LandingPageProps {
  onRequestHelp: () => void;
  onBecomeVolunteer: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onRequestHelp,
  onBecomeVolunteer,
}) => {
  const steps = [
    {
      num: '1',
      title: 'Post a Need',
      desc: 'Tell us what you need help with—groceries, a ride to the clinic, or a friendly walk—in just a few simple taps.',
      icon: ClipboardList,
    },
    {
      num: '2',
      title: 'Match with a Trusted Volunteer',
      desc: 'A background-checked neighbor nearby accepts your request. You and your family see their photo and verified badge.',
      icon: Users,
    },
    {
      num: '3',
      title: 'Get Help Safely',
      desc: 'Stay connected with simple check-in updates and one-tap messaging until your visit is safely completed.',
      icon: Smile,
    },
  ];

  const safetyPillars = [
    {
      title: 'ID & Background Checks',
      desc: 'Every volunteer completes government ID verification and a comprehensive background screening before joining.',
      icon: ShieldCheck,
    },
    {
      title: 'Trusted Neighbor Profiles',
      desc: 'View your volunteer’s photo, bio, neighborhood, and ratings from other local families before they arrive.',
      icon: UserCheck,
    },
    {
      title: 'Family Live Updates',
      desc: 'Optionally add a son, daughter, or caregiver to receive automatic updates when a visit starts and finishes.',
      icon: Bell,
    },
    {
      title: '24/7 Emergency Support',
      desc: 'A visible "Need Urgent Help?" button is always one tap away to reach 911 or notify your family contact.',
      icon: PhoneCall,
    },
  ];

  const testimonials = [
    {
      quote:
        'After my knee surgery, I dreaded going to the grocery store. Clara from CareCircle brings my groceries right to the kitchen counter and always stays for a warm chat.',
      author: 'Margaret E., 78',
      role: 'Senior Member • Maple Grove',
    },
    {
      quote:
        'Volunteering two hours on Saturday mornings has been the highlight of my week. The app makes it so easy to see who nearby needs a hand.',
      author: 'Marcus V.',
      role: 'Verified Volunteer • 27 Visits',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section
        className="border-b-2 py-12 sm:py-16 px-4"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-5 border-2"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--accent-primary)',
              color: 'var(--accent-primary)',
            }}
          >
            Safe, Local &amp; Neighbor-Led Support
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            A Helping Hand, Just Around the Corner
          </h1>
          <p
            className="mt-5 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            CareCircle connects older adults and their families with vetted,
            caring local volunteers for everyday errands, clinic rides,
            medication pickups, and friendly companionship.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onRequestHelp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-white font-extrabold text-lg touch-target shadow-md gentle-transition cursor-pointer"
              style={{ backgroundColor: 'var(--accent-cta)' }}
            >
              Request Help
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onBecomeVolunteer}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-extrabold text-lg border-2 touch-target gentle-transition cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--accent-primary)',
                color: 'var(--accent-primary)',
              }}
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4" aria-labelledby="how-it-works-heading">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="how-it-works-heading" className="text-3xl font-extrabold">
            How CareCircle Works
          </h2>
          <p className="mt-2 text-lg" style={{ color: 'var(--text-secondary)' }}>
            Designed to be clear, calm, and easy for everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-3xl border-2 p-7 flex flex-col items-start"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-extrabold text-xl"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    {step.num}
                  </span>
                  <Icon
                    className="w-7 h-7"
                    style={{ color: 'var(--accent-cta)' }}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-extrabold">{step.title}</h3>
                <p
                  className="mt-2 text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Service Categories */}
      <section className="max-w-6xl mx-auto px-4" aria-labelledby="services-heading">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="services-heading" className="text-3xl font-extrabold">
            Everyday Help You Can Count On
          </h2>
          <p className="mt-2 text-lg" style={{ color: 'var(--text-secondary)' }}>
            Choose the exact type of support you need, when you need it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-3xl border-2 p-6 flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <CategoryIcon category={cat.id} className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold">{cat.label}</h3>
                <p
                  className="mt-2 text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {cat.shortDesc}
                </p>
              </div>
              <p
                className="mt-4 pt-3 border-t text-sm font-medium"
                style={{
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-secondary)',
                }}
              >
                e.g. {cat.examples}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Safety */}
      <section
        className="border-y-2 py-14 px-4"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-color)',
        }}
        aria-labelledby="safety-heading"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 id="safety-heading" className="text-3xl font-extrabold">
              Built Around Trust &amp; Safety
            </h2>
            <p className="mt-2 text-lg" style={{ color: 'var(--text-secondary)' }}>
              Peace of mind for seniors and their families at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {safetyPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border-2 p-6 flex items-start gap-4"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <span
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold">{item.title}</h3>
                    <p
                      className="mt-1.5 text-base leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4" aria-labelledby="testimonials-heading">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="testimonials-heading" className="text-3xl font-extrabold">
            Stories from Our Community
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.author}
              className="rounded-3xl border-2 p-7 flex flex-col justify-between"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div>
                <Quote
                  className="w-8 h-8 mb-3"
                  style={{ color: 'var(--accent-cta)' }}
                  aria-hidden="true"
                />
                <p className="text-lg leading-relaxed font-medium">
                  “{t.quote}”
                </p>
              </div>
              <footer className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <p className="font-extrabold text-base">{t.author}</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {t.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
};
