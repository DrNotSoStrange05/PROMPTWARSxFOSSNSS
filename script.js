/* =========================================
   PROMPT WARS × FOSS NSS — SCRIPT
   ========================================= */

// ---- Theme Toggle ----
(function initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('foss-theme', theme);
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }

  // Init icon
  setTheme(getTheme());

  btn.addEventListener('click', () => {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
})();


// ---- Mobile Menu ----
(function initMobileMenu() {
  const burger  = document.getElementById('hamburger');
  const drawer  = document.getElementById('mobile-nav');
  const overlay = document.getElementById('nav-overlay');
  if (!burger || !drawer || !overlay) return;

  function openMenu() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', () => {
    drawer.classList.contains('open') ? closeMenu() : openMenu();
  });

  overlay.addEventListener('click', closeMenu);

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
})();


// ---- Typewriter ----
(function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;

  const lines = [
    'craft the perfect prompt.',
    'out-vibe your rivals.',
    'one prompt. one chance.',
    'vibe code your way to glory.',
    'may the best prompter win.',
    'build with AI. live on stage.',
  ];

  let lineIdx = 0, charIdx = 0, deleting = false, hold = 0;

  function tick() {
    if (hold > 0) { hold--; setTimeout(tick, 50); return; }

    const current = lines[lineIdx];

    if (!deleting) {
      charIdx++;
      el.textContent = '> ' + current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        hold = 45;
      }
      setTimeout(tick, 65);
    } else {
      charIdx--;
      el.textContent = '> ' + current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        lineIdx = (lineIdx + 1) % lines.length;
        hold = 8;
      }
      setTimeout(tick, 32);
    }
  }

  setTimeout(tick, 1000);
})();


// ---- Scroll Reveal ----
(function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) {
    // Fallback: show all
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  els.forEach(el => observer.observe(el));
})();


// ---- Nav scroll shadow ----
(function initNavScroll() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 4px 24px rgba(0,0,0,0.1)';
    } else {
      nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.04)';
    }
  }, { passive: true });
})();


// ---- Stat counter animation ----
(function initCounters() {
  // Observes when .hero-stats enters view and animates the ∞ stat with a fun spin
  const statsBlock = document.querySelector('.hero-stats');
  if (!statsBlock || !('IntersectionObserver' in window)) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      const nums = statsBlock.querySelectorAll('.stat-num');
      nums.forEach(num => {
        num.style.animation = 'none';
        num.offsetHeight; // reflow
        num.style.animation = 'fadeInUp 0.6s ease both';
      });
    }
  }, { threshold: 0.5 });

  observer.observe(statsBlock);
})();
