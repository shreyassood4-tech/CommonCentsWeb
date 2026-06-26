# Common Cents — bilingual financial-literacy platform (CAS project)

A free, **mobile-first + laptop-friendly**, **English/Hindi** financial-literacy
website for underprivileged youth and first-time earners in India. Built with
**vanilla HTML/CSS/JS** (no framework) so it loads fast on low-end phones, works
on low data, and runs offline once cached.

> **Live demo:** open `index.html` through any static server (see *Run locally*).
> Everything works with **zero backend setup** — see *Auth & sync* for how to
> turn on real cross-device sync with Firebase/Supabase.

---

## 1. What's inside

| Area | Status |
|---|---|
| 9 modules · **72 lessons**, each built in 3 layers (core concept → worked examples & case studies → practical "how to do it" + action steps) so finishing all modules leaves a learner able to manage their own money | ✅ |
| Khan-Academy proficiency + mastery (lesson & module) | ✅ |
| 9 tools/calculators (6 required + 3 extra), all with live output | ✅ |
| Save tool output to account + **PDF export** (jsPDF) | ✅ |
| Monthly budgeting **simulation game** + scenario challenges | ✅ |
| Sign up / sign in / sign out + password-reset hook | ✅ |
| Dashboard (progress, badges, road-to-mastery, saved work) | ✅ |
| Start-Here diagnostic → personalised path | ✅ |
| Workshop Hub, Resources, About & Impact, Privacy | ✅ |
| Full bilingual engine (EN/HI) with persistent toggle | ✅ |

---

## 2. Run locally

No build step. Serve the folder with any static server:

```bash
cd common-cents
python3 -m http.server 4173
# open http://localhost:4173
```

Deploy by dragging the folder to **Netlify** or **Vercel** (it's pure static
files). `index.html` is the entry point; routing is hash-based (`#/modules`,
`#/lesson/1/1.1`, …) so it needs no server rewrites.

---

## 3. File map

```
common-cents/
├── index.html            App shell: header, nav, language toggle, footer, script order
├── css/styles.css        Design system (tokens, components, responsive, print)
├── data/curriculum.js       All 9 modules + lessons + quizzes (bilingual via L())
├── data/curriculum-deep.js   Depth layer 1 — extra explanations, worked examples,
│                             India case studies & quiz Qs appended to each lesson
├── data/curriculum-deep2.js  Depth layer 2 — practical "how to do it", decision
│                             frameworks, takeaways & "Action steps this week" per lesson
└── js/
    ├── i18n.js           Bilingual engine + every UI string (EN/HI)
    ├── auth.js           Auth facade: LocalAuthProvider (default) + Firebase template
    ├── store.js          Progress, quiz attempts, artefacts, badges, game outcomes
    ├── mastery.js        Proficiency/mastery rules + Badges
    ├── pdf.js            jsPDF export for saved artefacts (+ print fallback)
    ├── tools.js          9 calculator widgets (mountable inside lessons)
    ├── game.js           Budget simulation + scenario challenges
    ├── components.js     UI kit: toasts, modals, status pills, block & quiz renderers
    ├── views.js          Every page/route
    └── app.js            Bootstrap + hash router
```

---

## 4. Data models

### 4.1 Curriculum (static content)
```js
module = { id, icon, level:"Beginner|Builder|Confident",
  title:{en,hi}, tagline, bigIdea, essentials[], outcomes[], learn[],
  lessons:[ lesson ], overview:[ overviewQuestion ], project }

lesson = { id:"3.2", title, objectives[], blocks[], key[], quiz[], mini:{prompt,fields?} }
quizQuestion        = { q, opts[], answer:Number, explain }
overviewQuestion    = { ...quizQuestion, lessons:["3.2"] }   // maps mastery Q → lesson(s)
```

### 4.2 Per-user progress (one document per user; `cc_progress_<uid>`)
```js
progress = {
  lessons: { "1.1": { bestScore:0..1, attempts:[{score,total,ts}], read:bool, overviewOK:bool } },
  modules: { "1":   { overviewBest:0..1, overviewPassed:bool } },
  reflections: { "1.1": "free text" },
  badges:   ["first-steps", ...],
  artefacts:[ { id, type:"budget|savings|emergency|goal|income|vampire|reflection",
                title, data:{...}, createdAt, updatedAt } ],
  game:    { plays, bestSavings, bestOutcome:"saved|breakeven|debt" },
  meta:    { lastLessonId, startQuiz }
}
```

### 4.3 Account (`cc_users`)
`{ id, name, email, salt, hash, lang, createdAt }` — passwords are **SHA-256
salted hashes** (Web Crypto), never stored in clear text.

---

## 5. Proficiency & mastery (Khan-Academy style)

**Lesson status** from the learner's *best* quiz result (never downgraded):

| Status | Rule |
|---|---|
| Not started | no quiz attempt |
| Attempted | best score < 50% |
| Familiar | 50% ≤ best < 100% |
| Proficient | best = 100% |
| **Mastered** | Proficient **and** the mapped module-overview question(s) answered correctly (`overviewOK`) |

**Module status:** `Not started → In progress → Mastered`. **Mastered** requires
**every lesson Proficient** *and* the **Module Overview Quiz ≥ 80%**
(`Mastery.MODULE_PASS = 0.80`). The overview quiz only unlocks once all lessons
are Proficient.

Implemented in `mastery.js`; persisted via `store.js`; surfaced on the module
card, lesson header, and dashboard (`Modules mastered: X / 8`, status
distribution, per-module *Road to Mastery*).

---

## 6. Bilingual (EN/HI) architecture

- Content is stored as **key → {en, hi}** maps, *not* as separate `/hi/` routes.
- `L("English","हिंदी")` builds a bilingual object; missing Hindi **falls back to
  English** so the site is never broken.
- UI chrome lives in `UI_STRINGS` (`i18n.js`), fully translated.
- The header toggle calls `I18N.set('hi')`, which flips `<body data-lang>`,
  re-skins all `[data-i18n]` nodes, **re-renders the current view in place**
  (no reload, no lost scroll), and persists the choice to `localStorage` + the
  signed-in profile (so it follows the user across devices).
- Fully-bilingual worked examples: **Module 1 overview**, **Lesson 1.1**, and the
  **Savings/Budget/Vampire tools**.

---

## 7. Auth & cross-device sync

**Assumption (stated):** a CAS project needs (a) zero-setup offline use at
workshops and (b) an easy path to real sync. So `auth.js`/`store.js` expose one
interface with two interchangeable back ends:

- **LocalAuthProvider (default, active):** email+password accounts + progress in
  `localStorage`. Works offline, no server. *Not* production-grade security.
- **Firebase/Supabase (drop-in):** a fully commented `FirebaseAuthProvider`
  template is in `auth.js`. Add the SDK + config, call `Auth.use(FirebaseAuthProvider)`,
  and fill the `_syncIn()/_syncOut()` hooks in `store.js` (the exact Firestore
  one-liners are written in comments). Because every view talks only to
  `Auth`/`Store`, **the backend swap is a one-line change** and progress then
  syncs across phone + laptop.

Guest progress is preserved on sign-up via `Store.mergeGuestInto(uid)`.

---

## 8. Accessibility & low-literacy design choices

- **Mobile-first**, large type (17–18px base, bigger in Hindi), **48px tap
  targets**, single-column on phones → multi-column on laptops.
- **High-contrast** green/amber palette for outdoor phone viewing; status colours
  double up with **text labels** (not colour alone).
- Lessons broken into short numbered sections + call-out boxes (definition, key
  idea, example, warning) to reduce cognitive load.
- Persistent **scam-safety ribbon**, skip-link, ARIA roles, focus management on
  route change, `prefers-reduced-motion` respected.
- **Low bandwidth:** no framework, minimal images (icons/emoji instead of photos),
  downloadable PDFs kept in *Resources*, CDN (jsPDF) is optional with a print
  fallback.

---

## 9. Notes / future work

- Impact numbers on Home/About are **mocked** but structured for a real API.
- Resource PDFs are presented as download buttons (one **working** PDF export is
  implemented for saved budgets/plans via jsPDF).
- To wire real sync + an OTP flow, follow the Firebase template in `auth.js`.

_Common Cents is an independent, non-profit student CAS project. It never sells
products or asks for bank credentials._
