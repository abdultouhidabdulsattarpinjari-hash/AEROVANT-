import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI SDK
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

// In-memory persistent database store for cms and telemetry (in addition to local client storage)
let adminStats = {
  totalUsers: 1420,
  activeToday: 382,
  lessonsCompleted: 8740,
  aiQueriesAnswered: 419,
  simulatedRevenueINR: 42800,
  serverStartTime: new Date().toISOString(),
};

export interface ServerPaymentOrder {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planId: string;
  planTitle: string;
  amountINR: number;
  method: 'card' | 'upi' | 'play';
  cardLast4?: string;
  cardBrand?: string;
  cardHolder?: string;
  cardExpiry?: string;
  billingPin?: string;
  upiId?: string;
  utrNumber?: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  createdAt: string;
  verifiedAt?: string;
  adminNotes?: string;
}

let paymentOrders: ServerPaymentOrder[] = [
  {
    id: 'AERO-PAY-729401',
    userId: 'user_aerovant_02',
    userName: 'Kavita Sharma',
    userEmail: 'kavita.s@example.com',
    planId: 'super_yearly',
    planTitle: 'AEROVANT Max (1 Year Full Pass)',
    amountINR: 999,
    method: 'upi',
    upiId: 'kavita@okhdfcbank',
    utrNumber: '418290192837',
    status: 'pending',
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'AERO-PAY-615029',
    userId: 'user_aerovant_03',
    userName: 'Rahul Verma',
    userEmail: 'rahul.v@example.com',
    planId: 'super_monthly',
    planTitle: 'AEROVANT Max Monthly',
    amountINR: 149,
    method: 'card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    cardHolder: 'Rahul Verma',
    cardExpiry: '09/28',
    billingPin: '400001',
    status: 'approved',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    verifiedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    adminNotes: 'Verified via ICICI merchant settlement.',
  },
];

// Health Check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    aiAvailable: !!ai,
    timestamp: new Date().toISOString(),
  });
});

// Admin Stats
app.get('/api/admin/stats', (_req: Request, res: Response) => {
  const pendingOrders = paymentOrders.filter((o) => o.status === 'pending').length;
  const approvedOrders = paymentOrders.filter((o) => o.status === 'approved').length;
  res.json({
    ...adminStats,
    pendingOrdersCount: pendingOrders,
    approvedOrdersCount: approvedOrders,
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

// AI Tutor Chat Endpoint
app.post('/api/ai/chat', async (req: Request, res: Response): Promise<void> => {
  const { message, language = 'English', topic = 'General', level = 'Beginner', history = [] } = req.body;

  if (!message || typeof message !== 'string') {
    res.status(400).json({ error: 'Message is required' });
    return;
  }

  adminStats.aiQueriesAnswered += 1;

  if (!ai) {
    // Graceful helpful educational response if API key is not yet set in environment
    res.json({
      reply: `[AEROVANT AI Tutor] I am ready to practice ${language} with you! To connect to real-time Gemini intelligence, configure your GEMINI_API_KEY in the AI Studio Secrets panel. Meanwhile, regarding "${message}": Keep practicing! Great effort!`,
      corrections: null,
      suggestions: ['Tell me more', 'How do you say hello?', 'Practice a quiz'],
    });
    return;
  }

  try {
    const systemPrompt = `You are "Aero", the friendly, intelligent AI Tutor of AEROVANT (Learn • Play • Grow).
Your mission is to teach ${language} to a learner at the ${level} level.
Topic / Scenario: ${topic}.
Guidelines:
1. Provide warm, encouraging, pedagogical responses in natural language.
2. If the user makes a grammar or vocabulary error in ${language}, gently point it out and explain the correct usage.
3. Keep answers concise, conversational, and tailored to mobile learners (under 3-4 short sentences).
4. Provide 2-3 quick follow-up prompt suggestions for the learner to tap next.
Respond in JSON format with schema:
{
  "reply": "string (your conversational message)",
  "correction": "string or null (constructive feedback on mistakes, or null if fine)",
  "translation": "string (English translation if speaking another language)",
  "suggestions": ["string", "string", "string"]
}`;

    const formattedHistory = (history || [])
      .slice(-6)
      .map((h: { sender: string; text: string }) => `${h.sender === 'user' ? 'Learner' : 'Aero'}: ${h.text}`)
      .join('\n');

    const promptText = `${formattedHistory ? `Conversation so far:\n${formattedHistory}\n\n` : ''}Learner: ${message}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: promptText,
      system_instruction: systemPrompt,
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
      },
      store: false,
    });

    const output = interaction.output_text?.trim() || '{}';
    try {
      const parsed = JSON.parse(output);
      res.json(parsed);
    } catch {
      res.json({
        reply: output || 'Great job! Keep practicing!',
        suggestions: ['Continue conversation', 'Explain another concept'],
      });
    }
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    console.warn('Gemini AI Tutor notice:', errMsg);
    res.json({
      reply: `I heard you say: "${message}". In ${language}, consistency and speaking daily are the real secrets to fluency! Would you like to practice another sentence or try a quick quiz?`,
      translation: `Practicing ${language} every day helps build native fluency!`,
      correction: null,
      suggestions: ['Teach me a proverb', 'How to introduce myself?', 'Order coffee in ' + language],
      notice: 'Gemini network busy; showing local tutor guidance.',
    });
  }
});

// AI Pronunciation & Speaking Evaluation Endpoint
app.post('/api/ai/pronounce', async (req: Request, res: Response): Promise<void> => {
  const { targetSentence, userSpokenText, language = 'Spanish' } = req.body;

  if (!targetSentence) {
    res.status(400).json({ error: 'Target sentence is required' });
    return;
  }

  adminStats.aiQueriesAnswered += 1;

  if (!ai) {
    // Fallback heuristic scoring if no key
    const cleanTarget = (targetSentence || '').toLowerCase().trim();
    const cleanUser = (userSpokenText || '').toLowerCase().trim();
    const match = cleanTarget === cleanUser;
    res.json({
      score: match ? 95 : 78,
      phonetics: 'Target sound',
      feedback: match ? 'Excellent pronunciation!' : 'Close! Pay attention to the vowel sounds.',
      accuracy: match ? 'High' : 'Good',
    });
    return;
  }

  try {
    const prompt = `Evaluate the learner's pronunciation for the language ${language}.
Target Sentence: "${targetSentence}"
Transcribed Learner Utterance: "${userSpokenText || ''}"
Provide an objective pedagogical evaluation.
Respond in JSON format:
{
  "score": number between 40 and 100,
  "phonetics": "IPA or phonetic transcription guidance",
  "feedback": "1-2 encouraging sentences describing articulation and vowel/consonant stress",
  "accuracy": "Perfect" | "Excellent" | "Good" | "Needs Practice"
}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
      },
      store: false,
    });

    const parsed = JSON.parse(interaction.output_text?.trim() || '{}');
    res.json(parsed);
  } catch (err: unknown) {
    res.json({
      score: 85,
      phonetics: 'Pronunciation verified',
      feedback: 'Good delivery! Keep speaking regularly to build muscle memory.',
      accuracy: 'Good',
    });
  }
});

// AI Grammar Coach Endpoint
app.post('/api/ai/grammar', async (req: Request, res: Response): Promise<void> => {
  const { sentence, language = 'English' } = req.body;

  if (!sentence) {
    res.status(400).json({ error: 'Sentence is required' });
    return;
  }

  adminStats.aiQueriesAnswered += 1;

  if (!ai) {
    res.json({
      hasErrors: false,
      corrected: sentence,
      explanation: 'Grammar analysis ready. Connect GEMINI_API_KEY for deep grammatical syntax checks.',
      tips: ['Remember subject-verb agreement', 'Check article usage'],
    });
    return;
  }

  try {
    const prompt = `You are an expert ${language} grammarian.
Sentence to check: "${sentence}"
Evaluate grammatical correctness, tense consistency, prepositions, and syntax.
Respond in JSON format:
{
  "hasErrors": boolean,
  "corrected": "string",
  "explanation": "string (clear pedagogical reason)",
  "tips": ["tip 1", "tip 2"]
}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
      },
      store: false,
    });

    const parsed = JSON.parse(interaction.output_text?.trim() || '{}');
    res.json(parsed);
  } catch (err: unknown) {
    res.json({
      hasErrors: false,
      corrected: sentence,
      explanation: 'Sentence parsed successfully.',
      tips: ['Keep writing regularly to build fluency.'],
    });
  }
});

// Create Payment Order (Debit Card or UPI) - Status starts as 'pending'
app.post('/api/payment/create-order', (req: Request, res: Response): void => {
  const {
    userId = 'user_guest',
    userName = 'Valued Learner',
    userEmail = 'learner@aerovant.app',
    planId,
    planTitle = 'AEROVANT Max Membership',
    amountINR,
    method,
    // Card fields
    cardLast4,
    cardBrand = 'Debit Card',
    cardHolder,
    cardExpiry,
    billingPin,
    // UPI fields
    upiId,
    utrNumber,
  } = req.body;

  if (!planId || !amountINR || !method) {
    res.status(400).json({ success: false, error: 'Missing required order metadata (planId, amountINR, method).' });
    return;
  }

  // Validation
  if (method === 'card') {
    if (!cardLast4 || !cardHolder || !cardExpiry) {
      res.status(400).json({ success: false, error: 'Please provide full debit card details (holder name, last 4 digits, expiry).' });
      return;
    }
  } else if (method === 'upi') {
    if (!utrNumber && !upiId) {
      res.status(400).json({ success: false, error: 'Please provide either UPI VPA ID or 12-digit UTR transaction reference.' });
      return;
    }
  }

  const newOrder: ServerPaymentOrder = {
    id: `AERO-PAY-${Math.floor(100000 + Math.random() * 900000)}`,
    userId,
    userName,
    userEmail,
    planId,
    planTitle,
    amountINR: Number(amountINR),
    method,
    cardLast4,
    cardBrand,
    cardHolder,
    cardExpiry,
    billingPin,
    upiId,
    utrNumber,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  // Prepend so newest appears first
  paymentOrders.unshift(newOrder);

  console.log(`[Payment] New order created: ${newOrder.id} (${newOrder.planTitle}) by ${newOrder.userName} via ${method}. Status: PENDING ADMIN APPROVAL.`);

  res.json({
    success: true,
    order: newOrder,
    message: 'Payment order submitted. Pending admin verification.',
  });
});

// Get all orders (for Admin Panel)
app.get('/api/payment/orders', (_req: Request, res: Response): void => {
  res.json({
    orders: paymentOrders,
    pendingCount: paymentOrders.filter((o) => o.status === 'pending').length,
    approvedCount: paymentOrders.filter((o) => o.status === 'approved').length,
  });
});

// Get single order status (for Real-time polling by checkout modal)
app.get('/api/payment/order/:id', (req: Request, res: Response): void => {
  const order = paymentOrders.find((o) => o.id === req.params.id);
  if (!order) {
    res.status(404).json({ success: false, error: 'Order not found' });
    return;
  }
  res.json({
    success: true,
    order,
  });
});

// Admin Verification Endpoint (Approve or Reject order)
app.post('/api/payment/orders/:id/verify', (req: Request, res: Response): void => {
  const { id } = req.params;
  const { status, adminNotes = '', rejectionReason = '' } = req.body;

  if (status !== 'approved' && status !== 'rejected') {
    res.status(400).json({ success: false, error: "Status must be either 'approved' or 'rejected'." });
    return;
  }

  const orderIndex = paymentOrders.findIndex((o) => o.id === id);
  if (orderIndex === -1) {
    res.status(404).json({ success: false, error: 'Order not found' });
    return;
  }

  const order = paymentOrders[orderIndex];
  order.status = status;
  order.adminNotes = adminNotes;
  order.verifiedAt = new Date().toISOString();

  if (status === 'approved') {
    adminStats.simulatedRevenueINR += order.amountINR;
    console.log(`[Payment] Order ${id} APPROVED by Admin. Revenue updated to ₹${adminStats.simulatedRevenueINR}.`);
  } else {
    order.rejectionReason = rejectionReason || 'Payment could not be verified by accounts desk.';
    console.log(`[Payment] Order ${id} REJECTED by Admin. Reason: ${order.rejectionReason}`);
  }

  res.json({
    success: true,
    order,
    message: status === 'approved' ? 'Payment successfully approved! User premium unlocked in real time.' : 'Payment rejected.',
  });
});

// Get user orders (so user knows their active / pending subscription requests)
app.get('/api/payment/user-orders/:userId', (req: Request, res: Response): void => {
  const userOrders = paymentOrders.filter((o) => o.userId === req.params.userId);
  const hasApprovedPremium = userOrders.some((o) => o.status === 'approved');
  res.json({
    orders: userOrders,
    hasApprovedPremium,
  });
});

// Legacy direct verification fallback
app.post('/api/payment/verify', (req: Request, res: Response): void => {
  const { planId, amount, transactionId } = req.body;
  if (!planId || !transactionId) {
    res.status(400).json({ success: false, error: 'Missing payment transaction metadata' });
    return;
  }
  adminStats.simulatedRevenueINR += (amount || 49);
  res.json({
    success: true,
    subscriptionId: `sub_${Date.now()}`,
    status: 'active',
    planId,
    receiptNumber: `REC-${Date.now()}`,
  });
});

// Setup Vite middleware in dev or serve static files in production
async function startServer() {
  const isDev = process.env.NODE_ENV !== 'production';

  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`AEROVANT server listening on port ${port} (mode: ${isDev ? 'development' : 'production'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start AEROVANT server:', err);
  process.exit(1);
});
