import React from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './Portfolio.jsx';
import './index.css';

const mount = () => createRoot(document.getElementById('root')).render(
  <Portfolio theme="Cinematic Ruby" />
);

// Splash screen (markup and styles in index.html): shown once per visit.
// The loader fills while the fonts and hero image load (at least MIN_MS, at most MAX_MS),
// then the site mounts so its entrance animation plays as the splash lifts away.
const splash = document.getElementById('gk-splash');
const skip = document.documentElement.classList.contains('gk-no-splash');

if (!splash || skip) {
  if (splash) splash.remove();
  mount();
} else {
  try { sessionStorage.setItem('gk-splash', '1'); } catch (e) {}
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN_MS = reduce ? 600 : 1700, MAX_MS = 4000;
  const fill = splash.querySelector('.gk-fill'), pct = splash.querySelector('.gk-pct');
  const start = performance.now();
  let ready = false, shown = 0, done = false;

  const fonts = document.fonts && document.fonts.load
    ? Promise.all([document.fonts.load("700 1em Syne"), document.fonts.load("400 1em Inter")]).catch(() => {})
    : Promise.resolve();
  const hero = new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = '/assets/hero-sheet.jpg'; });
  const timeout = new Promise((res) => setTimeout(res, MAX_MS));
  // reveal the mark once the display font is in (or after 400ms), so it never flashes in a fallback font
  Promise.race([fonts, new Promise((res) => setTimeout(res, 400))]).then(() => requestAnimationFrame(() => splash.classList.add('on')));
  Promise.race([Promise.all([fonts, hero]), timeout]).then(() => { ready = true; });

  const finish = () => {
    done = true;
    splash.classList.add('out');
    setTimeout(() => {
      mount();
      document.documentElement.classList.add('gk-no-splash');
      splash.classList.add('lift');
      splash.addEventListener('transitionend', () => splash.remove(), { once: true });
      setTimeout(() => splash.remove(), 1200);
    }, reduce ? 0 : 280);
  };

  const tick = (now) => {
    const t = Math.min(1, (now - start) / MIN_MS);
    const target = ready ? t : Math.min(t, 0.9);
    shown += (target - shown) * (target >= 1 ? 0.25 : 0.12);
    if (target >= 1 && shown > 0.995) shown = 1;
    fill.style.transform = 'scaleX(' + shown.toFixed(4) + ')';
    pct.textContent = Math.round(shown * 100) + '%';
    if (shown >= 1 && !done) { setTimeout(finish, 180); return; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
