// Wspólny harmonogram przewijania: jedna klatka rAF na zdarzenie, aktywne tylko sekcje w pobliżu ekranu.
const active = new Set();
let queued = false;

function frame() {
  queued = false;
  active.forEach((fn) => fn());
}

export function requestFrame() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(frame);
}

window.addEventListener('scroll', requestFrame, { passive: true });
window.addEventListener('resize', requestFrame);

export function onScroll(fn, el) {
  if (!el) {
    active.add(fn);
    fn();
    return;
  }
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) active.add(fn);
    else active.delete(fn);
    fn();
  }, { rootMargin: '25% 0px 25% 0px' });
  io.observe(el);
}

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
