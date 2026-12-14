import { Buffer } from 'node:buffer';
import process from 'node:process';

const limits = { firstName: 80, lastName: 80, email: 254, topic: 120, message: 3000 };
const attempts = new Map();
const windowMs = 10 * 60 * 1000;
const maxBody = 16000;

function respond(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body !== undefined) return req.body;
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBody) return null;
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function createInquiryHandler(config = process.env, send = fetch) {
  return async (req, res) => {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return respond(res, 405, { ok: false });
    }
    if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return respond(res, 415, { ok: false });
    }
    if (Number(req.headers['content-length']) > maxBody) return respond(res, 413, { ok: false });

    let body;
    try {
      body = await readBody(req);
    } catch {
      return respond(res, 400, { ok: false });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return respond(res, 400, { ok: false });
    const fields = {};
    for (const [name, max] of Object.entries(limits)) {
      const value = body[name] ?? '';
      if (typeof value !== 'string' || value.length > max) return respond(res, 400, { ok: false });
      fields[name] = value.trim();
    }
    const { firstName, lastName, email, topic, message } = fields;
    const name = [firstName, lastName].filter(Boolean).join(' ');
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return respond(res, 400, { ok: false });
    }

    const { RESEND_API_KEY, INQUIRY_FROM, INQUIRY_TO = 'hapselegacyfarms@gmail.com' } = config;
    if (!RESEND_API_KEY || !INQUIRY_FROM) return respond(res, 503, { ok: false });

    const now = Date.now();
    const client = config.VERCEL === '1'
      ? req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress
      : req.socket?.remoteAddress;
    for (const [address, entry] of attempts) {
      if (entry.expires <= now) attempts.delete(address);
    }
    const entry = attempts.get(client) ?? { count: 0, expires: now + windowMs };
    if (entry.count >= 5 || (!attempts.has(client) && attempts.size >= 5000)) {
      res.setHeader('Retry-After', String(Math.ceil((entry.expires - now) / 1000)));
      return respond(res, 429, { ok: false });
    }
    entry.count += 1;
    attempts.set(client, entry);

    try {
      const result = await send('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: INQUIRY_FROM,
          to: [INQUIRY_TO],
          reply_to: email,
          subject: 'Hapse Legacy Farms website inquiry',
          text: ['Name: ' + name, 'Email: ' + email, 'Topic: ' + (topic || 'General'), '', message].join('\n'),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!result.ok || !(await result.json()).id) return respond(res, 502, { ok: false });
      return respond(res, 200, { ok: true });
    } catch {
      return respond(res, 502, { ok: false });
    }
  };
}

export default createInquiryHandler();
