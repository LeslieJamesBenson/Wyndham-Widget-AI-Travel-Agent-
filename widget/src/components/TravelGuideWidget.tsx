import { useState, useCallback } from 'react';
import { useOwner } from '../context/OwnerContext';
import { useAIGuide } from '../hooks/useAIGuide';
import { ChatPanel } from './ChatPanel';
import { PointsAlert } from './PointsAlert';

export function TravelGuideWidget() {
  const { owner, alert } = useOwner();
  const [isOpen, setIsOpen] = useState(false);
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('wyndham-wishlist') ?? '[]') as string[];
    } catch {
      return [];
    }
  });

  const { messages, recommendations, loading, sendMessage } = useAIGuide();

  const handleSave = useCallback((id: string) => {
    setWishlist(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      localStorage.setItem('wyndham-wishlist', JSON.stringify(next));
      return next;
    });
  }, []);

  const showBadge = alert !== null && !alertDismissed;

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999 }}>
      {/* Expiry alert banner — shown above the button when panel is closed */}
      {showBadge && !isOpen && (
        <PointsAlert
          alert={alert}
          onOpen={() => setIsOpen(true)}
          onDismiss={() => setAlertDismissed(true)}
        />
      )}

      {/* Chat panel */}
      {isOpen && (
        <ChatPanel
          messages={messages}
          recommendations={recommendations}
          loading={loading}
          onSend={sendMessage}
          onClose={() => setIsOpen(false)}
          savedIds={wishlist}
          onSave={handleSave}
        />
      )}

      {/* Floating trigger button */}
      <button
        onClick={() => setIsOpen(prev => !prev)}
        aria-label={isOpen ? 'Close Travel Guide' : 'Open Travel Guide'}
        style={{
          display: 'block',
          marginLeft: 'auto',
          background: '#002855',
          color: '#fff',
          border: 'none',
          borderRadius: '50%',
          width: 56,
          height: 56,
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(0,0,0,0.22)',
          fontSize: 24,
          position: 'relative',
          transition: 'background 0.15s, transform 0.15s',
        }}
      >
        {isOpen ? '✕' : '✈'}
        {/* Alert badge */}
        {showBadge && !isOpen && (
          <span
            aria-label="1 unread alert"
            style={{
              position: 'absolute',
              top: 2,
              right: 2,
              width: 14,
              height: 14,
              background: '#c8a84b',
              border: '2px solid #fff',
              borderRadius: '50%',
              display: 'block',
            }}
          />
        )}
      </button>

      {/* Owner greeting caption below button, shown when panel is closed */}
      {!isOpen && owner && (
        <div style={{ textAlign: 'center', marginTop: 4, fontSize: 11, color: '#555', fontWeight: 600 }}>
          {owner.firstName}'s Guide
        </div>
      )}
    </div>
  );
}
