import { Link } from 'react-router-dom';
import type { Project } from '../content';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { Icon } from './Icon';
import { ProjectCover } from './ProjectCover';

/**
 * One line of the project index: number, title, tagline, stack, year and a
 * thumbnail. The whole row is clickable (the title link is stretched over it),
 * plus a link to the live site when the project has one (it sits above the stretched link).
 */
export function ProjectRow({ project, index, headingLevel = 3 }: { project: Project; index: number; headingLevel?: 2 | 3 }) {
  const { lang, t, to } = useI18n();
  const pt = project.text[lang];
  const H = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className="row reveal">
      <span className="row-num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="row-main">
        <H className="row-title">
          <Link className="row-link" to={to(`/projects/${project.slug}/`)}>
            {pt.title}
          </Link>
        </H>
        <p className="row-tagline">{pt.tagline}</p>
        <ul className="tags row-tags" aria-label={t.projects.stack}>
          {project.stack.slice(0, 4).map((s) => (
            <li key={s} className="tag" dir="ltr">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="row-meta">
        {project.status && <span className={`badge badge-${project.status}`}>{t.projects.status[project.status]}</span>}
        <span className="mono">{project.year}</span>
        {project.live && (
          <ExternalLink className="row-live" href={project.live}>
            <span dir="ltr">{new URL(project.live).hostname}</span>
          </ExternalLink>
        )}
      </div>
      <ProjectCover project={project} className="row-thumb" />
      <span className="row-arrow" aria-hidden="true">
        <Icon name="arrowUpRight" className="icon flip-rtl" />
      </span>
    </article>
  );
}
