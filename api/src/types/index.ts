// Re-export all shared types for use within the API package
export * from '../../../shared/types/index';

// Extend Express Request to carry the verified owner ID set by authMiddleware
declare global {
  namespace Express {
    interface Request {
      ownerId?: string;
    }
  }
}
