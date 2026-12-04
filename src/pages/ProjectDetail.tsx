import { Link, useParams } from 'react-router-dom';
import { findProject, projects } from '../content';
import { useI18n } from '../i18n';
import { ExternalLink } from '../components/ExternalLink';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { ProjectCover } from '../components/ProjectCover';
import { ProjectRow } from '../components/ProjectRow';
import { SectionHead } from '../components/SectionHead';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug } = useParams();
  const { lang, t, to } = useI18n();
  const project = findProject(slug);
  if (!project) return <NotFound />;
  const pt = project.text[lang];
  const others = projects.filter((p) => p.slug !== project.slug && p.featured).slice(0, 3);

  return (
    <>
      <PageHeader title={pt.title} intro={pt.tagline}>
        <nav aria-label={t.nav.breadcrumb} className="breadcrumbs">
          <ol>
            <li><Link to={to('/')}>{t.nav.home}</Link></li>
            <li><Link to={to('/projects/')}>{t.nav.projects}</Link></li>
            <li aria-current="page">{pt.title}</li>
          </ol>
        </nav>
      </PageHeader>

      <article className="section detail-section">
        <div className="container detail">
          <div className="detail-main">
            <ProjectCover project={project} className="detail-cover" eager />
            <p className="detail-summary">{pt.summary}</p>
            <h2>{t.projects.highlights}</h2>
            <ol className="num-list">
              {pt.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
            {project.screenshots.length > 0 && (
              <div className="shots">
                {project.screenshots.map((s) => (
                  <figure key={s.src} className="shot">
                    <img src={s.src} alt={s.alt[lang]} loading="lazy" decoding="async" />
                  </figure>
                ))}
              </div>
            )}
          </div>
          <aside className="detail-side" aria-label={t.projects.stack}>
            <dl className="facts">
              {project.status && (
                <div>
                  <dt>{t.projects.statusLabel}</dt>
                  <dd><span className={`badge badge-${project.status}`}>{t.projects.status[project.status]}</span></dd>
                </div>
              )}
              <div>
                <dt>{t.projects.year}</dt>
                <dd className="mono">{project.year}</dd>
              </div>
            </dl>
            <h2 className="eyebrow">{t.projects.stack}</h2>
            <ul className="tags">
              {project.stack.map((s) => (
                <li key={s} className="tag" dir="ltr">{s}</li>
              ))}
            </ul>
            <div className="stack-actions">
              {project.live && (
                <ExternalLink className="btn btn-primary" href={project.live}>
                  {t.projects.live}
                </ExternalLink>
              )}
              {project.download && (
                <ExternalLink className={project.live ? 'btn btn-ghost' : 'btn btn-primary'} href={project.download}>
                  {t.projects.download}
                </ExternalLink>
              )}
              <ExternalLink className="btn btn-ghost" href={project.repo}>
                <Icon name="github" className="icon icon-sm" />
                {t.projects.source}
              </ExternalLink>
            </div>
          </aside>
        </div>
      </article>

      <section className="section section-tint" aria-labelledby="others-title">
        <div className="container">
          <SectionHead id="others-title" title={t.projects.otherProjects} />
          <div className="rows">
            {others.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={i} />
            ))}
          </div>
          <p className="section-foot">
            <Link className="btn btn-primary" to={to('/projects/')}>
              {t.projects.back}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
