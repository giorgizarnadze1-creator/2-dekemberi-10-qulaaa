import React, { useMemo, useState } from 'react';
import { ALL_19_SPORTS, CITIES, VENUES } from '../data/matchmateData';
import { AppView, CityName, FilterState, UserProfile, Venue } from '../types/matchmate';

interface CategoryFilterViewProps {
  filters: FilterState;
  onUpdateFilters: (patch: Partial<FilterState>) => void;
  onNavigate: (view: AppView) => void;
  onSelectVenueToBook: (venue: Venue) => void;
  user: UserProfile | null;
}

export const CategoryFilterView: React.FC<CategoryFilterViewProps> = ({
  filters,
  onUpdateFilters,
  onNavigate,
  onSelectVenueToBook,
  user,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredVenues = useMemo(() => {
    const query = filters.locationQuery.trim().toLowerCase().replace(/^near\s+/i, '');
    return VENUES.filter((venue) => {
      const sportMatch =
        filters.sport === 'All' || venue.sports.includes(filters.sport);
      const distanceMatch = venue.distanceKm <= filters.maxDistanceKm;
      const locationMatch =
        !query ||
        venue.city.toLowerCase().includes(query) ||
        venue.neighborhood.toLowerCase().includes(query) ||
        venue.address.toLowerCase().includes(query) ||
        venue.name.toLowerCase().includes(query);

      return sportMatch && distanceMatch && locationMatch;
    }).sort((a, b) => a.distanceKm - b.distanceKm);
  }, [filters.sport, filters.maxDistanceKm, filters.locationQuery]);

  // If locationQuery is strict and returns 0, let user expand distance or clear location easily
  const displayCityLabel = filters.locationQuery.trim() || `Near ${filters.city}`;

  return (
    <div className="min-h-screen flex flex-col bg-light-background pb-20 md:pb-0">
      {/* Top Filter Bar */}
      <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-lg">
          {/* Left: Categories Button + MatchMate Link */}
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                menu
              </span>
              <span>Categories</span>
              <span
                className={`material-symbols-outlined text-title-md text-light-on-surface-variant transition-transform duration-150 ${
                  sidebarOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="hidden sm:flex items-center gap-gutter-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="font-headline text-title-md text-light-on-surface hover:text-light-primary transition-colors">
                MatchMate
              </span>
            </button>
          </div>

          {/* Center: Location Search Pill + Distance Slider */}
          <div className="flex-1 max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
            <div className="flex-1 flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant focus-within:border-light-secondary">
              <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                location_on
              </span>
              <input
                type="text"
                value={filters.locationQuery}
                onChange={(e) => onUpdateFilters({ locationQuery: e.target.value })}
                placeholder="Near Chavchavadze, Batumi, Kutaisi..."
                aria-label="Location search"
                className="w-full bg-transparent border-none p-0 font-body text-body-md text-light-on-surface focus:ring-0 focus:outline-none"
              />
              {filters.locationQuery && (
                <button
                  type="button"
                  aria-label="Clear location search"
                  onClick={() => onUpdateFilters({ locationQuery: '' })}
                  className="text-light-outline hover:text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant min-w-[205px]">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                radar
              </span>
              <input
                type="range"
                min={1}
                max={25}
                value={filters.maxDistanceKm}
                onChange={(e) =>
                  onUpdateFilters({ maxDistanceKm: Number(e.target.value) })
                }
                aria-label="Maximum distance in kilometers"
                className="w-24 accent-light-primary cursor-pointer"
              />
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                Max: {filters.maxDistanceKm} km
              </span>
            </div>
          </div>

          {/* Right: Log In / Profile Button */}
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>{user ? user.fullName.split(' ')[0] : 'Log In'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace: Expanded Categories Dropdown + Vertical Results Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-lg py-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Expanded Categories Dropdown Menu (19 Sports) */}
          {sidebarOpen && (
            <aside className="lg:col-span-4 rounded-xl bg-light-surface border border-light-outline-variant shadow-md overflow-hidden">
              <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
                <h2 className="font-headline text-title-md text-light-on-surface">
                  All 19 Sports
                </h2>
                <button
                  type="button"
                  onClick={() => onUpdateFilters({ sport: 'All' })}
                  className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                >
                  {filters.sport === 'All' ? 'Showing all' : 'Show all'}
                </button>
              </div>
              <ul className="divide-y divide-light-surface-container max-h-[640px] overflow-y-auto">
                {ALL_19_SPORTS.map((sport) => {
                  const isActive = filters.sport === sport;
                  return (
                    <li key={sport}>
                      <button
                        type="button"
                        onClick={() => onUpdateFilters({ sport })}
                        className={`w-full text-left px-gutter-lg py-2.5 flex items-center justify-between cursor-pointer transition-colors duration-150 ${
                          isActive
                            ? 'font-label text-label-lg bg-light-primary-tint text-light-on-primary-tint'
                            : 'font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span>{sport}</span>
                        <span
                          className={`material-symbols-outlined text-title-md ${
                            isActive ? 'text-light-primary' : 'text-light-outline'
                          }`}
                          aria-hidden="true"
                        >
                          {isActive ? 'check_circle' : 'chevron_right'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>
          )}

          {/* Right: Vertical Results Container */}
          <section
            className={`${sidebarOpen ? 'lg:col-span-8' : 'lg:col-span-12'} flex flex-col gap-gutter-md`}
            aria-label="Filtered sports results"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-xs border-b border-light-outline-variant">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                <span>{filters.sport === 'All' ? 'All Sports' : filters.sport}</span>{' '}
                <span className="text-light-on-surface-variant font-normal">
                  {displayCityLabel.toLowerCase().startsWith('near')
                    ? displayCityLabel
                    : `near ${displayCityLabel}`}
                </span>
              </h1>

              <div className="flex items-center gap-gutter-md">
                <div className="flex items-center gap-1">
                  {CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() =>
                        onUpdateFilters({
                          city: city as CityName,
                          locationQuery:
                            city === 'Tbilisi' ? 'Near Chavchavadze' : `Near ${city}`,
                        })
                      }
                      className={`px-2.5 py-1 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                        filters.locationQuery.toLowerCase().includes(city.toLowerCase()) ||
                        (city === 'Tbilisi' &&
                          filters.locationQuery.toLowerCase().includes('chavchavadze'))
                          ? 'bg-light-primary-tint text-light-on-primary-tint'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('feed')}
                  className="font-label text-label-lg text-light-secondary hover:underline cursor-pointer whitespace-nowrap"
                >
                  View Feed Layout
                </button>
              </div>
            </div>

            {filteredVenues.length === 0 ? (
              <div className="p-gutter-xl rounded-lg bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-gutter-md">
                <span className="material-symbols-outlined text-4xl text-light-outline" aria-hidden="true">
                  location_searching
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    No courts within {filters.maxDistanceKm} km for this filter
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Try expanding your kilometer radius or clearing the neighborhood query to view courts across Georgia.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onUpdateFilters({ maxDistanceKm: 15, locationQuery: '' })}
                    className="px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    Expand to 15 km
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFilters({
                        sport: 'Padel',
                        locationQuery: 'Near Chavchavadze',
                        maxDistanceKm: 5,
                      })
                    }
                    className="px-gutter-lg py-2 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                {filteredVenues.map((venue) => (
                  <article
                    key={venue.id}
                    className="p-gutter-lg rounded-lg bg-light-surface border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md hover:border-light-primary transition-colors duration-150"
                  >
                    <div className="flex items-start sm:items-center gap-gutter-md">
                      <div className="w-20 h-20 rounded-md overflow-hidden shrink-0 bg-light-surface-container border border-light-outline-variant">
                        <img
                          src={venue.imageUrl}
                          alt={venue.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex flex-wrap items-center gap-gutter-sm">
                          <h3 className="font-headline text-title-lg text-light-on-surface">
                            {venue.name}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md">
                            {venue.status}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {venue.address} • {venue.skillSummary}
                        </p>
                        <p className="font-body text-label-md text-light-outline">
                          {venue.sports.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-gutter-lg shrink-0">
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {venue.distanceKm.toFixed(1)} km
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectVenueToBook(venue)}
                        className="px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Match
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};
