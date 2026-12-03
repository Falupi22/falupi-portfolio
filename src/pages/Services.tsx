import { Link } from 'react-router-dom';
import { poems } from '../content/poems';
import { useI18n } from '../i18n';
import { LANG_META } from '../i18n/languages';
import { Icon, type IconName } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';

const ICONS: Record<string, IconName> = { dev: 'code', copy: 'pen', poetry: 'feather' };

export function Services() {
  const { lang, dir, t, to } = useI18n();
  return (
    <>
      <PageHeader title={t.services.title} intro={t.services.intro} />
      <section className="section" aria-label={t.services.title}>
        <div className="container grid services-grid">
          {t.services.items.map((s) => (
            <article key={s.id} id={s.id} className="card service-card reveal">
              <span className="service-icon">
                <Icon name={ICONS[s.id] ?? 'code'} />
              </span>
              <h2 className="h3">{s.title}</h2>
              <p>{s.body}</p>
              <ul className="check-list">
                {s.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" className="icon icon-sm" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="poetry-title">
        <div className="container">
          <header className="section-head reveal">
            <h2 id="poetry-title">{t.services.poetryTitle}</h2>
            <p>{t.services.poetryIntro}</p>
          </header>
          <div className="grid poems-grid">
            {poems.map((p) => (
              <figure key={p.title} className="card poem reveal" lang={p.lang} dir={LANG_META[p.lang].dir}>
                {p.placeholder && (
                  <span className="badge badge-placeholder" lang={lang} dir={dir}>
                    {t.services.placeholder}
                  </span>
                )}
                <figcaption className="poem-title">{p.title}</figcaption>
                <blockquote className="poem-body">
                  {p.body.split(/\n\s*\n/).map((stanza, i) => (
                    <p key={i}>{stanza}</p>
                  ))}
                </blockquote>
                {p.note && <p className="muted poem-note">{p.note}</p>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band" aria-labelledby="services-cta">
        <div className="container center reveal">
          <h2 id="services-cta">{t.services.ctaTitle}</h2>
          <p>{t.services.ctaBody}</p>
          <Link className="btn btn-light" to={to('/contact/')}>
            {t.services.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
