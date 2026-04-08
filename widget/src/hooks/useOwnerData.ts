import { useState, useEffect } from 'react';
import type { Owner, PointsAlert } from '../types';

export interface OwnerDataState {
  owner: Owner | null;
  alert: PointsAlert | null;
  loading: boolean;
  error: string | null;
}

export function useOwnerData(ownerId: string): OwnerDataState {
  const [owner, setOwner] = useState<Owner | null>(null);
  const [alert, setAlert] = useState<PointsAlert | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`/api/owner/${ownerId}`, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ owner: Owner; alert: PointsAlert | null }>;
      })
      .then(data => {
        setOwner(data.owner);
        setAlert(data.alert);
      })
      .catch(err => {
        if ((err as Error).name === 'AbortError') return;
        setError((err as Error).message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [ownerId]);

  return { owner, alert, loading, error };
}
