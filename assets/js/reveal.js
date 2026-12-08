import { splitWords } from './split.js';

// Wejścia sekcji: nagłówki słowo po słowie, bloki z dołu, zdjęcia spod maski. Każde odpala się raz.
export function initReveals(root = document) {
  root.querySelectorAll('[data-split]:not(.hero [data-split])').forEach((el) => splitWords(el));

  const targets = root.querySelectorAll('[data-split]:not(.hero [data-split]), [data-reveal], [data-mask]');
  const io = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    visible.forEach((entry, index) => {
      const el = entry.target;
      if (el.hasAttribute('data-reveal')) el.style.setProperty('--d', `${index * 90}ms`);
      el.classList.add('is-in');
      if (el.hasAttribute('data-mask')) {
        window.setTimeout(() => el.classList.add('is-done'), 1700);
      }
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  targets.forEach((el) => io.observe(el));
}
