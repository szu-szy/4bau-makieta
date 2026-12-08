const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
const CLOSE_MS = 650;

export function initDrawer(drawer, opener) {
  if (!drawer || !opener) return;
  const panel = drawer.querySelector('.drawer__panel');
  let closeTimer = 0;

  const focusables = () => [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);

  function open() {
    window.clearTimeout(closeTimer);
    drawer.hidden = false;
    document.body.classList.add('is-locked');
    opener.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      focusables()[0]?.focus();
    });
    document.addEventListener('keydown', onKeydown);
  }

  function close({ restoreFocus = true } = {}) {
    drawer.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    document.removeEventListener('keydown', onKeydown);
    closeTimer = window.setTimeout(() => { drawer.hidden = true; }, CLOSE_MS);
    if (restoreFocus) opener.focus();
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  opener.addEventListener('click', open);
  drawer.querySelectorAll('[data-drawer-close]').forEach((el) => el.addEventListener('click', () => close()));
  drawer.querySelectorAll('.drawer__nav a, .drawer__contact a').forEach((link) => {
    link.addEventListener('click', () => close({ restoreFocus: false }));
  });
  window.matchMedia('(min-width: 1141px)').addEventListener('change', (event) => {
    if (event.matches && !drawer.hidden) close({ restoreFocus: false });
  });
}
