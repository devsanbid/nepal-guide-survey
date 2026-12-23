# Nepal Guide — Passport & Citizen Documents Survey

A free, bilingual (English / नेपाली) online survey and printable interview guide built for the **Nepal Guide · Interview & Survey Question Task**.

It asks Nepali citizens at home and abroad what they know — and what they wish was easier — about passports, citizenship papers, national ID and other essential documents.

- **Live survey:** https://devsanbid.github.io/nepal-guide-survey/
- **Interview guide (printable):** https://devsanbid.github.io/nepal-guide-survey/interview-guide.html
- **Repository:** https://github.com/devsanbid/nepal-guide-survey

---

## 1. What is included

| Page | What it does |
|------|--------------|
| `index.html` | Landing page + 5-step, 17-question survey. Answers are sent to your email through FormSubmit. |
| `interview-guide.html` | A friendly field guide: 4 interview tips, consent script (English + Nepali), 9 interview questions with follow-ups, a post-interview checklist and a printable note sheet. |

Both pages share one warm “paper” design (ivory paper, deep navy, crimson, marigold gold), work on phones and desktops, switch language instantly without losing answers, and can be printed cleanly to A4.

### Survey features
- **5 short steps:** About you → Passport & documents → Experiences → Feedback → Interview (optional), with 17 numbered questions.
- **Anonymous by default.** No login, no cookies, no tracking. Answers are saved only in the visitor’s own browser (`localStorage`) so they can refresh and continue, and are erased after a successful submission.
- **Simple, friendly questions.** “Not sure” is always an option where it makes sense, so nobody feels tested.
- **Conditional interview section.** Contact fields appear only if the respondent says they are willing to be interviewed, and they must tick a consent box.
- **Validation with a clear summary**, review-before-submit, and a backup “copy my answers” option if the internet fails.
- **Thank-you screen** with a reference ID (`NG-YYMMDD-XXXX`), WhatsApp share, copy-link, download answers as text, and “another response”.
- **Optional quick facts** on the home page, sourced from the Department of Passports (no fee amounts are stated, because fees change).

### Interview guide features
- Print button (A4, 4 pages, navigation and decoration hidden).
- Consent script shown in **both English and Nepali** whichever language is selected, so the interviewer can read either aloud.
- 9 questions with optional follow-up prompts, plus a note-taking sheet with consent checkboxes.

---

## 2. How responses reach you (FormSubmit)

Responses are delivered by **FormSubmit** (https://formsubmit.co), a free form-to-email service. Nothing is stored on this website or on GitHub.

### One-time activation — important
FormSubmit requires the owner to confirm their email the first time:

1. The survey currently sends to **`devsanbid@gmail.com`** (set in `assets/config.js`).
2. After the **first real submission** from the live site, FormSubmit sends an email to that inbox titled something like *“Please activate your form”* with an **Activate Form** button/link.
3. **Click that link once** (check spam/promotions if it is not in the inbox). After that, every response arrives as a clean table in your email.
4. Until it is activated, people can still fill in the survey, but the site shows a calm message — *“The survey inbox is almost ready”* — with **Try sending again** and **Copy my answers**, so nothing is lost.

You can trigger the activation email yourself by opening the live site, completing one test response and submitting it. It is fine to do this before sharing the link with classmates, family or respondents.

Each response email includes:
- Subject: `Nepal Guide survey — NG-YYMMDD-XXXX (interview requested)` when the respondent offers an interview.
- Response ID, submission time (Nepal time), language, time taken.
- Every answered question with its English label and English option names (even if the respondent filled the form in Nepali).
- Contact details only when the respondent opted in to be interviewed, with `_replyto` set to their email (if they gave an email) so you can reply directly.
- Blank optional questions and hidden interview fields are omitted.

### Change the owner email (or move to another form service)
Edit `assets/config.js`:

```js
window.NEPAL_GUIDE_CONFIG = {
  ownerEmail: ['yourname', 'gmail.com'].join('@'),
  ...
};
```

Commit and push. The first submission to the new address needs its own one-time activation click. The address is split into two pieces in the file so simple email harvesters do not pick it out of the page source. If you switch to a different form service (e.g. Google Forms or Formspree), replace `formSubmitEndpoint()` (or the submit code in `assets/survey.js`) accordingly.

---

## 3. Project structure

```
forms/
├── index.html              # Home + survey
├── interview-guide.html    # Printable interview guide
├── assets/
│   ├── config.js           # Owner email, FormSubmit endpoint, official links, share URL
│   ├── content.js          # ALL bilingual copy, survey questions, guide questions
│   ├── common.js           # Language switch, reveal animation, copy/share helpers
│   ├── survey.js           # Survey wizard logic (steps, validation, save, submit)
│   ├── guide.js            # Renders tips, questions and checklist from content.js
│   ├── styles.css          # Shared styles, responsive rules, print CSS
│   ├── favicon.svg         # Site icon
│   └── og-image.png        # Social sharing preview (1200 × 630)
├── README.md
└── .nojekyll               # Tells GitHub Pages to serve files as-is
```

There is no build step, no framework and no server — it is plain HTML, CSS and JavaScript, so it can be hosted free on GitHub Pages, Netlify or any static host.

---

## 4. Editing the survey and guide

Everything a visitor reads lives in **`assets/content.js`** in two places:

1. **`copy`** — page text keyed by name, e.g. `'hero.title': { en: '…', ne: '…' }`. Keep both `en` and `ne` for every key.
2. **`survey.questions`** (inside `NEPAL_GUIDE.survey`) — the ordered list of survey questions. Each entry looks like:

```js
{ id: 'age_group', number: 1, step: 0, type: 'radio', required: true, columns: 2,
  prompt: { en: 'How old are you?', ne: 'तपाईंको उमेर कति हो?' },
  options: [ { value: '16_24', label: { en: '16–24', ne: '१६–२४' } }, … ] }
```

- Supported `type` values: `radio`, `checkbox`, `scale` (1–5), `textarea`, `text`, `consent`.
- `required: true` marks a core question (used for validation and the progress percentage).
- `step` is `0`–`4`, matching the five steps.
- `core: false` is used for the conditional interview fields, which are validated only when shown.
- If you add or remove a required core question, the progress calculation adapts automatically (it counts required core questions).
- To add another language, add a third key (e.g. `hi`) to each `{ en, ne }` object and extend the language buttons plus `getLang()` in `assets/common.js`.

Guide questions are in `guide.questions` in the same file (each has a `q` and `prompts` in English and Nepali). Guide tip text and section headings are in the `copy` map under keys starting with `guide.`.

Always run a syntax check after editing:

```bash
node --check assets/content.js && node --check assets/survey.js && node --check assets/guide.js && node --check assets/common.js
```

---

## 5. Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Do not open the HTML files directly with `file://` — the browser blocks `localStorage` in some setups and opening from a server matches the live site.

---

## 6. Deploying on GitHub Pages

The site is already deployed from the `main` branch of `https://github.com/devsanbid/nepal-guide-survey`:

- GitHub Pages URL: https://devsanbid.github.io/nepal-guide-survey/
- Important files: `index.html` at the repository root, `.nojekyll` present so `assets/` is served untouched.
- After editing files: `git add -A && git commit -m "Describe your change" && git push`, and the live site updates in a minute or two (hard-refresh if your browser shows an old version).

If you ever fork or rename the repository, update `shareUrl` in `assets/config.js` and the `og:url` / `og:image` tags in `index.html` to the new address.

---

## 7. Privacy and safety notes

- The survey never asks for citizenship numbers, passport numbers, bank details or photos of documents.
- Respondents are anonymous unless they choose to leave contact details in the optional interview section.
- Contact details are used only to arrange an interview and go only to the owner’s email inbox via FormSubmit.
- Responses are not stored on the website or in the Git repository.
- If you publish findings, report them as totals and themes, not as identifiable stories, and change or omit names unless the person agreed to be quoted.
- Nepal Guide is an independent student project and is not affiliated with the Government of Nepal.

---

## 8. Official sources

Quick facts on the home page come from:

- Department of Passports, Government of Nepal — https://nepalpassport.gov.np/ (process pages for new/renewed passports, required documents and fees)
- Online passport application portal — https://online.nepalpassport.gov.np/

Fees, offices and document requirements change; always check the official website or call the hotline before applying. The site was checked in December 2026.

---

## 9. Testing done

- Playwright end-to-end tests cover the full English flow (validation, exclusive options, conditional fields, review, copy-my-answers after a simulated server error, retry, success), draft save/restore, a complete Nepali flow, language switching on the thank-you screen, honeypot rejection and the exact payload sent to FormSubmit.
- Mobile layout checked at 390 × 844 with no horizontal overflow; tap targets are at least 44 px.
- Interview guide checked in both languages on desktop and mobile, and as an A4 print PDF (4 pages, with the note sheet starting on its own page).
- Automated axe accessibility scan (WCAG 2.0/2.1/2.2 A and AA + best practice) reports **zero violations** across initial, error, mid-survey, review, thank-you (EN/NE) and guide (EN/NE) states on desktop and mobile.
- Keyboard navigation, visible focus outlines, skip links, `aria-live` error/status messages and reduced-motion support are included.

---

## 10. Printing the interview guide

Open https://devsanbid.github.io/nepal-guide-survey/interview-guide.html and click **Print guide**. In the browser print dialog choose A4 paper and enable **Background graphics** for the warmest look (it still prints cleanly without them). Page 4 is the note-taking sheet for one interview; print extra copies if you are interviewing several people.
