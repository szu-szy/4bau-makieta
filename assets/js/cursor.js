// Kursor nad zdjęciami realizacji i podgląd zdjęcia przy wierszach „Dla inwestorów”.
// Tylko dla myszy; pętla rAF działa, dopóki element dogania wskaźnik.
function follower(el, ease = 0.18) {
  let x = -200;
  let y = -200;
  let tx = x;
  let ty = y;
  let running = false;
  function loop() {
    x += (tx - x) * ease;
    y += (ty - y) * ease;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) requestAnimationFrame(loop);
    else running = false;
  }
  return {
    move(nx, ny, jump = false) {
      tx = nx;
      ty = ny;
      if (jump) { x = nx; y = ny; }
      if (!running) { running = true; requestAnimationFrame(loop); }
    },
  };
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

export function initCursor(cursor) {
  if (!cursor || !finePointer.matches) return;
  const label = cursor.querySelector('[data-cursor-label]');
  const f = follower(cursor);
  let shown = false;
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const target = event.target.closest?.('[data-cursor-target]');
    f.move(event.clientX, event.clientY, !shown && Boolean(target));
    if (target) label.textContent = target.dataset.cursorTarget;
    cursor.classList.toggle('is-active', Boolean(target));
    shown = Boolean(target);
  }, { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
  window.addEventListener('blur', () => cursor.classList.remove('is-active'));
}
