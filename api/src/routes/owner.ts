import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { getOwnerById } from '../services/owner/ownerDataService';
import { getExpiryAlert } from '../services/notifications/expiryAlertService';

const router = Router();

router.get('/:id', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  try {
    const owner = await getOwnerById(req.params.id);
    if (!owner) {
      res.status(404).json({ error: 'Owner not found' });
      return;
    }
    const alert = getExpiryAlert(owner);
    res.json({ owner, alert });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch owner data' });
  }
});

export default router;
