/**
 * SLS Language Toggle - Enhanced Arabic/English Switcher
 * Instant, smooth language switching with RTL support
 */
(function (root) {
  'use strict';

  let isArabic = false;

  /* ── Update all translatable elements ───────────────────────────────── */
  function applyLanguage() {
    const lang = isArabic ? 'ar' : 'en';
    const dir = isArabic ? 'rtl' : 'ltr';

    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.setAttribute('dir', dir);

    // Update all elements with data-en and data-ar
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      const textKey = isArabic ? 'data-ar' : 'data-en';
      const text = el.getAttribute(textKey);
      if (text) {
        // Check if element should update text or value
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          if (el.hasAttribute('data-ph-en') || el.hasAttribute('data-ph-ar')) {
            const phKey = isArabic ? 'data-ph-ar' : 'data-ph-en';
            el.placeholder = el.getAttribute(phKey) || text;
          } else {
            el.value = text;
          }
        } else {
          el.innerHTML = text;
        }
      }
    });

    // Update placeholders
    document.querySelectorAll('[data-ph-en][data-ph-ar]').forEach(el => {
      const phKey = isArabic ? 'data-ph-ar' : 'data-ph-en';
      el.placeholder = el.getAttribute(phKey);
    });

    // Update language button text
    const langBtn = document.getElementById('lang');
    if (langBtn) {
      langBtn.textContent = isArabic ? 'English' : 'عربي';
      langBtn.setAttribute('aria-label', 
        isArabic ? 'Switch to English' : 'التحويل للعربية');
    }

    // Store preference
    localStorage.setItem('sls-lang', lang);

    // Dispatch custom event for other scripts
    root.dispatchEvent(new CustomEvent('sls:lang:change', {
      detail: { lang, dir, isArabic }
    }));

    // Add transition class for smooth switch
    document.body.classList.add('lang-switching');
    setTimeout(() => document.body.classList.remove('lang-switching'), 300);
  }

  /* ── Toggle function ───────────────────────────────────────────────── */
  function toggleLanguage() {
    isArabic = !isArabic;
    applyLanguage();
  }

  /* ── Initialize ────────────────────────────────────────────────────── */
  function init() {
    // Check saved preference or browser language
    const saved = localStorage.getItem('sls-lang');
    const browserLang = navigator.language || navigator.userLanguage;
    
    if (saved) {
      isArabic = saved === 'ar';
    } else if (browserLang.startsWith('ar')) {
      isArabic = true;
    }

    // Apply initial language
    applyLanguage();

    // Setup language button
    const langBtn = document.getElementById('lang');
    if (langBtn) {
      langBtn.addEventListener('click', toggleLanguage);
    }

    console.log('✓ SLS Language system ready:', isArabic ? 'العربية' : 'English');
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Export API
  root.SLSLang = Object.freeze({
    toggle: toggleLanguage,
    setArabic: () => { isArabic = true; applyLanguage(); },
    setEnglish: () => { isArabic = false; applyLanguage(); },
    isArabic: () => isArabic,
    getCurrent: () => isArabic ? 'ar' : 'en'
  });

})(window);
