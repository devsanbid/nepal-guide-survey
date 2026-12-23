/*
 * Nepal Guide — shared helpers: language switching, static translations,
 * safe storage and small UI touches used on both pages.
 */
(function () {
  'use strict';

  const NG = window.NEPAL_GUIDE;
  if (!NG) return;

  const LANG_KEY = 'nepal-guide-lang-v1';
  const SUPPORTED = ['en', 'ne'];
  let currentLang = detectLang();

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (err) { return false; }
  }
  function storageRemove(key) {
    try { window.localStorage.removeItem(key); } catch (err) { /* ignore */ }
  }

  function detectLang() {
    const saved = storageGet(LANG_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || 'en').toLowerCase();
    return nav.startsWith('ne') ? 'ne' : 'en';
  }

  function format(template, vars) {
    if (!vars) return template;
    return String(template).replace(/\{(\w+)\}/g, function (match, name) {
      return vars[name] === undefined || vars[name] === null ? match : String(vars[name]);
    });
  }

  function t(key, vars) {
    const entry = NG.copy[key];
    let text = entry ? (entry[currentLang] || entry.en) : key;
    if (vars) text = format(text, vars);
    return text;
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function localized(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[currentLang] || obj.en || '';
  }

  function applyStatic(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const text = t(key);
      const attr = el.getAttribute('data-i18n-attr');
      if (attr) {
        el.setAttribute(attr, text);
      } else if (el.tagName === 'TITLE' || el.hasAttribute('data-i18n-plain')) {
        el.textContent = text;
      } else {
        el.innerHTML = text;
      }
    });
    scope.querySelectorAll('button[data-lang]').forEach(function (btn) {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.documentElement.lang = currentLang;
    scope.querySelectorAll('[data-month-year]').forEach(function (el) {
      const now = new Date();
      el.textContent = new Intl.DateTimeFormat(currentLang === 'ne' ? 'ne-NP' : 'en-GB', {
        month: 'long', year: 'numeric'
      }).format(now);
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang) || lang === currentLang) {
      applyStatic();
      return;
    }
    currentLang = lang;
    storageSet(LANG_KEY, lang);
    applyStatic();
    document.dispatchEvent(new CustomEvent('ng:languagechange', { detail: { lang: lang } }));
  }

  // Scroll-in reveal (skipped when the visitor prefers reduced motion)
  function setupReveal(root) {
    const scope = root || document;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    items.forEach(function (el) { revealObserver.observe(el); });
  }
  let revealObserver = null;

  function setupHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const update = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Copy text with a graceful fallback for older browsers / non-secure contexts.
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (err) { reject(err); }
    });
  }

  window.NGShared = {
    t: t,
    getLang: function () { return currentLang; },
    setLang: setLang,
    applyStatic: applyStatic,
    format: format,
    escapeHTML: escapeHTML,
    localized: localized,
    storageGet: storageGet,
    storageSet: storageSet,
    storageRemove: storageRemove,
    copyText: copyText
  };

  // Make the helpers available globally for the page scripts.
  window.NG = window.NGShared;
  window.ngReveal = setupReveal;

  document.addEventListener('DOMContentLoaded', function () {
    applyStatic();
    setupReveal();
    setupHeader();
    document.querySelectorAll('button[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });
    document.querySelectorAll('[data-current-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();
