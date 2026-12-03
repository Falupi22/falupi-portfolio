import type { CoverIcon, Project } from '../content';

/**
 * Project picture. Uses the project's cover image when content/projects/<slug>/
 * has one (`cover:` in project.yml); otherwise draws the project's line icon on
 * a blueprint grid. Decorative: the project title is always right next to it.
 */
const art: Record<CoverIcon, JSX.Element> = {
  bike: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="30" cy="62" r="16" />
      <circle cx="90" cy="62" r="16" />
      <path d="M30 62 48 34h30l12 28M48 34l14 28h-32M62 62 76 26h10M44 26h12" />
    </g>
  ),
  alert: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M60 18 98 84H22L60 18Z" strokeLinejoin="round" />
      <path d="M60 42v20M60 72v1" />
      <path className="pulse" d="M14 30a40 40 0 0 1 10-12M106 30a40 40 0 0 0-10-12" />
    </g>
  ),
  calendar: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <rect x="24" y="24" width="72" height="62" rx="4" />
      <path d="M24 42h72M44 16v14M76 16v14" />
      <path d="M44 62l10 10 22-20" />
    </g>
  ),
  chart: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 86h82M28 76V56M48 76V40M68 76V50M88 76V26" />
      <path d="M24 46 48 28l20 12 26-22" />
    </g>
  ),
  cloud: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M38 70h48a16 16 0 0 0 0-32 24 24 0 0 0-46-4 18 18 0 0 0-2 36Z" />
      <path d="M44 84h10M66 84h10M52 76v16M74 76v16" />
    </g>
  ),
  wifi: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M20 44a58 58 0 0 1 80 0M32 56a40 40 0 0 1 56 0M44 68a22 22 0 0 1 32 0" />
      <circle cx="60" cy="80" r="4" fill="currentColor" />
    </g>
  ),
  cube: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M60 14 98 34v42L60 96 22 76V34L60 14Z" />
      <path d="M22 34l38 20 38-20M60 54v42" />
      <path d="M36 52h8v8h-8zM74 60h8v8h-8zM40 70h8v8h-8z" fill="currentColor" />
    </g>
  ),
  puzzle: (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M26 30h20a8 8 0 1 1 16 0h20v20a8 8 0 1 1 0 16v20H62a8 8 0 1 0-16 0H26V66a8 8 0 1 0 0-16V30Z" />
    </g>
  ),
};

export function ProjectCover({ project, className = '', eager = false }: { project: Project; className?: string; eager?: boolean }) {
  return (
    <div className={`cover ${project.cover ? 'cover-image' : 'cover-art'} ${className}`} aria-hidden="true">
      {project.cover ? (
        <img src={project.cover} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" width="1200" height="800" />
      ) : (
        <svg viewBox="0 0 120 100" width="120" height="100" focusable="false">
          {art[project.icon]}
        </svg>
      )}
    </div>
  );
}
