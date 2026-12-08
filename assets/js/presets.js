// Przyciski z data-form-type ustawiają rodzaj prac w formularzu i przenoszą do zapytania.
export function initFormPresets(form, { smooth = true } = {}) {
  if (!form) return;
  const select = form.elements.type;
  const target = form.closest('section') ?? form;

  document.querySelectorAll('[data-form-type]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const value = link.dataset.formType;
      if (![...select.options].some((option) => option.value === value)) return;
      event.preventDefault();
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      form.elements.name.focus({ preventScroll: true });
      history.replaceState(null, '', `#${target.id}`);
    });
  });
}
