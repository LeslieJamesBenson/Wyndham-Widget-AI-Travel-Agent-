import { useState, useRef, useEffect } from 'react';
import type { ChatMessage, TripRecommendation } from '../types';
import { TripCard } from './TripCard';

// Inject keyframe animations once at module load
function injectStyles() {
  if (document.getElementById('wyndham-widget-styles')) return;
  const s = document.createElement('style');
  s.id = 'wyndham-widget-styles';
  s.textContent = `
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes dotPulse {
      0%, 100% { opacity: 0.3; transform: scale(0.8); }
      50%       { opacity: 1;   transform: scale(1.1); }
    }
  `;
  document.head.appendChild(s);
}
injectStyles();

interface ChatPanelProps {
  messages: ChatMessage[];
  recommendations: TripRecommendation[];
  loading: boolean;
  onSend: (content: string) => Promise<void>;
  onClose: () => void;
  savedIds: string[];
  onSave: (id: string) => void;
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div style={{ alignSelf: isUser ? 'flex-end' : 'flex-start', maxWidth: '82%' }}>
      <div
        style={{
          background: isUser ? '#002855' : '#f0f2f5',
          color: isUser ? '#fff' : '#2c2c2c',
          padding: '10px 14px',
          borderRadius: isUser ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
          fontSize: 14,
          lineHeight: 1.5,
          whiteSpace: 'pre-wrap',
        }}
      >
        {message.content}
      </div>
    </div>
  );
}

function LoadingDots() {
  return (
    <div style={{ display: 'flex', gap: 5, padding: '8px 12px', alignSelf: 'flex-start' }}>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#c8a84b',
            display: 'inline-block',
            animation: `dotPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function WelcomeMessage({ ownerName }: { ownerName?: string }) {
  return (
    <div
      style={{
        alignSelf: 'flex-start',
        maxWidth: '90%',
        background: '#f0f2f5',
        borderRadius: '12px 12px 12px 2px',
        padding: '10px 14px',
        fontSize: 14,
        lineHeight: 1.5,
        color: '#2c2c2c',
      }}
    >
      Hi{ownerName ? ` ${ownerName}` : ''}! I'm your personal Travel Guide. Ask me about trip ideas,
      points planning, or resort options — or explore the suggestions below.
    </div>
  );
}

export function ChatPanel({ messages, recommendations, loading, onSend, onClose, savedIds, onSave }: ChatPanelProps) {
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed || loading) return;
    setInputValue('');
    await onSend(trimmed);
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 72,
        right: 0,
        width: 380,
        maxHeight: 560,
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        borderRadius: 12,
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
        overflow: 'hidden',
        animation: 'slideUp 0.2s ease-out',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#002855',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ color: '#c8a84b', fontWeight: 700, fontSize: 15 }}>Your Travel Guide</div>
          <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12 }}>Powered by AI · Club Wyndham</div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close panel"
          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 20, lineHeight: 1, padding: '2px 4px' }}
        >
          ✕
        </button>
      </div>

      {/* Message thread */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <WelcomeMessage />

        {messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {loading && <LoadingDots />}

        {recommendations.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
            <div style={{ fontSize: 12, color: '#888', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Suggested Trips
            </div>
            {recommendations.map(rec => (
              <TripCard
                key={rec.id}
                recommendation={rec}
                isSaved={savedIds.includes(rec.id)}
                onSave={onSave}
              />
            ))}
          </div>
        )}
      </div>

      {/* Input bar */}
      <div
        style={{
          borderTop: '1px solid #e8e8e8',
          padding: '10px 12px',
          display: 'flex',
          gap: 8,
          flexShrink: 0,
          background: '#fff',
        }}
      >
        <input
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void handleSend(); } }}
          placeholder="Ask about trips, points, or resorts…"
          disabled={loading}
          style={{
            flex: 1,
            border: '1px solid #d0d0d0',
            borderRadius: 6,
            padding: '8px 12px',
            fontSize: 13,
            outline: 'none',
            background: loading ? '#f5f5f5' : '#fff',
          }}
        />
        <button
          onClick={() => void handleSend()}
          disabled={loading || !inputValue.trim()}
          style={{
            background: loading || !inputValue.trim() ? '#a0b4c8' : '#002855',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            padding: '8px 14px',
            fontSize: 13,
            cursor: loading || !inputValue.trim() ? 'default' : 'pointer',
            fontWeight: 600,
            transition: 'background 0.15s',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
