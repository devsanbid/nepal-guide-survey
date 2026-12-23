/*
 * Nepal Guide — renders the bilingual, printable interview guide.
 */
(function () {
  'use strict';

  const NG = window.NEPAL_GUIDE;
  const S = window.NGShared;
  if (!NG || !NG.guide || !S) return;

  const guide = NG.guide;
  const checkIcon = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const tipNumbers = ['1', '2', '3', '4'];

  function t(key, vars) { return S.t(key, vars); }
  function esc(v) { return S.escapeHTML(v); }
  function L(obj) { return S.localized(obj); }

  function renderTips() {
    const mount = document.getElementById('guide-tips');
    if (!mount) return;
    mount.innerHTML = guide.tips.map(function (tip, i) {
      const n = tip.key;
      return '<article class="tip-card reveal">' +
        '<span class="tip-num" aria-hidden="true">' + esc(tipNumbers[i] || n) + '</span>' +
        '<div>' +
          '<h3 class="tip-title">' + esc(t('guide.tip.' + n + '.title')) + '</h3>' +
          '<p class="tip-body">' + esc(t('guide.tip.' + n + '.body')) + '</p>' +
        '</div>' +
      '</article>';
    }).join('');
    if (window.ngReveal) window.ngReveal(mount);
    else mount.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  function renderQuestions() {
    const mount = document.getElementById('guide-questions');
    if (!mount) return;
    mount.innerHTML = guide.questions.map(function (item, idx) {
      const prompts = item.prompts.map(function (p) {
        return '<li>' + esc(L(p)) + '</li>';
      }).join('');
      const lines = '<span></span><span></span><span></span>';
      return '<article class="gq-card" id="gq-' + (idx + 1) + '">' +
        '<div class="gq-head">' +
          '<span class="gq-num" aria-hidden="true">' + esc(item.n) + '</span>' +
          '<h3 class="gq-q">' + esc(L(item.q)) + '</h3>' +
        '</div>' +
        '<div class="gq-body">' +
          '<div class="gq-prompts">' +
            '<p class="gq-label">' + esc(t('guide.prompts')) + '</p>' +
            '<ul>' + prompts + '</ul>' +
          '</div>' +
          '<div class="gq-notes" aria-hidden="true">' +
            '<p class="gq-label">' + esc(t('guide.notes')) + '</p>' +
            '<div class="note-lines">' + lines + '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function renderAfter() {
    const mount = document.getElementById('guide-after');
    if (!mount) return;
    mount.innerHTML = [1, 2, 3, 4].map(function (n) {
      return '<li><span class="after-check" aria-hidden="true">' + checkIcon + '</span><span>' + esc(t('guide.after.' + n)) + '</span></li>';
    }).join('');
  }

  function renderAll() {
    renderTips();
    renderQuestions();
    renderAfter();
  }

  document.querySelectorAll('[data-action="print"]').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });

  document.addEventListener('ng:languagechange', renderAll);
  renderAll();
})();
