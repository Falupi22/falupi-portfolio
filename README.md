# Tal Frumkin: portfolio site

Personal site showcasing my GitHub projects and my writing services (development, copywriting, poetry).
Hebrew is the main language, with English and Spanish versions. Blue and white design.

- **Pages:** home, projects, a page per project, services (with poetry samples), contact, privacy policy, accessibility statement, 404.
- **URLs:** `/he/…`, `/en/…`, `/es/…`. `/` redirects to `/he/`.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173 . The contact form works locally too
npm run build        # typecheck + client build + prerender into dist/
npm run check:seo    # checks every built page (title, description, canonical, hreflang, h1...)
npm run lint         # ESLint, including jsx-a11y accessibility rules (strict)
npm run preview      # serve dist/ (no /api here: use `npm run dev` to try the form)
```

Node 20 or newer.

## Architecture

```
api/contact.ts          Contact form endpoint (Vercel Function, Web Request/Response)
public/                 Static files: icons, og.png, site-init.js, manifest
scripts/prerender.mjs   Renders every route to static HTML + sitemap.xml, robots.txt, 404.html
scripts/check-seo.mjs   Post-build SEO/a11y gate (also runs in CI)
src/
  config/site.ts        Site URL, GitHub/LinkedIn links, photo, dates  ← edit first
  content/
    projects.ts         All projects, in 3 languages                   ← edit to add projects
    poems.ts            Poetry samples on the Services page            ← replace placeholders
    ui/he.ts en.ts es.ts  All interface text, meta titles/descriptions, legal pages
  i18n/                 Languages, RTL/LTR, path helpers, useI18n() hook
  seo/head.ts           <title>, meta, canonical, hreflang, Open Graph, JSON-LD (one source for build and browser)
  components/           Header, Footer, LanguageSwitcher, A11yPanel, ProjectCard, ...
  pages/                Home, Projects, ProjectDetail, Services, Contact, Legal, NotFound
  styles/global.css     The whole design (plain CSS, logical properties for RTL/LTR)
  entry-server.tsx      Build-time render entry
  main.tsx              Browser entry (hydrates the prerendered HTML)
tools/make_images.py    Regenerates og.png and the PNG icons (Pillow)
vercel.json             Build settings, "/" redirect, security headers (strict CSP), caching
.github/workflows/ci.yml  Lint + build + SEO check on every push/PR
```

### How a page is built

1. `vite build` bundles the React app.
2. `vite build --ssr` bundles `entry-server.tsx` for Node.
3. `scripts/prerender.mjs` renders each of the 42 routes (14 pages × 3 languages) to its own `dist/<lang>/<page>/index.html`, with the correct `<html lang dir>` and a full `<head>`. It also writes `sitemap.xml` (with hreflang alternates), `robots.txt` and `404.html`.

Search engines and link previews get finished HTML. In the browser React **hydrates** it and navigation after that is client-side. `<head>` stays in sync through `applyHead()`.

## Tech choices, and why

| Choice | Why |
|---|---|
| **React + TypeScript + Vite** | Small, fast and familiar. TypeScript checks that every language file has every key, so a missing translation fails the build. |
| **Static prerendering, not an SPA** | Full HTML for SEO and fast first paint, with no server to run or pay for. I used a 60-line script with React's own `renderToString` instead of a framework (Next/Astro), so there is less to learn and upgrade. |
| **No CSS framework** | One readable CSS file, about 28 KB. Logical properties (`margin-inline-start`…) make one stylesheet work for RTL and LTR. |
| **Self-hosted font (Heebo via @fontsource)** | It covers Hebrew and Latin, and no request goes to Google, which is better for privacy and the CSP. |
| **Content in TS files** | No CMS to host. Editing is a text change plus a push, and Vercel redeploys. |
| **Vercel Function + Resend for the form** | No backend to maintain. Messages are emailed and not stored, which keeps the privacy policy simple. |
| **Generated project covers (inline SVG)** | No screenshots to keep up to date. You can swap in real images later. |

### SEO

- Unique `<title>` and meta description per page and language (lengths checked by `check:seo`)
- `canonical`, `hreflang` he/en/es + `x-default` (Hebrew) on every page and in the sitemap
- Open Graph + Twitter card (`public/og.png`, 1200×630)
- JSON-LD: `WebSite`, `Person`, `ProfilePage`, `CollectionPage` + `ItemList`, `SoftwareSourceCode` per project, `Service` per service, `ContactPage`, `BreadcrumbList`
- Semantic HTML, one `<h1>` per page, `robots.txt`, `sitemap.xml`, real 404 page with `noindex`
- About 84 KB gzipped JS, CSS in one file, fonts and assets cached immutably

### Accessibility (IS 5568 / WCAG 2.1 AA)

- Skip link, landmarks, headings in order, `aria-current` on navigation, focus moves to `<main>` on page change
- Visible focus ring, 44px+ touch targets, every text color ≥ 4.5:1 contrast
- Contact form: labels, required markers, an error summary with links to the fields, per-field errors linked with `aria-describedby`, and a live status region
- Built-in accessibility menu (no third-party overlay): text size, high contrast, highlighted links, readable font, stop animations. Settings are applied before first paint by `public/site-init.js`.
- `prefers-reduced-motion` respected. The typing effect and reveal animations switch off.
- Accessibility statement page; `eslint-plugin-jsx-a11y` (strict) runs on every lint

### Security

- Strict CSP: `script-src 'self'; style-src 'self'`, with no inline scripts or styles (`check:seo` fails the build if an inline `style=""` appears), `frame-ancestors 'none'`
- HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP
- Contact endpoint:
  - same-origin check, JSON only, body ≤ 16 KB
  - honeypot field, and submissions faster than 2.5 s are silently dropped
  - per-IP rate limit (5/hour, kept in memory)
  - NFC normalization, control and bidi-override characters stripped, length caps, server-side validation
- No cookies, no analytics, no secrets in the client. The Resend key is server-only.

> The rate limiter is in memory, so it only limits bursts within one function instance. If spam becomes a problem, move it to Upstash Redis or Vercel KV, or add Cloudflare Turnstile.

## Editing content

- **Add a project:** add an object to `src/content/projects.ts`. `featured: true` puts it on the home page. Its page, sitemap entry and JSON-LD are generated for you.
- **Poems:** replace the placeholders in `src/content/poems.ts` and remove `placeholder: true`.
- **Text, bio, services, legal pages:** `src/content/ui/he.ts` (and `en.ts`, `es.ts`). Lines marked `PERSONALIZE` are drafts for you to rewrite in your own voice.
- **Photo:** put e.g. `public/images/tal.jpg` (square, about 640px) and set `photo: '/images/tal.jpg'` in `src/config/site.ts`.
- **LinkedIn:** set `linkedin` in `src/config/site.ts`.
- **New page:** add a `<Route>` in `src/App.tsx`, its path in `sitePaths()` in `src/seo/head.ts`, and its `meta` entry in the three `ui/*.ts` files.
- **Images:** `python tools/make_images.py` regenerates `og.png` and the icons.

## Deploying (GitHub + Vercel)

Nothing has been pushed or deployed yet. When you are happy with it:

1. **Create the GitHub repo.** The GitHub CLI is not installed on this machine. Either install it (`winget install GitHub.cli`, then `gh auth login`) and run:
   ```bash
   gh repo create Falupi22/portfolio --public --source . --push
   ```
   or create an empty repo on github.com and run:
   ```bash
   git remote add origin https://github.com/Falupi22/portfolio.git
   git push -u origin main
   ```
2. **Vercel:** on vercel.com, choose *Add New → Project* and import the repo. `vercel.json` already sets the build. Add these environment variables (Production):
   - `RESEND_API_KEY`: from resend.com (free tier)
   - `CONTACT_TO`: the inbox that should receive messages
   - `CONTACT_FROM`: `Portfolio <onboarding@resend.dev>` for testing; an address on your verified domain later
   - `VITE_SITE_URL`: the final public URL, e.g. `https://<project>.vercel.app` or your domain (no trailing slash)
3. Every push to `main` redeploys. CI (GitHub Actions) runs lint, build and the SEO check on every push and PR.
4. **Custom domain (optional):** add it in Vercel → Domains, then update `VITE_SITE_URL` and redeploy.
5. **Search engines:** add the site in Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`.

**Form fallback without Resend:** point the form at Formspree instead. In `src/pages/Contact.tsx` change the `fetch('/api/contact')` URL to your Formspree endpoint and add `https://formspree.io` to `connect-src` in `vercel.json`. Formspree then stores the messages, so update the privacy policy too.
