import { onScroll, clamp } from './scroll.js';

// Proces jako zwarta oś: linia wypełnia się w rytm przewijania, etapy zapalają się po kolei.
// Desktop: oś pozioma nad pięcioma kolumnami. Mniejsze ekrany: oś pionowa po lewej.
export function initProcess(section, { animate }) {
  if (!section) return;
  const list = section.querySelector('[data-steps]');
  const steps = [...section.querySelectorAll('[data-step]')];
  const wide = window.matchMedia('(min-width: 1024px)');

  if (!animate) {
    list.style.setProperty('--p', '1');
    steps.forEach((step) => step.classList.add('is-on'));
    return;
  }

  onScroll(() => {
    const vh = window.innerHeight;
    const rect = list.getBoundingClientRect();
    // Desktop: całą oś przechodzimy, gdy lista jedzie od 85% do 35% wysokości ekranu.
    const p = wide.matches
      ? clamp((vh * 0.85 - rect.top) / (vh * 0.5))
      : clamp((vh * 0.7 - rect.top) / rect.height);
    list.style.setProperty('--p', p.toFixed(4));
    steps.forEach((step, i) => step.classList.toggle('is-on', p >= i / steps.length));
  }, section);
}
