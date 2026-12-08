import { splitWords } from './split.js';
import { onScroll, clamp, reducedMotion } from './scroll.js';

// Hero: tytuł słowo po słowie spod maski, potem opis, przyciski i stopka. Zoom zdjęcia stoi poza ekranem.
export function prepareHero(hero) {
  if (!hero) return;
  const title = hero.querySelector('.hero__title');
  let index = 0;
  hero.querySelectorAll('[data-split]').forEach((el) => {
    index = splitWords(el, index);
  });
  title.classList.add('is-split');

  const items = hero.querySelectorAll('[data-hero-item]');
  items.forEach((el, i) => el.style.setProperty('--d', `${520 + i * 110}ms`));

  const io = new IntersectionObserver(([entry]) => {
    hero.classList.toggle('is-paused', !entry.isIntersecting);
  });
  io.observe(hero);

  // Przy przewijaniu treść hero odjeżdża wolniej i gaśnie, zdjęcie zostaje pod spodem.
  if (reducedMotion) return;
  const content = hero.querySelector('.hero__content');
  onScroll(() => {
    const p = clamp(window.scrollY / hero.offsetHeight);
    content.style.setProperty('--hy', `${(-p * 120).toFixed(1)}px`);
    content.style.setProperty('--ho', (1 - p * 1.4).toFixed(3));
  }, hero);
}

export function playHero(hero) {
  if (!hero) return;
  hero.classList.add('is-live');
  hero.querySelectorAll('[data-split]').forEach((el) => el.classList.add('is-in'));
}
