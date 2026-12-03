import { Link } from 'react-router-dom';
import { poems, services } from '../content';
import { useI18n } from '../i18n';
import { LANG_META } from '../i18n/languages';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { SectionHead } from '../components/SectionHead';

export function Services() {
  const { lang, dir, t, to } = useI18n();
  return (
    <>
      <PageHeader title={t.services.title} intro={t.services.intro} />
      <section className="section" aria-label={t.services.title}>
        <div className="container services">
          {services.map((s, i) => {
            const st = s.text[lang];
            return (
              <article key={s.id} id={s.id} className="service reveal">
                <div className="service-head">
                  <span className="sec-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="service-icon">
                    <Icon name={s.icon} />
                  </span>
                </div>
                <h2 className="service-title">{st.title}</h2>
                <p>{st.body}</p>
                <ul className="dash-list">
                  {st.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {poems.length > 0 && (
        <section className="section section-tint" aria-labelledby="poetry-title">
          <div className="container">
            <SectionHead id="poetry-title" title={t.services.poetryTitle} intro={t.services.poetryIntro} />
            <div className="poems">
              {poems.map((p) => (
                <figure key={p.title} className="poem reveal" lang={p.language} dir={LANG_META[p.language].dir}>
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
                  {p.note && <p className="poem-note">{p.note}</p>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section band" aria-labelledby="services-cta">
        <div className="container band-inner reveal">
          <div>
            <h2 id="services-cta">{t.services.ctaTitle}</h2>
            <p>{t.services.ctaBody}</p>
          </div>
          <Link className="btn btn-white" to={to('/contact/')}>
            {t.services.cta}
            <Icon name="arrow" className="icon icon-sm flip-rtl" />
          </Link>
        </div>
      </section>
    </>
  );
}
