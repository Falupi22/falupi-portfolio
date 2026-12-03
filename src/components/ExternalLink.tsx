import type { ReactNode } from 'react';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

/** A link that opens in a new tab and says so to screen-reader users. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const { t } = useI18n();
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon name="external" className="icon icon-sm" />
      <span className="sr-only"> {t.projects.newTab}</span>
    </a>
  );
}
