import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import ownerRouter from './routes/owner';
import chatRouter from './routes/chat';
import recommendationsRouter from './routes/recommendations';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors({ origin: process.env.CLIENT_URL ?? 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/owner', ownerRouter);
app.use('/api/chat', chatRouter);
app.use('/api/recommendations', recommendationsRouter);

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

export default app;
