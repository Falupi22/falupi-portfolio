import { useState } from 'react';
import { projects, moreRepos, type Category } from '../content/projects';
import { useI18n } from '../i18n';
import { ExternalLink } from '../components/ExternalLink';
import { PageHeader } from '../components/PageHeader';
import { ProjectCard } from '../components/ProjectCard';

const FILTERS: ('all' | Category)[] = ['all', 'web', 'backend', 'desktop', 'fun'];

export function Projects() {
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState<'all' | Category>('all');
  const shown = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <PageHeader title={t.projects.title} intro={t.projects.intro} />
      <section className="section" aria-label={t.projects.title}>
        <div className="container">
          <div className="filters" role="group" aria-label={t.projects.filterLabel}>
            {FILTERS.map((f) => (
              <button key={f} type="button" className="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t.projects.filters[f]}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {t.projects.showing(shown.length)}
          </p>
          <div className="grid cards-grid">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} headingLevel={2} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tint" aria-labelledby="more-title">
        <div className="container">
          <header className="section-head">
            <h2 id="more-title">{t.projects.moreTitle}</h2>
            <p>{t.projects.moreIntro}</p>
          </header>
          <ul className="repo-list">
            {moreRepos.map((r) => (
              <li key={r.repo} className="card repo-item">
                <ExternalLink href={r.repo} className="repo-name">
                  <span dir="ltr">{r.name}</span>
                </ExternalLink>
                <p>{r.text[lang]}</p>
                {r.lang !== '—' && <span className="chip" dir="ltr">{r.lang}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
