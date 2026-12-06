import { Link } from 'react-router-dom';
import { services } from '../content';
import { useI18n } from '../i18n';
import { Icon } from '../components/Icon';
import { ExternalLink } from '../components/ExternalLink';
import { PageHeader } from '../components/PageHeader';

export function Services() {
  const { lang, t, to } = useI18n();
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
                {s.experimental && (
                  <p className="service-flags">
                    <span className="badge badge-exercise">{t.services.experimental}</span>
                  </p>
                )}
                <p>{st.body}</p>
                {st.note && (
                  <p className="service-note">
                    {st.note}
                  </p>
                )}
                {st.points.length > 0 && (
                  <ul className="dash-list">
                    {st.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {st.links.length > 0 && (
                  <div className="service-links">
                    <h3>{st.linksTitle}</h3>
                    <ul>
                      {st.links.map((l) => (
                        <li key={l.url}>
                          <ExternalLink href={l.url}>{l.title}</ExternalLink>
                          <span className="service-year">{l.year}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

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
