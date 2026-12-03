import { useLocation } from 'react-router-dom';
import { profile } from '../content';
import he, { type Dict } from './ui/he';
import en from './ui/en';
import es from './ui/es';
import { LANG_META, localePath, splitPath, type Lang } from './languages';

/** Fills "{name}" in page titles and descriptions with the name from content/profile.yml. */
function withName(d: Dict, name: string): Dict {
  const safe = JSON.stringify(name).slice(1, -1);
  return { ...d, meta: JSON.parse(JSON.stringify(d.meta).replaceAll('{name}', safe)) };
}

export const dicts: Record<Lang, Dict> = {
  he: withName(he, profile.name.he),
  en: withName(en, profile.name.en),
  es: withName(es, profile.name.es),
};

/** Current language, its dictionary and a helper to build links in that language. */
export function useI18n() {
  const { pathname } = useLocation();
  const [lang, rest] = splitPath(pathname);
  return {
    lang,
    rest,
    t: dicts[lang],
    name: profile.name[lang],
    dir: LANG_META[lang].dir,
    to: (path = '/') => localePath(lang, path),
  };
}
