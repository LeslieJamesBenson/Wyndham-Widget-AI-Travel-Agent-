import type { PointsAlert as PointsAlertType } from '../types';

interface PointsAlertProps {
  alert: PointsAlertType;
  onOpen: () => void;
  onDismiss: () => void;
}

const bannerStyle: React.CSSProperties = {
  background: '#fff8e7',
  borderLeft: '4px solid #c8a84b',
  padding: '10px 14px',
  marginBottom: 8,
  borderRadius: 6,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  fontSize: 13,
  color: '#2c2c2c',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  maxWidth: 340,
};

export function PointsAlert({ alert, onOpen, onDismiss }: PointsAlertProps) {
  const expiryFormatted = new Date(alert.expiryDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div style={bannerStyle} role="alert">
      <div style={{ lineHeight: 1.4 }}>
        <strong>⚠ {alert.amount.toLocaleString()} deposited points</strong> expire on {expiryFormatted} —{' '}
        <strong>{alert.daysRemaining} days</strong> remaining.
      </div>
      <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
        <button
          onClick={onOpen}
          style={{
            background: '#002855',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '5px 10px',
            fontSize: 12,
            cursor: 'pointer',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}
        >
          View Trip Options
        </button>
        <button
          onClick={onDismiss}
          aria-label="Dismiss alert"
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#888', padding: '2px 4px' }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
