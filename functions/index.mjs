import { onRequest } from 'firebase-functions/v2/https';

function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

export const contactApi = onRequest(
  {
    secrets: ['MAILGUN_API_KEY'],
    cors: false,
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).json({ ok: false, error: 'Method not allowed' });
      return;
    }

    const body = req.body ?? {};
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
      res.status(400).json({ ok: false, code: 'INVALID_NAME', error: 'Invalid name' });
      return;
    }
    if (!isValidEmail(rawEmail)) {
      res.status(400).json({ ok: false, code: 'INVALID_EMAIL', error: 'Invalid email' });
      return;
    }
    if (rawMessage.length < 10 || rawMessage.length > 4000) {
      res.status(400).json({ ok: false, code: 'INVALID_MESSAGE', error: 'Invalid message' });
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
        error: 'Mailgun is not configured.',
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
        res.status(502).json({ ok: false, code: 'MAILGUN_DELIVERY_FAILED' });
        return;
      }

      const data = await mgResponse.json();
      res.status(200).json({ ok: true, id: data.id ?? null });
    } catch {
      res.status(502).json({ ok: false, code: 'MAILGUN_NETWORK_ERROR' });
    }
  }
);
