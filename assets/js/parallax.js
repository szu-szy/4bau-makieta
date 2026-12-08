import { onScroll } from './scroll.js';

// Delikatna paralaksa zdjęć w maskach: tylko translateY w zakresie kilku procent wysokości.
export function initParallax(images) {
  images.forEach((img) => {
    const factor = Number(img.dataset.parallax) || 0.08;
    const frame = img.parentElement;
    onScroll(() => {
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
      frame.style.setProperty('--py', `${(-offset * factor * rect.height).toFixed(1)}px`);
    }, frame);
  });
}
