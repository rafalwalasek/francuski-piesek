// Film z kotem pod kafelkami. Pobiera się i gra dopiero po przewinięciu do niego.
// Nie włącza się przy ograniczeniu ruchu ani oszczędzaniu danych (zostaje ciemne tło z tekstem).
(function () {
  var video = document.querySelector('.cat__video');
  var btn = document.querySelector('.cat__pause');
  if (!video) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) return;

  var paused = false; // zatrzymany przyciskiem

  function play() {
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* autoplay zablokowany: zostaje tło */ });
  }

  new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) { video.pause(); return; }
    if (!video.firstChild) {
      var source = document.createElement('source');
      source.src = video.getAttribute('data-src');
      source.type = video.getAttribute('data-type') || 'video/mp4';
      video.appendChild(source);
      video.load();
      if (btn) btn.hidden = false;
    }
    if (!paused) play();
  }, { threshold: 0.2 }).observe(video);

  if (btn) {
    btn.addEventListener('click', function () {
      paused = !paused;
      if (paused) { video.pause(); } else { play(); }
      btn.classList.toggle('is-paused', paused);
      btn.setAttribute('aria-label', paused ? 'Włącz animację w tle' : 'Zatrzymaj animację w tle');
    });
  }
})();
