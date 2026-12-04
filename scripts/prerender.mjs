/**
 * Build step 3 of 3: writes a static, fully rendered HTML file for every page in
 * every language, plus sitemap.xml, robots.txt, 404.html and the "/" redirect page.
 *
 * Search engines and link previews get complete HTML with the right <title>,
 * description, canonical, hreflang and JSON-LD; the browser then hydrates it.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssr = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, allRoutes, sitePaths, LANGS, site } = ssr;

const template = await readFile(join(dist, 'index.html'), 'utf8');

function page(url) {
  const { html, head, lang, dir } = render(url);
  return template
    .replace('<html lang="he" dir="rtl">', `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html);
}

async function write(file, content) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

const routes = allRoutes();
for (const url of routes) {
  await write(join(dist, url, 'index.html'), page(url));
}

// 404 page (served by server/index.ts for unknown URLs, with a 404 status).
await write(join(dist, '404.html'), page('/he/__not-found__/'));
// 401 page (served by server/index.ts for /<lang>/unauthorized/ and blocked paths).
await write(join(dist, '401.html'), page('/he/unauthorized/'));
for (const lang of LANGS) await write(join(dist, '401', `${lang}.html`), page(`/${lang}/unauthorized/`));

// "/" -> "/he/". server/index.ts redirects; this file covers static-only hosts.
const target = `${site.url}/he/`;
await write(
  join(dist, 'index.html'),
  `<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<title>Tal Frumkin | טל פרומקין</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=/he/">
</head>
<body><p><a href="/he/">עברית</a> · <a href="/en/">English</a></p></body>
</html>
`,
);

// sitemap.xml with hreflang alternates for every page.
const today = new Date().toISOString().slice(0, 10);
const urls = sitePaths()
  .flatMap((rest) =>
    LANGS.map((lang) => {
      const loc = `${site.url}/${lang}${rest}`;
      const alts = [...LANGS.map((l) => [l, `${site.url}/${l}${rest}`]), ['x-default', `${site.url}/he${rest}`]]
        .map(([hl, href]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${href}"/>`)
        .join('\n');
      const priority = rest === '/' ? '1.0' : rest === '/projects/' || rest === '/services/' ? '0.8' : rest.startsWith('/projects/') ? '0.7' : '0.4';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n${alts}\n  </url>`;
    }),
  )
  .join('\n');
await write(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);

await write(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages + 404, sitemap.xml and robots.txt for ${site.url}`);
