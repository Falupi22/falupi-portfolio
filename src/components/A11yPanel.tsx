import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

/**
 * Built-in accessibility menu (no third-party widget). Settings are classes on
 * <html>, saved in localStorage and re-applied before first paint by
 * public/site-init.js, so there is no flash.
 */
interface Prefs {
  scale: number; // 0..3 text-size steps
  contrast: boolean;
  links: boolean;
  font: boolean;
  motion: boolean; // true = animations stopped
}
const DEFAULTS: Prefs = { scale: 0, contrast: false, links: false, font: false, motion: false };
const KEY = 'a11y';

function apply(p: Prefs) {
  const c = document.documentElement.classList;
  c.toggle('a11y-contrast', p.contrast);
  c.toggle('a11y-links', p.links);
  c.toggle('a11y-font', p.font);
  c.toggle('a11y-no-motion', p.motion);
  for (let i = 1; i <= 3; i++) c.toggle(`a11y-scale-${i}`, p.scale === i);
}

export function A11yPanel() {
  const { t, to } = useI18n();
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved) setPrefs({ ...DEFAULTS, ...saved });
    } catch {
      /* ignore */
    }
  }, []);

  const update = (next: Prefs) => {
    setPrefs(next);
    apply(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage disabled */
    }
  };

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('h2')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const toggles: { key: 'contrast' | 'links' | 'font' | 'motion'; label: string }[] = [
    { key: 'contrast', label: t.a11y.contrast },
    { key: 'links', label: t.a11y.links },
    { key: 'font', label: t.a11y.font },
    { key: 'motion', label: t.a11y.motion },
  ];

  return (
    <div className="a11y">
      <button
        ref={buttonRef}
        type="button"
        className="a11y-button"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="a11y" />
        <span className="sr-only">{t.a11y.open}</span>
      </button>
      <div
        ref={panelRef}
        id="a11y-panel"
        className="a11y-panel"
        role="dialog"
        aria-labelledby="a11y-title"
        hidden={!open}
      >
        <div className="a11y-head">
          <h2 id="a11y-title" tabIndex={-1}>
            {t.a11y.title}
          </h2>
          <button
            type="button"
            className="icon-button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
          >
            <Icon name="close" />
            <span className="sr-only">{t.a11y.close}</span>
          </button>
        </div>
        <fieldset className="a11y-size">
          <legend>{t.a11y.textSize}</legend>
          <button type="button" onClick={() => update({ ...prefs, scale: Math.max(0, prefs.scale - 1) })} disabled={prefs.scale === 0}>
            <span aria-hidden="true">A−</span>
            <span className="sr-only">{t.a11y.smaller}</span>
          </button>
          <output aria-live="polite">{100 + prefs.scale * 12.5}%</output>
          <button type="button" onClick={() => update({ ...prefs, scale: Math.min(3, prefs.scale + 1) })} disabled={prefs.scale === 3}>
            <span aria-hidden="true">A+</span>
            <span className="sr-only">{t.a11y.bigger}</span>
          </button>
        </fieldset>
        <ul className="a11y-toggles">
          {toggles.map(({ key, label }) => (
            <li key={key}>
              <button type="button" aria-pressed={prefs[key]} onClick={() => update({ ...prefs, [key]: !prefs[key] })}>
                <span className="switch" aria-hidden="true" />
                {label}
              </button>
            </li>
          ))}
        </ul>
        <div className="a11y-foot">
          <button type="button" className="link-button" onClick={() => update(DEFAULTS)}>
            {t.a11y.reset}
          </button>
          <Link to={to('/accessibility/')} onClick={() => setOpen(false)}>
            {t.a11y.statement}
          </Link>
        </div>
      </div>
    </div>
  );
}
