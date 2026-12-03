import { Link, useParams } from 'react-router-dom';
import { findProject, projects } from '../content/projects';
import { useI18n } from '../i18n';
import { ExternalLink } from '../components/ExternalLink';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectCover } from '../components/ProjectCover';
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

      <article className="section">
        <div className="container detail">
          <div className="detail-main">
            <p className="detail-summary">{pt.summary}</p>
            <h2>{t.projects.highlights}</h2>
            <ul className="check-list">
              {pt.highlights.map((h) => (
                <li key={h}>
                  <Icon name="check" className="icon icon-sm" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="detail-side card" aria-label={t.projects.stack}>
            <ProjectCover icon={project.icon} />
            <dl className="facts">
              {project.status && (
                <div>
                  <dt className="sr-only">Status</dt>
                  <dd><span className={`badge badge-${project.status}`}>{t.projects.status[project.status]}</span></dd>
                </div>
              )}
              <div>
                <dt>{t.projects.year}</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>
            <h2 className="h3">{t.projects.stack}</h2>
            <ul className="chips">
              {project.stack.map((s) => (
                <li key={s} className="chip" dir="ltr">{s}</li>
              ))}
            </ul>
            <div className="stack-actions">
              {project.live && (
                <ExternalLink className="btn btn-primary" href={project.live}>
                  {t.projects.live}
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
          <header className="section-head">
            <h2 id="others-title">{t.projects.otherProjects}</h2>
          </header>
          <div className="grid cards-grid">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="center">
            <Link className="btn btn-primary" to={to('/projects/')}>{t.projects.back}</Link>
          </p>
        </div>
      </section>
    </>
  );
}
