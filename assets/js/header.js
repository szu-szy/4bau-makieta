import { onScroll } from './scroll.js';

// Header: przezroczysty na hero, tło po przewinięciu, chowa się przy przewijaniu w dół i wraca w górę.
export function initHeader(header) {
  if (!header) return;
  let lastY = window.scrollY;

  onScroll(() => {
    const y = window.scrollY;
    const drawerOpen = document.body.classList.contains('is-locked');
    header.classList.toggle('is-scrolled', y > 40);
    if (!drawerOpen && Math.abs(y - lastY) > 6) {
      header.classList.toggle('is-hidden', y > lastY && y > window.innerHeight * 0.6);
      lastY = y;
    }
  });

  const links = new Map(
    [...header.querySelectorAll('.main-nav a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]),
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = links.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach((a) => a.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_link, id) => {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  });
}
