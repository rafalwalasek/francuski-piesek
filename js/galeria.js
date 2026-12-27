// Galeria: powiększone zdjęcie w <dialog>, strzałki i Esc. Bez JS link otwiera sam plik.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  var box = document.querySelector('.lightbox');
  if (!links.length || !box || !box.showModal) return;
  var img = box.querySelector('.lightbox__img');
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    img.src = links[current].href;
    img.alt = links[current].querySelector('img').alt;
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
      box.showModal();
    });
  });

  box.querySelector('.lightbox__prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lightbox__next').addEventListener('click', function () { show(current + 1); });
  box.querySelector('.lightbox__close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
