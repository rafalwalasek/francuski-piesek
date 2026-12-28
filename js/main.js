// Menu mobilne (hamburger)
(function () {
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  if (!nav || !toggle) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) {
    if (e.matches) setOpen(false);
  });
})();

// Stopka: bieżący rok (np. 2026)
(function () {
  var el = document.querySelector('[data-year]');
  if (el) el.textContent = String(new Date().getFullYear());
})();

// Strona główna na telefonie: ikony w kafelkach wjeżdżają z boków po przewinięciu do nich
(function () {
  var services = document.querySelector('.services');
  if (!services || !('IntersectionObserver' in window)) return;
  services.classList.add('services--slide');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  services.querySelectorAll('.service').forEach(function (el) { observer.observe(el); });
})();
