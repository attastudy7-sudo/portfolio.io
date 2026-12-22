// The single scroll controller. No other scroll listeners are allowed anywhere.
// Owns: page progress, per-chapter --p, hash sync, and the capability gate.

export function canEnhance() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const c = navigator.connection;
  if (c && (c.saveData || /^(slow-2g|2g)$/.test(c.effectiveType || ''))) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 2) return false;
  return true;
}

export function startController() {
  const root = document.documentElement;
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = innerHeight;
    const max = root.scrollHeight - vh;
    root.style.setProperty('--page-p', max > 0 ? (scrollY / max).toFixed(4) : 0);
    let current = null;
    for (const el of chapters) {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      el.style.setProperty('--p', p.toFixed(4));
      const n = +el.dataset.steps;
      if (n) {
        const step = Math.min(n - 1, Math.floor(p * n));
        el.dataset.step = step;
        el.querySelectorAll('[data-l]').forEach((l) => l.toggleAttribute('data-on', +l.dataset.l <= step));
      }
      if (r.top <= vh * 0.5 && r.bottom > vh * 0.5) current = el;
    }
    document.querySelectorAll('.pill a[href^="#"]').forEach((a) => a.toggleAttribute('aria-current', false));
    if (current?.id) document.querySelector(`.pill a[href="#${current.id}"]`)?.setAttribute('aria-current', 'true');
    if (current?.id && location.hash !== `#${current.id}`) history.replaceState(null, '', `#${current.id}`);
  };

  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
}
