/**
 * Post-build check (runs in CI): every page in dist/ must have the SEO and
 * accessibility basics. Fails the build with a list of problems otherwise.
 */
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const problems = [];
const seenTitles = new Map();
const seenDescriptions = new Map();

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name === 'index.html' && dir !== dist) out.push(p);
  }
  return out;
}

const files = await walk(dist);
for (const file of files) {
  const rel = file.slice(dist.length).split('\\').join('/');
  const html = await readFile(file, 'utf8');
  const need = (cond, msg) => cond || problems.push(`${rel}: ${msg}`);
  const lang = html.match(/<html lang="(\w+)" dir="(rtl|ltr)">/);
  need(lang, 'missing <html lang dir>');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  need(title && title.length >= 10 && title.length <= 70, `title length ${title?.length}`);
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  need(desc && desc.length >= 50 && desc.length <= 170, `description length ${desc?.length}`);
  need(/<link rel="canonical" href="https?:\/\/[^"]+\/"/.test(html), 'missing canonical');
  for (const hl of ['he', 'en', 'es', 'x-default']) need(html.includes(`hreflang="${hl}"`), `missing hreflang ${hl}`);
  need(html.includes('property="og:image"'), 'missing og:image');
  need(html.includes('application/ld+json'), 'missing JSON-LD');
  need((html.match(/<h1[\s>]/g) || []).length === 1, 'must have exactly one <h1>');
  need(html.includes('<main id="main"'), 'missing <main id="main">');
  need(html.includes('class="skip-link"'), 'missing skip link');
  need(!/<img(?![^>]*\balt=)[^>]*>/.test(html), 'img without alt');
  need(!/ style="/.test(html), 'inline style attribute (breaks the strict CSP)');
  const dupT = seenTitles.get(title);
  need(!dupT, `duplicate title with ${dupT}`);
  seenTitles.set(title, rel);
  const dupD = seenDescriptions.get(desc);
  need(!dupD, `duplicate description with ${dupD}`);
  seenDescriptions.set(desc, rel);
}

for (const f of ['sitemap.xml', 'robots.txt', '404.html']) {
  await readFile(join(dist, f)).catch(() => problems.push(`missing ${f}`));
}

if (problems.length) {
  console.error(`SEO check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO check passed for ${files.length} pages.`);
