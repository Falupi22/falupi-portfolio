/* Runs before first paint (loaded synchronously in <head>, no inline script so the CSP stays strict).
   1. Marks that JS is available, which enables the reveal-on-scroll animations.
   2. Re-applies the saved accessibility settings so the page never flashes without them. */
(function () {
  var c = document.documentElement.classList;
  c.add('js');
  try {
    var p = JSON.parse(localStorage.getItem('a11y') || 'null');
    if (!p) return;
    if (p.contrast) c.add('a11y-contrast');
    if (p.links) c.add('a11y-links');
    if (p.font) c.add('a11y-font');
    if (p.motion) c.add('a11y-no-motion');
    if (p.scale >= 1 && p.scale <= 3) c.add('a11y-scale-' + p.scale);
  } catch {
    /* storage disabled */
  }
})();
