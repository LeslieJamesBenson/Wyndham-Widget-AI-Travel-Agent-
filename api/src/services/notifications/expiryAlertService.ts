import { Owner, PointsAlert } from '../../types/index';

const ALERT_THRESHOLDS_DAYS = [60, 30, 14];

export function getExpiryAlert(owner: Owner): PointsAlert | null {
  const { deposited, depositedExpiry } = owner.points;
  if (!deposited || !depositedExpiry) return null;

  const today = new Date();
  const expiry = new Date(depositedExpiry);
  const daysRemaining = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (daysRemaining <= 0) return null; // already expired

  const shouldAlert = ALERT_THRESHOLDS_DAYS.some(threshold => daysRemaining <= threshold);
  if (!shouldAlert) return null;

  return {
    amount: deposited,
    expiryDate: depositedExpiry,
    daysRemaining,
  };
}
