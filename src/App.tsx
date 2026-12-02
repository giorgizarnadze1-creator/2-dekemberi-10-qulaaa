/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AuthProfileView } from './components/AuthProfileView';
import { BookingModal } from './components/BookingModal';
import { CategoryFilterView } from './components/CategoryFilterView';
import { LandingView } from './components/LandingView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MobileHomeView } from './components/MobileHomeView';
import { VenueFeedView } from './components/VenueFeedView';
import { PLAYERS, VENUES } from './data/matchmateData';
import {
  AppView,
  FilterState,
  MatchBooking,
  PartnerInvite,
  Player,
  UserProfile,
  Venue,
} from './types/matchmate';

const STORAGE_KEYS = {
  user: 'matchmate_user_v1',
  bookings: 'matchmate_bookings_v1',
  invites: 'matchmate_invites_v1',
};

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [filters, setFilters] = useState<FilterState>({
    sport: 'Padel',
    city: 'Tbilisi',
    court: 'Vake Park Padel Club',
    skill: 'Intermediate',
    format: '1v1 Competitive Match',
    locationQuery: 'Near Chavchavadze',
    maxDistanceKm: 5,
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.user);
      return saved ? (JSON.parse(saved) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const [bookings, setBookings] = useState<MatchBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.bookings);
      return saved ? (JSON.parse(saved) as MatchBooking[]) : [];
    } catch {
      return [];
    }
  });

  const [invites, setInvites] = useState<PartnerInvite[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.invites);
      return saved ? (JSON.parse(saved) as PartnerInvite[]) : [];
    } catch {
      return [];
    }
  });

  const [bookingVenue, setBookingVenue] = useState<Venue | null>(null);
  const [invitingPlayer, setInvitingPlayer] = useState<Player | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.invites, JSON.stringify(invites));
    } catch {
      // ignore storage errors
    }
  }, [invites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  };

  const handleUpdateFilters = (patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const matchingVenueCount = useMemo(() => {
    return VENUES.filter(
      (v) =>
        v.city === filters.city &&
        (filters.sport === 'All' || v.sports.includes(filters.sport))
    ).length;
  }, [filters.city, filters.sport]);

  const matchingPlayerCount = useMemo(() => {
    return PLAYERS.filter(
      (p) =>
        p.city === filters.city &&
        (filters.skill === 'All' || p.skill === filters.skill)
    ).length;
  }, [filters.city, filters.skill]);

  const handleRegisterOrLogin = (profile: UserProfile) => {
    setUser(profile);
    handleUpdateFilters({
      city: profile.city,
      sport: profile.primarySport,
      skill: profile.skill,
      locationQuery:
        profile.city === 'Tbilisi' ? 'Near Chavchavadze' : `Near ${profile.city}`,
    });
    showToast(`Welcome, ${profile.fullName}! Your ${profile.primarySport} matches are ready.`);
    handleNavigate('feed');
  };

  const handleConfirmBooking = (booking: MatchBooking) => {
    setBookings((prev) => [booking, ...prev]);
    setBookingVenue(null);
    showToast(
      `Confirmed ${booking.sport} at ${booking.venueName} (${booking.dateLabel}, ${booking.timeSlot}).`
    );
  };

  const handleSendInvite = (invite: PartnerInvite) => {
    setInvites((prev) => [invite, ...prev]);
    setInvitingPlayer(null);
    showToast(`Match invite sent to ${invite.playerName} for ${invite.proposedTime}.`);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    showToast('Match booking canceled.');
  };

  return (
    <>
      {view === 'landing' && (
        <LandingView
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onNavigate={handleNavigate}
          matchingVenueCount={matchingVenueCount}
          matchingPlayerCount={matchingPlayerCount}
          user={user}
        />
      )}

      {view === 'filter' && (
        <CategoryFilterView
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onNavigate={handleNavigate}
          onSelectVenueToBook={(v) => setBookingVenue(v)}
          user={user}
        />
      )}

      {view === 'feed' && (
        <VenueFeedView
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onNavigate={handleNavigate}
          onSelectVenueToBook={(v) => setBookingVenue(v)}
          onSelectPlayerToInvite={(p) => setInvitingPlayer(p)}
        />
      )}

      {view === 'mobile' && (
        <MobileHomeView
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onNavigate={handleNavigate}
          onSelectVenueToBook={(v) => setBookingVenue(v)}
          onSelectPlayerToInvite={(p) => setInvitingPlayer(p)}
        />
      )}

      {view === 'auth' && (
        <AuthProfileView
          user={user}
          bookings={bookings}
          invites={invites}
          defaultCity={filters.city}
          defaultSport={filters.sport}
          defaultSkill={filters.skill === 'All' ? 'Intermediate' : filters.skill}
          onRegisterOrLogin={handleRegisterOrLogin}
          onLogout={() => {
            setUser(null);
            showToast('Signed out.');
          }}
          onCancelBooking={handleCancelBooking}
          onNavigate={handleNavigate}
        />
      )}

      <MobileBottomNav currentView={view} onNavigate={handleNavigate} />

      <BookingModal
        venue={bookingVenue}
        player={invitingPlayer}
        activeSport={filters.sport}
        onClose={() => {
          setBookingVenue(null);
          setInvitingPlayer(null);
        }}
        onConfirmBooking={handleConfirmBooking}
        onSendInvite={handleSendInvite}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-3 rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-md shadow-lg flex items-center gap-gutter-sm max-w-[90vw]"
        >
          <span className="material-symbols-outlined text-title-md text-light-inverse-primary" aria-hidden="true">
            check_circle
          </span>
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
