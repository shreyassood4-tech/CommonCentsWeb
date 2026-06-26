/* =========================================================================
   i18n.js — bilingual engine (English + Hindi)
   --------------------------------------------------------------------------
   LANGUAGE ARCHITECTURE (as required by the brief):

   • Content is stored as KEY -> { en, hi } string maps, NOT as separate
     /hi/ route trees. This keeps one URL per page and lets us switch
     language "in place" without reloading or losing the user's scroll/state.

   • Two layers of strings:
       1. UI_STRINGS  (this file) — all chrome: nav, buttons, labels, status
          names, generic lesson UI. Fully translated EN + HI.
       2. Curriculum content (data/curriculum.js) — every lesson/module uses
          the helper `L(en, hi)` which returns { en, hi }. Where a Hindi
          translation is not supplied, it GRACEFULLY FALLS BACK to English,
          so the site is never broken — it just shows English for that block.

   • The chosen language is persisted in localStorage so it survives reloads
     and (for signed-in users) is also saved to their profile, so it follows
     them across devices.

   • Toggling calls I18N.set('hi') which: sets <body data-lang>, re-runs
     applyStaticStrings() over any [data-i18n] nodes, and re-renders the
     current view so dynamic content (lessons/tools) switches too.
   ========================================================================= */

const UI_STRINGS = {
  // ---- Navigation ----
  "nav.home":      { en:"Home",          hi:"होम" },
  "nav.start":     { en:"Start Here",    hi:"यहाँ से शुरू करें" },
  "nav.modules":   { en:"Modules",       hi:"मॉड्यूल" },
  "nav.tools":     { en:"Tools",         hi:"टूल्स" },
  "nav.games":     { en:"Games",         hi:"गेम्स" },
  "nav.dashboard": { en:"My Dashboard",  hi:"मेरा डैशबोर्ड" },
  "nav.workshops": { en:"Workshops",     hi:"वर्कशॉप" },
  "nav.resources": { en:"Resources",     hi:"संसाधन" },
  "nav.about":     { en:"About",         hi:"हमारे बारे में" },
  "nav.signin":    { en:"Sign in",       hi:"साइन इन" },
  "nav.signup":    { en:"Sign up",       hi:"साइन अप" },
  "nav.signout":   { en:"Sign out",      hi:"साइन आउट" },

  // ---- Ribbon / footer ----
  "ribbon.text":   { en:'Never share your PIN, OTP or password with anyone — not even "bank staff".',
                     hi:'अपना PIN, OTP या पासवर्ड किसी से साझा न करें — "बैंक स्टाफ" से भी नहीं।' },
  "footer.tagline":{ en:"A student-built, non-profit financial literacy project. We never sell products or ask for your bank details.",
                     hi:"छात्रों द्वारा बनाया गया, गैर-लाभकारी वित्तीय साक्षरता प्रोजेक्ट। हम न कुछ बेचते हैं, न आपकी बैंक जानकारी माँगते हैं।" },
  "footer.privacy":{ en:"Privacy & Safety", hi:"गोपनीयता और सुरक्षा" },

  // ---- Status names (proficiency) ----
  "status.notstarted":{ en:"Not started", hi:"शुरू नहीं" },
  "status.attempted": { en:"Attempted",   hi:"प्रयास किया" },
  "status.familiar":  { en:"Familiar",    hi:"परिचित" },
  "status.proficient":{ en:"Proficient",  hi:"निपुण" },
  "status.mastered":  { en:"Mastered",    hi:"महारत" },
  "status.inprogress":{ en:"In progress", hi:"जारी है" },
  "status.locked":    { en:"Locked",      hi:"बंद" },

  // ---- Generic buttons / labels ----
  "btn.save":        { en:"Save",                hi:"सेव करें" },
  "btn.saveAcct":    { en:"Save to my account",  hi:"मेरे अकाउंट में सेव करें" },
  "btn.pdf":         { en:"Download PDF",        hi:"PDF डाउनलोड करें" },
  "btn.viewDash":    { en:"View in Dashboard",   hi:"डैशबोर्ड में देखें" },
  "btn.start":       { en:"Start",               hi:"शुरू करें" },
  "btn.continue":    { en:"Continue",            hi:"जारी रखें" },
  "btn.next":        { en:"Next",                hi:"आगे" },
  "btn.back":        { en:"Back",                hi:"वापस" },
  "btn.submit":      { en:"Submit answers",      hi:"उत्तर जमा करें" },
  "btn.retry":       { en:"Try again",           hi:"फिर से कोशिश करें" },
  "btn.openTool":    { en:"Open tool",           hi:"टूल खोलें" },
  "btn.play":        { en:"Play",                hi:"खेलें" },
  "btn.reset":       { en:"Reset",               hi:"रीसेट" },

  // ---- Lesson UI ----
  "lesson.objectives":{ en:"Learning objectives", hi:"सीखने के लक्ष्य" },
  "lesson.keypoints": { en:"Key points",          hi:"मुख्य बातें" },
  "lesson.quick":     { en:"Quick Check",         hi:"त्वरित जाँच" },
  "lesson.mini":      { en:"Mini task",           hi:"छोटा कार्य" },
  "lesson.reflect":   { en:"Reflection",          hi:"मनन" },
  "lesson.def":       { en:"Definition",          hi:"परिभाषा" },
  "lesson.example":   { en:"Example",             hi:"उदाहरण" },
  "lesson.idea":      { en:"Key idea",            hi:"मुख्य विचार" },
  "lesson.case":      { en:"Case study",          hi:"केस स्टडी" },
  "lesson.warn":      { en:"Watch out",           hi:"सावधान" },
  "lesson.savedReflect":{ en:"Your notes are saved when you sign in.", hi:"साइन इन करने पर आपके नोट्स सेव हो जाते हैं।" },
  "lesson.markDone":  { en:"Mark lesson read",    hi:"पाठ पढ़ा हुआ चिह्नित करें" },
  "lesson.relatedTool":{ en:"Try this with a real tool", hi:"इसे असली टूल से आज़माएँ" },

  // ---- Quiz feedback ----
  "quiz.scored":     { en:"You scored",          hi:"आपका स्कोर" },
  "quiz.allCorrect": { en:"Perfect! All correct — you're Proficient on this lesson.",
                       hi:"बहुत बढ़िया! सब सही — आप इस पाठ में निपुण हैं।" },
  "quiz.someCorrect":{ en:"Good start. Review the explanations and try again to reach Proficient.",
                       hi:"अच्छी शुरुआत। समझ कर फिर कोशिश करें और निपुण बनें।" },
  "quiz.fewCorrect": { en:"Keep going — re-read the lesson and try the quiz again.",
                       hi:"लगे रहें — पाठ दोबारा पढ़ें और क्विज़ फिर से दें।" },
  "quiz.answerAll":  { en:"Please answer every question first.", hi:"कृपया पहले हर प्रश्न का उत्तर दें।" },

  // ---- Auth ----
  "auth.signinTitle":{ en:"Welcome back",        hi:"फिर से स्वागत है" },
  "auth.signupTitle":{ en:"Create your free account", hi:"अपना मुफ़्त अकाउंट बनाएँ" },
  "auth.name":       { en:"Name",                hi:"नाम" },
  "auth.email":      { en:"Email",               hi:"ईमेल" },
  "auth.password":   { en:"Password",            hi:"पासवर्ड" },
  "auth.haveAcct":   { en:"Already have an account?", hi:"पहले से अकाउंट है?" },
  "auth.noAcct":     { en:"New here?",           hi:"पहली बार आए हैं?" },
  "auth.forgot":     { en:"Forgot password?",    hi:"पासवर्ड भूल गए?" },
  "auth.why":        { en:"An account saves your progress, budgets and badges — and syncs them across your phone and any laptop.",
                       hi:"अकाउंट आपकी प्रगति, बजट और बैज सेव करता है — और इन्हें आपके फ़ोन व लैपटॉप पर सिंक रखता है।" },

  // ---- Misc ----
  "common.signinPrompt":{ en:"Sign in to save this", hi:"इसे सेव करने के लिए साइन इन करें" },
  "common.saved":    { en:"Saved!",             hi:"सेव हो गया!" },
  "common.of":       { en:"of",                 hi:"में से" },
  "common.lessons":  { en:"lessons",            hi:"पाठ" },
  "common.loading":  { en:"Loading…",           hi:"लोड हो रहा है…" }
};

const I18N = {
  lang: "en",
  STORE_KEY: "cc_lang",

  /** Initialise from saved preference (falls back to English). */
  init(){
    const saved = localStorage.getItem(this.STORE_KEY);
    this.lang = (saved === "hi") ? "hi" : "en";
    document.body.setAttribute("data-lang", this.lang);
    document.documentElement.lang = this.lang;
  },

  /** Look up a UI string by key for the current language. */
  t(key){
    const e = UI_STRINGS[key];
    if(!e) return key;                       // surfaces missing keys during dev
    return e[this.lang] || e.en || key;
  },

  /** Resolve a { en, hi } content object (with EN fallback) or pass through a plain string. */
  txt(obj){
    if(obj == null) return "";
    if(typeof obj === "string") return obj;
    return obj[this.lang] || obj.en || "";
  },

  /** Switch language, persist, re-skin static + dynamic UI. */
  set(lang){
    this.lang = (lang === "hi") ? "hi" : "en";
    localStorage.setItem(this.STORE_KEY, this.lang);
    document.body.setAttribute("data-lang", this.lang);
    document.documentElement.lang = this.lang;
    this.applyStatic();
    // Reflect toggle button state
    document.querySelectorAll("[data-lang-set]").forEach(b=>{
      const on = b.getAttribute("data-lang-set") === this.lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true":"false");
    });
    // Refresh the header auth slot (it lives outside the router-managed #main)
    if(typeof renderAuthSlot==="function") renderAuthSlot();
    // Persist to profile if signed in, and re-render dynamic view.
    // NOTE: Router/Auth are top-level `const`s, so they are NOT properties of
    // `window` — guard with typeof, not window.X, or the re-render never fires
    // (that was the "language only changes after navigating" bug).
    if(typeof Auth!=="undefined" && Auth.current()) Auth.patchProfile({ lang:this.lang });
    if(typeof Router!=="undefined") Router.render();
  },

  /** Replace text of all [data-i18n] nodes in the static shell. */
  applyStatic(root=document){
    root.querySelectorAll("[data-i18n]").forEach(node=>{
      node.textContent = this.t(node.getAttribute("data-i18n"));
    });
    root.querySelectorAll("[data-i18n-ph]").forEach(node=>{
      node.setAttribute("placeholder", this.t(node.getAttribute("data-i18n-ph")));
    });
  }
};

/** Shorthand used throughout curriculum.js to build bilingual content objects.
 *  L("Hello","नमस्ते") -> {en:"Hello", hi:"नमस्ते"};  L("Hello") -> {en:"Hello", hi:"Hello"} */
function L(en, hi){ return { en, hi: hi || en }; }
