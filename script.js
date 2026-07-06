/**
 * CrystalAuto Detailing — Main JavaScript
 * Handles: Sticky Header, Mobile Menu, Swiper Slider, FAQ Accordion,
 *          Scroll Reveal, Language Switch, Counters
 */

'use strict';

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initSwiper();
  initAccordion();
  initScrollReveal();
  initCounters();
  initLangSwitcher();
});

/* ============================================================
   STICKY HEADER
   ============================================================ */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ============================================================
   SWIPER CAROUSEL
   ============================================================ */
function initSwiper() {
  if (typeof Swiper === 'undefined') return;

  const swiper = new Swiper('#services-swiper', {
    slidesPerView: 1.1,
    spaceBetween: 20,
    loop: false,
    pagination: {
      el: '#swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '#swiper-next',
      prevEl: '#swiper-prev',
    },
    breakpoints: {
      640:  { slidesPerView: 1.8, spaceBetween: 20 },
      768:  { slidesPerView: 2.2, spaceBetween: 24 },
      1024: { slidesPerView: 3,   spaceBetween: 28 },
      1280: { slidesPerView: 3.3, spaceBetween: 28 },
    },
    grabCursor: true,
  });

  // Wire up custom navigation buttons
  document.getElementById('swiper-prev')?.addEventListener('click', () => swiper.slidePrev());
  document.getElementById('swiper-next')?.addEventListener('click', () => swiper.slideNext());
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');

  items.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const body    = item.querySelector('.accordion-body');
    if (!trigger || !body) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other items
      items.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.accordion-body')?.classList.remove('open');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        body.classList.add('open');
      }
    });
  });
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ============================================================
   ANIMATED COUNTERS (Hero Stats)
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target  = parseInt(el.dataset.counter, 10);
      const suffix  = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   LANGUAGE SWITCHER
   ============================================================ */
function initLangSwitcher() {
  const buttons = document.querySelectorAll('.lang-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // In a real project this would trigger i18n logic
    });
  });
}
