/*
 * Nepal Guide — survey application.
 * A dependency-free, five-step survey with validation, autosave,
 * bilingual rendering and email delivery through FormSubmit.
 */
(function () {
  'use strict';

  const NG = window.NEPAL_GUIDE;
  const S = window.NGShared;
  const CFG = window.NEPAL_GUIDE_CONFIG || {};
  const app = document.getElementById('survey-app');
  if (!NG || !S || !app) return;

  const survey = NG.survey;
  const questions = survey.questions;
  const steps = survey.steps;
  const LAST_STEP = steps.length - 1;
  const DRAFT_KEY = 'nepal-guide-survey-draft-v1';
  const NUMBERED = questions.filter(function (q) { return q.number !== null; });
  const CORE_REQUIRED = NUMBERED.filter(function (q) { return q.required; });
  const BY_ID = {};
  questions.forEach(function (q) { BY_ID[q.id] = q; });

  const ICONS = {
    arrowRight: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 007.5.5l2-2A5 5 0 0012.5 4.5l-1.2 1.2"/><path d="M14 11a5 5 0 00-7.5-.5l-2 2A5 5 0 0011.5 19.5l1.2-1.2"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 00-8.5 14.96L2 22l5.18-1.5A9.9 9.9 0 1012.04 2zm0 18.05a8.15 8.15 0 01-4.16-1.14l-.3-.18-3.07.89.9-3-.2-.31a8.15 8.15 0 116.83 3.74zm4.47-6.1c-.24-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.53.06a6.67 6.67 0 01-3.3-2.88c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 00-.66.3 2.75 2.75 0 00-.86 2.05 4.78 4.78 0 001 2.54 10.9 10.9 0 004.17 3.68c.58.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.45-.59 1.66-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28z"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>'
  };

  let state = freshState();
  let errors = {};

  // ── State and storage ────────────────────────────────────────────────

  function freshState() {
    return {
      stepIndex: 0,
      answers: {},
      startedAt: new Date().toISOString(),
      responseId: makeResponseId(),
      restored: false,
      done: false,
      submitting: false,
      submitError: false,
      submitErrorKind: '',
      submission: null,
      honeypot: ''
    };
  }

  function makeResponseId() {
    const d = new Date();
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let tail = '';
    if (window.crypto && window.crypto.getRandomValues) {
      const bytes = new Uint8Array(4);
      window.crypto.getRandomValues(bytes);
      for (let i = 0; i < 4; i++) tail += alphabet[bytes[i] % alphabet.length];
    } else {
      for (let i = 0; i < 4; i++) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return 'NG-' + yy + mm + dd + '-' + tail;
  }

  function loadDraft() {
    state = freshState();
    const raw = S.storageGet(DRAFT_KEY);
    if (!raw) return;
    try {
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object' || !d.answers || typeof d.answers !== 'object') return;
      const answers = sanitizeAnswers(d.answers);
      if (!Object.keys(answers).length) return;
      state.answers = answers;
      state.stepIndex = Math.min(Math.max(parseInt(d.stepIndex, 10) || 0, 0), LAST_STEP);
      state.startedAt = typeof d.startedAt === 'string' ? d.startedAt : state.startedAt;
      state.responseId = typeof d.responseId === 'string' && /^NG-\d{6}-[A-Z0-9]{4}$/.test(d.responseId) ? d.responseId : state.responseId;
      state.restored = true;
    } catch (err) { /* corrupt draft — start fresh */ }
  }

  function sanitizeAnswers(raw) {
    const out = {};
    questions.forEach(function (q) {
      const v = raw[q.id];
      if (v === undefined || v === null) return;
      if (q.type === 'checkbox') {
        if (!Array.isArray(v)) return;
        const allowed = q.options.map(function (o) { return o.value; });
        const filtered = v.filter(function (x) { return allowed.includes(x); });
        if (filtered.length) out[q.id] = filtered;
      } else if (q.type === 'radio' || q.type === 'scale') {
        const allowed = q.type === 'scale' ? ['1', '2', '3', '4', '5'] : q.options.map(function (o) { return o.value; });
        if (allowed.includes(String(v))) out[q.id] = String(v);
      } else if (q.type === 'consent') {
        if (v === true) out[q.id] = true;
      } else if (q.type === 'text' || q.type === 'textarea') {
        if (typeof v === 'string' && v.trim()) out[q.id] = v.slice(0, q.maxLength || 1000);
      }
    });
    return out;
  }

  function saveDraft() {
    S.storageSet(DRAFT_KEY, JSON.stringify({
      answers: state.answers,
      stepIndex: state.stepIndex,
      startedAt: state.startedAt,
      responseId: state.responseId
    }));
    updateDraftStatus();
  }

  function clearDraft() {
    S.storageRemove(DRAFT_KEY);
  }

  // ── Small helpers ────────────────────────────────────────────────────

  function t(key, vars) { return S.t(key, vars); }
  function L(obj) { return S.localized(obj); }
  function esc(v) { return S.escapeHTML(v); }
  function isNe() { return S.getLang() === 'ne'; }

  function digits(value) {
    const str = String(value);
    if (!isNe()) return str;
    const map = { '0': '०', '1': '१', '2': '२', '3': '३', '4': '४', '5': '५', '6': '६', '7': '७', '8': '८', '9': '९' };
    return str.replace(/[0-9]/g, function (d) { return map[d]; });
  }

  function pctText(percent) { return digits(percent) + '%'; }

  function qPrompt(q) { return L(q.prompt); }
  function qHelper(q) { return q.helper ? L(q.helper) : ''; }

  function isQuestionVisible(q) {
    if (!q.conditional) return true;
    return String(state.answers[q.conditional.question] == null ? '' : state.answers[q.conditional.question]) === String(q.conditional.equals);
  }

  function isAnswered(q) {
    const v = state.answers[q.id];
    if (q.type === 'checkbox') return Array.isArray(v) && v.length > 0;
    if (q.type === 'consent') return v === true;
    if (q.type === 'text' || q.type === 'textarea') return typeof v === 'string' && v.trim().length > 0;
    return typeof v === 'string' && v.length > 0;
  }

  function hasAnyAnswer() {
    return Object.keys(state.answers).length > 0;
  }

  function progressPercent() {
    const done = CORE_REQUIRED.filter(isAnswered).length;
    return Math.round((done / CORE_REQUIRED.length) * 100);
  }

  function optionByValue(q, value) {
    return (q.options || []).find(function (o) { return o.value === String(value); });
  }

  function optionLabel(q, value, lang) {
    const o = optionByValue(q, value);
    if (!o) return String(value);
    return lang === 'ne' ? (o.label.ne || o.label.en) : o.label.en;
  }

  function answerLabel(q, lang) {
    const v = state.answers[q.id];
    if (!isAnswered(q)) return '';
    if (q.type === 'radio' || q.type === 'checkbox') {
      const arr = Array.isArray(v) ? v : [v];
      return arr.map(function (val) { return optionLabel(q, val, lang); }).join(', ');
    }
    if (q.type === 'scale') return digits(v) + ' / ' + digits(5);
    if (q.type === 'consent') return lang === 'ne' ? 'हो' : 'Yes';
    return String(v).trim();
  }

  function isValidContact(text) {
    const value = String(text || '').trim();
    if (value.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    const phoneDigits = value.replace(/\D/g, '');
    return phoneDigits.length >= 7 && phoneDigits.length <= 15;
  }

  // ── Rendering: survey frame ──────────────────────────────────────────

  function render(opts) {
    const options = opts || {};
    if (state.done) { renderDone({ focus: options.focusHeading }); return; }

    const percent = progressPercent();
    const step = steps[state.stepIndex];
    const stepNumber = state.stepIndex + 1;
    const stepOf = t('survey.step_of', { current: digits(stepNumber), total: digits(steps.length) });
    const stepQuestions = questions.filter(function (q) { return q.step === state.stepIndex; });
    const errorCount = Object.keys(errors).length;

    const railSteps = steps.map(function (s, i) {
      const status = i < state.stepIndex ? 'done' : (i === state.stepIndex ? 'active' : 'todo');
      const dot = status === 'done' ? ICONS.check : digits(i + 1);
      return '<li class="step-item is-' + status + '"' + (status === 'active' ? ' aria-current="step"' : '') + '>' +
        '<span class="step-dot" aria-hidden="true">' + dot + '</span>' +
        '<span class="step-label">' + esc(L(s.label)) + '</span>' +
        (status === 'done' ? '<span class="sr-only"> — ' + esc(isNe() ? 'पूरा भयो' : 'completed') + '</span>' : '') +
        '</li>';
    }).join('');

    const questionsHTML = stepQuestions.map(function (q) { return questionHTML(q); }).join('');
    const isLast = state.stepIndex === LAST_STEP;

    const formHTML =
      '<form id="survey-form" class="survey-form" novalidate autocomplete="off">' +
        '<div class="step-head">' +
          '<p class="step-kicker">' + esc(stepOf) + ' · ' + esc(L(step.label)) + '</p>' +
          '<h3 class="step-title" id="step-title" tabindex="-1">' + esc(L(step.title)) + '</h3>' +
          '<p class="step-intro">' + esc(L(step.intro)) + '</p>' +
        '</div>' +
        '<div class="form-error-summary" id="form-error-summary" role="alert"' + (errorCount ? '' : ' hidden') + '>' +
          '<span class="error-dot" aria-hidden="true">!</span><span>' + esc(t('survey.error_summary')) + '</span>' +
        '</div>' +
        '<div class="questions">' + questionsHTML + '</div>' +
        (isLast ? reviewHTML() : '') +
        (isLast ? '<p class="submit-note">' + esc(t('survey.submit_note')) + '</p>' : '') +
        (isLast ? submitErrorHTML() : '') +
        '<div class="form-actions">' +
          (state.stepIndex > 0
            ? '<button type="button" class="btn btn-ghost btn-back" data-action="back">' + ICONS.arrowLeft + '<span>' + esc(t('survey.back')) + '</span></button>'
            : '') +
          '<button type="submit" class="btn btn-primary btn-next" id="submit-btn"' + (state.submitting ? ' disabled' : '') + '>' +
            '<span class="btn-label">' + esc(submitLabel()) + '</span>' +
            (state.submitting ? '<span class="spinner" aria-hidden="true"></span>' : ICONS.arrowRight) +
          '</button>' +
        '</div>' +
        '<div class="hp-field" aria-hidden="true">' +
          '<label>Website <input type="text" name="website" tabindex="-1" autocomplete="off" value="' + esc(state.honeypot) + '"></label>' +
        '</div>' +
        '<p class="sr-only" id="form-status" role="status" aria-live="polite"></p>' +
      '</form>';

    app.innerHTML =
      '<div class="survey-card" id="survey-card">' +
        '<div class="survey-rail" role="group" aria-label="' + esc(isNe() ? 'सर्वेक्षणको प्रगति' : 'Survey progress') + '">' +
          '<div class="rail-top">' +
            '<p class="rail-kicker">' + esc(t('survey.rail_kicker')) + '</p>' +
            '<p class="rail-percent"><span id="rail-percent">' + esc(pctText(percent)) + '</span></p>' +
          '</div>' +
          '<div class="progress-track rail-track" id="rail-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '" aria-label="' + esc(t('survey.rail_kicker')) + '">' +
            '<span id="rail-bar-fill" style="width:' + percent + '%"></span>' +
          '</div>' +
          '<ol class="step-list">' + railSteps + '</ol>' +
          '<p class="rail-note">' + ICONS.lock + '<span id="draft-status">' + esc(t(hasAnyAnswer() ? 'survey.draft_saved' : 'survey.rail_note')) + '</span></p>' +
        '</div>' +
        '<div class="survey-panel">' +
          '<div class="mobile-progress">' +
            '<div class="mp-row"><span>' + esc(stepOf) + ' · ' + esc(L(step.label)) + '</span><strong id="mobile-percent">' + esc(pctText(percent)) + '</strong></div>' +
            '<div class="progress-track" id="mobile-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '" aria-label="' + esc(t('survey.rail_kicker')) + '">' +
              '<span id="mobile-bar-fill" style="width:' + percent + '%"></span>' +
            '</div>' +
          '</div>' +
          (state.restored
            ? '<div class="draft-banner" id="draft-banner">' +
                '<span class="draft-banner-icon" aria-hidden="true">' + ICONS.check + '</span>' +
                '<p>' + esc(t('survey.restored')) + '</p>' +
                '<button type="button" class="link-btn" data-action="fresh">' + esc(t('survey.start_fresh')) + '</button>' +
              '</div>'
            : '') +
          formHTML +
        '</div>' +
      '</div>';

    if (options.focusHeading) {
      const heading = document.getElementById('step-title');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function submitLabel() {
    if (state.submitting) return t('survey.submitting');
    if (state.stepIndex !== LAST_STEP) return t('survey.next');
    return state.submitError ? t('survey.retry') : t('survey.submit');
  }

  function submitErrorTitle() {
    return state.submitErrorKind === 'activation' ? t('survey.error_title_activation') : t('survey.error_title');
  }

  function submitErrorBody() {
    return state.submitErrorKind === 'activation' ? t('survey.error_body_activation') : t('survey.error_body');
  }

  function submitErrorHTML() {
    return '<div class="submit-error" id="submit-error" role="alert"' + (state.submitError ? '' : ' hidden') + '>' +
      '<span class="submit-error-icon" aria-hidden="true">!</span>' +
      '<div class="submit-error-copy">' +
        '<h4 id="submit-error-title" tabindex="-1">' + esc(submitErrorTitle()) + '</h4>' +
        '<p id="submit-error-body">' + esc(submitErrorBody()) + '</p>' +
        '<p class="submit-error-hint">' + esc(t('survey.backup_hint')) + '</p>' +
      '</div>' +
      '<button type="button" class="btn btn-outline btn-small" data-action="copy-answers"><span class="btn-label">' + esc(t('survey.copy_answers')) + '</span></button>' +
    '</div>';
  }

  // ── Rendering: a single question ─────────────────────────────────────

  function questionHTML(q) {
    const val = state.answers[q.id];
    const errKey = errors[q.id];
    const hidden = !isQuestionVisible(q);
    const helper = qHelper(q);
    const describedBy = [];
    if (helper) describedBy.push('q-' + q.id + '-help');
    if (errKey) describedBy.push('q-' + q.id + '-err');
    const ariaDesc = describedBy.length ? ' aria-describedby="' + describedBy.join(' ') + '"' : '';
    const errText = errKey ? esc(t(errKey)) : '';

    let inner = '';

    if (q.type === 'consent') {
      inner =
        '<div class="consent-box">' +
          '<label class="consent-label" for="q-' + q.id + '">' +
            '<input type="checkbox" id="q-' + q.id + '" name="' + q.id + '" value="yes"' + (val === true ? ' checked' : '') + (errKey ? ' aria-invalid="true"' : '') + ariaDesc + '>' +
            '<span class="choice-mark" aria-hidden="true"></span>' +
            '<span class="consent-text">' + esc(qPrompt(q)) + '</span>' +
          '</label>' +
          '<p class="q-error" id="q-' + q.id + '-err"' + (errKey ? '' : ' hidden') + '>' + errText + '</p>' +
        '</div>';
    } else {
      const number = q.number !== null ? digits(q.number) : '·';
      let control = '';

      if (q.type === 'radio' || q.type === 'checkbox') {
        const inputType = q.type === 'radio' ? 'radio' : 'checkbox';
        const role = q.type === 'radio' ? 'radiogroup' : 'group';
        const cols = Math.min(Math.max(q.columns || 2, 1), 3);
        const optionsHTML = q.options.map(function (o) {
          const checked = q.type === 'radio'
            ? String(val) === o.value
            : (Array.isArray(val) && val.includes(o.value));
          return '<label class="choice">' +
            '<input type="' + inputType + '" name="' + q.id + '" value="' + esc(o.value) + '"' +
              (o.exclusive ? ' data-exclusive="true"' : '') +
              (checked ? ' checked' : '') +
              (errKey ? ' aria-invalid="true"' : '') + ariaDesc + '>' +
            '<span class="choice-mark" aria-hidden="true"></span>' +
            '<span class="choice-text">' + esc(L(o.label)) + '</span>' +
          '</label>';
        }).join('');
        control =
          '<div class="choice-grid cols-' + cols + '" role="' + role + '" aria-labelledby="q-' + q.id + '-label"' + ariaDesc + '>' +
            optionsHTML +
          '</div>';
      } else if (q.type === 'scale') {
        const nums = [];
        for (let n = q.min; n <= q.max; n++) nums.push(n);
        const scaleDescIds = ['q-' + q.id + '-scale-desc'];
        if (helper) scaleDescIds.push('q-' + q.id + '-help');
        if (errKey) scaleDescIds.push('q-' + q.id + '-err');
        const scaleDesc = ' aria-describedby="' + scaleDescIds.join(' ') + '"';
        const optionsHTML = nums.map(function (n) {
          const checked = String(val) === String(n);
          return '<label class="scale-option">' +
            '<input type="radio" name="' + q.id + '" value="' + n + '"' +
              (checked ? ' checked' : '') +
              (errKey ? ' aria-invalid="true"' : '') + scaleDesc + '>' +
            '<span class="scale-box"><span class="scale-num">' + esc(digits(n)) + '</span></span>' +
          '</label>';
        }).join('');
        control =
          '<div class="scale" role="radiogroup" aria-labelledby="q-' + q.id + '-label"' + ariaDesc + '>' +
            '<div class="scale-numbers">' + optionsHTML + '</div>' +
            '<div class="scale-ends" aria-hidden="true">' +
              '<span>' + esc(L(q.minLabel)) + '</span>' +
              '<span>' + esc(L(q.maxLabel)) + '</span>' +
            '</div>' +
          '</div>' +
          // Screen-reader text that explains both ends of the scale.
          '<p class="sr-only" id="q-' + q.id + '-scale-desc">' + esc(L(q.minLabel)) + ' (' + esc(digits(1)) + ') — ' + esc(L(q.maxLabel)) + ' (' + esc(digits(5)) + ')</p>';
      } else if (q.type === 'textarea') {
        const max = q.maxLength || 400;
        const length = typeof val === 'string' ? val.length : 0;
        const remaining = Math.max(max - length, 0);
        control =
          '<textarea class="text-area" id="q-' + q.id + '" name="' + q.id + '" rows="' + (q.rows || 4) + '" maxlength="' + max + '"' +
            ' placeholder="' + esc(L(q.placeholder || { en: '', ne: '' })) + '"' +
            ' aria-labelledby="q-' + q.id + '-label"' + ariaDesc + (errKey ? ' aria-invalid="true"' : '') + '>' +
            esc(typeof val === 'string' ? val : '') +
          '</textarea>' +
          '<div class="char-count" id="q-' + q.id + '-count" aria-live="off">' + esc(t('survey.chars_left', { count: digits(remaining) })) + '</div>';
      } else {
        const max = q.maxLength || 120;
        control =
          '<input class="text-input" type="text" id="q-' + q.id + '" name="' + q.id + '" value="' + esc(typeof val === 'string' ? val : '') + '"' +
            ' maxlength="' + max + '"' +
            ' placeholder="' + esc(L(q.placeholder || { en: '', ne: '' })) + '"' +
            (q.autocomplete ? ' autocomplete="' + esc(q.autocomplete) + '"' : ' autocomplete="off"') +
            ' aria-labelledby="q-' + q.id + '-label"' + ariaDesc + (errKey ? ' aria-invalid="true"' : '') + '>';
      }

      inner =
        '<div class="q-head">' +
          '<h4 class="q-title" id="q-' + q.id + '-label">' +
            '<span class="q-num" aria-hidden="true">' + esc(number) + '</span>' +
            '<span class="q-text">' + esc(qPrompt(q)) + '</span>' +
            (q.required ? '' : '<span class="q-tag">' + esc(t('survey.optional')) + '</span>') +
          '</h4>' +
        '</div>' +
        (helper ? '<p class="q-help" id="q-' + q.id + '-help">' + esc(helper) + '</p>' : '') +
        control +
        '<p class="q-error" id="q-' + q.id + '-err"' + (errKey ? '' : ' hidden') + '>' + errText + '</p>';
    }

    return '<section class="question' + (errKey ? ' has-error' : '') + (hidden ? ' is-hidden' : '') + '" data-qid="' + q.id + '"' +
      (hidden ? ' hidden' : '') + '>' + inner + '</section>';
  }

  // ── Rendering: review + done state ───────────────────────────────────

  function reviewBodyHTML() {
    const lang = S.getLang();
    return steps.map(function (step, idx) {
      const rows = questions.filter(function (q) {
        return q.step === idx && q.type !== 'consent' && isQuestionVisible(q);
      }).map(function (q) {
        const value = isAnswered(q)
          ? esc(answerLabel(q, lang))
          : '<em>' + esc(t('survey.review_empty')) + '</em>';
        const num = q.number !== null ? '<span class="review-num">' + esc(digits(q.number)) + '</span>' : '';
        return '<div class="review-row">' +
          '<dt>' + num + esc(qPrompt(q)) + '</dt>' +
          '<dd>' + value + '</dd>' +
        '</div>';
      }).join('');
      if (!rows) return '';
      return '<div class="review-group">' +
        '<p class="review-group-title">' + esc(L(step.label)) + '</p>' +
        '<dl>' + rows + '</dl>' +
      '</div>';
    }).join('');
  }

  function reviewHTML() {
    return '<details class="review" id="review-box">' +
      '<summary><span>' + esc(t('survey.review')) + '</span><span class="review-plus" aria-hidden="true">+</span></summary>' +
      '<div class="review-body" id="review-body">' + reviewBodyHTML() + '</div>' +
    '</details>';
  }

  function updateReview() {
    const body = document.getElementById('review-body');
    if (body) body.innerHTML = reviewBodyHTML();
  }

  function renderDone(opts) {
    const sub = state.submission;
    if (!sub) { state.done = false; render(); return; }
    const shareUrl = CFG.shareUrl || (window.location.origin + window.location.pathname);
    const waHref = 'https://wa.me/?text=' + encodeURIComponent(t('thanks.whatsapp_text') + ' ' + shareUrl);

    app.innerHTML =
      '<div class="survey-card is-done" id="survey-card">' +
        '<div class="done-wrap">' +
          '<div class="done-main">' +
            '<div class="done-check" aria-hidden="true">' +
              '<svg viewBox="0 0 64 64" width="64" height="64" fill="none"><circle cx="32" cy="32" r="30" fill="currentColor" opacity=".12"/><circle cx="32" cy="32" r="23" fill="currentColor"/><path d="M21 32.5l7.2 7.2L43.5 24" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</div>' +
            '<p class="eyebrow done-eyebrow">' + esc(t('thanks.eyebrow')) + '</p>' +
            '<h3 class="done-title" id="done-title" tabindex="-1">' + esc(t('thanks.title')) + '</h3>' +
            '<p class="done-body">' + esc(t('thanks.body')) + '</p>' +
            '<div class="ref-box"><span class="ref-label">' + esc(t('thanks.ref_label')) + '</span><code class="ref-code">' + esc(sub.id) + '</code></div>' +
            (sub.interviewRequested
              ? '<div class="interview-note"><span class="note-mark" aria-hidden="true">i</span><p>' + esc(t('thanks.interview_note')) + '</p></div>'
              : '') +
            '<div class="done-actions">' +
              '<button type="button" class="btn btn-outline" data-action="download">' + ICONS.download + '<span>' + esc(t('thanks.download')) + '</span></button>' +
              '<button type="button" class="btn btn-ghost" data-action="another">' + esc(t('thanks.another')) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="share-card">' +
            '<div class="share-icon" aria-hidden="true">' + ICONS.share + '</div>' +
            '<h4>' + esc(t('thanks.share_title')) + '</h4>' +
            '<p>' + esc(t('thanks.share_body')) + '</p>' +
            '<a class="btn btn-whatsapp" href="' + waHref + '" target="_blank" rel="noopener">' + ICONS.whatsapp + '<span>' + esc(t('thanks.whatsapp')) + '</span></a>' +
            '<button type="button" class="btn btn-outline" id="copy-link-btn" data-action="copy-link">' + ICONS.link + '<span>' + esc(t('thanks.copy_link')) + '</span></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (opts && opts.focus) {
      const heading = document.getElementById('done-title');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  // ── Live progress updates ────────────────────────────────────────────

  function updateProgressUI() {
    const percent = progressPercent();
    const railPct = document.getElementById('rail-percent');
    if (railPct) railPct.textContent = pctText(percent);
    const railFill = document.getElementById('rail-bar-fill');
    if (railFill) railFill.style.width = percent + '%';
    const railTrack = document.getElementById('rail-progress');
    if (railTrack) railTrack.setAttribute('aria-valuenow', String(percent));
    const mp = document.getElementById('mobile-percent');
    if (mp) mp.textContent = pctText(percent);
    const mFill = document.getElementById('mobile-bar-fill');
    if (mFill) mFill.style.width = percent + '%';
    const mTrack = document.getElementById('mobile-progress');
    if (mTrack) mTrack.setAttribute('aria-valuenow', String(percent));
  }

  function updateDraftStatus() {
    const el = document.getElementById('draft-status');
    if (el) el.textContent = t(hasAnyAnswer() ? 'survey.draft_saved' : 'survey.rail_note');
  }

  function hideRestoredBanner() {
    state.restored = false;
    const banner = document.getElementById('draft-banner');
    if (banner) banner.remove();
  }

  function scrollToSurvey(immediate) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.querySelector('.site-header');
    const offset = (header ? header.getBoundingClientRect().height : 72) + 18;
    const top = app.getBoundingClientRect().top + window.scrollY - offset;
    // "instant" is needed because the stylesheet sets scroll-behavior: smooth.
    window.scrollTo({ top: Math.max(top, 0), behavior: (immediate || reduce) ? 'instant' : 'smooth' });
  }

  // ── Validation ───────────────────────────────────────────────────────

  function validateCurrentStep() {
    errors = {};
    const stepQuestions = questions.filter(function (q) { return q.step === state.stepIndex; });
    stepQuestions.forEach(function (q) {
      if (!isQuestionVisible(q) || !q.required) return;
      if (q.type === 'radio' || q.type === 'scale') {
        if (!isAnswered(q)) errors[q.id] = 'survey.ref_required';
      } else if (q.type === 'checkbox') {
        if (!isAnswered(q)) errors[q.id] = 'survey.ref_multi';
      } else if (q.type === 'consent') {
        if (state.answers[q.id] !== true) errors[q.id] = 'survey.ref_consent';
      } else if (q.type === 'text') {
        const text = typeof state.answers[q.id] === 'string' ? state.answers[q.id].trim() : '';
        if (!text) {
          errors[q.id] = q.id === 'interview_contact' ? 'survey.ref_contact' : 'survey.ref_text';
        } else if (q.id === 'interview_contact' && !isValidContact(text)) {
          errors[q.id] = 'survey.ref_contact_valid';
        }
      } else if (q.type === 'textarea') {
        if (!isAnswered(q)) errors[q.id] = 'survey.ref_text';
      }
    });
    return Object.keys(errors).length === 0;
  }

  function paintErrors() {
    if (!app) return;
    app.querySelectorAll('.question').forEach(function (wrapper) {
      wrapper.classList.remove('has-error');
      wrapper.querySelectorAll('.q-error').forEach(function (p) { p.hidden = true; p.textContent = ''; });
      wrapper.querySelectorAll('[aria-invalid="true"]').forEach(function (input) { input.removeAttribute('aria-invalid'); });
    });

    const ids = Object.keys(errors);
    ids.forEach(function (qid) {
      const wrapper = app.querySelector('.question[data-qid="' + qid + '"]');
      if (!wrapper) return;
      wrapper.classList.add('has-error');
      const p = wrapper.querySelector('.q-error');
      if (p) { p.textContent = t(errors[qid]); p.hidden = false; }
      wrapper.querySelectorAll('input, textarea').forEach(function (input) {
        if (input.name !== 'website') input.setAttribute('aria-invalid', 'true');
      });
    });

    const summary = document.getElementById('form-error-summary');
    if (summary) summary.hidden = ids.length === 0;

    if (ids.length) {
      const first = app.querySelector('.question[data-qid="' + ids[0] + '"]');
      if (first) {
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        first.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'center' });
        const control = first.querySelector('input:not([name="website"]):not([disabled]), textarea');
        if (control) control.focus({ preventScroll: true });
        else { first.tabIndex = -1; first.focus({ preventScroll: true }); }
      }
    }
  }

  function clearQuestionError(qid) {
    if (!errors[qid]) return;
    delete errors[qid];
    const wrapper = app.querySelector('.question[data-qid="' + qid + '"]');
    if (wrapper) {
      wrapper.classList.remove('has-error');
      wrapper.querySelectorAll('.q-error').forEach(function (p) { p.hidden = true; p.textContent = ''; });
      wrapper.querySelectorAll('[aria-invalid="true"]').forEach(function (input) { input.removeAttribute('aria-invalid'); });
    }
    if (Object.keys(errors).length === 0) {
      const summary = document.getElementById('form-error-summary');
      if (summary) summary.hidden = true;
    }
  }

  // ── Event handlers ───────────────────────────────────────────────────

  function onChange(e) {
    const target = e.target;
    if (!target || !target.name) return;
    if (target.name === 'website') { state.honeypot = target.value; return; }

    const q = BY_ID[target.name];
    if (!q) return;
    const form = document.getElementById('survey-form');
    if (!form) return;

    if (q.type === 'radio' || q.type === 'scale') {
      state.answers[q.id] = target.value;
    } else if (q.type === 'checkbox') {
      if (target.checked && target.getAttribute('data-exclusive') === 'true') {
        q.options.forEach(function (o) {
          if (o.value !== target.value) {
            const input = form.querySelector('input[name="' + q.id + '"][value="' + o.value + '"]');
            if (input) input.checked = false;
          }
        });
      } else if (target.checked) {
        q.options.forEach(function (o) {
          if (o.exclusive) {
            const input = form.querySelector('input[name="' + q.id + '"][value="' + o.value + '"]');
            if (input) input.checked = false;
          }
        });
      }
      const values = Array.from(form.querySelectorAll('input[name="' + q.id + '"]:checked')).map(function (input) { return input.value; });
      if (values.length) state.answers[q.id] = values; else delete state.answers[q.id];
    } else if (q.type === 'consent') {
      if (target.checked) state.answers[q.id] = true; else delete state.answers[q.id];
    }

    if (q.id === 'interview_willing') handleInterviewToggle(target.value);
    clearQuestionError(q.id);
    hideRestoredBanner();
    updateProgressUI();
    updateReview();
    saveDraft();
  }

  function onInput(e) {
    const target = e.target;
    if (!target || !target.name) return;
    if (target.name === 'website') { state.honeypot = target.value; return; }
    const q = BY_ID[target.name];
    if (!q || (q.type !== 'text' && q.type !== 'textarea')) return;

    if (target.value && target.value.trim().length) state.answers[q.id] = target.value;
    else delete state.answers[q.id];

    if (q.type === 'textarea') {
      const count = document.getElementById('q-' + q.id + '-count');
      if (count) {
        const max = q.maxLength || 400;
        count.textContent = t('survey.chars_left', { count: digits(Math.max(max - target.value.length, 0)) });
      }
    }

    clearQuestionError(q.id);
    hideRestoredBanner();
    updateProgressUI();
    updateReview();
    saveDraft();
  }

  function handleInterviewToggle(value) {
    const conditionalQs = questions.filter(function (q) {
      return q.conditional && q.conditional.question === 'interview_willing';
    });
    const show = value === 'yes';
    conditionalQs.forEach(function (q) {
      const wrapper = app.querySelector('.question[data-qid="' + q.id + '"]');
      if (!show) {
        delete state.answers[q.id];
        delete errors[q.id];
        if (wrapper) {
          wrapper.hidden = true;
          wrapper.classList.add('is-hidden');
          wrapper.classList.remove('has-error');
          wrapper.querySelectorAll('input, textarea').forEach(function (input) {
            if (input.type === 'checkbox') input.checked = false;
            else input.value = '';
            input.removeAttribute('aria-invalid');
          });
          wrapper.querySelectorAll('.q-error').forEach(function (p) { p.hidden = true; p.textContent = ''; });
        }
      } else if (wrapper) {
        wrapper.hidden = false;
        wrapper.classList.remove('is-hidden');
      }
    });
    const summary = document.getElementById('form-error-summary');
    if (summary) summary.hidden = Object.keys(errors).length === 0;
  }

  function focusHeadingSoon() {
    const heading = document.getElementById('step-title');
    if (heading) heading.focus({ preventScroll: true });
  }

  function goBack() {
    if (state.stepIndex <= 0 || state.submitting) return;
    hideRestoredBanner();
    state.stepIndex -= 1;
    state.submitError = false;
    errors = {};
    saveDraft();
    render({ focusHeading: true });
    scrollToSurvey();
  }

  function startFresh() {
    clearDraft();
    state = freshState();
    errors = {};
    render({ focusHeading: true });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (state.submitting || state.done) return;
    hideRestoredBanner();

    if (!validateCurrentStep()) {
      paintErrors();
      updateReview();
      return;
    }
    errors = {};

    if (state.stepIndex < LAST_STEP) {
      state.stepIndex += 1;
      state.submitError = false;
      saveDraft();
      render({ focusHeading: true });
      scrollToSurvey();
    } else {
      submitSurvey();
    }
  }

  function paintSubmitError(show) {
    const box = document.getElementById('submit-error');
    const btn = document.getElementById('submit-btn');
    const form = document.getElementById('survey-form');
    const status = document.getElementById('form-status');
    if (box) box.hidden = !show;
    if (show && box) {
      const titleEl = document.getElementById('submit-error-title');
      const bodyEl = document.getElementById('submit-error-body');
      if (titleEl) titleEl.textContent = submitErrorTitle();
      if (bodyEl) bodyEl.textContent = submitErrorBody();
      // Bring the whole message into view; focusing the heading alone can leave
      // the copy off-screen on small displays.
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      box.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'center' });
    }
    if (btn) {
      btn.disabled = state.submitting;
      btn.innerHTML = '<span class="btn-label">' + esc(submitLabel()) + '</span>' +
        (state.submitting ? '<span class="spinner" aria-hidden="true"></span>' : ICONS.arrowRight);
    }
    if (form) form.setAttribute('aria-busy', state.submitting ? 'true' : 'false');
    if (status) status.textContent = state.submitting ? t('survey.submitting') : '';
    if (show) {
      const title = document.getElementById('submit-error-title');
      if (title) title.focus({ preventScroll: true });
    }
  }

  async function submitSurvey() {
    if (state.submitting) return;
    state.submitting = true;
    state.submitError = false;
    paintSubmitError(false);

    const payload = buildPayload();
    let ok = true;
    let failMessage = '';
    let failKind = '';

    if (!state.honeypot) {
      try {
        await sendPayload(payload);
      } catch (err) {
        ok = false;
        failKind = err && err.code === 'ACTIVATION' ? 'activation' : 'network';
        failMessage = err && err.name === 'AbortError' ? 'Request timed out' : String(err && err.message ? err.message : err);
      }
    }

    if (!ok) {
      state.submitting = false;
      state.submitError = true;
      state.submitErrorKind = failKind;
      paintSubmitError(true);
      // Keep the draft so nothing is lost.
      saveDraft();
      if (window.console && console.warn) console.warn('Nepal Guide survey: submission failed —', failMessage);
      return;
    }

    state.submitting = false;
    state.submitError = false;
    state.submitErrorKind = '';
    state.done = true;
    const clean = {};
    Object.keys(payload).forEach(function (key) {
      if (key.charAt(0) !== '_') clean[key] = payload[key];
    });
    state.submission = {
      id: state.responseId,
      payload: clean,
      text: payloadToText(payload),
      interviewRequested: state.answers.interview_willing === 'yes'
    };
    clearDraft();
    renderDone({ focus: true });
    // The card is much shorter now, so jump to the top of it immediately
    // instead of animating up from the old scroll position.
    scrollToSurvey(true);
  }

  async function sendPayload(payload) {
    const endpoint = typeof CFG.formSubmitEndpoint === 'function' ? CFG.formSubmitEndpoint() : '';
    if (!endpoint) throw new Error('No submission endpoint configured');

    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 20000);
    let res;
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) throw new Error('Server responded with HTTP ' + res.status);
    let data;
    try { data = await res.json(); } catch (err) { throw new Error('Unexpected response from the form service'); }
    const success = data && (data.success === true || String(data.success).toLowerCase() === 'true');
    if (!success) {
      const msg = data && data.message ? String(data.message) : '';
      const err = new Error(msg || 'The form service rejected the submission');
      // FormSubmit answers "This form needs Activation…" until the owner clicks
      // the one-time link in their inbox. That is not a network problem, so the
      // UI shows a calmer, more accurate message for it.
      if (/activat/i.test(msg)) err.code = 'ACTIVATION';
      throw err;
    }
    return data;
  }

  function onAppClick(e) {
    const btn = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!btn) return;
    const action = btn.getAttribute('data-action');

    if (action === 'back') { goBack(); return; }
    if (action === 'fresh') { startFresh(); return; }

    if (action === 'copy-answers') {
      const text = state.submitting ? '' : (buildPayloadToText());
      S.copyText(text).then(function () {
        const label = btn.querySelector('.btn-label');
        const original = t('survey.copy_answers');
        if (label) label.textContent = t('survey.copied');
        setTimeout(function () { if (label && label.isConnected) label.textContent = original; }, 2200);
      }).catch(function () { /* clipboard unavailable — ignore */ });
      return;
    }

    if (action === 'download') {
      if (!state.submission) return;
      const blob = new Blob([state.submission.text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'nepal-guide-response-' + state.responseId + '.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      return;
    }

    if (action === 'copy-link') {
      const shareUrl = CFG.shareUrl || (window.location.origin + window.location.pathname);
      S.copyText(shareUrl).then(function () {
        const label = btn.querySelector('span');
        if (label) label.textContent = t('thanks.link_copied');
        btn.classList.add('is-copied');
        setTimeout(function () {
          if (btn.isConnected) {
            btn.classList.remove('is-copied');
            const inner = btn.querySelector('span');
            if (inner) inner.textContent = t('thanks.copy_link');
          }
        }, 2400);
      }).catch(function () { /* clipboard unavailable — ignore */ });
      return;
    }

    if (action === 'another') {
      state = freshState();
      errors = {};
      render({ focusHeading: true });
      scrollToSurvey();
    }
  }

  // ── Payload building ─────────────────────────────────────────────────

  function payloadAnswer(q) {
    const v = state.answers[q.id];
    if (!isAnswered(q)) return '';
    if (q.type === 'radio' || q.type === 'checkbox') {
      const arr = Array.isArray(v) ? v : [v];
      return arr.map(function (val) { return optionLabel(q, val, 'en'); }).join('; ');
    }
    if (q.type === 'scale') return String(v) + ' / 5';
    if (q.type === 'consent') return v === true ? 'Yes' : 'No';
    return String(v).trim();
  }

  function payloadLabel(q) {
    if (q.number !== null) return 'Q' + q.number + '. ' + q.prompt.en;
    if (q.exportLabel && NG.copy[q.exportLabel]) return NG.copy[q.exportLabel].en;
    return q.prompt.en;
  }

  function formatDateTime(date) {
    const npt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kathmandu', day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).format(date);
    return npt + ' (NPT)';
  }

  function elapsedText(startIso) {
    const start = Date.parse(startIso);
    if (!start) return '';
    const seconds = Math.max(1, Math.round((Date.now() - start) / 1000));
    if (seconds < 120) return seconds + ' seconds';
    return Math.round(seconds / 60) + ' minutes';
  }

  function buildPayload() {
    const interviewWanted = state.answers.interview_willing === 'yes';
    const payload = {
      _subject: 'Nepal Guide survey — ' + state.responseId + (interviewWanted ? ' (interview requested)' : ''),
      _template: 'table',
      _captcha: 'false',
      _honey: state.honeypot || '',
      'Response ID': state.responseId,
      'Submitted at': formatDateTime(new Date()),
      'Language': isNe() ? 'Nepali' : 'English',
      'Time taken': elapsedText(state.startedAt)
    };

    const contact = typeof state.answers.interview_contact === 'string' ? state.answers.interview_contact.trim() : '';
    if (interviewWanted && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)) payload._replyto = contact;

    questions.forEach(function (q) {
      if (!isQuestionVisible(q)) return;
      if (!isAnswered(q)) return;
      const value = payloadAnswer(q);
      if (value !== '') payload[payloadLabel(q)] = value;
    });
    return payload;
  }

  function payloadToText(payload) {
    const lines = ['Nepal Guide — Passport & Citizen Documents Survey', ''];
    Object.keys(payload).forEach(function (key) {
      if (key.charAt(0) === '_') return;
      lines.push(key + ': ' + payload[key]);
    });
    return lines.join('\n');
  }

  // Used only for the "copy my answers" backup button if sending fails.
  function buildPayloadToText() {
    return payloadToText(buildPayload());
  }

  // ── Language change + boot ───────────────────────────────────────────

  document.addEventListener('ng:languagechange', function () {
    if (state.done) renderDone();
    else render();
  });

  app.addEventListener('change', onChange);
  app.addEventListener('input', onInput);
  app.addEventListener('submit', onSubmit);
  app.addEventListener('click', onAppClick);

  loadDraft();
  render();
})();
