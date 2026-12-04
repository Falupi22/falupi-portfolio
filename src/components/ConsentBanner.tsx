import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { OPEN_CONSENT_EVENT, initAnalytics, readConsent, setConsent, type Consent } from '../analytics';
import { site } from '../config/site';
import { useI18n } from '../i18n';

/**
 * Cookie banner: analytics stay off until the visitor clicks "Accept".
 * Accept and Decline are equally prominent, and the footer's "Cookie settings"
 * link reopens it so the choice can be changed at any time.
 * Not rendered in the prerendered HTML (the choice is only known in the browser).
 */
export function ConsentBanner() {
  const { t, to } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!site.gtmId) return;
    initAnalytics();
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (value: Consent) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <section className="consent" aria-labelledby="consent-title">
      <h2 id="consent-title" className="consent-title">
        {t.consent.title}
      </h2>
      <p className="consent-text">
        {t.consent.text}{' '}
        <Link to={to('/privacy/')}>{t.consent.policy}</Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="btn btn-primary btn-small" onClick={() => choose('granted')}>
          {t.consent.accept}
        </button>
        <button type="button" className="btn btn-ghost btn-small" onClick={() => choose('denied')}>
          {t.consent.decline}
        </button>
      </div>
    </section>
  );
}
