/* ==========================================================================
   Pro Plumb Plumbing & Heating Ltd — interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  'use strict';

  // Mark JS as active — scroll-reveal hidden states are gated on this class
  // so content stays visible without JavaScript.
  document.documentElement.classList.add('js');

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');

  var setMenu = function (open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      menu.hidden = false;
    } else {
      menu.hidden = true;
    }
  };

  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    setMenu(!open);
  });

  // Close the menu when a link is chosen
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close if viewport grows to desktop while open
  var mq = window.matchMedia('(min-width: 62rem)');
  var onMq = function (e) { if (e.matches) setMenu(false); };
  if (mq.addEventListener) mq.addEventListener('change', onMq);
  else if (mq.addListener) mq.addListener(onMq);

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { navIo.observe(s); });
  }

  /* ---------- Enquiry form (concept site — no backend) ---------- */
  var form = document.getElementById('enquiry-form');
  var note = document.getElementById('form-note');

  if (form && note) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Lightweight client-side validation feedback
      var valid = true;
      ['f-name', 'f-email', 'f-message'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var ok = el.value.trim().length > 0;
        if (el.type === 'email' && ok) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
        el.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });

      if (!valid) {
        note.hidden = false;
        note.textContent = 'Please add your name, a valid email address and a few project details so we know what you need.';
        note.style.borderLeftColor = '#D8102E';
        note.style.background = '#FBEDEF';
        note.style.color = '#8F1226';
        return;
      }

      // Honest notice — this concept site has no mailbox connected.
      note.hidden = false;
      note.textContent = 'Thank you — this is a concept website, so the form isn\u2019t connected to a mailbox yet and nothing has been sent. On the live site, your enquiry would reach the Pro Plumb team directly.';
      note.style.borderLeftColor = '#2C7186';
      note.style.background = '#EAF3F6';
      note.style.color = '#245A6D';
      note.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });

    // Clear invalid state as the visitor fixes fields
    form.addEventListener('input', function (e) {
      if (e.target.classList) e.target.classList.remove('invalid');
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();