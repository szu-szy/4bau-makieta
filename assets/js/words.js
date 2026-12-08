import { onScroll, clamp } from './scroll.js';

// Akapit „O firmie”: słowa rozjaśniają się przy przewijaniu. Przygaszone słowo ma kontrast > 4,5:1,
// jasna warstwa nad nim zmienia tylko opacity.
export function initWords(el) {
  if (!el) return;
  const full = el.textContent.replace(/\s+/g, ' ').trim();
  const nodes = [...el.childNodes];
  el.textContent = '';
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = full;
  el.append(sr);

  const words = [];
  const addWord = (word, strong) => {
    const span = document.createElement('span');
    span.className = 'sw';
    span.setAttribute('aria-hidden', 'true');
    span.dataset.t = word;
    span.textContent = word;
    if (strong) {
      const b = document.createElement('strong');
      b.append(span);
      el.append(b);
    } else {
      el.append(span);
    }
    words.push(span);
  };

  nodes.forEach((node) => {
    const strong = node.nodeType === Node.ELEMENT_NODE;
    node.textContent.split(' ').forEach((word, i, all) => {
      if (word) addWord(word, strong);
      if (i < all.length - 1) el.append(' ');
    });
  });

  const count = words.length;
  onScroll(() => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.88 - rect.top) / (rect.height + vh * 0.38));
    const head = p * (count + 4);
    words.forEach((span, i) => {
      span.style.setProperty('--o', clamp(head - i - 1, 0, 1).toFixed(3));
    });
  }, el);
}
