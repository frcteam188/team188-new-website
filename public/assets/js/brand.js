// brand.team188.com: copy a colour's hex value, and print the sheet.
(function () {
  'use strict';

  var toast = document.querySelector('.toast');
  var timer;

  function say(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 1800);
  }

  document.addEventListener('click', function (e) {
    var copy = e.target.closest('[data-copy]');
    if (copy) {
      var value = copy.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          function () { say('Copied ' + value); },
          function () { say('Couldn’t copy. Select ' + value + ' and copy it by hand.'); }
        );
      } else {
        say('Couldn’t copy. Select ' + value + ' and copy it by hand.');
      }
      return;
    }
    if (e.target.closest('[data-print]')) window.print();
  });
})();
