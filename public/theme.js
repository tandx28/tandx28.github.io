// Runs before paint so a stored theme never flashes the wrong colours. A file
// rather than an inline script, so the security policy can forbid inline code.
(function () {
  function apply() {
    var d = document.documentElement;
    d.classList.add('js');
    try {
      var t = localStorage.getItem('theme');
      if (t === 'light' || t === 'dark') d.dataset.theme = t;
    } catch (e) {}
  }
  apply();
  document.addEventListener('astro:after-swap', apply);
})();
