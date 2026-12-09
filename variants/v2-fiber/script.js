/**
 * ОЛ-Проф — v2-fiber («Оптоволокно»)
 * 1. Hero optical fiber canvas with light pulses (pauses offscreen / hidden tab / reduced motion)
 * 2. Optical scroll bus tracking
 * 3. IntersectionObserver scroll-reveal
 * 4. Accessible mobile menu toggle
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Открыть меню');
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Закрыть меню');
        mobileNav.hidden = false;
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Scroll Reveal (IntersectionObserver)
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
     3. Optical Scroll Bus Pulse
     -------------------------------------------------------------------------- */
  const busPulse = document.getElementById('bus-pulse');
  if (busPulse && !prefersReducedMotion) {
    let ticking = false;
    const updateBus = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const trackHeight = busPulse.parentElement ? busPulse.parentElement.clientHeight - 44 : 0;
      if (docHeight > 0 && trackHeight > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));
        busPulse.style.transform = `translateY(${progress * trackHeight}px)`;
      }
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateBus);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateBus();
  }

  /* --------------------------------------------------------------------------
     4. Hero Optical Fiber Canvas
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('fiber-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let isHeroVisible = true;
  let lastTime = 0;

  const FIBER_COUNT = 8;
  const fibers = [];

  function initFibers() {
    fibers.length = 0;
    for (let i = 0; i < FIBER_COUNT; i++) {
      const baseRatio = 0.14 + (i / (FIBER_COUNT - 1)) * 0.72;
      const amp = (i % 2 === 0 ? 1 : -1) * (14 + (i * 7) % 28);
      const speed = 0.09 + ((i * 37) % 100) / 700;
      const pulseLen = 0.08 + ((i * 19) % 10) * 0.012;
      fibers.push({
        y0: baseRatio,
        y1: baseRatio + (i % 3 === 0 ? -0.05 : 0.04),
        amp,
        progress: (i * 0.17) % 1,
        speed,
        pulseLen,
        alpha: 0.1 + (i % 3) * 0.03
      });
    }
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getPointOnFiber(fiber, t) {
    const x = t * width;
    const startY = fiber.y0 * height;
    const endY = fiber.y1 * height;
    const cp1x = width * 0.33;
    const cp1y = startY + fiber.amp;
    const cp2x = width * 0.66;
    const cp2y = endY - fiber.amp;
    const u = 1 - t;
    const y =
      u * u * u * startY +
      3 * u * u * t * cp1y +
      3 * u * t * t * cp2y +
      t * t * t * endY;
    return { x, y };
  }

  function drawFrame(dt) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < fibers.length; i++) {
      const f = fibers[i];
      if (!prefersReducedMotion) {
        f.progress = (f.progress + f.speed * dt) % 1.25;
      }

      const startY = f.y0 * height;
      const endY = f.y1 * height;
      const cp1x = width * 0.33;
      const cp1y = startY + f.amp;
      const cp2x = width * 0.66;
      const cp2y = endY - f.amp;

      // Base thin optical strand
      ctx.beginPath();
      ctx.moveTo(0, startY);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, width, endY);
      ctx.strokeStyle = `rgba(122, 240, 255, ${f.alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Traveling light pulse
      const head = f.progress;
      const tail = Math.max(0, head - f.pulseLen);

      if (head > 0 && tail < 1) {
        const clampedHead = Math.min(1, head);
        const clampedTail = Math.max(0, tail);
        const pTail = getPointOnFiber(f, clampedTail);
        const pHead = getPointOnFiber(f, clampedHead);

        const grad = ctx.createLinearGradient(pTail.x, pTail.y, pHead.x, pHead.y);
        grad.addColorStop(0, 'rgba(92, 225, 230, 0)');
        grad.addColorStop(0.65, 'rgba(92, 225, 230, 0.75)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');

        ctx.beginPath();
        const steps = 14;
        for (let s = 0; s <= steps; s++) {
          const t = clampedTail + ((clampedHead - clampedTail) * s) / steps;
          const pt = getPointOnFiber(f, t);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Crisp leading photon node
        if (head <= 1) {
          ctx.beginPath();
          ctx.arc(pHead.x, pHead.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      }
    }
  }

  function loop(timestamp) {
    if (!isHeroVisible || document.hidden) {
      rafId = null;
      return;
    }
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    drawFrame(dt);
    rafId = window.requestAnimationFrame(loop);
  }

  function startAnimation() {
    if (prefersReducedMotion || rafId !== null || !isHeroVisible || document.hidden) return;
    lastTime = 0;
    rafId = window.requestAnimationFrame(loop);
  }

  function stopAnimation() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  initFibers();
  resizeCanvas();

  if (prefersReducedMotion) {
    drawFrame(0);
  } else {
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible) startAnimation();
          else stopAnimation();
        },
        { threshold: 0.02 }
      );
      heroObserver.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAnimation();
      else startAnimation();
    });

    startAnimation();
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resizeCanvas();
      if (prefersReducedMotion) drawFrame(0);
    }, 120);
  });
})();
