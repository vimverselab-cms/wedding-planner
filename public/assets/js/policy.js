/* ============================================================
   SONAR REKHA WEDDING STUDIO — policy page
   Highlights the section in view in the table of contents and
   keeps the hash (/policy#inquiries) in step while scrolling.
   ============================================================ */
(function () {
  'use strict';
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-toc]'));
  if (!links.length) return;
  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('data-toc') === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  var start = (window.location.hash || '').replace('#', '');
  setActive(document.getElementById(start) ? start : links[0].getAttribute('data-toc'));
  links.forEach(function (a) { a.addEventListener('click', function () { setActive(a.getAttribute('data-toc')); }); });
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      setActive(en.target.id);
      if (window.history && window.history.replaceState) {
        try { window.history.replaceState(null, '', '#' + en.target.id); } catch (err) { /* ignore */ }
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  links.forEach(function (a) { var s = document.getElementById(a.getAttribute('data-toc')); if (s) io.observe(s); });
})();
