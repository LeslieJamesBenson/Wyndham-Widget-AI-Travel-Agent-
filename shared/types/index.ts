export enum VIPTier {
  Standard = 'Standard',
  Bronze = 'Bronze',
  Silver = 'Silver',
  Gold = 'Gold',
  Platinum = 'Platinum',
  Presidential = 'Presidential',
}

export interface OwnerPoints {
  annualAllocation: number;
  available: number;
  deposited: number;
  depositedExpiry: string;
  rollover: number;
  useYear: number;
}

export interface OwnerPreferences {
  familySize: number;
  typicalTravelSeason: string[];
  favoriteDestinationTypes: string[];
  savedResorts: string[];
}

export interface BookingHistory {
  id: string;
  resort: string;
  checkIn: string;
  checkOut: string;
  pointsUsed: number;
  unitType: string;
}

export interface Owner {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  vipTier: VIPTier;
  homeResort: string;
  points: OwnerPoints;
  reservationTransactionsRemaining: number;
  bookingHistory: BookingHistory[];
  preferences: OwnerPreferences;
  wyndhamRewardsBalance: number;
  maintenanceFeeCurrent: boolean;
}

export interface TripRecommendation {
  id: string;
  resort: string;
  pointsCost: number;
  checkIn: string;
  checkOut: string;
  unitType: string;
  description?: string;
  bookingUrl?: string;
}

export type ChatRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
}

export interface PointsAlert {
  amount: number;
  expiryDate: string;
  daysRemaining: number;
}
