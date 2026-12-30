import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { processContactSubmission } from '../client/server/contactHandler.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

const defaultOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

const configuredOrigins = String(process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = configuredOrigins.length > 0 ? configuredOrigins : defaultOrigins;

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server requests (curl, Vite proxy) without an Origin header.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  }),
);

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({ ok: true, service: 'lumivista-contact-api' });
});

app.post('/api/contact', async (req, res) => {
  const { status, body } = await processContactSubmission(req.body);
  return res.status(status).json(body);
});

app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, message: 'Invalid JSON request body.' });
  }
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ ok: false, message: 'Request origin is not permitted.' });
  }
  console.error('Unhandled API error:', err);
  return res.status(500).json({ ok: false, message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`Lumivista contact API running on http://127.0.0.1:${PORT} (dual-email SMTP, hosted logo, no attachments)`);
});
