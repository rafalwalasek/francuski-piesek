// Płynne rozwijanie i zwijanie cen. Bez JavaScriptu <details> działa normalnie, tylko bez animacji.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.acc').forEach(function (box) {
    var summary = box.querySelector('summary');
    var list = box.querySelector('ul');
    var anim = null;
    var closing = false;

    summary.addEventListener('click', function (e) {
      e.preventDefault();
      // wysokość w tej chwili (także w połowie trwającej animacji)
      var from = box.offsetHeight;
      if (anim) anim.cancel();
      var open = !box.open || closing;
      closing = !open;
      if (open) box.open = true;
      var border = box.offsetHeight - box.clientHeight;
      var to = summary.offsetHeight + border + (open ? list.offsetHeight : 0);
      box.classList.toggle('is-closing', closing);
      anim = box.animate({ height: [from + 'px', to + 'px'] }, { duration: 350, easing: 'ease' });
      anim.onfinish = function () {
        if (closing) box.open = false;
        closing = false;
        box.classList.remove('is-closing');
        anim = null;
      };
    });
  });
})();
