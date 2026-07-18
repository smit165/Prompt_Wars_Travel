import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateItinerary } from './services/aiProvider.js';
import pnrRouter from './routes/pnr.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow Vite dev server and all origins during hackathon demo
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));

// Mount PNR Route
app.use('/api/pnr', pnrRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'TripCraft AI Backend',
    provider: process.env.AI_PROVIDER || 'gemini',
    time: new Date().toISOString()
  });
});

// Generate itinerary endpoint
app.post('/api/generate-trip', async (req, res) => {
  try {
    const payload = req.body;
    console.log(`[TripCraft AI] Received trip generation request for destination: ${payload.selectedDestination || payload.destination || 'Auto-suggest'}`);
    
    const tripData = await generateItinerary(payload);
    
    res.json({
      success: true,
      data: tripData
    });
  } catch (error) {
    console.error('[TripCraft AI] Error generating trip:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'An unexpected error occurred while generating the itinerary.'
    });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`✈️  TripCraft AI Server running on http://localhost:${PORT}`);
    console.log(`🤖 Active AI Provider: ${(process.env.AI_PROVIDER || 'gemini').toUpperCase()}`);
    console.log(`======================================================\n`);
  });
}

export default app;
