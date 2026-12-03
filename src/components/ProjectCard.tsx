import { Link } from 'react-router-dom';
import type { Project } from '../content/projects';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { ProjectCover } from './ProjectCover';

export function ProjectCard({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const { lang, t, to } = useI18n();
  const pt = project.text[lang];
  const H = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className="card project-card reveal">
      <ProjectCover icon={project.icon} />
      <div className="card-body">
        <div className="card-meta">
          {project.status && <span className={`badge badge-${project.status}`}>{t.projects.status[project.status]}</span>}
          <span className="muted">{project.year}</span>
        </div>
        <H className="card-title">
          <Link to={to(`/projects/${project.slug}/`)}>{pt.title}</Link>
        </H>
        <p className="card-tagline">{pt.tagline}</p>
        <ul className="chips" aria-label={t.projects.stack}>
          {project.stack.slice(0, 5).map((s) => (
            <li key={s} className="chip" dir="ltr">
              {s}
            </li>
          ))}
        </ul>
        <div className="card-actions">
          <Link className="btn btn-small btn-primary" to={to(`/projects/${project.slug}/`)} aria-label={t.projects.detailsAbout(pt.title)}>
            {t.projects.details}
            <Icon name="arrow" className="icon icon-sm flip-rtl" />
          </Link>
          <ExternalLink className="btn btn-small btn-ghost" href={project.repo}>
            <Icon name="github" className="icon icon-sm" />
            {t.projects.source}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
