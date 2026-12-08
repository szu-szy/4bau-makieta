import { onScroll, requestFrame, clamp } from './scroll.js';

// Realizacje: na desktopie galeria jedzie w poziomie przy przewijaniu (sekcja przyklejona),
// na mniejszych ekranach przewija się palcem albo przeciąganiem myszą. Filtr ukrywa kafle.
export function initWorks(section, { pin }) {
  if (!section) return;
  const track = section.querySelector('[data-works-track]');
  const viewport = section.querySelector('[data-works-viewport]');
  const fill = section.querySelector('[data-works-fill]');
  const buttons = [...section.querySelectorAll('[data-filter]')];
  const cards = [...track.children];
  const wide = window.matchMedia('(min-width: 1024px)');
  let maxX = 0;
  let pinned = false;

  function layout() {
    pinned = pin && wide.matches;
    section.classList.toggle('is-pinned', pinned);
    track.style.transform = '';
    if (!pinned) {
      section.style.height = '';
      return;
    }
    maxX = Math.max(0, track.scrollWidth - window.innerWidth);
    section.style.height = `${window.innerHeight + maxX}px`;
    requestFrame();
  }

  function progress() {
    if (pinned) {
      const top = section.getBoundingClientRect().top;
      const p = maxX ? clamp(-top / maxX) : 0;
      track.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px, 0, 0)`;
      return p;
    }
    const max = viewport.scrollWidth - viewport.clientWidth;
    return max > 0 ? viewport.scrollLeft / max : 0;
  }

  function paint() {
    const p = progress();
    const visible = cards.filter((card) => !card.hidden).length;
    const base = Math.min(1, 2 / Math.max(visible, 2));
    fill.style.setProperty('--p', (base + (1 - base) * p).toFixed(4));
  }

  onScroll(paint, section);
  viewport.addEventListener('scroll', paint, { passive: true });
  window.addEventListener('resize', () => { layout(); paint(); });
  wide.addEventListener('change', () => { layout(); paint(); });

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      let n = 0;
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.cat.split(' ').includes(filter);
        card.hidden = !show;
        card.classList.remove('is-entering');
        if (show) {
          void card.offsetWidth;
          card.style.setProperty('--d', `${n * 70}ms`);
          card.classList.add('is-entering');
          n += 1;
        }
      });
      viewport.scrollLeft = 0;
      layout();
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (pinned && window.scrollY > top) window.scrollTo({ top, behavior: 'instant' });
      paint();
    });
  });

  // Klawiatura w trybie przyklejonym: fokus na kaflu przewija stronę tak, żeby kafel był widoczny.
  track.addEventListener('focusin', (event) => {
    if (!pinned) return;
    const card = event.target.closest('.work');
    if (!card) return;
    const pad = parseFloat(getComputedStyle(track).paddingLeft);
    const p = clamp((card.offsetLeft - pad) / (maxX || 1));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * maxX, behavior: 'instant' });
  });

  // Przeciąganie myszą w trybie bez przyklejenia (dotyk działa natywnie).
  let drag = null;
  viewport.addEventListener('pointerdown', (event) => {
    if (pinned || event.pointerType !== 'mouse') return;
    drag = { x: event.clientX, left: viewport.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (Math.abs(dx) > 5) drag.moved = true;
    viewport.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (drag?.moved) {
      viewport.addEventListener('click', (e) => e.preventDefault(), { capture: true, once: true });
    }
    drag = null;
  });

  layout();
  window.addEventListener('load', () => { layout(); paint(); });
  document.fonts?.ready.then(() => { layout(); paint(); });
}
