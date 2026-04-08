import { Owner, VIPTier } from '../../types/index';

// Mirror of test-site/mock-data.js for use in the Node.js API (dev mode)
const MOCK_OWNER: Owner = {
  id: 'owner-martinez-001',
  firstName: 'Sandra',
  lastName: 'Martinez',
  email: 'sandra.martinez@email.com',
  vipTier: VIPTier.Gold,
  homeResort: 'Club Wyndham Bonnet Creek',
  points: {
    annualAllocation: 520000,
    available: 520000,
    deposited: 40000,
    depositedExpiry: '2026-04-20', // within 14-day threshold for dev/testing — revert for production
    rollover: 0,
    useYear: 2026,
  },
  reservationTransactionsRemaining: 8,
  bookingHistory: [
    {
      id: 'res-001',
      resort: 'Club Wyndham Smoky Mountains',
      checkIn: '2025-07-12',
      checkOut: '2025-07-19',
      pointsUsed: 112000,
      unitType: '2BR Deluxe',
    },
    {
      id: 'res-002',
      resort: 'WorldMark Seaside',
      checkIn: '2024-12-26',
      checkOut: '2024-12-31',
      pointsUsed: 52000,
      unitType: '1BR Standard',
    },
  ],
  preferences: {
    familySize: 4,
    typicalTravelSeason: ['summer', 'winter'],
    favoriteDestinationTypes: ['beach', 'theme-park'],
    savedResorts: ['Club Wyndham Clearwater', 'Club Wyndham Steamboat Springs'],
  },
  wyndhamRewardsBalance: 18400,
  maintenanceFeeCurrent: true,
};

export async function getOwnerById(id: string): Promise<Owner | null> {
  if (process.env.NODE_ENV === 'development') {
    return MOCK_OWNER;
  }

  const baseUrl = process.env.WYNDHAM_API_BASE_URL;
  const apiKey = process.env.WYNDHAM_API_KEY;
  if (!baseUrl || !apiKey) {
    throw new Error('WYNDHAM_API_BASE_URL and WYNDHAM_API_KEY must be set in production');
  }

  const res = await fetch(`${baseUrl}/owners/${id}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) return null;

  const raw = await res.json();
  return normalizeOwner(raw);
}

function normalizeOwner(raw: Record<string, any>): Owner {
  return {
    id: raw.id,
    firstName: raw.firstName,
    lastName: raw.lastName,
    email: raw.email,
    vipTier: raw.vipTier as VIPTier,
    homeResort: raw.homeResort,
    points: {
      annualAllocation: raw.points.annualAllocation,
      available: raw.points.available,
      deposited: raw.points.deposited,
      depositedExpiry: raw.points.depositedExpiry,
      rollover: raw.points.rollover,
      useYear: raw.points.useYear,
    },
    reservationTransactionsRemaining: raw.reservationTransactionsRemaining,
    bookingHistory: (raw.bookingHistory ?? []).map((b: Record<string, any>) => ({
      id: b.id,
      resort: b.resort,
      checkIn: b.checkIn,
      checkOut: b.checkOut,
      pointsUsed: b.pointsUsed,
      unitType: b.unitType,
    })),
    preferences: {
      familySize: raw.preferences.familySize,
      typicalTravelSeason: raw.preferences.typicalTravelSeason,
      favoriteDestinationTypes: raw.preferences.favoriteDestinationTypes,
      savedResorts: raw.preferences.savedResorts,
    },
    wyndhamRewardsBalance: raw.wyndhamRewardsBalance,
    maintenanceFeeCurrent: raw.maintenanceFeeCurrent,
  };
}
