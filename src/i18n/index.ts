import { useLocation } from 'react-router-dom';
import he, { type Dict } from '../content/ui/he';
import en from '../content/ui/en';
import es from '../content/ui/es';
import { LANG_META, localePath, splitPath, type Lang } from './languages';

export const dicts: Record<Lang, Dict> = { he, en, es };

/** Current language, its dictionary and a helper to build links in that language. */
export function useI18n() {
  const { pathname } = useLocation();
  const [lang, rest] = splitPath(pathname);
  return {
    lang,
    rest,
    t: dicts[lang],
    dir: LANG_META[lang].dir,
    to: (path = '/') => localePath(lang, path),
  };
}
