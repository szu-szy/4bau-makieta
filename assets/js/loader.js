// Loader w marce: znak 4BAU składa się z kwadratów i trójkąta (CSS), linia postępu idzie do końca,
// ekran odjeżdża w górę. Raz na sesję, bez JS i przy ograniczonym ruchu go nie ma (boot.js).
const MIN_MS = 1050;
const MAX_MS = 2200;
const LEAVE_MS = 900;
const HERO_START_MS = 260;

export function runLoader(heroImage) {
  const root = document.documentElement;
  const loader = document.querySelector('[data-loader]');
  if (!loader || !root.classList.contains('has-loader')) {
    loader?.remove();
    return Promise.resolve();
  }
  try { sessionStorage.setItem('4bau-loader', '1'); } catch { /* tryb prywatny */ }

  const fill = loader.querySelector('[data-loader-fill]');
  const ready = heroImage?.decode ? heroImage.decode().catch(() => {}) : Promise.resolve();
  let imageReady = false;
  ready.then(() => { imageReady = true; });
  const t0 = performance.now();

  return new Promise((resolve) => {
    function tick(now) {
      const elapsed = now - t0;
      const target = imageReady ? MIN_MS : MAX_MS;
      const p = Math.min(1, elapsed / target);
      const eased = 1 - Math.pow(1 - p, 3);
      fill.style.transform = `scaleX(${eased})`;
      if (p < 1 && elapsed < MAX_MS) {
        requestAnimationFrame(tick);
        return;
      }
      fill.style.transform = 'scaleX(1)';
      loader.classList.add('is-leaving');
      window.setTimeout(resolve, HERO_START_MS);
      window.setTimeout(() => {
        loader.remove();
        root.classList.remove('has-loader');
      }, LEAVE_MS + 60);
    }
    requestAnimationFrame(tick);
  });
}
