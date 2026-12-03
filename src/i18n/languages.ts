export const LANGS = ['he', 'en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** Hebrew is the main language: it is the x-default and where "/" redirects. */
export const DEFAULT_LANG: Lang = 'he';

export const LANG_META: Record<Lang, { label: string; short: string; dir: 'rtl' | 'ltr'; locale: string }> = {
  he: { label: 'עברית', short: 'עב', dir: 'rtl', locale: 'he_IL' },
  en: { label: 'English', short: 'EN', dir: 'ltr', locale: 'en_US' },
  es: { label: 'Español', short: 'ES', dir: 'ltr', locale: 'es_ES' },
};

export function isLang(value: string | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

/** Every page path below the language prefix. Add a page here and in App.tsx. */
export type PageKey = 'home' | 'projects' | 'project' | 'services' | 'contact' | 'privacy' | 'accessibility';

/** "/he/projects/" -> ["he", "/projects/"] */
export function splitPath(pathname: string): [Lang, string] {
  const parts = pathname.split('/').filter(Boolean);
  const lang = isLang(parts[0]) ? parts[0] : DEFAULT_LANG;
  const rest = isLang(parts[0]) ? parts.slice(1) : parts;
  return [lang, rest.length ? `/${rest.join('/')}/` : '/'];
}

export function localePath(lang: Lang, rest = '/'): string {
  return `/${lang}${rest.startsWith('/') ? rest : `/${rest}`}`;
}
