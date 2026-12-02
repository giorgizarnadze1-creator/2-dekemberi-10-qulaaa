import React, { useMemo, useState } from 'react';
import {
  ALL_19_SPORTS,
  PLAYERS,
  SKILL_LEVELS,
  VENUES,
  getSportIconName,
} from '../data/matchmateData';
import {
  AppView,
  FilterState,
  Player,
  SkillLevel,
  Venue,
} from '../types/matchmate';
import { PlayerAvatar } from './PlayerAvatar';

interface VenueFeedViewProps {
  filters: FilterState;
  onUpdateFilters: (patch: Partial<FilterState>) => void;
  onNavigate: (view: AppView) => void;
  onSelectVenueToBook: (venue: Venue) => void;
  onSelectPlayerToInvite: (player: Player) => void;
}

export const VenueFeedView: React.FC<VenueFeedViewProps> = ({
  filters,
  onUpdateFilters,
  onNavigate,
  onSelectVenueToBook,
  onSelectPlayerToInvite,
}) => {
  const [sportPopoverOpen, setSportPopoverOpen] = useState(false);
  const [showAllSportsInFeed, setShowAllSportsInFeed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visiblePlayers = useMemo(() => {
    return PLAYERS.slice(0, 5);
  }, []);

  const filteredVenues = useMemo(() => {
    return VENUES.filter((venue) => {
      if (showAllSportsInFeed || filters.sport === 'All') {
        return true;
      }
      return venue.sports.includes(filters.sport);
    }).sort((a, b) => {
      const aCity = a.city === filters.city ? 0 : 1;
      const bCity = b.city === filters.city ? 0 : 1;
      if (aCity !== bCity) return aCity - bCity;
      return a.distanceKm - b.distanceKm;
    });
  }, [filters.sport, filters.city, showAllSportsInFeed]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background pb-24 md:pb-12">
      {/* Top Strip: Categories Button + Horizontal Nearby Player Avatars + Sports Icon Button */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg relative">
          {/* Categories Button */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('filter')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                menu
              </span>
              <span>Categories</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="hidden lg:inline-flex items-center gap-1 px-2 py-1.5 font-headline text-title-md text-light-on-surface hover:text-light-primary cursor-pointer whitespace-nowrap"
            >
              MatchMate
            </button>
          </div>

          {/* Horizontal Row of Circular Nearby Player Avatars with Distance Tags */}
          <div
            className="flex items-center gap-gutter-lg overflow-x-auto py-1"
            aria-label="Nearby partners"
          >
            {visiblePlayers.map((player) => (
              <button
                key={player.id}
                type="button"
                onClick={() => onSelectPlayerToInvite(player)}
                title={`${player.name} · ${player.sport} (${player.skill})`}
                className="group flex flex-col items-center gap-gutter-xs shrink-0 cursor-pointer focus-visible:outline-none"
              >
                <div className="transition-transform duration-150 group-hover:scale-105">
                  <PlayerAvatar player={player} sizeClass="w-14 h-14" showRing />
                </div>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums group-hover:text-light-primary transition-colors">
                  {player.distanceLabel}
                </span>
              </button>
            ))}
          </div>

          {/* Sports Icon Button + Quick Popover */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setSportPopoverOpen((prev) => !prev)}
              aria-label="Filter by sport"
              aria-expanded={sportPopoverOpen}
              className={`inline-flex items-center justify-center w-12 h-12 rounded-full border transition-colors duration-150 cursor-pointer ${
                sportPopoverOpen
                  ? 'bg-light-secondary-tint border-light-secondary text-light-secondary'
                  : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-headline-md text-light-secondary" aria-hidden="true">
                {getSportIconName(filters.sport)}
              </span>
            </button>

            {sportPopoverOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-light-surface border border-light-outline-variant shadow-lg p-gutter-md z-40">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                  <span className="font-headline text-title-md text-light-on-surface">
                    Quick Feed Filter
                  </span>
                  <button
                    type="button"
                    onClick={() => setSportPopoverOpen(false)}
                    className="text-light-outline hover:text-light-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                <div className="mt-gutter-sm flex flex-col gap-gutter-sm">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Sport
                    </span>
                    <select
                      value={showAllSportsInFeed ? 'All' : filters.sport}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === 'All') {
                          setShowAllSportsInFeed(true);
                        } else {
                          setShowAllSportsInFeed(false);
                          onUpdateFilters({ sport: val });
                        }
                      }}
                      className="w-full px-3 py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface"
                    >
                      <option value="All">All 19 Sports</option>
                      {ALL_19_SPORTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Skill Tier
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      {SKILL_LEVELS.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => onUpdateFilters({ skill: tier as SkillLevel })}
                          className={`px-2 py-1.5 rounded-full font-label text-label-sm border cursor-pointer transition-colors ${
                            filters.skill === tier
                              ? 'bg-light-primary text-light-on-primary border-light-primary'
                              : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Feed: Wide Horizontal Court Cards */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-gutter-lg py-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg">
          <div>
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Available Courts &amp; Matches Nearby
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
              Showing {showAllSportsInFeed || filters.sport === 'All' ? 'all sports' : filters.sport} ·{' '}
              {filters.skill === 'All' ? 'All skill levels' : `${filters.skill} tier`} · Tap any player avatar above to invite directly
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            {!showAllSportsInFeed && filters.sport !== 'All' && (
              <button
                type="button"
                onClick={() => setShowAllSportsInFeed(true)}
                className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                Show all sports
              </button>
            )}
            <span className="font-label text-label-md text-light-on-surface-variant">
              {filteredVenues.length} {filteredVenues.length === 1 ? 'venue' : 'venues'} matching your skill
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          {filteredVenues.map((venue) => (
            <article
              key={venue.id}
              className="w-full p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg hover:border-light-primary transition-colors duration-150"
            >
              <div className="w-full sm:w-36 h-36 rounded-md overflow-hidden shrink-0 bg-light-surface-container">
                {failedImages[venue.id] ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-light-primary-tint text-light-on-primary-tint p-2 text-center">
                    <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                      {getSportIconName(venue.sports[0])}
                    </span>
                    <span className="font-label text-label-sm mt-1">{venue.sports[0]}</span>
                  </div>
                ) : (
                  <img
                    src={venue.imageUrl}
                    alt={venue.name}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(venue.id)}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="flex-1 w-full flex flex-col gap-gutter-sm">
                <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {venue.name}
                  </h2>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
                    {venue.status}
                  </span>
                </header>

                {/* 5-star rating */}
                <div className="flex items-center gap-1" aria-label={`${venue.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <span
                      key={starIdx}
                      className="material-symbols-outlined material-symbols-filled text-title-md text-star-gold"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                  <span className="font-mono text-mono-md text-light-on-surface-variant ml-1 tabular-nums">
                    {venue.rating.toFixed(1)}
                  </span>
                  <span className="font-body text-label-md text-light-outline ml-2">
                    · {venue.surfaceType}
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {venue.address}, {venue.city} • {venue.skillSummary}
                </p>

                <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                  <div className="flex items-center gap-gutter-lg">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      {venue.distanceKm.toFixed(1)} km
                    </span>
                    <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                      Rent: {venue.rentMinGel}–{venue.rentMaxGel} ₾
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectVenueToBook(venue)}
                    className="px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book &amp; Match
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};
