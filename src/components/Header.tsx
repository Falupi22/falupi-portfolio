import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../content';
import { useI18n } from '../i18n';
import { Icon } from './Icon';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const { t, to, name } = useI18n();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { path: '/', label: t.nav.home, end: true },
    { path: '/projects/', label: t.nav.projects, end: false },
    { path: '/services/', label: t.nav.services, end: false },
    { path: '/contact/', label: t.nav.contact, end: false },
  ];

  return (
    <header id="top" className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to={to('/')} className="brand">
          <span className="brand-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand-name">{name}</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr-only">{open ? t.nav.closeMenu : t.nav.menu}</span>
        </button>

        <div className={`nav-wrap${open ? ' is-open' : ''}`}>
          <nav id="main-nav" aria-label={t.nav.main}>
            <ul className="nav-list">
              {links.map((l, i) => (
                <li key={l.path}>
                  <NavLink to={to(l.path)} end={l.end} className="nav-link">
                    <span className="nav-num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
