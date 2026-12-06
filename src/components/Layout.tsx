import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useParams } from 'react-router-dom';
import { isLang } from '../i18n/languages';
import { useI18n } from '../i18n';
import { applyHead, getHead } from '../seo/head';
import { NotFound } from '../pages/NotFound';
import { A11yPanel } from './A11yPanel';
import { ConsentBanner } from './ConsentBanner';
import { Footer } from './Footer';
import { Header } from './Header';

/** Reveal-on-scroll: elements with .reveal fade in once when they enter the viewport. */
function useReveal(key: string) {
  useEffect(() => {
    const pending = () => Array.from(document.querySelectorAll('.reveal:not(.is-visible)'));
    if (!('IntersectionObserver' in window)) {
      pending().forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    // observe() is a no-op for elements that are already observed.
    const scan = () => pending().forEach((el) => io.observe(el));
    scan();
    // Content added without a page change (e.g. the project filter) must be revealed too.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [key]);
}

export function Layout() {
  const { lang: param } = useParams();
  const { pathname, hash } = useLocation();
  const { t } = useI18n();
  const valid = isLang(param);

  // Keep <head> in sync, and after client-side navigation move focus to the new
  // page's main content, so keyboard and screen-reader users start at the top.
  const firstRender = useRef(true);
  useEffect(() => {
    applyHead(getHead(pathname));
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!hash) {
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  useReveal(pathname);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {valid ? <Outlet /> : <NotFound />}
      </main>
      <Footer />
      <A11yPanel />
      <ConsentBanner />
    </>
  );
}
