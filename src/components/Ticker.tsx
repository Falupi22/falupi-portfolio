import { useState } from 'react';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

/**
 * A strip of words that scrolls sideways. The words are listed once for screen
 * readers (the visual copy used to loop seamlessly is aria-hidden), and the
 * pause button satisfies WCAG 2.2.2 (moving content can be stopped).
 * Motion also stops with the OS "reduce motion" setting or the accessibility menu.
 */
export function Ticker({ items }: { items: string[] }) {
  const { t } = useI18n();
  const [paused, setPaused] = useState(false);
  if (!items.length) return null;

  const row = (copy: boolean) => (
    <ul className="ticker-row" aria-hidden={copy || undefined}>
      {items.map((it) => (
        <li key={it} dir="ltr">
          {it}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`ticker${paused ? ' is-paused' : ''}`}>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button type="button" className="ticker-toggle" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <Icon name={paused ? 'play' : 'pause'} className="icon icon-sm" />
        <span className="sr-only">{t.hero.tickerPause}</span>
      </button>
    </div>
  );
}
