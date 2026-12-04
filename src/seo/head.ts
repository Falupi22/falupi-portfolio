/**
 * Everything that goes in <head> for a given URL: title, description, canonical,
 * hreflang alternates, Open Graph / Twitter tags and JSON-LD structured data.
 *
 * Used twice: by scripts/prerender.mjs to write static HTML (what search engines
 * and link previews read), and in the browser to keep <head> in sync while
 * navigating client-side.
 */
import { site } from '../config/site';
import { dicts } from '../i18n';
import { DEFAULT_LANG, LANGS, LANG_META, localePath, splitPath, type Lang } from '../i18n/languages';
import { findProject, profile, projects, services } from '../content';

export interface Head {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  ogType: 'website' | 'article' | 'profile';
  ogLocale: string;
  ogLocaleAlternates: string[];
  image: string;
  jsonLd: Record<string, unknown>[];
  noindex: boolean;
}

/** Every indexable path below a language prefix. */
export function sitePaths(): string[] {
  return ['/', '/projects/', ...projects.map((p) => `/projects/${p.slug}/`), '/services/', '/contact/', '/privacy/', '/accessibility/'];
}

/** Every indexable URL path, in every language. */
export function allRoutes(): string[] {
  return LANGS.flatMap((lang) => sitePaths().map((p) => localePath(lang, p)));
}

const abs = (path: string) => `${site.url}${path}`;
const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

function person(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': personId,
    name: profile.name[lang],
    alternateName: lang === 'he' ? profile.name.en : profile.name.he,
    url: abs(localePath(lang, '/')),
    image: abs(site.ogImage),
    jobTitle: profile.roles[lang][0],
    slogan: profile.slogan[lang].join(' '),
    knowsAbout: ['TypeScript', 'React', 'Node.js', 'Python', 'Nest.js', 'FastAPI', 'C#', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ', 'Docker', 'Kubernetes', 'Copywriting', 'Poetry'],
    knowsLanguage: ['he', 'en'],
    sameAs: [site.github, site.linkedin].filter(Boolean),
    address: { '@type': 'PostalAddress', addressCountry: site.country },
  };
}

function breadcrumbs(lang: Lang, items: { name: string; path: string }[]) {
  const t = dicts[lang];
  const all = [{ name: t.nav.home, path: '/' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(localePath(lang, it.path)),
    })),
  };
}

export function getHead(pathname: string): Head {
  const [lang, rest] = splitPath(pathname);
  const t = dicts[lang];
  const m = t.meta;
  const known = sitePaths().includes(rest);

  const errorMeta = rest === '/unauthorized/' ? m.unauthorized : m.notFound;
  let title = errorMeta.title;
  let description = errorMeta.description;
  let ogType: Head['ogType'] = 'website';
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: abs('/'),
      name: m.siteName,
      inLanguage: LANGS,
      publisher: { '@id': personId },
    },
  ];

  const page = (type: string, name: string, desc: string) => ({
    '@type': type,
    '@id': `${abs(localePath(lang, rest))}#webpage`,
    url: abs(localePath(lang, rest)),
    name,
    description: desc,
    inLanguage: lang,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
  });

  const project = rest.startsWith('/projects/') && rest !== '/projects/' ? findProject(rest.split('/')[2]) : undefined;

  if (rest === '/') {
    ({ title, description } = m.home);
    ogType = 'profile';
    graph.push(person(lang), page('ProfilePage', title, description));
  } else if (rest === '/projects/') {
    ({ title, description } = m.projects);
    graph.push(person(lang), page('CollectionPage', title, description), breadcrumbs(lang, [{ name: t.nav.projects, path: rest }]), {
      '@type': 'ItemList',
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: abs(localePath(lang, `/projects/${p.slug}/`)),
        name: p.text[lang].title,
      })),
    });
  } else if (project) {
    const pt = project.text[lang];
    const long = `${pt.title}: ${pt.tagline} | ${profile.name[lang]}`;
    title = long.length <= 65 ? long : `${pt.title} | ${t.nav.projects} | ${profile.name[lang]}`;
    description = pt.summary.length > 160 ? `${pt.summary.slice(0, 157).replace(/\s+\S*$/, '')}…` : pt.summary;
    ogType = 'article';
    graph.push(
      person(lang),
      page('WebPage', title, description),
      breadcrumbs(lang, [
        { name: t.nav.projects, path: '/projects/' },
        { name: pt.title, path: rest },
      ]),
      {
        '@type': 'SoftwareSourceCode',
        name: pt.title,
        description: pt.summary,
        codeRepository: project.repo,
        ...(project.live ? { url: project.live } : {}),
        programmingLanguage: project.stack.slice(0, 3),
        keywords: project.stack.join(', '),
        dateModified: String(project.year),
        inLanguage: lang,
        author: { '@id': personId },
      },
    );
  } else if (rest === '/services/') {
    ({ title, description } = m.services);
    graph.push(
      person(lang),
      page('WebPage', title, description),
      breadcrumbs(lang, [{ name: t.nav.services, path: rest }]),
      ...services.map((s) => ({
        '@type': 'Service',
        name: s.text[lang].title,
        description: s.text[lang].body,
        provider: { '@id': personId },
        areaServed: site.country,
        availableLanguage: ['he', 'en'],
      })),
    );
  } else if (rest === '/contact/') {
    ({ title, description } = m.contact);
    graph.push(person(lang), page('ContactPage', title, description), breadcrumbs(lang, [{ name: t.nav.contact, path: rest }]));
  } else if (rest === '/privacy/') {
    ({ title, description } = m.privacy);
    graph.push(page('WebPage', title, description), breadcrumbs(lang, [{ name: t.footer.privacy, path: rest }]));
  } else if (rest === '/accessibility/') {
    ({ title, description } = m.accessibility);
    graph.push(page('WebPage', title, description), breadcrumbs(lang, [{ name: t.footer.accessibility, path: rest }]));
  }

  return {
    lang,
    dir: LANG_META[lang].dir,
    title,
    description,
    canonical: abs(localePath(lang, rest)),
    alternates: known
      ? [
          ...LANGS.map((l) => ({ hreflang: l, href: abs(localePath(l, rest)) })),
          { hreflang: 'x-default', href: abs(localePath(DEFAULT_LANG, rest)) },
        ]
      : [],
    ogType,
    ogLocale: LANG_META[lang].locale,
    ogLocaleAlternates: LANGS.filter((l) => l !== lang).map((l) => LANG_META[l].locale),
    image: abs(site.ogImage),
    jsonLd: [{ '@context': 'https://schema.org', '@graph': graph }],
    noindex: !known,
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** <head> tags as an HTML string, for the prerendered pages. */
export function renderHead(h: Head): string {
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}">`,
    h.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">',
    h.noindex ? '' : `<link rel="canonical" href="${esc(h.canonical)}">`,
    ...h.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}">`),
    `<meta property="og:type" content="${h.ogType}">`,
    `<meta property="og:site_name" content="${esc(dicts[h.lang].meta.siteName)}">`,
    `<meta property="og:title" content="${esc(h.title)}">`,
    `<meta property="og:description" content="${esc(h.description)}">`,
    `<meta property="og:url" content="${esc(h.canonical)}">`,
    `<meta property="og:image" content="${esc(h.image)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(dicts[h.lang].meta.siteName)}">`,
    `<meta property="og:locale" content="${h.ogLocale}">`,
    ...h.ogLocaleAlternates.map((l) => `<meta property="og:locale:alternate" content="${l}">`),
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(h.title)}">`,
    `<meta name="twitter:description" content="${esc(h.description)}">`,
    `<meta name="twitter:image" content="${esc(h.image)}">`,
    ...h.jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}

/** Keeps <head> in sync during client-side navigation. */
export function applyHead(h: Head): void {
  const root = document.documentElement;
  root.lang = h.lang;
  root.dir = h.dir;
  document.title = h.title;
  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
    if (el) el.setAttribute(attr, value);
  };
  setMeta('meta[name="description"]', 'content', h.description);
  setMeta('link[rel="canonical"]', 'href', h.canonical);
  setMeta('meta[property="og:title"]', 'content', h.title);
  setMeta('meta[property="og:description"]', 'content', h.description);
  setMeta('meta[property="og:url"]', 'content', h.canonical);
  setMeta('meta[name="twitter:title"]', 'content', h.title);
  setMeta('meta[name="twitter:description"]', 'content', h.description);
  for (const a of h.alternates) setMeta(`link[rel="alternate"][hreflang="${a.hreflang}"]`, 'href', a.href);
  const ld = document.head.querySelector('script[type="application/ld+json"]');
  if (ld) ld.textContent = JSON.stringify(h.jsonLd[0]);
}
