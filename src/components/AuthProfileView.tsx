import React, { useState } from 'react';
import { ALL_19_SPORTS, CITIES, SKILL_LEVELS } from '../data/matchmateData';
import {
  AppView,
  CityName,
  MatchBooking,
  PartnerInvite,
  SkillLevel,
  UserProfile,
} from '../types/matchmate';

interface AuthProfileViewProps {
  user: UserProfile | null;
  bookings: MatchBooking[];
  invites: PartnerInvite[];
  defaultCity: CityName;
  defaultSport: string;
  defaultSkill: SkillLevel;
  onRegisterOrLogin: (profile: UserProfile) => void;
  onLogout: () => void;
  onCancelBooking: (bookingId: string) => void;
  onNavigate: (view: AppView) => void;
}

export const AuthProfileView: React.FC<AuthProfileViewProps> = ({
  user,
  bookings,
  invites,
  defaultCity,
  defaultSport,
  defaultSkill,
  onRegisterOrLogin,
  onLogout,
  onCancelBooking,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [city, setCity] = useState<CityName>(defaultCity);
  const [primarySport, setPrimarySport] = useState(
    defaultSport === 'All' ? 'Padel' : defaultSport
  );
  const [skill, setSkill] = useState<SkillLevel>(defaultSkill);
  const [formError, setFormError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (password.trim().length < 8) {
      setFormError('Password must be at least 8 characters.');
      return;
    }

    const resolvedName =
      mode === 'signup'
        ? fullName.trim() || 'Giorgi Maisuradze'
        : email.split('@')[0]?.replace(/[._]/g, ' ') || 'Athlete';

    const profile: UserProfile = {
      fullName: resolvedName,
      email: email.trim(),
      city,
      primarySport,
      skill,
      createdAt: new Date().toLocaleDateString(),
    };

    setSignupSuccess(true);
    setTimeout(() => {
      onRegisterOrLogin(profile);
    }, 650);
  };

  if (user) {
    return (
      <div className="min-h-screen flex flex-col bg-light-surface-container-low pb-24 md:pb-12">
        <header className="bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-gutter-sm cursor-pointer"
            >
              <div className="w-10 h-10 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  sports_tennis
                </span>
              </div>
              <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
                MatchMate
              </span>
            </button>

            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('feed')}
                className="font-label text-label-lg text-light-secondary hover:underline cursor-pointer"
              >
                Explore Courts
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  logout
                </span>
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-gutter-lg py-section flex flex-col gap-gutter-xl">
          {/* Athlete Profile Summary Card */}
          <section className="rounded-xl bg-light-surface border border-light-outline-variant shadow-sm p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
            <div className="flex items-center gap-gutter-lg">
              <div className="w-16 h-16 rounded-full bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center font-headline text-headline-md shrink-0">
                {user.fullName
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h1 className="font-headline text-headline-md text-light-on-surface">
                  {user.fullName}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {user.email}
                </p>
                <p className="font-label text-label-md text-light-primary mt-1">
                  {user.city} · {user.primarySport} · {user.skill}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('filter')}
                className="px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low cursor-pointer"
              >
                Filter 19 Sports
              </button>
              <button
                type="button"
                onClick={() => onNavigate('feed')}
                className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
              >
                Find a Partner Now
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            {/* Confirmed Court Bookings */}
            <section className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Scheduled Court Matches
                </h2>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {bookings.length}
                </span>
              </div>

              {bookings.length === 0 ? (
                <div className="py-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-3xl text-light-outline" aria-hidden="true">
                    event_available
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    No court slots booked yet. Pick a venue in the feed to lock in a time.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('feed')}
                    className="mt-1 px-gutter-md py-2 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md cursor-pointer"
                  >
                    Browse Available Courts
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {bookings.map((booking) => (
                    <article
                      key={booking.id}
                      className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline text-title-md text-light-on-surface">
                          {booking.venueName}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-sm">
                          {booking.status}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {booking.sport} · {booking.dateLabel} at {booking.timeSlot}
                      </p>
                      <p className="font-body text-label-md text-light-outline">
                        {booking.partnerName
                          ? `Matched with ${booking.partnerName}`
                          : 'Open match invite posted'}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/60 mt-1">
                        <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                          Your share: {booking.splitPriceGel} ₾
                        </span>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(booking.id)}
                          className="font-label text-label-md text-light-error hover:underline cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Direct Partner Invites */}
            <section className="rounded-xl bg-light-surface border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Sent Partner Invites
                </h2>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {invites.length}
                </span>
              </div>

              {invites.length === 0 ? (
                <div className="py-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-3xl text-light-outline" aria-hidden="true">
                    group_add
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Tap any nearby athlete avatar in the Venue Feed to send a match invite.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('feed')}
                    className="mt-1 px-gutter-md py-2 rounded-full bg-light-secondary-tint text-light-on-secondary-tint font-label text-label-md cursor-pointer"
                  >
                    See Nearby Players
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {invites.map((invite) => (
                    <article
                      key={invite.id}
                      className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline text-title-md text-light-on-surface">
                          {invite.playerName}
                        </h3>
                        <span className="font-mono text-label-sm text-light-outline">
                          {invite.sentAt}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {invite.sport} at {invite.venueName} · {invite.proposedTime}
                      </p>
                      {invite.message && (
                        <p className="font-body text-label-md text-light-outline italic">
                          &ldquo;{invite.message}&rdquo;
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container-low pb-24 md:pb-0">
      {/* Minimal Auth Header */}
      <header className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-gutter-sm cursor-pointer"
          >
            <div className="w-10 h-10 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                sports_tennis
              </span>
            </div>
            <span className="font-headline text-title-lg text-light-on-surface tracking-tight">
              MatchMate
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      {/* Centered Sign-Up / Log-In Card */}
      <main className="flex-1 flex items-center justify-center px-gutter-lg py-section">
        <div className="w-full max-w-lg rounded-xl bg-light-surface border border-light-outline-variant shadow-sm p-gutter-xl">
          <div className="mb-gutter-lg text-center">
            <h1 className="font-headline text-headline-lg text-light-on-surface mb-gutter-xs">
              {mode === 'signup' ? 'Create Your Athlete Profile' : 'Welcome Back, Athlete'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Match with partners at your exact skill level in Tbilisi, Kutaisi, or Batumi.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            {mode === 'signup' && (
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Giorgi Maisuradze"
                  className="w-full px-gutter-md py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none transition-colors duration-150"
                />
              </label>
            )}

            {/* Email */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Email
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3 text-title-md text-light-outline pointer-events-none"
                  aria-hidden="true"
                >
                  mail
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="giorgi@matchmate.ge"
                  inputMode="email"
                  className="w-full pl-10 pr-gutter-md py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none transition-colors duration-150"
                />
              </div>
            </label>

            {/* Password */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Password
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-3 text-title-md text-light-outline pointer-events-none"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  placeholder="Minimum 8 characters"
                  className="w-full pl-10 pr-12 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none transition-colors duration-150"
                />
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 text-light-outline hover:text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </label>

            {mode === 'signup' && (
              <>
                {/* City & Primary Sport */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      City
                    </span>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value as CityName)}
                      className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Primary Sport
                    </span>
                    <select
                      value={primarySport}
                      onChange={(e) => setPrimarySport(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                    >
                      {ALL_19_SPORTS.map((sport) => (
                        <option key={sport} value={sport}>
                          {sport}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Skill Level */}
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Skill Level
                  </span>
                  <div className="grid grid-cols-3 gap-gutter-sm">
                    {SKILL_LEVELS.map((tier) => {
                      const active = skill === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSkill(tier)}
                          className={`px-3 py-2.5 rounded-full font-label text-label-md transition-colors duration-150 cursor-pointer border ${
                            active
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {formError && (
              <div className="p-3 rounded-md bg-light-error-container text-light-on-error-container text-center font-label text-label-md">
                {formError}
              </div>
            )}

            {/* Submit CTA */}
            <div className="pt-gutter-sm">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 cursor-pointer"
              >
                <span>{mode === 'signup' ? 'Create Account' : 'Log In'}</span>
              </button>
            </div>

            {signupSuccess && (
              <div className="p-3 rounded-md bg-light-primary-tint text-light-on-primary-tint text-center font-label text-label-md">
                Profile ready! Finding your nearest skill-matched partners...
              </div>
            )}
          </form>

          <div className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              {mode === 'signup' ? 'Already have an account?' : 'New to MatchMate?'}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'signup' ? 'login' : 'signup');
                  setFormError('');
                }}
                className="font-label text-label-lg text-light-secondary hover:underline ml-1 cursor-pointer"
              >
                {mode === 'signup' ? 'Log In' : 'Create Account'}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
