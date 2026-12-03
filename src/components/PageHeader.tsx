import type { ReactNode } from 'react';

/** The top of inner pages: a blueprint grid with the page's single <h1>. */
export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="page-header">
      <div className="page-grid" aria-hidden="true" />
      <div className="container page-header-inner">
        {children}
        <h1>
          {title}
          <span className="accent-dot" aria-hidden="true">
            .
          </span>
        </h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </div>
  );
}
