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
    var setOpen = function (open) {
      navbar.classList.toggle('navbar-mobile', open);
      document.documentElement.classList.toggle('nav-open', open);
      toggle.classList.toggle('bi-list', !open);
      toggle.classList.toggle('bi-x', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () {
      setOpen(!navbar.classList.contains('navbar-mobile'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navbar.classList.contains('navbar-mobile')) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Widening past the mobile breakpoint with the menu open would leave the page locked.
    window.matchMedia('(min-width: 992px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  window.addEventListener('load', function () {
    if (window.AOS) {
      window.AOS.init({ duration: 1000, easing: 'ease-in-out', once: true, mirror: false });
    }
  });
})();
