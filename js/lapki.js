// Łapki wyjeżdżają z boków, gdy przewiniesz do nich. Bez JavaScriptu są po prostu widoczne.
(function () {
  if (!window.IntersectionObserver) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.paws').forEach(function (box) {
    box.classList.add('is-waiting');
    observer.observe(box);
  });
})();
