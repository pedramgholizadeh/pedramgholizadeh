(function () {
  'use strict';

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function initNavbar() {
    var toggler = qs('.navbar .navbar-toggler');
    var collapse = qs('.navbar .navbar-collapse');
    var navbar = qs('.navbar');
    if (toggler && collapse) {
      toggler.addEventListener('click', function () {
        var open = collapse.classList.toggle('show');
        toggler.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      collapse.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a.nav-link')) {
          collapse.classList.remove('show');
          toggler.setAttribute('aria-expanded', 'false');
        }
      });
    }
    function onScrollNav() {
      if (navbar) navbar.classList.toggle('nav-scroll', window.scrollY > 300);
    }
    window.addEventListener('scroll', onScrollNav, { passive: true });
    onScrollNav();
  }

  function initSmoothScroll() {
    qsa('a[data-scroll-nav]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var idx = link.getAttribute('data-scroll-nav');
        var target = qs('[data-scroll-index="' + idx + '"]');
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      });
    });
  }

  function initScrollSpy() {
    var sections = qsa('[data-scroll-index]');
    var links = qsa('[data-scroll-nav]');
    if (!sections.length || !links.length) return;
    function update() {
      var current = sections[0].getAttribute('data-scroll-index');
      var y = window.scrollY + 100;
      sections.forEach(function (sec) {
        var top = sec.offsetTop;
        if (y >= top) current = sec.getAttribute('data-scroll-index');
      });
      links.forEach(function (link) {
        var active = link.getAttribute('data-scroll-nav') === current;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initProgress() {
    var wrap = qs('.progress-wrap');
    var path = qs('.progress-wrap path');
    if (!wrap || !path || !path.getTotalLength) return;
    var len = path.getTotalLength();
    path.style.strokeDasharray = len + ' ' + len;
    path.style.strokeDashoffset = String(len);
    function update() {
      var scroll = window.scrollY || document.documentElement.scrollTop || 0;
      var height = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      var progress = len - (scroll * len / height);
      path.style.strokeDashoffset = String(Math.max(0, Math.min(len, progress)));
      wrap.classList.toggle('active-progress', scroll > 150);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
    wrap.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initCursorAndHover() {
    var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;
    var cursor = qs('.cursor');
    if (cursor) {
      window.addEventListener('mousemove', function (e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }, { passive: true });
    }
    qsa('a, .cursor-pointer').forEach(function (el) {
      el.addEventListener('mouseenter', function () { if (cursor) cursor.classList.add('cursor-active'); });
      el.addEventListener('mouseleave', function () { if (cursor) cursor.classList.remove('cursor-active'); });
    });
    // Lightweight hover parallax for elements that opted in
    qsa('.hover-this').forEach(function (el) {
      var anim = el.querySelector('.hover-anim');
      if (!anim) return;
      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width;
        var y = (e.clientY - rect.top) / rect.height;
        var move = 25;
        anim.style.transform = 'translate(' + ((x * move * 2) - move) + 'px,' + ((y * move * 2) - move) + 'px)';
      });
      el.addEventListener('mouseleave', function () { anim.style.transform = ''; });
    });
  }

  function cleanupServiceWorkers() {
    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
        navigator.serviceWorker.getRegistrations().then(function (regs) {
          regs.forEach(function (r) { r.unregister(); });
        }).catch(function () {});
      }
      if (window.caches && caches.keys) {
        caches.keys().then(function (keys) { keys.forEach(function (k) { caches.delete(k); }); }).catch(function () {});
      }
    } catch (e) {}
  }

  function init() {
    cleanupServiceWorkers();
    initNavbar();
    initSmoothScroll();
    initScrollSpy();
    initProgress();
    initCursorAndHover();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
