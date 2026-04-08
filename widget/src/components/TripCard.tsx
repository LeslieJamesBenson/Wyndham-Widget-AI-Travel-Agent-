import type { TripRecommendation } from '../types';

interface TripCardProps {
  recommendation: TripRecommendation;
  isSaved: boolean;
  onSave: (id: string) => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function TripCard({ recommendation, isSaved, onSave }: TripCardProps) {
  const bookingHref =
    recommendation.bookingUrl ??
    `https://www.clubwyndham.com/search?resort=${encodeURIComponent(recommendation.resort)}`;

  const saveButtonStyle: React.CSSProperties = isSaved
    ? { background: '#c8a84b', color: '#002855', border: '1px solid #c8a84b', padding: '5px 10px', borderRadius: 4, fontSize: 12, cursor: 'pointer', fontWeight: 600 }
    : { background: 'transparent', color: '#c8a84b', border: '1px solid #c8a84b', padding: '5px 10px', borderRadius: 4, fontSize: 12, cursor: 'pointer' };

  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: 8, padding: '12px 14px', background: '#fafafa' }}>
      <div style={{ fontWeight: 700, color: '#002855', marginBottom: 3, fontSize: 14 }}>
        {recommendation.resort}
      </div>
      <div style={{ fontSize: 12, color: '#666', marginBottom: 6 }}>
        {recommendation.unitType} &middot; {formatDate(recommendation.checkIn)} – {formatDate(recommendation.checkOut)}
      </div>
      {recommendation.description && (
        <div style={{ fontSize: 12, color: '#555', marginBottom: 8, fontStyle: 'italic', lineHeight: 1.4 }}>
          {recommendation.description}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontWeight: 700, color: '#c8a84b', fontSize: 14 }}>
          {recommendation.pointsCost.toLocaleString()} pts
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => onSave(recommendation.id)} style={saveButtonStyle}>
            {isSaved ? '✓ Saved' : 'Save for Later'}
          </button>
          <a
            href={bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 12,
              background: '#002855',
              color: '#fff',
              padding: '5px 12px',
              borderRadius: 4,
              textDecoration: 'none',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
}
