import { Link } from 'react-router-dom';
import { profile } from '../content';
import { openConsentSettings } from '../analytics';
import { site } from '../config/site';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

export function Footer() {
  const { lang, t, to, name } = useI18n();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <p className="footer-cta-title">{t.home.contactTitle}</p>
          <Link className="footer-big-link" to={to('/contact/')}>
            {t.hero.ctaContact}
            <Icon name="arrowUpRight" className="icon flip-rtl" />
          </Link>
          <p className="footer-cta-body">{t.home.contactBody}</p>
        </div>

        <div className="footer-grid">
          <div>
            <p className="footer-brand">{name}</p>
            <p className="footer-slogan">{profile.slogan[lang].join(' ')}</p>
            <p className="footer-social">
              <ExternalLink href={site.github}>
                <Icon name="github" className="icon icon-sm" /> GitHub
              </ExternalLink>
              {site.linkedin && (
                <ExternalLink href={site.linkedin}>
                  <Icon name="linkedin" className="icon icon-sm" /> LinkedIn
                </ExternalLink>
              )}
            </p>
          </div>
          <nav aria-label={t.nav.main}>
            <ul className="footer-links">
              <li><Link to={to('/projects/')}>{t.nav.projects}</Link></li>
              <li><Link to={to('/services/')}>{t.nav.services}</Link></li>
              <li><Link to={to('/contact/')}>{t.nav.contact}</Link></li>
            </ul>
          </nav>
          <nav aria-label={t.footer.legal}>
            <ul className="footer-links">
              <li><Link to={to('/privacy/')}>{t.footer.privacy}</Link></li>
              <li><Link to={to('/accessibility/')}>{t.footer.accessibility}</Link></li>
              {site.gtmId && (
                <li>
                  <button type="button" className="footer-link-button" onClick={openConsentSettings}>
                    {t.consent.settings}
                  </button>
                </li>
              )}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {name}. {t.footer.rights}
          </p>
          <a href="#top">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
