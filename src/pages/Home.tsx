import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { projects } from '../content/projects';
import { useI18n } from '../i18n';
import { Icon } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { RotatingRoles } from '../components/RotatingRoles';

export function Home() {
  const { t, to } = useI18n();
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob blob-1" />
          <span className="blob blob-2" />
          <span className="blob blob-3" />
          <span className="grid-overlay" />
        </div>
        <div className="container hero-inner">
          <p className="hero-hello">{t.hero.hello}</p>
          <h1 id="hero-title" className="hero-title">
            {t.name}
          </h1>
          <p className="hero-roles">
            <RotatingRoles roles={t.hero.roles} label={t.hero.rolesLabel} />
          </p>
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="hero-actions">
            <Link className="btn btn-light" to={to('/projects/')}>
              {t.hero.ctaProjects}
              <Icon name="arrow" className="icon icon-sm flip-rtl" />
            </Link>
            <Link className="btn btn-outline-light" to={to('/contact/')}>
              {t.hero.ctaContact}
            </Link>
          </div>
        </div>
        <a href="#featured" className="scroll-cue">
          <span className="sr-only">{t.hero.scroll}</span>
          <span className="mouse" aria-hidden="true" />
        </a>
      </section>

      <section id="featured" className="section" aria-labelledby="featured-title">
        <div className="container">
          <header className="section-head reveal">
            <h2 id="featured-title">{t.home.featuredTitle}</h2>
            <p>{t.home.featuredIntro}</p>
          </header>
          <div className="grid cards-grid">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="center">
            <Link className="btn btn-primary" to={to('/projects/')}>
              {t.home.allProjects}
              <Icon name="arrow" className="icon icon-sm flip-rtl" />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="skills-title">
        <div className="container">
          <header className="section-head reveal">
            <h2 id="skills-title">{t.home.skillsTitle}</h2>
          </header>
          <div className="grid skills-grid">
            {t.home.skills.map((g) => (
              <div key={g.title} className="card skill-card reveal">
                <h3>{g.title}</h3>
                <ul className="chips">
                  {g.items.map((s) => (
                    <li key={s} className="chip" dir="ltr">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="container about">
          <div className="about-photo reveal">
            {site.photo ? (
              <img src={site.photo} alt={t.name} width="320" height="320" loading="lazy" decoding="async" />
            ) : (
              <span className="initials" aria-hidden="true">
                {site.initials}
              </span>
            )}
          </div>
          <div className="about-text reveal">
            <h2 id="about-title">{t.home.aboutTitle}</h2>
            {t.home.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="services-teaser-title">
        <div className="container split reveal">
          <div>
            <h2 id="services-teaser-title">{t.home.servicesTitle}</h2>
            <p>{t.home.servicesBody}</p>
          </div>
          <Link className="btn btn-primary" to={to('/services/')}>
            {t.home.servicesCta}
            <Icon name="arrow" className="icon icon-sm flip-rtl" />
          </Link>
        </div>
      </section>

      <section className="section cta-band" aria-labelledby="cta-title">
        <div className="container center reveal">
          <h2 id="cta-title">{t.home.contactTitle}</h2>
          <p>{t.home.contactBody}</p>
          <Link className="btn btn-light" to={to('/contact/')}>
            {t.hero.ctaContact}
          </Link>
        </div>
      </section>
    </>
  );
}
