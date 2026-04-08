import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Try the portal embed mount point first; fall back to the standalone dev root
const container =
  document.getElementById('travel-guide-widget') ??
  document.getElementById('root');
if (!container) throw new Error('Widget mount point not found');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
