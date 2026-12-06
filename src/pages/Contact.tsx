import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { useI18n } from '../i18n';
import { ExternalLink } from '../components/ExternalLink';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';

type Field = 'name' | 'email' | 'message' | 'consent';
type Status = 'idle' | 'sending' | 'sent' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { lang, t, to } = useI18n();
  const c = t.contact;
  const [errors, setErrors] = useState<Field[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function validate(form: HTMLFormElement): Field[] {
    const v = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '').trim();
    const bad: Field[] = [];
    if (v('name').length < 2) bad.push('name');
    if (!EMAIL_RE.test(v('email'))) bad.push('email');
    if (v('message').length < 10) bad.push('message');
    if (!(form.elements.namedItem('consent') as HTMLInputElement).checked) bad.push('consent');
    return bad;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const bad = validate(form);
    setErrors(bad);
    setServerError('');
    if (bad.length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const fd = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          email: fd.get('email'),
          subject: fd.get('subject'),
          message: fd.get('message'),
          website: fd.get('website'),
          consent: fd.get('consent') === 'on',
          startedAt: startedAt.current,
          lang,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
        setServerError(res.status === 429 ? c.errors.rate : c.errors.generic);
      }
    } catch {
      setStatus('error');
      setServerError(c.errors.generic);
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const has = (f: Field) => errors.includes(f);
  const describedBy = (f: Field, extra?: string) => [has(f) ? `${f}-error` : '', extra ?? ''].filter(Boolean).join(' ') || undefined;
  const Req = () => (
    <>
      <span aria-hidden="true" className="req">*</span>
      <span className="sr-only"> ({c.required})</span>
    </>
  );

  return (
    <>
      <PageHeader title={c.title} intro={c.intro} />
      <section className="section" aria-labelledby="form-title">
        <div className="container contact-layout">
          <div className="card form-card reveal">
            <h2 id="form-title">{c.formTitle}</h2>
            <p className="muted">{c.requiredNote}</p>

            {errors.length > 0 && (
              <div className="alert alert-error" ref={summaryRef} tabIndex={-1} role="alert">
                <p>{c.errors.summary}</p>
                <ul>
                  {errors.map((f) => (
                    <li key={f}>
                      <a href={`#${f}`}>{c.errors[f]}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div ref={statusRef} tabIndex={-1} aria-live="polite" className="status-region">
              {status === 'sent' && <p className="alert alert-success">{c.success}</p>}
              {status === 'error' && serverError && <p className="alert alert-error">{serverError}</p>}
            </div>

            <form noValidate onSubmit={onSubmit} className="form">
              <div className="field">
                <label htmlFor="name">
                  {c.name} <Req />
                </label>
                <input id="name" name="name" type="text" autoComplete="name" required maxLength={100}
                  aria-invalid={has('name') || undefined} aria-describedby={describedBy('name')} />
                {has('name') && <p id="name-error" className="field-error">{c.errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="email">
                  {c.email} <Req />
                </label>
                <input id="email" name="email" type="email" inputMode="email" autoComplete="email" dir="ltr" required maxLength={200}
                  aria-invalid={has('email') || undefined} aria-describedby={describedBy('email')} />
                {has('email') && <p id="email-error" className="field-error">{c.errors.email}</p>}
              </div>

              <div className="field">
                <label htmlFor="subject">{c.subject}</label>
                <select id="subject" name="subject" defaultValue="">
                  <option value="">{c.subjectPlaceholder}</option>
                  {c.subjectOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">
                  {c.message} <Req />
                </label>
                <textarea id="message" name="message" rows={6} required maxLength={5000}
                  aria-invalid={has('message') || undefined} aria-describedby={describedBy('message')} />
                {has('message') && <p id="message-error" className="field-error">{c.errors.message}</p>}
              </div>

              {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
              <div className="hp" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="field field-check">
                <input id="consent" name="consent" type="checkbox" required
                  aria-invalid={has('consent') || undefined} aria-describedby={describedBy('consent')} />
                <label htmlFor="consent">
                  {c.consent} <Req />{' '}
                  (<Link to={to('/privacy/')}>{c.privacyLink}</Link>)
                </label>
                {has('consent') && <p id="consent-error" className="field-error">{c.errors.consent}</p>}
              </div>

              <button className="btn btn-primary btn-block" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                {status === 'sending' ? c.sending : c.send}
                {status !== 'sending' && <Icon name="arrow" className="icon icon-sm flip-rtl" />}
              </button>
            </form>
          </div>

          <aside className="contact-side reveal" aria-labelledby="other-title">
            <h2 id="other-title" className="h3">{c.otherTitle}</h2>
            <ul className="contact-links">
              <li>
                <ExternalLink href={site.github}>
                  <Icon name="github" /> {c.github} <span dir="ltr">(@{site.githubUser})</span>
                </ExternalLink>
              </li>
              {site.linkedin && (
                <li>
                  <ExternalLink href={site.linkedin}>
                    <Icon name="linkedin" /> {c.linkedin}
                  </ExternalLink>
                </li>
              )}
              <li>
                <a href={site.cv} download type="application/pdf" hrefLang="en">
                  <Icon name="download" /> {c.cv}
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
