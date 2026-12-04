import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { profile, projects } from '../content';
import { useI18n } from '../i18n';
import { Icon } from '../components/Icon';
import { site } from '../config/site';
import { ProjectRow } from '../components/ProjectRow';
import { RotatingRoles } from '../components/RotatingRoles';
import { SectionHead } from '../components/SectionHead';
import { Ticker } from '../components/Ticker';

/** Moves a soft light across the hero's blueprint grid with the pointer (decorative). */
function useSpotlight() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
    };
  }, []);
  return ref;
}

/** Decorative "build log" in the hero: the slogan, told as a deploy. */
function HeroTerminal() {
  return (
    <div className="terminal" aria-hidden="true" dir="ltr">
      <div className="terminal-bar">
        <span />
        <span />
        <span />
      </div>
      <pre className="terminal-body">
        <span className="t-line">
          <b>$</b> ship ./your-idea
        </span>
        <span className="t-line">
          <i>✓</i> build <em>0.8s</em>
        </span>
        <span className="t-line">
          <i>✓</i> tests <em>42/42</em>
        </span>
        <span className="t-line">
          <i>✓</i> deploy <em>live</em>
        </span>
        <span className="t-line t-total">
          your effort <em>0</em>
          <span className="t-caret" />
        </span>
      </pre>
    </div>
  );
}

/** How many featured projects the home page shows (the rest are on the projects page). */
const HOME_PROJECTS = 5;

export function Home() {
  const { lang, t, to, name } = useI18n();
  const featured = projects.filter((p) => p.featured).slice(0, HOME_PROJECTS);
  const heroRef = useSpotlight();
  const slogan = profile.slogan[lang];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title" ref={heroRef}>
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-top">
            <p className="hero-status">
              <span className="dot" aria-hidden="true" />
              {t.hero.status}
            </p>
            <p className="hero-byline">
              <span className="hero-name">{name}</span>
              <span aria-hidden="true"> / </span>
              <RotatingRoles roles={profile.roles[lang]} label={t.hero.rolesLabel} />
            </p>
          </div>

          <h1 id="hero-title" className="slogan">
            {slogan.map((line, i) => (
              <span key={line} className={`slogan-line${i === slogan.length - 1 ? ' slogan-mark' : ''}`}>
                <span className="slogan-inner">{line}</span>{' '}
              </span>
            ))}
          </h1>

          <div className="hero-bottom">
            <div>
              <p className="hero-intro">{profile.intro[lang]}</p>
              <div className="hero-actions">
                <Link className="btn btn-white" to={to('/projects/')}>
                  {t.hero.ctaProjects}
                  <Icon name="arrow" className="icon icon-sm flip-rtl" />
                </Link>
                <Link className="btn btn-outline-white" to={to('/contact/')}>
                  {t.hero.ctaContact}
                </Link>
              </div>
            </div>
            <HeroTerminal />
          </div>
        </div>
        <Ticker items={profile.ticker} />
      </section>

      <section id="featured" className="section" aria-labelledby="featured-title">
        <div className="container">
          <SectionHead num="01" id="featured-title" title={t.home.featuredTitle} intro={t.home.featuredIntro} />
          <div className="rows">
            {featured.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </div>
          <p className="section-foot">
            <Link className="btn btn-primary" to={to('/projects/')}>
              {t.home.allProjects}
              <Icon name="arrow" className="icon icon-sm flip-rtl" />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <div className="container">
          <SectionHead num="02" id="experience-title" title={t.home.experienceTitle} intro={profile.experience.summary[lang]} />
          <ol className="experience">
            {profile.experience.items.map((x) => (
              <li key={x.time.en} className="experience-item reveal">
                <p className="eyebrow">{x.time[lang]}</p>
                <h3 className="experience-title">{x.text[lang].title}</h3>
                <p>{x.text[lang].body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="skills-title">
        <div className="container">
          <SectionHead num="03" id="skills-title" title={t.home.skillsTitle} />
          <div className="toolbox">
            {profile.skills.map((g) => (
              <div key={g.title.en} className="toolbox-group reveal">
                <h3 className="eyebrow">{g.title[lang]}</h3>
                <ul className="toolbox-list">
                  {g.items.map((s) => (
                    <li key={s} dir="ltr">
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
        <div className="container">
          <SectionHead num="04" id="about-title" title={t.home.aboutTitle} />
          <div className="about">
            <div className="about-photo reveal">
              {profile.photo ? (
                <img src={profile.photo} alt={name} width="480" height="600" loading="lazy" decoding="async" />
              ) : (
                <span className="initials" aria-hidden="true">
                  {profile.initials}
                </span>
              )}
            </div>
            <div className="about-text reveal">
              {profile.about[lang].map((p, i) => (
                <p key={p} className={i === 0 ? 'about-lead' : undefined}>
                  {p}
                </p>
              ))}
              {profile.spoken.length > 0 && (
                <div className="spoken">
                  <h3 className="eyebrow">{t.home.languagesTitle}</h3>
                  <dl className="spoken-list">
                    {profile.spoken.map((l) => (
                      <div key={l.en.name} className="spoken-item">
                        <dt>
                          {l[lang].name} <span className="spoken-level">{l[lang].level}</span>
                        </dt>
                        <dd>{l[lang].note}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <a className="btn btn-primary cv-link" href={site.cv} download type="application/pdf" hrefLang="en">
                <Icon name="download" /> {t.home.cv}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="services-teaser-title">
        <div className="container band-inner reveal">
          <div>
            <p className="eyebrow">05</p>
            <h2 id="services-teaser-title">{t.home.servicesTitle}</h2>
            <p>{t.home.servicesBody}</p>
          </div>
          <Link className="btn btn-white" to={to('/services/')}>
            {t.home.servicesCta}
            <Icon name="arrow" className="icon icon-sm flip-rtl" />
          </Link>
        </div>
      </section>
    </>
  );
}
