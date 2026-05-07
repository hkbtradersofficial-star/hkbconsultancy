/* ═══════════════════════════════════════════
   HKB TRADERS — main.js
   Features:
   1. Navbar scroll effect
   2. Hamburger menu toggle
   3. Smooth scroll for mobile menu links
   4. Scroll reveal (IntersectionObserver)
   5. Animated stat counters
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  /* ──────────────────────────────────────────
     1. NAVBAR — shrink on scroll
  ────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  /* ──────────────────────────────────────────
     2. HAMBURGER MENU
  ────────────────────────────────────────── */
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    // Prevent body scroll when menu is open
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });


  /* ──────────────────────────────────────────
     3. CLOSE MOBILE MENU ON LINK CLICK
  ────────────────────────────────────────── */
  const mobileLinks = document.querySelectorAll('.mob-link');

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });


  /* ──────────────────────────────────────────
     4. SCROLL REVEAL
     Reveals elements with class .reveal
     when they enter the viewport
  ────────────────────────────────────────── */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        // Staggered delay based on sibling order
        const delay = (index % 6) * 80;
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });


  /* ──────────────────────────────────────────
     5. ANIMATED STAT COUNTERS
     Counts up when stats bar enters viewport
  ────────────────────────────────────────── */
  const statsBar   = document.querySelector('.stats-bar');
  const statNums   = document.querySelectorAll('.stat-number');
  let   counted    = false;

  // Parse target value and suffix from text (e.g. "50+" → 50, "+")
  function parseTarget(text) {
    const match = text.match(/^(\d+)(.*)$/);
    if (!match) return { target: 0, suffix: '' };
    return {
      target: parseInt(match[1], 10),
      suffix: match[2] || ''
    };
  }

  function animateCounter(el, target, suffix, duration) {
    const start     = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(start + (target - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !counted) {
        counted = true;
        statNums.forEach(function (el) {
          const parsed = parseTarget(el.textContent.trim());
          animateCounter(el, parsed.target, parsed.suffix, 1600);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (statsBar) {
    statsObserver.observe(statsBar);
  }

}); // end DOMContentLoaded
