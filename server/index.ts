/**
 * Production server (Railway, or any host that runs Node / Docker).
 *
 * One small process does three things:
 *   1. serves the prerendered static site from dist/ (with cache and security headers),
 *   2. handles the contact form at POST /api/contact (server/contact.ts),
 *   3. answers GET /healthz for Railway's health check.
 *
 * It is bundled into a single file (dist-server/index.mjs) by `npm run build`,
 * so the runtime image needs no node_modules. Start it with `npm start`.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';
import { compress } from 'hono/compress';
import { POST as contact } from './contact';

const DIST = resolve(process.env.DIST_DIR ?? 'dist');
const PORT = Number(process.env.PORT) || 8080;
const DEFAULT_LANG = 'he';

if (!existsSync(join(DIST, 'he', 'index.html'))) {
  console.error(`[server] ${DIST} has no built site. Run "npm run build" first.`);
  process.exit(1);
}
const notFoundPage = readFileSync(join(DIST, '404.html'), 'utf8');
const unauthorizedPages: Record<string, string> = {
  he: readFileSync(join(DIST, '401', 'he.html'), 'utf8'),
  en: readFileSync(join(DIST, '401', 'en.html'), 'utf8'),
};
// Paths that must never be served (dotfiles, source, common attack probes): answer 403.
const BLOCKED = /^\/(\.(?!well-known\/)|server\/|src\/|wp-admin|wp-login|phpmyadmin|admin(\/|$))/i;

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self'; img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

const app = new Hono();

app.use('*', async (c, next) => {
  await next();
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) c.header(k, v);
});
app.use('*', compress());

app.get('/healthz', (c) => c.text('ok', 200, { 'Cache-Control': 'no-store' }));

app.post('/api/contact', (c) => contact(c.req.raw));
app.all('/api/*', (c) => c.json({ ok: false, error: 'not_found' }, 404));

app.get('/:lang/unauthorized/', (c) => {
  const lang = c.req.param('lang') === 'en' ? 'en' : 'he';
  return c.html(unauthorizedPages[lang], 401, { 'Cache-Control': 'no-store' });
});
app.use('*', async (c, next) => {
  if (BLOCKED.test(c.req.path)) return c.html(unauthorizedPages.he, 403, { 'Cache-Control': 'no-store' });
  return next();
});

// "/" -> the main language. Temporary (302), so the choice can change later.
app.get('/', (c) => c.redirect(`/${DEFAULT_LANG}/`, 302));

// Canonical URLs end with "/": /he/projects -> /he/projects/ (permanent).
app.use('*', async (c, next) => {
  const path = c.req.path;
  if ((c.req.method === 'GET' || c.req.method === 'HEAD') && !path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) {
    const dir = join(DIST, path);
    if (dir.startsWith(DIST) && existsSync(join(dir, 'index.html')) && statSync(dir).isDirectory()) {
      const query = new URL(c.req.url).search;
      return c.redirect(`${path}/${query}`, 301);
    }
  }
  return next();
});

// Hashed build files never change: cache for a year. Everything else: revalidate.
app.use(
  '*',
  serveStatic({
    root: DIST,
    onFound: (path, c) => {
      if (path.replace(/\\/g, '/').includes('/assets/')) {
        c.header('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (path.endsWith('.html')) {
        c.header('Cache-Control', 'public, max-age=0, must-revalidate');
      } else {
        c.header('Cache-Control', 'public, max-age=86400');
      }
    },
  }),
);

app.notFound((c) => c.html(notFoundPage, 404));
app.onError((err, c) => {
  console.error('[server]', err);
  return c.text('Internal Server Error', 500);
});

const server = serve({ fetch: app.fetch, port: PORT, hostname: '0.0.0.0' }, (info) => {
  console.log(`[server] listening on http://localhost:${info.port} (serving ${DIST})`);
});

// Railway sends SIGTERM on redeploy: finish open requests, then exit.
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 5000).unref();
  });
}
