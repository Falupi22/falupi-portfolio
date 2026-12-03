import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';

export function Footer() {
  const { t, to } = useI18n();
  return (
    <footer className="site-footer">
      <div className="wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" focusable="false">
          <path d="M0 40c240 40 480 40 720 0s480-40 720 0v40H0Z" fill="currentColor" />
        </svg>
      </div>
      <div className="footer-inner">
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">{t.name}</p>
            <p>{t.footer.tagline}</p>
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
            </ul>
          </nav>
        </div>
        <div className="container footer-bottom">
          <p>
            © {new Date().getFullYear()} {t.name}. {t.footer.rights}
          </p>
          <a href="#top">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
