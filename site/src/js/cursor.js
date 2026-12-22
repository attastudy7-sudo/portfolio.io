// Custom cursor: a dot that sits exactly on the pointer, plus a ring that trails it and swells over links.
// White with mix-blend-mode: difference (same approach as the reference), so they read on any colour field.
// Fine pointers only (mouse/trackpad); touch and keyboard users never see it.
export function startCursor() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const root = document.documentElement;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  [dot, ring].forEach((n) => { n.setAttribute('aria-hidden', 'true'); document.body.appendChild(n); });
  root.classList.add('has-cursor');

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = -100, y = -100, rx = x, ry = y, raf = 0, shown = false;
  const SELECT = 'a, button, summary, label, select, [role="button"], .card';
  const TEXT = 'input:not([type=checkbox]):not([type=radio]):not([type=submit]), textarea';

  const frame = () => {
    rx += (x - rx) * (reduce ? 1 : 0.18);
    ry += (y - ry) * (reduce ? 1 : 0.18);
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(frame) : 0;
  };
  const set = (cls, on) => { dot.classList.toggle(cls, on); ring.classList.toggle(cls, on); };

  addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (!shown) { shown = true; rx = x; ry = y; set('on', true); }
    const t = e.target instanceof Element ? e.target : null;
    set('link', !!t?.closest(SELECT));
    set('hide', !!t?.closest(TEXT)); // text fields keep the native I-beam
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  addEventListener('mousedown', () => set('down', true));
  addEventListener('mouseup', () => set('down', false));
  document.addEventListener('mouseleave', () => set('on', false));
  document.addEventListener('mouseenter', () => shown && set('on', true));
}
