// Wideo z kotem w tle pasa z kafelkami.
// Gra na komputerze i telefonie, gdy użytkownik nie prosi o ograniczenie ruchu ani oszczędzanie danych.
// W innych przypadkach zostaje granatowe tło (wideo się nawet nie pobiera).
(function () {
  var video = document.querySelector('.services__video');
  var btn = document.querySelector('.services__pause');
  if (!video) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) return;

  var source = document.createElement('source');
  source.src = video.getAttribute('data-src');
  source.type = video.getAttribute('data-type') || 'video/mp4';
  video.appendChild(source);
  video.load();

  var p = video.play();
  if (p && p.catch) p.catch(function () { /* autoplay zablokowany: zostaje tło */ });

  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var paused = video.paused;
      if (paused) { video.play(); } else { video.pause(); }
      btn.classList.toggle('is-paused', !paused);
      btn.setAttribute('aria-label', paused ? 'Zatrzymaj animację w tle' : 'Włącz animację w tle');
    });
  }
})();
