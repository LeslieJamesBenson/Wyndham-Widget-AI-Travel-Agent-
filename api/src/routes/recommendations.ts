import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { getOwnerById } from '../services/owner/ownerDataService';
import { getClaudeClient } from '../services/ai/claudeClient';
import { buildSystemPrompt } from '../services/ai/promptBuilder';
import { TripRecommendation } from '../types/index';

const router = Router();

const RECOMMENDATIONS_PROMPT = `Based on this owner's points balance, expiry urgency, travel preferences, and booking history, generate exactly 3 personalized trip recommendations.

Return ONLY a valid JSON array — no markdown, no code fences, no extra text — with this exact shape:
[
  {
    "id": "rec-1",
    "resort": "Resort Name",
    "pointsCost": 98000,
    "checkIn": "YYYY-MM-DD",
    "checkOut": "YYYY-MM-DD",
    "unitType": "2BR Suite",
    "description": "One sentence explaining why this trip fits the owner.",
    "bookingUrl": "https://www.clubwyndham.com/resorts/resort-slug"
  }
]

Rules:
- Prioritize using deposited points that are expiring soon.
- Match family size and preferred destination types.
- Points costs must be realistic for Club Wyndham (50,000–200,000 for typical stays).
- Suggest check-in dates within the next 4 months from today.
- Return exactly 3 recommendations.`;

router.get('/', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  try {
    const owner = await getOwnerById(req.ownerId!);
    if (!owner) {
      res.status(404).json({ error: 'Owner not found' });
      return;
    }

    const client = getClaudeClient();
    const aiResponse = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: buildSystemPrompt(owner),
      messages: [{ role: 'user', content: RECOMMENDATIONS_PROMPT }],
    });

    const text =
      aiResponse.content[0].type === 'text' ? aiResponse.content[0].text : '[]';

    let recommendations: TripRecommendation[];
    try {
      recommendations = JSON.parse(text);
    } catch {
      res.status(500).json({ error: 'Failed to parse AI recommendations', raw: text });
      return;
    }

    res.json({ recommendations });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

export default router;
