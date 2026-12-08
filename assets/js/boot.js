// Klasy startowe przed pierwszym malowaniem: js (stany początkowe animacji) i has-loader (raz na sesję).
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = sessionStorage.getItem('4bau-loader') === '1'; } catch (e) { seen = true; }
  var force = /[?&]loader=1/.test(location.search);
  if (!calm && (!seen || force)) root.classList.add('has-loader');
})();
