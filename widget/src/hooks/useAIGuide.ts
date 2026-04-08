import { useState, useEffect, useCallback } from 'react';
import type { ChatMessage, TripRecommendation } from '../types';

export interface AIGuideState {
  messages: ChatMessage[];
  recommendations: TripRecommendation[];
  loading: boolean;
  sendMessage: (content: string) => Promise<void>;
}

export function useAIGuide(): AIGuideState {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [recommendations, setRecommendations] = useState<TripRecommendation[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch recommendations once on mount — they are ready before the user opens the panel
  useEffect(() => {
    fetch('/api/recommendations')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ recommendations: TripRecommendation[] }>;
      })
      .then(data => setRecommendations(data.recommendations))
      .catch(() => {
        // Graceful degradation — no cards shown if fetch fails
      });
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    const history = messages.map(m => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content, history }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json() as { response: string };
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      const errMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: "Sorry, I couldn't reach your travel guide right now. Please try again.",
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }, [messages]);

  return { messages, recommendations, loading, sendMessage };
}
