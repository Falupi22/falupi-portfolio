import { Link } from 'react-router-dom';
import { services } from '../content';
import { useI18n } from '../i18n';
import { Icon } from '../components/Icon';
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
