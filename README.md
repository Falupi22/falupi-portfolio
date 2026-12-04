# Portfolio site: "Fast. Simple. Zero hassle."

A personal site that showcases my GitHub projects and my writing services (development, copywriting, poetry).
Hebrew is the main language, with an English version. It has a bright blue and white "blueprint editorial" design.

- **Pages:** home, projects, a page per project, services, contact, privacy policy, accessibility statement, 404 (not found) and 401 (unauthorized; also served with 403 for dotfiles and common attack paths).
- **URLs:** `/he/…`, `/en/…`. `/` redirects to `/he/`.
- **Content:** everything lives in [`content/`](content/README.md) as YAML files and images. You don't need to touch code to change it.
- **Hosting:** one small Node service on **Railway**, which serves the static pages and handles the contact form.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173 . Content edits show instantly; the contact form works too
npm run build        # typecheck → client build → prerender 42 pages → bundle the server
npm start            # run the production server on http://localhost:8080 (after build)
npm run start:local  # same, with the contact-form settings from .env
npm run check:seo    # checks every built page (title, description, canonical, hreflang, h1...)
npm run lint         # ESLint, including the strict jsx-a11y accessibility rules
```

Node 20 or newer.

**Contact form email on your computer:** `powershell -ExecutionPolicy Bypass -File scripts\setup-contact-email.ps1`
writes `.env` with the Resend key you already use for the folder-scan emails, so messages go to your inbox.

## Architecture

```
content/                    ← EVERYTHING YOU EDIT (see content/README.md)
  profile.yml               name, slogan, intro, about, skills, links, photo
  services.yml  more-repos.yml
  images/                   photo and shared images
  projects/<slug>/          project.yml + optional cover / screenshots (folder name = URL)

src/
  content/index.ts          loads + validates content/ (clear errors naming file and field), resolves images
  config/site.ts            technical settings: site URL, OG image, policy date
  i18n/ui/he.ts en.ts    interface text (buttons, labels, meta titles, privacy & accessibility pages)
  i18n/                     languages, RTL/LTR, path helpers, useI18n()
  seo/head.ts               <title>, meta, canonical, hreflang, Open Graph, JSON-LD (one source for build + browser)
  components/               Header, Footer, ProjectRow, ProjectCover, Ticker, SectionHead, A11yPanel, ...
  pages/                    Home, Projects, ProjectDetail, Services, Contact, Legal, NotFound
  styles/global.css         the whole design (plain CSS, tokens at the top)
  entry-server.tsx          build-time render entry
  main.tsx                  browser entry (hydrates the prerendered HTML)

server/
  index.ts                  production server (Hono): static files, security headers, caching, /healthz
  contact.ts                POST /api/contact → validates → emails via Resend (also mounted by `npm run dev`)

scripts/prerender.mjs       renders every route to static HTML + sitemap.xml, robots.txt, 404.html
scripts/check-seo.mjs       post-build SEO/a11y gate (also runs in CI)
Dockerfile  railway.json    Railway build and deploy (health check on /healthz)
.github/workflows/ci.yml    lint + build + SEO check on every push/PR
```

### How a page gets built

1. `vite build` bundles the React app. YAML files become plain data, and images in `content/` get fingerprinted URLs.
2. `vite build --ssr` bundles `entry-server.tsx` for Node.
3. `scripts/prerender.mjs` renders each route (pages × 2 languages) to `dist/<lang>/<page>/index.html`. Each page gets the right `<html lang dir>` and a complete `<head>`. The script also writes `sitemap.xml`, `robots.txt` and `404.html`.
4. `esbuild` bundles `server/` into one file, `dist-server/index.mjs`, so the runtime image needs no `node_modules`.

Search engines and link previews get finished HTML. In the browser, React **hydrates** it, and navigation is client-side after that.

### What the server does

| Request | Response |
|---|---|
| `GET /` | 302 → `/he/` |
| `GET /he/projects` | 301 → `/he/projects/` (one canonical URL per page) |
| `GET /assets/*` | `Cache-Control: immutable`, 1 year (file names are content hashes) |
| `GET *.html` | revalidated on every visit, so content updates show at once |
| `POST /api/contact` | the contact form (see Security) |
| `GET /healthz` | `ok`, used by Railway's health check |
| anything else | the prerendered 404 page with status 404 |

Every response carries the security headers: a strict CSP, HSTS, nosniff, frame-deny, Referrer-Policy, Permissions-Policy and COOP/CORP. Responses are gzip/brotli compressed.

## Tech choices, and why

| Choice | Why |
|---|---|
| **React + TypeScript + Vite** | Small, fast and familiar. TypeScript checks that every language file has every key. |
| **Content in YAML under `content/`** | Easy to read and edit without code. One folder per project, with its images next to it. No CMS to host or pay for, and git keeps the history. `src/content/index.ts` validates every field, so a typo gives a clear message instead of a broken page. |
| **Static prerendering, not an SPA** | Full HTML for SEO and a fast first paint. A 60-line script uses React's own `renderToString` instead of a framework, so there is less to learn and upgrade. |
| **Railway + one small Hono server** | You already run a project on Railway, so this is one more service in the same account and on the same bill. Hono is tiny and uses Web-standard `Request`/`Response`, so the same contact handler runs in dev (Vite) and in production. Docker makes the build reproducible. |
| **Resend for the form** | Messages are emailed and never stored, which keeps the privacy policy simple. |
| **No CSS framework** | One readable stylesheet (about 9 KB gzipped). Logical properties make it work for both RTL and LTR. Design tokens (colors, fonts, grid size) sit at the top. |
| **Self-hosted fonts** (@fontsource) | Frank Ruhl Libre (display serif, Hebrew + Latin), Heebo (text) and IBM Plex Mono (labels). No request goes to Google, which helps privacy and keeps the CSP strict. |

### The design

The look is meant to avoid the usual "rounded cards + gradient blobs" template:

- **Hero:** the slogan, huge, one line per item, rising into view. The last line gets a white highlighter wipe. It sits on electric blue (`#1a5cff`) with a moving blueprint grid and a soft light that follows the pointer. Your name is a small byline above it, with roles that type and erase themselves.
- **"Build log" terminal:** decorative. It tells the slogan as a deploy (`your effort … 0`).
- **Ticker strip:** shows the stack, with a pause button (WCAG 2.2.2).
- **Project index:** projects appear as numbered editorial rows instead of cards. A blue fill sweeps in on hover or focus, the thumbnail tilts and the arrow turns.
- **Typography and shapes:** a serif display face, monospace labels and index numbers, hairline rules, square corners and offset "print" shadows.

### SEO

- A unique `<title>` and meta description for every page and language. `check:seo` checks their length.
- `canonical`, plus `hreflang` he/en/es and `x-default` (Hebrew), on every page and in the sitemap.
- Open Graph and Twitter card tags (`public/og.png`, 1200×630).
- JSON-LD: `WebSite`, `Person` (with `slogan`), `ProfilePage`, `CollectionPage` + `ItemList`, `SoftwareSourceCode` per project, `Service` per service, `ContactPage` and `BreadcrumbList`.
- Semantic HTML, one `<h1>` per page, trailing-slash canonical redirects, a real 404 status, and `robots.txt` and `sitemap.xml`.

### Accessibility (IS 5568 / WCAG 2.1 AA)

- A skip link, landmarks, headings in order and `aria-current` on navigation. Focus moves to `<main>` on page change.
- A visible focus ring, touch targets of 44px or more, and a contrast of at least 4.5:1 for every text color.
- Project rows have one link each, stretched over the whole row, so keyboard and screen-reader users don't hear duplicate links.
- The slogan is a real `<h1>`. The terminal is decorative (`aria-hidden`). The ticker's words are read once and can be paused.
- The contact form has labels, an error summary with links to the fields, per-field errors and a live status region.
- A built-in accessibility menu: text size, high contrast, highlighted links, a readable font (which also replaces the serif and mono fonts) and stop animations.
- `prefers-reduced-motion` turns off every animation.

### Security

- A strict CSP (`script-src 'self'` plus Google Tag Manager; `style-src 'self'`) with no inline scripts or styles. `check:seo` fails the build if a `style=""` attribute appears.
- On the contact endpoint:
  - a same-origin check, JSON only and a body of at most 16 KB
  - a honeypot field, and submissions made in under 2.5 s are dropped
  - a per-IP rate limit (5 per hour)
  - Unicode normalization, control and bidi characters stripped, and server-side validation
- No secrets in the client. Analytics (Google Tag Manager + GA4, container in `src/config/site.ts`, override with `VITE_GTM_ID`, or `off` to disable) loads only after the visitor accepts the cookie banner; before that no request goes to Google. The CSP allows only the Google Tag Manager and Google Analytics domains. Custom HTML tags in GTM will be blocked by the CSP; use only the built-in Google tag / GA4 tags.

> The rate limiter is kept in memory. On Railway the server is one long-running process, so the limit holds between requests and resets on redeploy. If spam ever becomes a problem, add Cloudflare Turnstile.

## Editing content

See **[content/README.md](content/README.md)**. In short: edit the YAML, drop images next to it, then `git push`.

Images in `public/` (`og.png`, icons) can be regenerated with `python tools/make_images.py`.

## Deploying to Railway

The code lives at https://github.com/Falupi22/falupi-portfolio and Railway deploys every push to `main`. To set it up from scratch:

1. **Create the GitHub repo.** The GitHub CLI is not installed on this machine. Either install it (`winget install GitHub.cli`, then `gh auth login`) and run:
   ```bash
   gh repo create Falupi22/falupi-portfolio --public --source . --push
   ```
   or create an empty repo on github.com and run:
   ```bash
   git remote add origin https://github.com/Falupi22/falupi-portfolio.git
   git push -u origin main
   ```
2. **Railway:** open the Railway project you already have (or create a new one) and choose **+ New → GitHub Repo → Falupi22/falupi-portfolio**. Railway reads `railway.json`, builds the `Dockerfile` and checks `/healthz`.
3. **Variables** (the service's **Variables** tab):
   - `VITE_SITE_URL`: the public URL with no trailing slash, e.g. `https://<name>.up.railway.app` or your domain. It is used at build time.
   - `RESEND_API_KEY`: from resend.com (the free tier is enough)
   - `CONTACT_TO`: the inbox that receives messages
   - `CONTACT_FROM`: `Portfolio <onboarding@resend.dev>` for testing, then an address on your verified domain
4. **Networking → Generate Domain**, or add your custom domain there (Railway handles HTTPS). If the URL changes, update `VITE_SITE_URL` and redeploy.
5. Every push to `main` redeploys. GitHub Actions runs lint, build and the SEO check on every push and pull request.
6. **Search engines:** add the site in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.

**Cost:** Railway bills by usage. A second service in an account you already pay for adds only what it uses. This service is a small Node process serving static files, so it should use little memory or CPU, but check it in the Railway usage page after a few days.

**Other hosts:** the `Dockerfile` runs anywhere that runs containers (Fly.io, Render, a VPS). `dist/` alone also works on any static host if you don't need the contact form.
