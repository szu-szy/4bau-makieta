// Dzieli nagłówki na słowa pod maską. Czytniki dostają pełny tekst w .sr-only, słowa są aria-hidden.
// Dzielimy tylko po zwykłych spacjach, więc „i&nbsp;przygotowujemy” zostaje razem (bez sierotek).

export function splitWords(el, start = 0) {
  const text = el.textContent.replace(/\s+/g, ' ').trim();
  const words = text.split(' ');
  el.textContent = '';
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  el.append(sr);
  words.forEach((word, index) => {
    const mask = document.createElement('span');
    mask.className = 'w';
    mask.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.style.setProperty('--i', String(start + index));
    inner.textContent = word;
    mask.append(inner);
    el.append(mask);
    if (index < words.length - 1) el.append(' ');
  });
  return start + words.length;
}
