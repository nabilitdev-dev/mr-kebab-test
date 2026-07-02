/* ==========================================================================
   MR. KEBAP — Interaktionen
   Vanilla JS, keine Abhängigkeiten. Alles läuft nur, wenn der Nutzer
   Bewegung erlaubt (prefers-reduced-motion wird respektiert).
   ========================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Navigation: Glas-Effekt beim Scrollen ---------- */
  var nav = document.querySelector('.nav');
  var scrollTicking = false;

  function onScroll() {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        nav.classList.toggle('is-scrolled', window.scrollY > 24);
        updateParallax();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobiles Menü ---------- */
  var burger = document.querySelector('.nav-burger');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) {
      mobileMenu.removeAttribute('inert');
      var firstLink = mobileMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    } else {
      mobileMenu.setAttribute('inert', '');
    }
  }

  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });

  mobileMenu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      setMenu(false);
      burger.focus();
    }
  });

  /* ---------- Scroll-Reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');

  // Gestaffelte Verzögerung innerhalb von Gruppen (Cards erscheinen nacheinander)
  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    group.querySelectorAll('[data-reveal]').forEach(function (el, index) {
      el.style.setProperty('--reveal-delay', String(index));
    });
  });

  // Explizite Verzögerung (Hero-Sequenz)
  revealEls.forEach(function (el) {
    var delay = el.getAttribute('data-reveal-delay');
    if (delay) el.style.setProperty('--reveal-delay', delay);
  });

  if ('IntersectionObserver' in window && !prefersReduced) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- Parallax (Hero-Spieß) ---------- */
  var parallaxEls = document.querySelectorAll('[data-parallax]');

  function updateParallax() {
    if (prefersReduced) return;
    var y = window.scrollY;
    parallaxEls.forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
      el.style.transform = 'translateY(' + (y * speed).toFixed(1) + 'px)';
    });
  }

  /* ---------- Bewertungen: Sterne füllen + Zähler ---------- */
  var starsFill = document.querySelector('.stars-fill');
  var countEl = document.querySelector('[data-count]');

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (prefersReduced || !('requestAnimationFrame' in window)) {
      el.textContent = String(target);
      return;
    }
    var duration = 1100;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  }

  var scorePanel = document.querySelector('.score-panel');
  if (scorePanel && 'IntersectionObserver' in window) {
    var scoreObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (starsFill) {
            var rating = parseFloat(starsFill.getAttribute('data-rating')) || 5;
            starsFill.style.width = (rating / 5) * 100 + '%';
          }
          if (countEl) animateCount(countEl);
          scoreObserver.disconnect();
        });
      },
      { threshold: 0.4 }
    );
    scoreObserver.observe(scorePanel);
  } else if (starsFill) {
    starsFill.style.width = '92%';
  }

  /* ---------- Aktiven Navigationslink markieren ---------- */
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window && navLinks.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- Jahr im Footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
