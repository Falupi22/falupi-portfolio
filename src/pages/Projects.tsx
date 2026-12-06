import { useState } from 'react';
import { moreRepos, projects, type Category } from '../content';
import { useI18n } from '../i18n';
import { ExternalLink } from '../components/ExternalLink';
import { PageHeader } from '../components/PageHeader';
import { ProjectRow } from '../components/ProjectRow';
import { SectionHead } from '../components/SectionHead';

const FILTERS: ('all' | Category)[] = ['all', 'web', 'backend', 'desktop', 'plugins'];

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
                <span className="filter-count" aria-hidden="true">
                  {f === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f)).length}
                </span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {t.projects.showing(shown.length)}
          </p>
          <div className="rows">
            {shown.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} headingLevel={2} />
            ))}
          </div>
        </div>
      </section>
      {moreRepos.length > 0 && (
        <section className="section section-tint" aria-labelledby="more-title">
          <div className="container">
            <SectionHead id="more-title" title={t.projects.moreTitle} intro={t.projects.moreIntro} />
            <ul className="repo-list">
              {moreRepos.map((r) => (
                <li key={r.repo} className="repo-item">
                  <ExternalLink href={r.repo} className="repo-name">
                    <span dir="ltr">{r.name}</span>
                  </ExternalLink>
                  <p>{r.text[lang]}</p>
                  {r.language && (
                    <span className="tag" dir="ltr">
                      {r.language}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
