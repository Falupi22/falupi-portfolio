import type { ReactNode } from 'react';

/** The blue band at the top of inner pages, holding the page's single <h1>. */
export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="page-header">
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
      </div>
      <div className="container">
        {children}
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </div>
  );
}
