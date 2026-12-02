import React, { useMemo, useState } from 'react';
import {
  CITIES,
  HERO_IMAGE_URL,
  LANDING_COURTS_BY_CITY,
  LANDING_SPORTS,
  MATCH_FORMATS,
  SKILL_LEVELS,
} from '../data/matchmateData';
import {
  AppView,
  CityName,
  FilterState,
  MatchFormat,
  SkillLevel,
  UserProfile,
} from '../types/matchmate';

interface LandingViewProps {
  filters: FilterState;
  onUpdateFilters: (patch: Partial<FilterState>) => void;
  onNavigate: (view: AppView) => void;
  matchingVenueCount: number;
  matchingPlayerCount: number;
  user: UserProfile | null;
}

export const LandingView: React.FC<LandingViewProps> = ({
  filters,
  onUpdateFilters,
  onNavigate,
  matchingVenueCount,
  matchingPlayerCount,
  user,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const cityCourts = useMemo(() => {
    return LANDING_COURTS_BY_CITY[filters.city] || LANDING_COURTS_BY_CITY.Tbilisi;
  }, [filters.city]);

  const handleCityChange = (city: CityName) => {
    const courts = LANDING_COURTS_BY_CITY[city] || [];
    onUpdateFilters({
      city,
      court: courts[0] || '',
      locationQuery: city === 'Tbilisi' ? 'Near Chavchavadze' : `Near ${city} Center`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-gutter-sm cursor-pointer whitespace-nowrap shrink-0"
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

          <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="Primary navigation">
            <a
              href="#who-are-we"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Who are we?
            </a>
            <a
              href="#how-it-works"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              How does everything work?
            </a>
            <button
              type="button"
              onClick={() => onNavigate('filter')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse Sports
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mobile')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Quick Finder
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {user ? (
                <>
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    account_circle
                  </span>
                  <span>{user.fullName.split(' ')[0]}</span>
                </>
              ) : (
                <span>Log In / Sign Up</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-gutter-lg pt-section pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-primary-tint text-light-on-primary-tint w-fit">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md">Skill-Matched Amateur Athletics</span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Find Your Next Sports Partner
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Connect with local athletes who share your exact skill level—no lopsided matches, no empty courts. Pick your sport, city, and level to rally today.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('auth')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>FIND ME A PARTNER</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('feed')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Nearby Courts</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low shadow-sm">
                {heroImgError ? (
                  <div className="w-full aspect-[4/3] bg-gradient-to-br from-light-primary-tint via-light-surface-container-low to-light-secondary-tint flex flex-col items-center justify-center p-gutter-lg text-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-5xl text-light-primary" aria-hidden="true">
                      sports_tennis
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface">
                      Skill-Matched Padel &amp; Tennis in Georgia
                    </span>
                  </div>
                ) : (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Amateur athletes playing a sunlit padel match"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full aspect-[4/3] object-cover"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Inline Quick-Filter Bar */}
          <div className="mt-gutter-xl p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Choose your sport from the list
                </span>
                <select
                  value={filters.sport}
                  onChange={(e) => onUpdateFilters({ sport: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                >
                  {LANDING_SPORTS.map((sport) => (
                    <option key={sport} value={sport}>
                      {sport}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Choose your city
                </span>
                <select
                  value={filters.city}
                  onChange={(e) => handleCityChange(e.target.value as CityName)}
                  className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                >
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Choose your court
                </span>
                <select
                  value={cityCourts.includes(filters.court) ? filters.court : cityCourts[0]}
                  onChange={(e) => onUpdateFilters({ court: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                >
                  {cityCourts.map((court) => (
                    <option key={court} value={court}>
                      {court}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Choose your skill level
                </span>
                <select
                  value={filters.skill === 'All' ? 'Intermediate' : filters.skill}
                  onChange={(e) => onUpdateFilters({ skill: e.target.value as SkillLevel })}
                  className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                >
                  {SKILL_LEVELS.map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  What are you looking for?
                </span>
                <select
                  value={filters.format}
                  onChange={(e) => onUpdateFilters({ format: e.target.value as MatchFormat })}
                  className="w-full px-3 py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-tint outline-none"
                >
                  {MATCH_FORMATS.map((fmt) => (
                    <option key={fmt} value={fmt}>
                      {fmt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {matchingVenueCount}
                </span>{' '}
                {matchingVenueCount === 1 ? 'venue' : 'venues'} &amp;{' '}
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {matchingPlayerCount}
                </span>{' '}
                active partners ready for{' '}
                <span className="font-label text-light-on-surface">{filters.sport}</span> in{' '}
                <span className="font-label text-light-on-surface">{filters.city}</span>
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('filter')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    tune
                  </span>
                  <span>Filter by Distance</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('feed')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Matches</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Who are we? 3-column section */}
        <section
          id="who-are-we"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-section"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="mb-gutter-xl">
              <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-xs">
                Who are we?
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Built by amateur athletes in Georgia who got tired of canceling matches because nobody had the right partner nearby.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    equalizer
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    True Skill Parity
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Every athlete sets an honest Beginner, Intermediate, or Professional tier so matches feel balanced from the first serve.
                </p>
              </article>

              <article className="h-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded-md bg-light-secondary-tint text-light-on-secondary-tint flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Local Court Network
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Browse live court availability, hourly rental prices in GEL, and distance from your neighborhood across Tbilisi, Kutaisi, and Batumi.
                </p>
              </article>

              <article className="h-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    groups
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    19 Active Sports
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  From Padel and Tennis to Climbing, Swimming, and Cycling—find dedicated partners for solo training or team sessions.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* How does everything work? 3-column section */}
        <section id="how-it-works" className="py-section">
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="mb-gutter-xl">
              <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-xs">
                How does everything work?
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Go from solo warm-up to a scheduled match in three straightforward steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded-md bg-light-secondary-tint text-light-on-secondary-tint flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    tune
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Set Sport &amp; Skill
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Choose your primary sport, your city, and your current skill tier so we only surface compatible athletes.
                </p>
              </article>

              <article className="h-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    person_search
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Pick Nearby Players
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  See active partners within your chosen kilometer radius and compare open courts right next to them.
                </p>
              </article>

              <article className="h-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-gutter-sm">
                <div className="w-11 h-11 rounded-md bg-light-secondary-tint text-light-on-secondary-tint flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    event_available
                  </span>
                </div>
                <header>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Confirm &amp; Play
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Lock in a time slot, split the court rental fairly, and meet on court ready for a great session.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface py-gutter-lg pb-24 md:pb-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-light-on-surface-variant">
            MatchMate — Sports Partner &amp; Court Finder
          </span>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <a
              href="#who-are-we"
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              Who are we?
            </a>
            <a
              href="#how-it-works"
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              How does everything work?
            </a>
            <button
              type="button"
              onClick={() => onNavigate('filter')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              19 Sports
            </button>
            <button
              type="button"
              onClick={() => onNavigate('feed')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Courts Feed
            </button>
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              {user ? 'My Profile' : 'Sign Up'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
