const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000;

const RULES = {
  name: (v) => (v.trim().length >= 3 ? '' : 'Wpisz imię i nazwisko.'),
  phone: (v) => (v.replace(/\D/g, '').length >= 9 ? '' : 'Wpisz numer telefonu, co najmniej 9 cyfr.'),
  email: (v) => (!v.trim() ? 'Wpisz adres e-mail.' : EMAIL.test(v.trim()) ? '' : 'Sprawdź adres e-mail, np. jan@firma.pl.'),
  type: (v) => (v ? '' : 'Wybierz rodzaj prac.'),
  message: (v) => (v.trim().length >= 20 ? '' : 'Opisz prace w kilku słowach, co najmniej 20 znaków.'),
  consent: (_v, el) => (el.checked ? '' : 'Zaznacz zgodę, żebyśmy mogli odpowiedzieć.'),
};

export function initForm(form) {
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const startedAt = Date.now();

  function setError(el, message) {
    const box = document.getElementById(`${el.id}-err`);
    el.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (!box) return;
    box.textContent = message;
    box.hidden = !message;
  }

  function check(el) {
    const rule = RULES[el.name];
    if (!rule) return true;
    const message = rule(el.value, el);
    setError(el, message);
    return !message;
  }

  const fields = Object.keys(RULES).map((name) => form.elements[name]);

  fields.forEach((el) => {
    const eventName = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'blur';
    el.addEventListener(eventName, () => check(el));
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') check(el);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((el) => !check(el));
    if (invalid.length) {
      status.hidden = true;
      invalid[0].focus();
      return;
    }
    if (form.elements.website.value || Date.now() - startedAt < MIN_FILL_MS) return;
    status.innerHTML = '<strong>Dziękujemy, zapytanie dotarło.</strong>Oddzwonimy w dzień roboczy. To makieta, wiadomość nie została wysłana.';
    status.hidden = false;
    form.reset();
    fields.forEach((el) => el.setAttribute('aria-invalid', 'false'));
    status.focus();
  });
}
