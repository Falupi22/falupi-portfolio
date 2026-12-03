import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { LANGS, LANG_META, localePath } from '../i18n/languages';
import { Icon } from './Icon';

/** Links to the same page in the other languages. */
export function LanguageSwitcher() {
  const { lang, rest, t } = useI18n();
  return (
    <nav className="lang-switch" aria-label={t.nav.language}>
      <Icon name="globe" className="icon icon-sm" />
      <ul>
        {LANGS.map((l) => (
          <li key={l}>
            {l === lang ? (
              <span className="lang-current" aria-current="true" lang={l}>
                {LANG_META[l].short}
              </span>
            ) : (
              <Link
                to={localePath(l, rest)}
                hrefLang={l}
                lang={l}
                aria-label={`${t.nav.switchTo}${LANG_META[l].label}`}
                onClick={() => {
                  try {
                    localStorage.setItem('lang', l);
                  } catch {
                    /* storage disabled */
                  }
                }}
              >
                {LANG_META[l].short}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
