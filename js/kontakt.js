// Formularz kontaktowy bez serwera: składa wiadomość i otwiera program pocztowy. Docelowo PHP.
(function () {
  var form = document.querySelector('.form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var body = f.wiadomosc.value + '\n\n' + f.imie.value + '\n' + f.email.value + '\n' + f.telefon.value;
    window.location.href = 'mailto:biuro@francuski-piesek.pl?subject=' +
      encodeURIComponent('Wiadomość ze strony od: ' + f.imie.value) + '&body=' + encodeURIComponent(body);
  });
})();
