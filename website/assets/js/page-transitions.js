/**
 * SLS Page Transition Engine
 * Smooth cinematic transitions between pages with directional slide + fade.
 * Uses View Transitions API where available, falls back to CSS animation.
 */
(function (root) {
  'use strict';

  const DURATION        = 420;   // ms per phase (exit / enter)
  const EASE            = 'cubic-bezier(.22,1,.36,1)';
  const REDUCE_MOTION   = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Page order: used to decide slide direction ─────────────────────── */
  const PAGE_ORDER = ['index.html', 'services.html', 'tracking.html', 'tools.html', 'insights.html', 'contact.html'];
  const BASE_PAGES = PAGE_ORDER.map(p => p.replace('.html', ''));

  function pageIndex(href) {
    const url   = new URL(href, location.href);
    const name  = url.pathname.split('/').pop().replace('.html', '') || 'index';
    return BASE_PAGES.indexOf(name);
  }

  function currentIndex() {
    const name = location.pathname.split('/').pop().replace('.html', '') || 'index';
    return BASE_PAGES.indexOf(name);
  }

  /* ── Overlay element ─────────────────────────────────────────────────── */
  let overlay = null;

  function getOverlay() {
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sls-page-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      Object.assign(overlay.style, {
        position: 'fixed', inset: '0',
        zIndex: '1600',
        pointerEvents: 'none',
        background: 'var(--navy, #020f1e)',
        opacity: '0',
        willChange: 'opacity, transform',
        transition: `opacity ${DURATION}ms ${EASE}, transform ${DURATION}ms ${EASE}`
      });
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  /* ── Animate the overlay ─────────────────────────────────────────────── */
  function animateOverlay(fromOpacity, toOpacity, fromTranslate, toTranslate) {
    return new Promise(resolve => {
      if (REDUCE_MOTION.matches) { resolve(); return; }
      const el = getOverlay();
      el.style.opacity        = String(fromOpacity);
      el.style.transform      = `translateX(${fromTranslate})`;
      el.style.pointerEvents  = toOpacity > 0 ? 'all' : 'none';
      // force reflow
      void el.offsetWidth;
      el.style.opacity   = String(toOpacity);
      el.style.transform = `translateX(${toTranslate})`;
      el.addEventListener('transitionend', () => resolve(), { once: true });
    });
  }

  /* ── Main transition handler ─────────────────────────────────────────── */
  async function navigate(href, direction) {
    if (REDUCE_MOTION.matches) { location.href = href; return; }

    const exitFrom  = direction === 'forward' ? '0%'    : '0%';
    const exitTo    = direction === 'forward' ? '-5%'   : '5%';
    const enterFrom = direction === 'forward' ? '100%'  : '-100%';

    // --- EXIT: slide current page under overlay ---
    const main = document.querySelector('main') || document.body;

    // Slide out main content
    main.style.transition = `opacity ${DURATION}ms ${EASE}, transform ${DURATION}ms ${EASE}`;
    main.style.transform  = `translateX(${exitTo})`;
    main.style.opacity    = '0';

    // Bring overlay in from the enter side
    await animateOverlay(0, 1, enterFrom, '0%');

    // --- NAVIGATE ---
    location.href = href;
  }

  /* ── Intercept all internal page links ──────────────────────────────── */
  function isInternalPageLink(el) {
    if (el.tagName !== 'A') return false;
    const href = el.getAttribute('href');
    if (!href) return false;
    // Skip hash-only links and external links
    if (href.startsWith('#'))  return false;
    if (href.startsWith('http') && !href.startsWith(location.origin)) return false;
    if (href.startsWith('mailto:') || href.startsWith('tel:')) return false;
    if (el.target && el.target !== '_self') return false;
    // Must resolve to one of our known pages
    const idx = pageIndex(href);
    return idx >= 0;
  }

  document.addEventListener('click', function (e) {
    // Walk up to find <a>
    let target = e.target;
    while (target && target !== document.body) {
      if (target.tagName === 'A') break;
      target = target.parentElement;
    }
    if (!target || !isInternalPageLink(target)) return;
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    e.preventDefault();
    const href      = target.getAttribute('href');
    const toIdx     = pageIndex(href);
    const fromIdx   = currentIndex();
    const direction = toIdx >= fromIdx ? 'forward' : 'back';
    navigate(href, direction);
  }, true);

  /* ── Enter animation (runs on every page load) ───────────────────────── */
  function enterAnimation() {
    if (REDUCE_MOTION.matches) return;

    // Check if we came from a transition (overlay present in sessionStorage)
    const came = sessionStorage.getItem('sls-nav-dir');
    sessionStorage.removeItem('sls-nav-dir');

    const main = document.querySelector('main') || document.body;
    const enterFrom = came === 'back' ? '-100%' : '100%';

    // Start: page is hidden off-screen
    main.style.transition = 'none';
    main.style.transform  = `translateX(${REDUCE_MOTION.matches ? '0' : enterFrom})`;
    main.style.opacity    = '0';
    void main.offsetWidth; // force reflow

    // Animate in
    main.style.transition = `opacity ${DURATION}ms ${EASE}, transform ${DURATION}ms ${EASE}`;
    main.style.transform  = 'translateX(0)';
    main.style.opacity    = '1';

    main.addEventListener('transitionend', () => {
      main.style.transition = '';
      main.style.transform  = '';
      main.style.opacity    = '';
    }, { once: true });
  }

  /* ── Active nav link highlighting ───────────────────────────────────── */
  function highlightActiveNav() {
    const currentPage = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
    document.querySelectorAll('.nav a[data-page], header nav a[data-page]').forEach(link => {
      const page = link.getAttribute('data-page');
      const active = page === currentPage || (currentPage === '' && page === 'index');
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  /* ── Scroll progress bar ─────────────────────────────────────────────── */
  function initScrollBar() {
    const bar = document.getElementById('scrollBar');
    if (!bar) return;
    let frame = 0;
    window.addEventListener('scroll', () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const root   = document.documentElement;
        const progress = window.scrollY / Math.max(1, root.scrollHeight - root.clientHeight);
        bar.style.transform = `scaleX(${progress})`;
      });
    }, { passive: true });
  }

  /* ── Init ────────────────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { enterAnimation(); highlightActiveNav(); initScrollBar(); });
  } else {
    enterAnimation(); highlightActiveNav(); initScrollBar();
  }

  root.SLSTransitions = Object.freeze({ navigate, pageIndex, currentIndex });
})(window);
