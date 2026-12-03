/**
 * POST /api/contact: the contact form endpoint.
 *
 * A Web-standard Request -> Response handler. In production it is mounted by
 * server/index.ts (Railway); during `npm run dev` the Vite dev server mounts the
 * same file (see vite.config.ts), so local testing exercises exactly this code.
 *
 * Nothing is stored: the message is validated and forwarded by email through
 * Resend (https://resend.com). Settings come from environment variables:
 *   RESEND_API_KEY  API key (server side only)
 *   CONTACT_TO      inbox that receives the messages
 *   CONTACT_FROM    sender, e.g. "Portfolio <hello@your-domain.com>"
 */

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 2500; // humans need more than this to fill the form
const RATE_LIMIT = 5; // messages...
const RATE_WINDOW_MS = 60 * 60 * 1000; // ...per IP per hour (per function instance)

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

// In-memory limiter. The server is one long-running process, so this holds
// across requests (it resets on redeploy, which is fine for a contact form).
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

/** NFC-normalise, drop control and bidi-override characters, trim, cap length. */
export function clean(value: unknown, max: number, multiline = false): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  const ctrl = multiline ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value
    .normalize('NFC')
    .replace(ctrl, '')
    .replace(/[‪-‮⁦-⁩]/g, '')
    .trim()
    .slice(0, max);
}

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // non-browser clients; other checks still apply
  try {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!sameOrigin(request)) return json(403, { ok: false, error: 'origin' });
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) {
    return json(415, { ok: false, error: 'content_type' });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: 'too_large' });

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'bad_json' });
  }

  // Spam traps: a hidden field bots fill in, and a too-fast submission.
  // Answer "ok" so bots learn nothing.
  const startedAt = Number(data.startedAt);
  if (clean(data.website, 200) || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json(200, { ok: true });
  }

  // Railway's edge sets X-Real-IP; the last X-Forwarded-For hop is the one our proxy added.
  const ip =
    request.headers.get('x-real-ip')?.trim() ||
    (request.headers.get('x-forwarded-for') ?? '').split(',').pop()?.trim() ||
    'unknown';
  if (rateLimited(ip, Date.now())) return json(429, { ok: false, error: 'rate_limited' });

  const name = clean(data.name, LIMITS.name);
  const email = clean(data.email, LIMITS.email);
  const subject = clean(data.subject, LIMITS.subject);
  const message = clean(data.message, LIMITS.message, true);
  const lang = ['he', 'en', 'es'].includes(String(data.lang)) ? String(data.lang) : 'he';

  const errors: string[] = [];
  if (name.length < 2) errors.push('name');
  if (!EMAIL_RE.test(email)) errors.push('email');
  if (message.length < 10) errors.push('message');
  if (data.consent !== true) errors.push('consent');
  if (errors.length) return json(422, { ok: false, error: 'invalid', fields: errors });

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject || '-'}`,
    `Site language: ${lang}`,
    '',
    message,
  ].join('\n');

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('\n[contact] RESEND_API_KEY/CONTACT_TO not set; message not emailed:\n' + text + '\n');
      return json(200, { ok: true, dev: true });
    }
    console.error('[contact] RESEND_API_KEY or CONTACT_TO is missing');
    return json(503, { ok: false, error: 'not_configured' });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject || 'New message'} from ${name}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text());
      return json(502, { ok: false, error: 'send_failed' });
    }
  } catch (err) {
    console.error('[contact] Resend request failed', err);
    return json(502, { ok: false, error: 'send_failed' });
  }

  return json(200, { ok: true });
}
