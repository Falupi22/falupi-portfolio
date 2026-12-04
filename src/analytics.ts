/**
 * Google Tag Manager, loaded only after the visitor accepts analytics cookies.
 *
 * Nothing is sent to Google before consent: the GTM script is not even requested.
 * The choice is kept in localStorage ('consent' = 'granted' | 'denied').
 * The container ID is public (it ends up in the HTML), not a secret.
 * In GTM, add a "Google tag" with your GA4 ID (G-...) firing on "Initialization - All Pages";
 * GA4's enhanced measurement then counts page changes in this single-page app.
 */
import { site } from './config/site';

export type Consent = 'granted' | 'denied';
const KEY = 'consent';

type DataLayer = unknown[];
declare global {
  interface Window {
    dataLayer?: DataLayer;
  }
}

// GTM only treats a real `arguments` object as a gtag command (a plain array is ignored).
const gtag = function () {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ||= []).push(arguments);
} as (...args: unknown[]) => void;

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

let loaded = false;
function loadGtm() {
  if (loaded || !site.gtmId) return;
  loaded = true;
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(site.gtmId)}`;
  document.head.appendChild(s);
}

/** Removes Google Analytics cookies (_ga, _ga_XXXX) from this domain and its parent. */
function clearGaCookies() {
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim();
    if (!name.startsWith('_ga')) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* storage disabled: the choice lasts for this page view only */
  }
  if (value === 'granted') {
    loadGtm();
    return;
  }
  if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
  clearGaCookies();
}

/** Call once on page load: starts analytics if the visitor already agreed. */
export function initAnalytics() {
  if (readConsent() === 'granted') loadGtm();
}

/** Lets the footer's "Cookie settings" link reopen the banner. */
export const OPEN_CONSENT_EVENT = 'consent:open';
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
