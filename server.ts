import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Simple in-memory rate limiter per IP for /api/contact
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  organization?: unknown;
  topic?: unknown;
  message?: unknown;
  language?: unknown;
  website?: unknown;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'longstorage' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many requests. Please wait a few minutes before sending another inquiry.',
      });
      return;
    }

    const body = (req.body ?? {}) as ContactPayload;

    // Honeypot check: quietly succeed for automated spam submissions
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const rawName = typeof body.name === 'string' ? sanitizeHeaderValue(body.name) : '';
    const rawEmail = typeof body.email === 'string' ? sanitizeHeaderValue(body.email) : '';
    const rawOrganization =
      typeof body.organization === 'string' ? sanitizeHeaderValue(body.organization) : '';
    const rawTopic = typeof body.topic === 'string' ? sanitizeHeaderValue(body.topic) : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
    const rawLanguage = typeof body.language === 'string' ? sanitizeHeaderValue(body.language) : 'en';

    if (rawName.length < 2 || rawName.length > 120) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_NAME',
        error: 'Please enter your name (2 to 120 characters).',
      });
      return;
    }

    if (!isValidEmail(rawEmail)) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_EMAIL',
        error: 'Please enter a valid email address.',
      });
      return;
    }

    if (rawOrganization.length > 140) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_ORGANIZATION',
        error: 'Organization name must be 140 characters or fewer.',
      });
      return;
    }

    if (rawMessage.length < 10 || rawMessage.length > 4000) {
      res.status(400).json({
        ok: false,
        code: 'INVALID_MESSAGE',
        error: 'Please enter a message between 10 and 4,000 characters.',
      });
      return;
    }

    const apiKey = process.env.MAILGUN_API_KEY?.trim() || '';
    const domain = process.env.MAILGUN_DOMAIN?.trim() || '';
    const toEmail = process.env.MAILGUN_TO_EMAIL?.trim() || '';
    const fromEmail =
      process.env.MAILGUN_FROM_EMAIL?.trim() || (domain ? `longstorage <noreply@${domain}>` : '');
    const region = (process.env.MAILGUN_REGION?.trim() || 'us').toLowerCase();

    if (!apiKey || !domain || !toEmail || !fromEmail) {
      res.status(503).json({
        ok: false,
        code: 'MAILGUN_NOT_CONFIGURED',
        error:
          'Mailgun delivery is not configured yet on the server. Set MAILGUN_API_KEY, MAILGUN_DOMAIN, MAILGUN_FROM_EMAIL, and MAILGUN_TO_EMAIL.',
      });
      return;
    }

    const allowedLang = ['en', 'fr', 'de'].includes(rawLanguage) ? rawLanguage.toUpperCase() : 'EN';
    const subjectTopic = rawTopic ? ` — ${rawTopic.slice(0, 80)}` : '';
    const emailSubject = `[longstorage.app] Inquiry from ${rawName}${subjectTopic}`;

    const textBody = [
      'New inquiry submitted via longstorage (https://longstorage.app)',
      '------------------------------------------------------------',
      `Name: ${rawName}`,
      `Email: ${rawEmail}`,
      `Organization: ${rawOrganization || 'Not specified'}`,
      `Topic: ${rawTopic || 'General inquiry'}`,
      `Language: ${allowedLang}`,
      '',
      'Message:',
      rawMessage,
    ].join('\n');

    const mailgunBase = region === 'eu' ? 'https://api.eu.mailgun.net' : 'https://api.mailgun.net';
    const endpoint = `${mailgunBase}/v3/${encodeURIComponent(domain)}/messages`;

    const params = new URLSearchParams();
    params.append('from', fromEmail);
    params.append('to', toEmail);
    params.append('h:Reply-To', `${rawName} <${rawEmail}>`);
    params.append('subject', emailSubject);
    params.append('text', textBody);

    try {
      const authHeader = `Basic ${Buffer.from(`api:${apiKey}`).toString('base64')}`;
      const mgResponse = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: authHeader,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      });

      if (!mgResponse.ok) {
        res.status(502).json({
          ok: false,
          code: 'MAILGUN_DELIVERY_FAILED',
          error: 'Email delivery failed upstream. Verify Mailgun domain and credentials.',
        });
        return;
      }

      const data = (await mgResponse.json()) as { id?: string };
      res.status(200).json({
        ok: true,
        id: data.id ?? null,
      });
    } catch {
      res.status(502).json({
        ok: false,
        code: 'MAILGUN_NETWORK_ERROR',
        error: 'Unable to reach Mailgun service right now. Please try again shortly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Minb LongStorage server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
