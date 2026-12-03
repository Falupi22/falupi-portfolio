import { site } from '../config/site';
import { useI18n } from '../i18n';
import { PageHeader } from '../components/PageHeader';

/** Privacy policy and accessibility statement share this layout; the text lives in src/i18n/ui/*.ts. */
export function Legal({ kind }: { kind: 'privacy' | 'accessibility' }) {
  const { lang, t } = useI18n();
  const sections = t.legal[kind];
  const title = kind === 'privacy' ? t.footer.privacy : t.footer.accessibility;
  const date = new Date(`${site.policiesUpdated}T12:00:00Z`).toLocaleDateString(
    { he: 'he-IL', en: 'en-GB', es: 'es-ES' }[lang],
    { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' },
  );
  return (
    <>
      <PageHeader title={title} />
      <div className="section">
        <div className="container prose">
          <p className="muted">
            {t.legal.updated} <time dateTime={site.policiesUpdated}>{date}</time>
          </p>
          {sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.length > 3 ? (
                <ul>
                  {s.p.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              ) : (
                s.p.map((p) => <p key={p}>{p}</p>)
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
