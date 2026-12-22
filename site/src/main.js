import './styles/tokens.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/featured.css';
import './styles/about.css';
import './styles/contact.css';
import { startCursor } from './js/cursor.js';
import { canEnhance, startController } from './js/controller.js';

const root = document.documentElement;
root.classList.add('js');

// Theme: blue (default) or green, remembered.
const themeBtn = document.getElementById('theme');
const metaTheme = document.querySelector('meta[name="theme-color"]');
const COLORS = { blue: '#0B1A4A', green: '#0A2A20' };
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn?.setAttribute('aria-pressed', String(t === 'green'));
  themeBtn?.setAttribute('aria-label', `Switch colour theme to ${t === 'green' ? 'blue' : 'green'}`);
  metaTheme?.setAttribute('content', COLORS[t]);
  try { localStorage.setItem('tk-theme', t); } catch {}
}
let saved = null;
try { saved = localStorage.getItem('tk-theme'); } catch {}
if (saved === 'green') setTheme('green');
themeBtn?.addEventListener('click', () => setTheme(root.dataset.theme === 'green' ? 'blue' : 'green'));

if (canEnhance()) {
  root.classList.add('is-enhanced');
  startController();
}

const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Contact form: post to the same Formspree endpoint as before, no page reload; falls back to a normal POST without JS.
const form = document.querySelector('.cform');
if (form) {
  const status = form.querySelector('.cform-status');
  const btn = form.querySelector('button');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'cform-status';
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const label = btn.firstChild.textContent;
    btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      status.textContent = 'Thanks, your message is on its way. I will reply within 24 hours.';
      status.classList.add('ok');
    } catch {
      status.textContent = 'That did not send. Please try again, or message me on WhatsApp.';
      status.classList.add('err');
    } finally {
      btn.disabled = false; btn.firstChild.textContent = label;
    }
  });
}

// Capability cards: jump to the matching project step in Featured work, and rise in one after another.
const cards = document.querySelectorAll('#skills .card');
if (cards.length) {
  const feat = document.getElementById('featured');
  cards.forEach((c) => c.addEventListener('click', (e) => {
    if (!root.classList.contains('is-enhanced') || !feat) return;
    e.preventDefault();
    const span = feat.offsetHeight - innerHeight;
    scrollTo({ top: feat.offsetTop + span * ((+c.dataset.step + 0.5) / 4), behavior: 'smooth' });
  }));
  if (root.classList.contains('is-enhanced') && 'IntersectionObserver' in window) {
    root.classList.add('reveal-cards');
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.25 });
    cards.forEach((c, i) => { c.style.setProperty('--d', i * 90 + 'ms'); io.observe(c); });
  }
}

// Stack: heading, then each column, then each tile fade up in sequence.
if (root.classList.contains('is-enhanced') && 'IntersectionObserver' in window) {
  const items = [];
  document.querySelectorAll('#stack .head').forEach((el) => { el.style.setProperty('--d', '0ms'); items.push(el); });
  document.querySelectorAll('#stack .col').forEach((col, ci) => {
    const h = col.querySelector('h3');
    h.style.setProperty('--d', 120 + ci * 140 + 'ms'); items.push(h);
    col.querySelectorAll('li').forEach((li, i) => { li.style.setProperty('--d', 220 + ci * 140 + i * 60 + 'ms'); items.push(li); });
  });
  root.classList.add('reveal-stack');
  items.forEach((el) => el.classList.add('rv'));
  const io2 = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io2.unobserve(en.target); } }), { threshold: 0.2 });
  items.forEach((el) => io2.observe(el));
}

startCursor();

// Mobile side pane
{
  const btn = document.getElementById('menu'), nav = document.getElementById('nav'), scrim = document.getElementById('scrim');
  const set = (open) => { root.classList.toggle('menu-open', open); btn?.setAttribute('aria-expanded', String(open)); btn?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  btn?.addEventListener('click', () => set(!root.classList.contains('menu-open')));
  scrim?.addEventListener('click', () => set(false));
  nav?.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width: 721px)').addEventListener('change', () => set(false));
}
