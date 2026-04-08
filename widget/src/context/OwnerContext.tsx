import { createContext, useContext, type ReactNode } from 'react';
import type { Owner, PointsAlert } from '../types';
import { useOwnerData, type OwnerDataState } from '../hooks/useOwnerData';

export interface OwnerContextValue {
  owner: Owner | null;
  alert: PointsAlert | null;
  loading: boolean;
  error: string | null;
}

const OwnerContext = createContext<OwnerDataState>({
  owner: null,
  alert: null,
  loading: false,
  error: null,
});

export function OwnerProvider({ children }: { children: ReactNode }) {
  // Phase 4 / production: derive ownerId from session token
  const value = useOwnerData('owner-martinez-001');
  return <OwnerContext.Provider value={value}>{children}</OwnerContext.Provider>;
}

export const useOwner = () => useContext(OwnerContext);
