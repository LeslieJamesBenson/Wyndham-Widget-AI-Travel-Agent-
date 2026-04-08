import { Request, Response, NextFunction } from 'express';
import '../types/index'; // ensures Express Request augmentation is loaded

export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  if (process.env.NODE_ENV === 'development') {
    // Bypass auth in dev — use the mock owner ID so all routes work without a real session
    req.ownerId = 'owner-martinez-001';
    next();
    return;
  }

  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Unauthorized: missing session token' });
    return;
  }

  // TODO (Phase 2 / production): validate OAuth 2.0 token against Wyndham session service
  // and resolve the owner ID from the token claims.
  // For now, reject any non-dev request without a valid token stub.
  res.status(401).json({ error: 'Unauthorized: token validation not yet implemented' });
}
