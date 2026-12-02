import React, { useMemo, useState } from 'react';
import {
  ALL_19_SPORTS,
  CITIES,
  MOBILE_FEATURED_SPORTS,
  PLAYERS,
  SKILL_LEVELS,
  VENUES,
} from '../data/matchmateData';
import {
  AppView,
  CityName,
  FilterState,
  Player,
  SkillLevel,
  Venue,
} from '../types/matchmate';
import { PlayerAvatar } from './PlayerAvatar';

interface MobileHomeViewProps {
  filters: FilterState;
  onUpdateFilters: (patch: Partial<FilterState>) => void;
  onNavigate: (view: AppView) => void;
  onSelectVenueToBook: (venue: Venue) => void;
  onSelectPlayerToInvite: (player: Player) => void;
}

export const MobileHomeView: React.FC<MobileHomeViewProps> = ({
  filters,
  onUpdateFilters,
  onNavigate,
  onSelectVenueToBook,
  onSelectPlayerToInvite,
}) => {
  const [otherModalOpen, setOtherModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const isCustomSport =
    !MOBILE_FEATURED_SPORTS.includes(filters.sport) && filters.sport !== 'All';

  const matchingVenues = useMemo(() => {
    return VENUES.filter((v) => {
      const cityOk = v.city === filters.city;
      const sportOk = filters.sport === 'All' || v.sports.includes(filters.sport);
      return cityOk && sportOk;
    });
  }, [filters.city, filters.sport]);

  const matchingPlayers = useMemo(() => {
    return PLAYERS.filter(
      (p) =>
        p.city === filters.city &&
        (filters.skill === 'All' || p.skill === filters.skill)
    );
  }, [filters.city, filters.skill]);

  const searchResults = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return [];
    return ALL_19_SPORTS.filter((s) => s.toLowerCase().includes(q));
  }, [searchText]);

  return (
    <div className="min-h-screen bg-light-surface-container-low pb-24">
      {/* Desktop context bar so desktop users can jump back seamlessly */}
      <div className="hidden md:block bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-gutter-sm cursor-pointer"
          >
            <div className="w-9 h-9 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                sports_tennis
              </span>
            </div>
            <span className="font-headline text-title-md text-light-on-surface">
              MatchMate
            </span>
          </button>

          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('filter')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Categories &amp; Radius
            </button>
            <button
              type="button"
              onClick={() => onNavigate('feed')}
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              Venue Feed
            </button>
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="px-gutter-md py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
            >
              Profile
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Container: Mobile-first phone card + Desktop live preview side-by-side */}
      <div className="max-w-6xl mx-auto md:px-gutter-lg md:py-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        {/* Mobile App Home Core Card */}
        <div className="md:col-span-5 min-h-[calc(100vh-80px)] md:min-h-0 flex flex-col bg-light-background max-w-md w-full mx-auto relative md:rounded-xl md:border md:border-light-outline-variant md:shadow-sm overflow-hidden">
          {/* Top Header with Search Icon & Title */}
          <header className="px-gutter-md pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => onNavigate('landing')}
                className="font-headline text-title-md text-light-primary cursor-pointer"
              >
                MatchMate
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search sports partners"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {searchOpen ? 'close' : 'search'}
                </span>
              </button>
            </div>

            {searchOpen && (
              <div className="p-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
                <input
                  type="text"
                  autoFocus
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Type any of 19 sports (e.g. Climbing, Squash)..."
                  className="w-full px-3 py-2 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-secondary"
                />
                {searchResults.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {searchResults.map((sport) => (
                      <button
                        key={sport}
                        type="button"
                        onClick={() => {
                          onUpdateFilters({ sport });
                          setSearchOpen(false);
                          setSearchText('');
                        }}
                        className="px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md cursor-pointer"
                      >
                        {sport}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <h1 className="font-headline text-display-lg-mobile text-light-on-surface text-balance">
              Find your next sports partner here!
            </h1>
          </header>

          {/* Main Interactive Pill Selectors */}
          <main className="flex-1 px-gutter-md pb-gutter-xl flex flex-col gap-gutter-lg">
            {/* Choose your city */}
            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Choose your city
              </h2>
              <div className="grid grid-cols-3 gap-gutter-sm">
                {CITIES.map((city) => {
                  const selected = filters.city === city;
                  return (
                    <button
                      key={city}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        onUpdateFilters({
                          city: city as CityName,
                          locationQuery:
                            city === 'Tbilisi' ? 'Near Chavchavadze' : `Near ${city}`,
                        })
                      }
                      className={`px-3 py-2.5 rounded-full font-label text-label-md text-center cursor-pointer transition-colors border ${
                        selected
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Choose your sport */}
            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Choose your sport
              </h2>
              <div className="flex flex-wrap gap-gutter-sm">
                {MOBILE_FEATURED_SPORTS.map((sport) => {
                  const selected = filters.sport === sport;
                  return (
                    <button
                      key={sport}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onUpdateFilters({ sport })}
                      className={`px-gutter-md py-2.5 rounded-full font-label text-label-md cursor-pointer transition-colors border ${
                        selected
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {sport}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setOtherModalOpen(true)}
                  className={`px-gutter-md py-2.5 rounded-full font-label text-label-md cursor-pointer transition-colors ${
                    isCustomSport
                      ? 'bg-light-primary text-light-on-primary border border-light-primary'
                      : 'bg-light-secondary-tint text-light-on-secondary-tint hover:bg-light-secondary/15'
                  }`}
                >
                  {isCustomSport ? filters.sport : 'Other'}
                </button>
              </div>
            </section>

            {/* Your skill */}
            <section className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Your skill
              </h2>
              <div className="flex flex-wrap gap-gutter-sm">
                {SKILL_LEVELS.map((skill) => {
                  const selected = filters.skill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onUpdateFilters({ skill: skill as SkillLevel })}
                      className={`px-gutter-md py-2.5 rounded-full font-label text-label-md cursor-pointer transition-colors border ${
                        selected
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Full-width FIND OUT CTA Button */}
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('feed')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 shadow-sm cursor-pointer"
              >
                <span>FIND OUT</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </main>
        </div>

        {/* Desktop Live Preview Column (hidden on small mobile so mobile stays crisp) */}
        <aside className="hidden md:flex md:col-span-7 flex-col gap-gutter-lg">
          <div className="p-gutter-lg rounded-xl bg-light-surface border border-light-outline-variant shadow-sm">
            <div className="flex items-center justify-between mb-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Live Matches in {filters.city}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {filters.sport} · {filters.skill} tier
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('feed')}
                className="font-label text-label-lg text-light-secondary hover:underline cursor-pointer"
              >
                Open Full Feed →
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {matchingVenues.slice(0, 3).map((venue) => (
                <div
                  key={venue.id}
                  className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <img
                      src={venue.imageUrl}
                      alt={venue.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-14 rounded-md object-cover shrink-0 border border-light-outline-variant"
                    />
                    <div className="min-w-0">
                      <h3 className="font-headline text-title-md text-light-on-surface truncate">
                        {venue.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant truncate">
                        {venue.address} · Rent {venue.rentMinGel}–{venue.rentMaxGel} ₾
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectVenueToBook(venue)}
                    className="px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book &amp; Match
                  </button>
                </div>
              ))}
              {matchingVenues.length === 0 && (
                <p className="font-body text-body-md text-light-on-surface-variant py-gutter-md">
                  No dedicated {filters.sport} court listed in {filters.city} yet — tap FIND OUT to see nearby alternatives.
                </p>
              )}
            </div>
          </div>

          <div className="p-gutter-lg rounded-xl bg-light-surface border border-light-outline-variant shadow-sm">
            <h3 className="font-headline text-title-lg text-light-on-surface mb-gutter-md">
              Compatible Athletes Nearby
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {matchingPlayers.slice(0, 4).map((player) => (
                <button
                  key={player.id}
                  type="button"
                  onClick={() => onSelectPlayerToInvite(player)}
                  className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-left flex items-center gap-gutter-md transition-colors cursor-pointer"
                >
                  <PlayerAvatar player={player} sizeClass="w-12 h-12" showRing />
                  <div className="min-w-0">
                    <div className="font-headline text-title-md text-light-on-surface truncate">
                      {player.name}
                    </div>
                    <div className="font-body text-label-md text-light-on-surface-variant truncate">
                      {player.sport} · {player.skill}
                    </div>
                    <div className="font-mono text-label-sm text-light-primary tabular-nums">
                      {player.distanceLabel} away
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Full 19-Sport Category Modal (opened by "Other") */}
      {otherModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-background/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-gutter-md"
          onClick={() => setOtherModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-light-surface rounded-t-xl sm:rounded-xl border border-light-outline-variant p-gutter-lg max-h-[75vh] flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                All 19 Sports
              </h3>
              <button
                type="button"
                aria-label="Close sports list"
                onClick={() => setOtherModalOpen(false)}
                className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="flex flex-wrap gap-gutter-sm overflow-y-auto pb-gutter-md">
              {ALL_19_SPORTS.map((sport) => {
                const selected = filters.sport === sport;
                return (
                  <button
                    key={sport}
                    type="button"
                    onClick={() => {
                      onUpdateFilters({ sport });
                      setOtherModalOpen(false);
                    }}
                    className={`px-3 py-2 rounded-full border font-label text-label-md cursor-pointer transition-colors ${
                      selected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {sport}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
