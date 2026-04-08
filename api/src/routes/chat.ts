import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { getOwnerById } from '../services/owner/ownerDataService';
import { getClaudeClient } from '../services/ai/claudeClient';
import { buildSystemPrompt, buildMessages } from '../services/ai/promptBuilder';

const router = Router();

router.post('/', authMiddleware, async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, history = [] } = req.body as {
      message: string;
      history?: Array<{ role: string; content: string }>;
    };

    if (!message?.trim()) {
      res.status(400).json({ error: 'message is required' });
      return;
    }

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
      messages: buildMessages(history, message),
    });

    const text =
      aiResponse.content[0].type === 'text' ? aiResponse.content[0].text : '';
    res.json({ response: text });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get AI response' });
  }
});

export default router;
