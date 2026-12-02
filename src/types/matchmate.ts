export type AppView = 'landing' | 'filter' | 'feed' | 'mobile' | 'auth';

export type CityName = 'Tbilisi' | 'Kutaisi' | 'Batumi';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Professional';

export type MatchFormat =
  | '1v1 Competitive Match'
  | 'Doubles Partner'
  | 'Casual Rally'
  | 'Training & Drills';

export interface Player {
  id: string;
  name: string;
  city: CityName;
  neighborhood: string;
  sport: string;
  secondarySport?: string;
  skill: SkillLevel;
  distanceKm: number;
  distanceLabel: string;
  avatarUrl: string;
  ringVariant: 'primary' | 'secondary';
  availability: string;
  format: MatchFormat;
  bio: string;
  matchesPlayed: number;
  preferredVenueId: string;
}

export interface Venue {
  id: string;
  name: string;
  city: CityName;
  neighborhood: string;
  address: string;
  sports: string[];
  status: 'Open' | 'Evening Slots' | 'Limited';
  rating: number;
  distanceKm: number;
  rentMinGel: number;
  rentMaxGel: number;
  activePartnersCount: number;
  skillSummary: string;
  description: string;
  imageUrl: string;
  surfaceType: string;
  slots: string[];
}

export interface FilterState {
  sport: string;
  city: CityName;
  court: string;
  skill: SkillLevel | 'All';
  format: MatchFormat;
  locationQuery: string;
  maxDistanceKm: number;
}

export interface UserProfile {
  fullName: string;
  email: string;
  city: CityName;
  primarySport: string;
  skill: SkillLevel;
  createdAt: string;
}

export interface MatchBooking {
  id: string;
  venueId: string;
  venueName: string;
  venueAddress: string;
  sport: string;
  dateLabel: string;
  timeSlot: string;
  partnerId?: string;
  partnerName?: string;
  totalPriceGel: number;
  splitPriceGel: number;
  status: 'Confirmed' | 'Pending Partner';
}

export interface PartnerInvite {
  id: string;
  playerId: string;
  playerName: string;
  sport: string;
  venueName: string;
  proposedTime: string;
  message: string;
  sentAt: string;
}
