// Site behaviour: header style on scroll, back-to-top button, mobile menu, scroll animations.
(function () {
  'use strict';

  var header = document.getElementById('header');
  var backToTop = document.querySelector('.back-to-top');

  function onScroll() {
    var scrolled = window.scrollY > 100;
    if (header) header.classList.toggle('header-scrolled', scrolled);
    if (backToTop) backToTop.classList.toggle('active', scrolled);
  }
  window.addEventListener('load', onScroll);
  document.addEventListener('scroll', onScroll, { passive: true });

  var toggle = document.querySelector('.mobile-nav-toggle');
  var navbar = document.getElementById('navbar');
  if (toggle && navbar) {
    toggle.addEventListener('click', function () {
      var open = navbar.classList.toggle('navbar-mobile');
      toggle.classList.toggle('bi-list', !open);
      toggle.classList.toggle('bi-x', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  window.addEventListener('load', function () {
    if (window.AOS) {
      window.AOS.init({ duration: 1000, easing: 'ease-in-out', once: true, mirror: false });
    }
  });
})();
