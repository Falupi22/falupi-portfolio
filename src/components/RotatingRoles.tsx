import { useEffect, useState } from 'react';

/**
 * Cycles through the roles with a typing effect. Screen readers get the full list
 * once (sr-only); the animated text is aria-hidden. Stops when the user prefers
 * reduced motion or turned animations off in the accessibility menu.
 */
export function RotatingRoles({ roles, label }: { roles: string[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [chars, setChars] = useState(roles[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const still =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('a11y-no-motion');
    if (still) return;
    const word = roles[index];
    let delay = deleting ? 45 : 85;
    if (!deleting && chars === word.length) delay = 2200;
    if (deleting && chars === 0) delay = 300;
    const id = window.setTimeout(() => {
      if (!deleting && chars === word.length) setDeleting(true);
      else if (deleting && chars === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setChars((c) => c + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [chars, deleting, index, roles]);

  return (
    <span className="roles">
      <span className="sr-only">
        {label}: {roles.join(', ')}
      </span>
      <span className="roles-text" aria-hidden="true">
        {roles[index].slice(0, chars)}
        <span className="caret" />
      </span>
    </span>
  );
}
