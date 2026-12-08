/* Scroll reveal (DESIGN.md §12B). Progressive enhancement:
   nothing is hidden unless this script runs, and it does nothing when the
   visitor prefers reduced motion or the browser lacks IntersectionObserver. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  // Stagger cards that share a row (60 ms per step)
  document.querySelectorAll('.pgrid > li.reveal').forEach(function (li, i) {
    li.style.setProperty('--reveal-delay', (i % 2) * 60 + 'ms');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  root.classList.add('js');
  items.forEach(function (el) { io.observe(el); });

  // Never leave content hidden when printing
  window.addEventListener('beforeprint', function () {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  });
})();
