import React, { useMemo, useState } from 'react';
import { PLAYERS, VENUES } from '../data/matchmateData';
import { MatchBooking, PartnerInvite, Player, Venue } from '../types/matchmate';
import { PlayerAvatar } from './PlayerAvatar';

interface BookingModalProps {
  venue: Venue | null;
  player: Player | null;
  activeSport: string;
  onClose: () => void;
  onConfirmBooking: (booking: MatchBooking) => void;
  onSendInvite: (invite: PartnerInvite) => void;
}

const DATE_OPTIONS = ['Today', 'Tomorrow', 'This Saturday'];

export const BookingModal: React.FC<BookingModalProps> = ({
  venue,
  player,
  activeSport,
  onClose,
  onConfirmBooking,
  onSendInvite,
}) => {
  const [selectedDate, setSelectedDate] = useState(DATE_OPTIONS[0]);
  const [selectedSlot, setSelectedSlot] = useState(venue?.slots[0] || '18:30');
  const [selectedSport, setSelectedSport] = useState(
    venue
      ? activeSport !== 'All' && venue.sports.includes(activeSport)
        ? activeSport
        : venue.sports[0]
      : player?.sport || 'Padel'
  );
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('open');
  const [inviteVenueId, setInviteVenueId] = useState<string>(
    player?.preferredVenueId || VENUES[0].id
  );
  const [inviteTime, setInviteTime] = useState('18:30');
  const [inviteNote, setInviteNote] = useState('');

  const compatiblePartners = useMemo(() => {
    if (!venue) return [];
    const cityMatches = PLAYERS.filter((p) => p.city === venue.city);
    return cityMatches.length > 0 ? cityMatches : PLAYERS.slice(0, 3);
  }, [venue]);

  if (!venue && !player) return null;

  if (venue) {
    const basePrice = Math.round((venue.rentMinGel + venue.rentMaxGel) / 2);
    const splitPrice = Math.round(basePrice / 2);
    const chosenPartner = compatiblePartners.find((p) => p.id === selectedPartnerId);

    return (
      <div
        className="fixed inset-0 z-50 bg-light-on-background/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-gutter-md"
        onClick={onClose}
      >
        <div
          className="w-full max-w-lg bg-light-surface rounded-t-xl sm:rounded-xl border border-light-outline-variant shadow-xl p-gutter-lg max-h-[90vh] overflow-y-auto flex flex-col gap-gutter-md"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-md text-light-primary">
                Book Court &amp; Match
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {venue.name}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {venue.address}, {venue.city} · {venue.surfaceType}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking dialog"
              className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Sport Picker */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Sport
            </span>
            <div className="flex flex-wrap gap-1.5">
              {venue.sports.map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => setSelectedSport(sport)}
                  className={`px-3 py-1.5 rounded-full font-label text-label-md border cursor-pointer transition-colors ${
                    selectedSport === sport
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>

          {/* Date Picker */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Day
            </span>
            <div className="grid grid-cols-3 gap-2">
              {DATE_OPTIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={`px-3 py-2 rounded-md font-label text-label-md border cursor-pointer transition-colors ${
                    selectedDate === d
                      ? 'bg-light-secondary-tint text-light-on-secondary-tint border-light-secondary'
                      : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Picker */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Available Time Slots
            </span>
            <div className="flex flex-wrap gap-2">
              {venue.slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`px-3.5 py-2 rounded-md font-mono text-mono-md border cursor-pointer transition-colors tabular-nums ${
                    selectedSlot === slot
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Partner Selection */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Choose Partner
            </span>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setSelectedPartnerId('open')}
                className={`p-3 rounded-lg border text-left flex items-center justify-between cursor-pointer transition-colors ${
                  selectedPartnerId === 'open'
                    ? 'bg-light-primary-tint border-light-primary text-light-on-primary-tint'
                    : 'bg-light-surface border-light-outline-variant text-light-on-surface'
                }`}
              >
                <div>
                  <div className="font-label text-label-md">Open Match Slot (50/50 Split)</div>
                  <div className="font-body text-label-md opacity-80">
                    Notify nearby skill-matched players in {venue.city}
                  </div>
                </div>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {selectedPartnerId === 'open' ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </button>

              {compatiblePartners.slice(0, 2).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPartnerId(p.id)}
                  className={`p-3 rounded-lg border text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    selectedPartnerId === p.id
                      ? 'bg-light-primary-tint border-light-primary text-light-on-primary-tint'
                      : 'bg-light-surface border-light-outline-variant text-light-on-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <PlayerAvatar player={p} sizeClass="w-10 h-10" showRing={false} />
                    <div>
                      <div className="font-label text-label-md">
                        {p.name} ({p.skill})
                      </div>
                      <div className="font-body text-label-md opacity-80">
                        {p.distanceLabel} away · {p.availability}
                      </div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {selectedPartnerId === p.id ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Summary & Confirm */}
          <div className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
            <div>
              <div className="font-label text-label-md text-light-on-surface-variant">
                Court Rent Split (50/50)
              </div>
              <div className="font-mono text-title-lg text-light-secondary tabular-nums">
                {splitPrice} ₾{' '}
                <span className="text-label-md text-light-outline font-body">
                  / player ({basePrice} ₾ total)
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onConfirmBooking({
                  id: `bk_${Date.now()}`,
                  venueId: venue.id,
                  venueName: venue.name,
                  venueAddress: venue.address,
                  sport: selectedSport,
                  dateLabel: selectedDate,
                  timeSlot: selectedSlot,
                  partnerId: chosenPartner?.id,
                  partnerName: chosenPartner?.name,
                  totalPriceGel: basePrice,
                  splitPriceGel: splitPrice,
                  status: chosenPartner ? 'Confirmed' : 'Pending Partner',
                })
              }
              className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Confirm Match
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Player Profile & Direct Match Invite Modal
  if (player) {
    const selectedVenueObj =
      VENUES.find((v) => v.id === inviteVenueId) || VENUES[0];

    return (
      <div
        className="fixed inset-0 z-50 bg-light-on-background/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-gutter-md"
        onClick={onClose}
      >
        <div
          className="w-full max-w-md bg-light-surface rounded-t-xl sm:rounded-xl border border-light-outline-variant shadow-xl p-gutter-lg flex flex-col gap-gutter-md"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <PlayerAvatar player={player} sizeClass="w-16 h-16" showRing />
              <div>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  {player.name}
                </h2>
                <p className="font-label text-label-md text-light-primary">
                  {player.sport}
                  {player.secondarySport ? ` · ${player.secondarySport}` : ''} ·{' '}
                  {player.skill}
                </p>
                <p className="font-mono text-label-md text-light-outline tabular-nums">
                  {player.distanceLabel} away · {player.matchesPlayed} matches played
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close player card"
              className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant bg-light-surface-container-low p-3 rounded-lg border border-light-outline-variant">
            {player.bio}
          </p>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Court
              </span>
              <select
                value={inviteVenueId}
                onChange={(e) => setInviteVenueId(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface"
              >
                {VENUES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Proposed Time
              </span>
              <select
                value={inviteTime}
                onChange={(e) => setInviteTime(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-light-surface border border-light-outline-variant font-mono text-mono-md text-light-on-surface"
              >
                <option value="17:30">17:30</option>
                <option value="18:30">18:30</option>
                <option value="19:30">19:30</option>
                <option value="20:30">20:30</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">
              Quick Message (optional)
            </span>
            <input
              type="text"
              value={inviteNote}
              onChange={(e) => setInviteNote(e.target.value)}
              placeholder={`Hey ${player.name.split(' ')[0]}, down for ${player.sport} today?`}
              className="w-full px-3 py-2 rounded-md bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-secondary"
            />
          </label>

          <button
            type="button"
            onClick={() =>
              onSendInvite({
                id: `inv_${Date.now()}`,
                playerId: player.id,
                playerName: player.name,
                sport: player.sport,
                venueName: selectedVenueObj.name,
                proposedTime: `Today at ${inviteTime}`,
                message:
                  inviteNote.trim() ||
                  `Up for a ${player.skill.toLowerCase()} ${player.sport} session at ${selectedVenueObj.name}?`,
                sentAt: 'Just now',
              })
            }
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Send Match Invite
          </button>
        </div>
      </div>
    );
  }

  return null;
};
