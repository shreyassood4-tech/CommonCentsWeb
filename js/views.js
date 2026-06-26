/* =========================================================================
   views.js — every page/route renders here. Each function receives the main
   container, writes HTML, then wires interactivity. The router (app.js) maps
   the URL hash → one of these.
   ========================================================================= */

const Views = {

  /* helper: a module by id */
  mod(id){ return Curriculum.modules.find(m=>m.id===id); },

  /* module accent colours + estimated durations (used by the journey cards) */
  MOD_COLORS:   { "1":"#EA5D27","2":"#E0A82E","3":"#1C8A6B","4":"#2D7DB8","5":"#7C5CC4","6":"#D24E3A","7":"#E07B2E","8":"#2E8B57","9":"#0E8F9E" },
  MOD_DURATION: { "1":25,"2":30,"3":35,"4":30,"5":40,"6":35,"7":40,"8":45,"9":30 },

  /* ----------------------------------------------------------------------
     Founders — PLACEHOLDER content. Replace name/role/bio (and `color`,
     `initials`) with the real founders. Add or remove entries freely; the
     grid adapts to any number. Shown on the Home page and the About page.
     ---------------------------------------------------------------------- */
  FOUNDERS: [
    // Add a `photo:"assets/your-photo.jpg"` field to any founder to show a real
    // photo instead of the initials avatar.
    { num:1, initials:"AK", grad:"linear-gradient(135deg,#1C8A6B,#2D7DB8)",
      name:L("Arihant Raina Kachroo","अरिहंत रैना कछरू"),
      role:L("Co-Founder","सह-संस्थापक"),
      bio:L("Committed to bridging the financial literacy gap through community-driven education and hands-on learning experiences.",
            "समुदाय-संचालित शिक्षा और प्रयोगात्मक अनुभवों के ज़रिए वित्तीय साक्षरता की खाई पाटने के लिए प्रतिबद्ध।") },
    { num:2, initials:"SS", grad:"linear-gradient(135deg,#EA5D27,#E0A82E)",
      name:L("Shreyas Sood","श्रेयस सूद"),
      role:L("Co-Founder","सह-संस्थापक"),
      bio:L("Passionate about making financial education accessible to every student in India. Believes that understanding money is a life skill, not a privilege.",
            "भारत के हर छात्र तक वित्तीय शिक्षा पहुँचाने के लिए समर्पित। मानते हैं कि पैसे की समझ एक जीवन-कौशल है, विशेषाधिकार नहीं।") }
  ],

  /* Stay-safe rules (bilingual) — matches the reference checklist */
  STAY_SAFE: [
    L("Never share your OTP with anyone — not even bank officials.","अपना OTP किसी से साझा न करें — बैंक अधिकारियों से भी नहीं।"),
    L("Always verify before sending money.","पैसा भेजने से पहले हमेशा जाँचें।"),
    L("If it sounds too good to be true, it probably is.","अगर कुछ बहुत अच्छा लगे, तो शायद वह सच नहीं है।"),
    L("Never share your PIN or password.","अपना PIN या पासवर्ड कभी साझा न करें।"),
    L("Avoid guaranteed-return schemes.","गारंटीड-रिटर्न योजनाओं से बचें।"),
    L("Report financial fraud to 1930 (Cyber Crime Helpline).","वित्तीय धोखाधड़ी की रिपोर्ट 1930 (साइबर क्राइम हेल्पलाइन) पर करें।")
  ],

  /* Reusable section: Meet the Founders */
  _foundersSection(){
    return `<section class="lp-section">
      <div class="center" style="margin-bottom:.4rem">
        <div class="lp-label">${UI.T(L("Meet the Founders","संस्थापकों से मिलें"))}</div>
        <h2 class="lp-h2">${UI.T(L("Built by students, for students","छात्रों द्वारा, छात्रों के लिए"))}<span class="dot">.</span></h2>
        <p class="lp-sub" style="margin:0 auto">${UI.T(L("Common Cents started with two students who believe everyone deserves financial education.","कॉमन सेंट्स दो छात्रों से शुरू हुआ जो मानते हैं कि हर किसी को वित्तीय शिक्षा का हक़ है।"))}</p>
      </div>
      <div class="founders">
        ${this.FOUNDERS.map(f=>`
          <div class="founder">
            <div class="founder__media">
              ${f.photo
                ? `<img class="founder__photo" src="${f.photo}" alt="${UI.esc(UI.T(f.name))}">`
                : `<div class="founder__avatar" style="background:${f.grad}">${UI.esc(f.initials)}</div>`}
              <span class="founder__num">${f.num}</span>
            </div>
            <div class="founder__body">
              <h3>${UI.esc(UI.T(f.name))}</h3>
              <div class="founder__role">${UI.esc(UI.T(f.role))}</div>
              <p class="founder__bio">${UI.esc(UI.T(f.bio))}</p>
            </div>
          </div>`).join("")}
      </div>
      <blockquote class="founder-quote">
        “${UI.T(L("Financial literacy should be treated as a life skill rather than specialist knowledge.","वित्तीय साक्षरता को विशेषज्ञ ज्ञान नहीं, बल्कि एक जीवन-कौशल माना जाना चाहिए।"))}”
        <cite>— ${UI.T(L("Common Cents","कॉमन सेंट्स"))}</cite>
      </blockquote>
    </section>`;
  },

  /* Reusable section: Stay Safe (dark band, heading left + checklist right) */
  _staySafeSection(){
    return `<section class="lp-section safe-wrap">
      <div class="safe-inner">
        <div class="safe-head">
          <div class="safe-shield">🛡️</div>
          <h2>${UI.T(L("Stay Safe","सुरक्षित रहें"))}</h2>
          <p>${UI.T(L("Protect yourself from financial fraud","वित्तीय धोखाधड़ी से खुद को बचाएँ"))}</p>
        </div>
        <ul class="safe-list">
          ${this.STAY_SAFE.map(x=>`<li>${UI.esc(UI.T(x))}</li>`).join("")}
        </ul>
      </div>
    </section>`;
  },

  /* ================================ HOME ================================ */
  home(main){
    main.innerHTML = `
      <!-- 1) HERO ------------------------------------------------------------ -->
      <section class="lp-hero">
        <div>
          <h1 class="lp-hero__title">${UI.T(L("Financial Skills for Everyday","रोज़मर्रा की ज़िंदगी के लिए"))}
            <span class="lp-grad">${UI.T(L("Life.","वित्तीय कौशल।"))}</span></h1>
          <p class="lp-hero__sub">${UI.T(L("Learn practical money skills through simple lessons, interactive tools, and real-world examples — completely free.","सरल पाठों, इंटरैक्टिव टूल और असल उदाहरणों से व्यावहारिक पैसे-कौशल सीखें — पूरी तरह मुफ़्त।"))}</p>
          <div class="row">
            <a class="btn btn--primary btn--lg" href="#/modules">${UI.T(L("Start Learning","सीखना शुरू करें"))} →</a>
            <a class="btn btn--ghost btn--lg" href="#/start">✨ ${UI.T(L("Take Assessment","आकलन लें"))}</a>
          </div>
        </div>
        <div class="lp-stats">
          <div class="lp-stat"><div class="n">${Curriculum.modules.length}</div><div class="l">${UI.T(L("Free Modules","मुफ़्त मॉड्यूल"))}</div></div>
          <div class="lp-stat"><div class="n">${Tools.catalog.length}</div><div class="l">${UI.T(L("Interactive Tools","इंटरैक्टिव टूल"))}</div></div>
          <div class="lp-stat"><div class="n">2</div><div class="l">${UI.T(L("Languages","भाषाएँ"))}</div></div>
          <div class="lp-stat"><div class="n">₹0</div><div class="l">${UI.T(L("Hidden Fees","छुपी फ़ीस"))}</div></div>
        </div>
      </section>

      <!-- 2) MISSION --------------------------------------------------------- -->
      <section class="lp-section lp-mission-grid">
        <div>
          <div class="lp-label">${UI.T(L("Our Mission","हमारा मिशन"))}</div>
          <h2 class="lp-h2">${UI.T(L("Money knowledge should be for everyone","पैसे की समझ सबके लिए होनी चाहिए"))}<span class="dot">.</span></h2>
          <p class="lp-sub">${UI.T(L("Common Cents is a student-led initiative that believes financial literacy is a life skill — not specialist knowledge. We teach budgeting, savings, banking, and more through simple, practical lessons designed for real India.","कॉमन सेंट्स एक छात्र-नेतृत्व पहल है जो मानती है कि वित्तीय साक्षरता एक जीवन-कौशल है — विशेषज्ञ ज्ञान नहीं। हम बजट, बचत, बैंकिंग और बहुत कुछ सरल, व्यावहारिक पाठों से सिखाते हैं।"))}</p>
          <ul class="lp-checks">
            ${[
              L("Practical, real-world financial education","व्यावहारिक, असल-दुनिया की वित्तीय शिक्षा"),
              L("Designed for students and first-time earners","छात्रों और पहली बार कमाने वालों के लिए"),
              L("India-specific examples: UPI, FDs, mutual funds","भारत-केंद्रित उदाहरण: UPI, FD, म्यूचुअल फंड"),
              L("Available in English and Hindi","अंग्रेज़ी और हिंदी में उपलब्ध")
            ].map(x=>`<li><span class="tick">✓</span>${UI.esc(UI.T(x))}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="lp-darkcard">
            <div class="lp-darkcard__icon">🛡️</div>
            <p>${UI.T(L("We do not sell financial products, provide investment advice, or promote financial institutions.","हम न वित्तीय उत्पाद बेचते हैं, न निवेश सलाह देते हैं, न किसी संस्थान का प्रचार करते हैं।"))}</p>
          </div>
          <div class="lp-features">
            ${[
              { c:"#EA5D27", t:L("Student-Led","छात्र-नेतृत्व"),   s:L("Built by students who understand your needs","आपकी ज़रूरत समझने वाले छात्रों द्वारा") },
              { c:"#2E8B57", t:L("Non-Profit","गैर-लाभकारी"),      s:L("Always free, always accessible","हमेशा मुफ़्त, हमेशा सुलभ") },
              { c:"#E0A82E", t:L("India-Focused","भारत-केंद्रित"), s:L("Real examples from Indian daily life","भारतीय रोज़मर्रा से असल उदाहरण") },
              { c:"#7C5CC4", t:L("Community First","समुदाय पहले"), s:L("Reaching underserved communities","वंचित समुदायों तक पहुँच") }
            ].map(f=>`<div class="lp-feature"><span class="dot" style="background:${f.c}"></span>
              <strong>${UI.esc(UI.T(f.t))}</strong><span>${UI.esc(UI.T(f.s))}</span></div>`).join("")}
          </div>
        </div>
      </section>

      <!-- 3) LEARNING JOURNEY ------------------------------------------------ -->
      <section class="lp-section">
        <div class="lp-journey-head">
          <div>
            <div class="lp-label">${UI.T(L("Learning Journey","सीखने का सफ़र"))}</div>
            <h2 class="lp-h2">${Curriculum.modules.length} ${UI.T(L("modules. Real skills","मॉड्यूल। असल कौशल"))}<span class="dot">.</span></h2>
            <p class="lp-sub">${UI.T(L("From financial mindset to investing and government schemes — learn at your own pace, completely free.","वित्तीय सोच से निवेश और सरकारी योजनाओं तक — अपनी गति से सीखें, पूरी तरह मुफ़्त।"))}</p>
          </div>
          <a class="btn btn--ghost" href="#/modules">${UI.T(L("View All Modules","सभी मॉड्यूल देखें"))} →</a>
        </div>
        <div class="lp-modules">${Curriculum.modules.map(m=>this._moduleCard(m)).join("")}</div>
      </section>

      <!-- 4) TOOLS ----------------------------------------------------------- -->
      <section class="lp-section">
        <div class="center" style="margin-bottom:1.6rem">
          <h2 class="lp-h2">${UI.T(L("Try our free tools","हमारे मुफ़्त टूल आज़माएँ"))}<span class="dot">.</span></h2>
          <p class="lp-sub" style="margin:0 auto">${UI.T(L("Plan your finances with our free interactive calculators.","हमारे मुफ़्त इंटरैक्टिव कैलकुलेटर से अपनी वित्त-योजना बनाएँ।"))}</p>
        </div>
        <div class="lp-tools">
          ${[
            { n:"budget",    c:"#EA5D27" }, { n:"savings",  c:"#2E8B57" }, { n:"emergency", c:"#2D7DB8" },
            { n:"vampire",   c:"#7C5CC4" }, { n:"inflation",c:"#E0A82E" }, { n:"debt",      c:"#D24E3A" }
          ].map(t=>{ const meta = Tools.catalog.find(x=>x.name===t.n); return `
            <a class="lp-tcard" href="#/tool/${t.n}">
              <div class="lp-tcard__icon" style="background:${t.c}1a;color:${t.c}">${meta.icon}</div>
              <h3>${UI.esc(UI.T(meta.title))}</h3>
              <p>${UI.esc(UI.T(meta.blurb))}</p>
              <div class="go">${UI.T(L("Open tool","टूल खोलें"))} →</div>
            </a>`; }).join("")}
        </div>
        <div class="lp-band">
          <div class="lp-band__icon">🎮</div>
          <div><strong>${UI.T(L("Money games","पैसे के गेम"))}</strong><br>
            <span>${UI.T(L("A graded budget challenge, 100+ scenarios, a year-long life sim, scam triage and an investing simulation — different every time.","ग्रेडेड बजट चुनौती, 100+ परिदृश्य, साल भर का सिम, ठगी जाँच और निवेश सिमुलेशन — हर बार अलग।"))}</span></div>
          <a class="btn btn--primary" href="#/games">${UI.T(L("Play now","अभी खेलें"))} →</a>
        </div>
      </section>

      <!-- 5) MEET THE FOUNDERS ----------------------------------------------- -->
      ${this._foundersSection()}

      <!-- 6) STAY SAFE ------------------------------------------------------- -->
      ${this._staySafeSection()}

      <!-- 7) FINAL CTA ------------------------------------------------------- -->
      <section class="lp-section lp-cta">
        <h2>${UI.T(L("Your progress, on every device","आपकी प्रगति, हर डिवाइस पर"))}</h2>
        <p>${UI.T(L("Create a free account to save your lessons, budgets and badges — and pick up where you left off on any phone or laptop.","मुफ़्त अकाउंट बनाएँ — पाठ, बजट और बैज सेव करें और किसी भी फ़ोन/लैपटॉप पर वहीं से जारी रखें।"))}</p>
        <a class="btn btn--primary btn--lg" href="#/signup">${UI.T(L("Create free account","मुफ़्त अकाउंट बनाएँ"))}</a>
      </section>`;
  },

  _moduleCard(m){
    const p = Store.load();
    const status = Mastery.moduleStatus(m.id, p);
    const frac = Mastery.moduleProgress(m.id, p);
    const color = this.MOD_COLORS[m.id];
    const dur = this.MOD_DURATION[m.id];
    return `<a class="lp-mcard" style="--mc:${color}" href="#/module/${m.id}">
      <div class="lp-mcard__top">
        <span class="lp-mtag" style="background:${color}1a;color:${color}">${UI.T(L("Module","मॉड्यूल"))} ${m.id}</span>
        <span class="lp-dur">🕐 ${dur} ${UI.T(L("min","मिनट"))}</span>
      </div>
      <h3 class="lp-mcard__title">${UI.esc(UI.T(m.title))}</h3>
      <p class="lp-mcard__desc">${UI.esc(UI.T(m.tagline))}</p>
      ${frac>0 ? UI.progress(frac, status==="mastered") : ""}
      <div class="lp-mcard__foot">
        ${status==="mastered"
          ? `<span class="pill pill--mastered">🏆 ${I18N.t("status.mastered")}</span>`
          : UI.levelTag(m.level)}
        <span class="lp-arrow" aria-hidden="true">→</span>
      </div>
    </a>`;
  },

  /* ============================== MODULES LIST ============================== */
  modules(main){
    const p = Store.load();
    const total = Curriculum.modules.length;
    const mastered = Mastery.modulesMastered(p);
    const inProgress = Curriculum.modules.filter(m=>Mastery.moduleStatus(m.id,p)==="inprogress").length;
    const overallPct = Math.round(mastered/total*100);

    main.innerHTML = `
      ${UI.crumbs([{label:UI.T(L("Home","होम")),href:"#/"},{label:UI.T(L("Modules","मॉड्यूल"))}])}
      <div class="lp-label">${UI.T(L("Learning Journey","सीखने का सफ़र"))}</div>
      <h1 style="margin:0 0 .3rem">${UI.T(L("Learning Modules","सीखने के मॉड्यूल"))}</h1>
      <p class="lp-sub">${Curriculum.modules.length} ${UI.T(L("modules take you from money mindset to investing and government schemes. Each one is short, practical and free — start anywhere, but the order builds naturally.","मॉड्यूल आपको सोच से निवेश और सरकारी योजनाओं तक ले जाते हैं। हर एक छोटा, व्यावहारिक और मुफ़्त — कहीं से भी शुरू करें।"))}</p>

      <!-- Your Progress summary -->
      <div class="card mod-progress">
        <div class="mp-head"><span class="ic" aria-hidden="true">🏆</span>
          <div><strong>${UI.T(L("Your Progress","आपकी प्रगति"))}</strong>
            <div class="muted">${mastered} / ${total} ${UI.T(L("modules completed","मॉड्यूल पूरे"))}</div></div></div>
        <div class="mp-bar">
          <div class="between" style="margin-bottom:.35rem"><span class="muted">${UI.T(L("Progress","प्रगति"))}</span>
            <strong style="color:var(--orange-500)">${overallPct}%</strong></div>
          ${UI.progress(mastered/total)}
        </div>
        <div class="mp-stats">
          <div class="s"><div class="n inprog">${inProgress}</div><div class="l">${UI.T(L("IN PROGRESS","जारी"))}</div></div>
          <div class="s"><div class="n done">${mastered}</div><div class="l">${UI.T(L("COMPLETED","पूरे"))}</div></div>
        </div>
      </div>

      <!-- Level filters -->
      <div class="mod-filters" role="group" aria-label="Filter modules by level">
        <button class="mod-filter is-active" data-f="all">${UI.T(L("All Modules","सभी मॉड्यूल"))}</button>
        <button class="mod-filter" data-f="Beginner">${UI.T(L("Beginner","शुरुआती"))}</button>
        <button class="mod-filter" data-f="Intermediate">${UI.T(L("Intermediate","मध्यम"))}</button>
        <button class="mod-filter" data-f="Advanced">${UI.T(L("Advanced","उन्नत"))}</button>
      </div>

      <div class="mod-list">${Curriculum.modules.map(m=>this._moduleCardDetailed(m)).join("")}</div>`;

    // Filter interaction
    const filters = main.querySelectorAll(".mod-filter");
    filters.forEach(btn=>btn.addEventListener("click", ()=>{
      filters.forEach(b=>{ b.classList.remove("is-active"); b.setAttribute("aria-pressed","false"); });
      btn.classList.add("is-active"); btn.setAttribute("aria-pressed","true");
      const f = btn.dataset.f;
      main.querySelectorAll(".mod-card").forEach(c=>{
        c.style.display = (f==="all" || c.dataset.level===f) ? "" : "none";
      });
    }));
  },

  /* Spacious, information-rich module card (Modules page) */
  _moduleCardDetailed(m){
    const p = Store.load();
    const status = Mastery.moduleStatus(m.id, p);
    const frac = Mastery.moduleProgress(m.id, p);
    const color = this.MOD_COLORS[m.id];
    const dur = this.MOD_DURATION[m.id];
    const topics = m.lessons.map(l=>UI.T(l.title));
    const shown = topics.slice(0,4);
    const more = topics.length - shown.length;
    const learn = m.outcomes.slice(0,3);
    const started = frac > 0;
    return `<a class="mod-card" data-level="${m.level}" style="--mc:${color}" href="#/module/${m.id}">
      <div class="mod-card__row1">
        <span class="lp-mtag" style="background:${color}1a;color:${color}">${UI.T(L("Module","मॉड्यूल"))} ${m.id}</span>
        ${status==="mastered"?`<span class="pill pill--mastered">🏆 ${I18N.t("status.mastered")}</span>`:UI.levelTag(m.level)}
      </div>
      <h3>${UI.esc(UI.T(m.title))}</h3>
      <p class="mod-card__desc">${UI.esc(UI.T(m.tagline))}</p>

      <div>
        <div class="mod-sublabel">${UI.T(L("Topics covered","शामिल विषय"))}</div>
        <div class="chips">
          ${shown.map(t=>`<span class="chip-topic">${UI.esc(t)}</span>`).join("")}
          ${more>0?`<span class="chip-topic chip-more">+${more} ${UI.T(L("more","और"))}</span>`:""}
        </div>
      </div>

      <div>
        <div class="mod-sublabel">${UI.T(L("You will learn","आप सीखेंगे"))}</div>
        <ul class="mod-learn">${learn.map(x=>`<li>${UI.esc(UI.T(x))}</li>`).join("")}</ul>
      </div>

      ${started ? `<div>
        <div class="between" style="margin-bottom:.3rem"><span class="muted" style="font-size:.85rem">${UI.T(L("Progress","प्रगति"))}</span>
          <strong style="color:${color};font-size:.9rem">${Math.round(frac*100)}%</strong></div>
        ${UI.progress(frac, status==="mastered")}</div>` : ""}

      <div class="mod-card__foot">
        <span class="mod-card__time">🕐 ${dur} ${UI.T(L("min","मिनट"))}</span>
        <span class="btn btn--primary btn--sm">${started?UI.T(L("Continue","जारी रखें")):UI.T(L("Start Module","मॉड्यूल शुरू करें"))} →</span>
      </div>
    </a>`;
  },

  /* ============================== MODULE OVERVIEW ============================== */
  module(main, id){
    const m = this.mod(id);
    if(!m){ this.notFound(main); return; }
    const p = Store.load();
    const status = Mastery.moduleStatus(id, p);
    const frac = Mastery.moduleProgress(id, p);
    const canQuiz = Mastery.canTakeModuleQuiz(id, p);

    const lessonRows = m.lessons.map(l=>{
      const st = Mastery.lessonStatus(p.lessons[l.id]);
      return `<li><a href="#/lesson/${m.id}/${l.id}">
        <span class="l-num">${l.id}</span>
        <span class="l-title">${UI.esc(UI.T(l.title))}</span>
        ${UI.pill(st)}
      </a></li>`;
    }).join("");

    main.innerHTML = `
      ${UI.crumbs([{label:UI.T(L("Modules","मॉड्यूल")),href:"#/modules"},{label:UI.T(L("Module","मॉड्यूल"))+" "+m.id}])}
      <header class="card card--pad-lg">
        <div class="between">
          <div>
            <div class="num" style="color:var(--green-700);font-weight:800">${m.icon} ${UI.T(L("Module","मॉड्यूल"))} ${m.id}</div>
            <h1 style="margin:.2rem 0">${UI.esc(UI.T(m.title))}</h1>
            <div class="row">${UI.levelTag(m.level)}
              ${status==="mastered"?`<span class="pill pill--mastered">🏆 ${UI.T(L("Mastery achieved","महारत हासिल"))}</span>`:UI.pill(status)}</div>
          </div>
        </div>
        <p style="margin-top:1rem">${UI.esc(UI.T(m.bigIdea))}</p>
        <div style="margin:1rem 0 .3rem" class="muted">${UI.T(L("Module progress","मॉड्यूल प्रगति"))}</div>
        ${UI.progress(frac, status==="mastered")}
      </header>

      <section class="section two-col">
        <div class="box box--objectives">
          <div class="box__title">🎯 ${UI.T(L("What you'll learn","आप क्या सीखेंगे"))}</div>
          <ul>${m.learn.map(x=>`<li>${UI.esc(UI.T(x))}</li>`).join("")}</ul>
        </div>
        <div class="box box--idea">
          <div class="box__title">❓ ${UI.T(L("Essential questions","मूल प्रश्न"))}</div>
          <ul>${m.essentials.map(x=>`<li>${UI.esc(UI.T(x))}</li>`).join("")}</ul>
        </div>
      </section>

      <section class="section">
        <h2>${UI.T(L("Lessons","पाठ"))}</h2>
        <ul class="lesson-list">${lessonRows}</ul>
      </section>

      <section class="section card" style="border-left:5px solid var(--amber-500)">
        <h3>🏁 ${UI.T(L("Module Mastery Check","मॉड्यूल मास्टरी जाँच"))}</h3>
        <p class="muted">${UI.T(L("Integrative questions covering the whole module. Pass at 80% with all lessons Proficient to reach Mastery.","पूरे मॉड्यूल के एकीकृत प्रश्न। सभी पाठ निपुण होने पर 80% पास कर महारत पाएँ।"))}</p>
        ${canQuiz
          ? `<a class="btn btn--accent" href="#/modulequiz/${m.id}">${UI.T(L("Take Mastery Check","मास्टरी जाँच दें"))} →</a>`
          : `<div class="box box--warning"><div class="box__title">🔒 ${UI.T(L("Locked","बंद"))}</div>
             ${UI.T(L("Reach Proficient (100%) on every lesson quiz above to unlock the Mastery Check.","ऊपर हर पाठ क्विज़ में निपुण (100%) बनें ताकि यह खुल जाए।"))}</div>`}
      </section>

      <section class="section card" style="background:var(--green-050)">
        <h3>📌 ${UI.T(L("Real-life project","असल-जीवन प्रोजेक्ट"))}</h3>
        <p>${UI.esc(UI.T(m.project))}</p>
      </section>`;
  },

  /* ================================ LESSON ================================ */
  lesson(main, mid, lid){
    const m = this.mod(mid);
    const l = m && m.lessons.find(x=>x.id===lid);
    if(!l){ this.notFound(main); return; }
    const idx = m.lessons.findIndex(x=>x.id===lid);
    const prev = m.lessons[idx-1], next = m.lessons[idx+1];
    const st = Mastery.lessonStatus(Store.load().lessons[lid]);

    main.innerHTML = `
      ${UI.crumbs([
        {label:UI.T(L("Modules","मॉड्यूल")),href:"#/modules"},
        {label:UI.T(L("Module","मॉड्यूल"))+" "+m.id,href:"#/module/"+m.id},
        {label:UI.T(L("Lesson","पाठ"))+" "+l.id}
      ])}
      <div class="lesson-layout">
        <article>
          <header class="between">
            <div>
              <div class="muted" style="font-weight:700">${m.icon} ${UI.T(L("Lesson","पाठ"))} ${l.id}</div>
              <h1>${UI.esc(UI.T(l.title))}</h1>
            </div>
            <span data-lstatus>${UI.pill(st)}</span>
          </header>

          <div class="box box--objectives">
            <div class="box__title">🎯 ${I18N.t("lesson.objectives")}</div>
            <ul>${l.objectives.map(o=>`<li>${UI.esc(UI.T(o))}</li>`).join("")}</ul>
          </div>

          ${UI.blocks(l.blocks)}

          <div class="box box--key">
            <div class="box__title">🔑 ${I18N.t("lesson.keypoints")}</div>
            <ul>${l.key.map(k=>`<li>${UI.esc(UI.T(k))}</li>`).join("")}</ul>
          </div>

          <section class="section">
            <h2>✅ ${I18N.t("lesson.quick")}</h2>
            <div data-quiz></div>
          </section>

          <section class="section box" style="background:#fff8e8;border-color:var(--amber-100)">
            <div class="box__title">📝 ${I18N.t("lesson.mini")}</div>
            <p>${UI.esc(UI.T(l.mini.prompt))}</p>
            <textarea data-reflect placeholder="${UI.esc(UI.T(L("Type your answer here…","अपना उत्तर यहाँ लिखें…")))}">${UI.esc(Store.getReflection(l.id))}</textarea>
            <div class="row" style="margin-top:.5rem">
              <button class="btn btn--primary btn--sm" data-saveref>💾 ${I18N.t("btn.save")}</button>
              <span class="muted" style="font-size:.85rem">${I18N.t("lesson.savedReflect")}</span>
            </div>
          </section>

          <nav class="between section">
            ${prev?`<a class="btn btn--ghost" href="#/lesson/${m.id}/${prev.id}">← ${UI.esc(UI.T(prev.title))}</a>`:`<span></span>`}
            ${next?`<a class="btn btn--primary" href="#/lesson/${m.id}/${next.id}">${UI.esc(UI.T(next.title))} →</a>`
                  :`<a class="btn btn--accent" href="#/module/${m.id}">${UI.T(L("Back to module","मॉड्यूल पर लौटें"))} ✓</a>`}
          </nav>
        </article>

        <aside class="lesson-aside">
          <div class="card">
            <strong>${UI.T(L("In this module","इस मॉड्यूल में"))}</strong>
            <ol style="padding-left:1.1rem;margin:.6rem 0 0">
              ${m.lessons.map(x=>`<li style="margin:.2rem 0">
                <a href="#/lesson/${m.id}/${x.id}" style="${x.id===lid?'font-weight:800;color:var(--green-900)':''}">${UI.esc(UI.T(x.title))}</a></li>`).join("")}
            </ol>
          </div>
        </aside>
      </div>`;

    Tools.mountAll(main);

    // Wire the Quick Check → records the attempt and updates the header pill.
    // Draw from a larger pool (lesson questions + bank) and randomise order +
    // options so the quiz is never identical twice.
    const lq = Quiz.prepare(l.quiz, (typeof QUIZBANK!=="undefined" && QUIZBANK.lessons[l.id]) || [], l.quiz.length);
    UI.quiz(main.querySelector("[data-quiz]"), lq, {
      onResult:(correct,total)=>{
        Store.recordQuiz(l.id, correct, total);
        const newSt = Mastery.lessonStatus(Store.load().lessons[l.id]);
        main.querySelector("[data-lstatus]").innerHTML = UI.pill(newSt);
        if(newSt==="proficient" || newSt==="mastered") UI.toast("⭐ "+I18N.t("status."+newSt), "ok");
      }
    });

    // Reflection save
    main.querySelector("[data-saveref]").addEventListener("click", ()=>{
      Store.saveReflection(l.id, main.querySelector("[data-reflect]").value);
      // also store as an editable artefact so it appears in the dashboard
      Store.saveArtefact({ id:"reflect_"+l.id, type:"reflection",
        title:`${UI.T(L("Reflection","मनन"))}: ${UI.T(l.title)}`,
        data:{ lessonId:l.id, text:main.querySelector("[data-reflect]").value } });
      UI.toast(I18N.t("common.saved"), "ok");
    });
    Store.markRead(l.id);
  },

  /* ============================ MODULE OVERVIEW QUIZ ============================ */
  moduleQuiz(main, id){
    const m = this.mod(id);
    if(!m){ this.notFound(main); return; }
    const p = Store.load();
    if(!Mastery.canTakeModuleQuiz(id, p)){
      main.innerHTML = `${UI.crumbs([{label:"Module "+id,href:"#/module/"+id}])}
        <div class="box box--warning"><div class="box__title">🔒 ${UI.T(L("Not yet unlocked","अभी नहीं खुला"))}</div>
        ${UI.T(L("You need Proficient on every lesson in this module first.","पहले इस मॉड्यूल के हर पाठ में निपुण बनें।"))}
        <div style="margin-top:.7rem"><a class="btn btn--primary" href="#/module/${id}">${UI.T(L("Back to module","मॉड्यूल पर लौटें"))}</a></div></div>`;
      return;
    }
    main.innerHTML = `
      ${UI.crumbs([{label:"Module "+m.id,href:"#/module/"+m.id},{label:UI.T(L("Mastery Check","मास्टरी जाँच"))}])}
      <h1>🏁 ${UI.esc(UI.T(m.title))} — ${UI.T(L("Mastery Check","मास्टरी जाँच"))}</h1>
      <p class="muted">${UI.T(L("Score 80% or more, with every lesson already Proficient, to master this module.","80% या ज़्यादा लाएँ, और सभी पाठ निपुण हों, तो यह मॉड्यूल मास्टर।"))}</p>
      <div data-quiz></div>`;

    // Randomised Mastery Check: draw from base overview questions + bank.
    const mq = Quiz.prepare(m.overview, (typeof QUIZBANK!=="undefined" && QUIZBANK.overview[m.id]) || [], m.overview.length);
    UI.quiz(main.querySelector("[data-quiz]"), mq, {
      onResult:(correct,total,perQ)=>{
        const frac = correct/total;
        // A lesson earns "overviewOK" if every SHOWN overview question mapped to it was correct
        const credited = [];
        m.lessons.forEach(les=>{
          const qIdx = mq.map((qq,i)=>({i, ls:qq.lessons||[]}))
                         .filter(o=>o.ls.includes(les.id)).map(o=>o.i);
          if(qIdx.length && qIdx.every(i=>perQ[i])) credited.push(les.id);
        });
        Store.recordModuleQuiz(m.id, frac, credited);
        const passed = frac >= Mastery.MODULE_PASS;
        const nowStatus = Mastery.moduleStatus(m.id, Store.load());
        UI.modal({
          title: passed ? UI.T(L("Mastery Check passed!","मास्टरी जाँच पास!")) : UI.T(L("Almost there","लगभग पहुँच गए")),
          bodyHTML: `<p>${UI.T(L("You scored","आपका स्कोर"))} <strong>${Math.round(frac*100)}%</strong>.</p>
            ${nowStatus==="mastered"
              ? `<div class="box box--idea">🏆 ${UI.T(L("This module is now MASTERED. It will show a trophy on your dashboard.","यह मॉड्यूल अब मास्टर्ड है। डैशबोर्ड पर ट्रॉफी दिखेगी।"))}</div>`
              : `<div class="box box--warning">${UI.T(L("You passed the quiz; mastery also needs every lesson at Proficient. Check your module page.","क्विज़ पास; महारत के लिए हर पाठ निपुण भी ज़रूरी। मॉड्यूल पेज देखें।"))}</div>`}`,
          actionsHTML: `<a class="btn btn--ghost" href="#/dashboard" onclick="UI.closeModal()">${I18N.t("nav.dashboard")}</a>
            <a class="btn btn--primary" href="#/module/${m.id}" onclick="UI.closeModal()">${UI.T(L("Back to module","मॉड्यूल"))}</a>`
        });
      }
    });
  },

  /* ============================ START HERE (diagnostic) ============================ */
  DIAG: [
    q(L("If you spend ₹50 every day on snacks, roughly how much is that per year?","अगर आप रोज़ ₹50 नाश्ते पर खर्च करें, तो साल में लगभग कितना?"),
      ["₹1,500","₹6,000","₹18,000","₹50"],2,L("₹50×365 ≈ ₹18,250.","₹50×365 ≈ ₹18,250।")),
    q(L("'Pay yourself first' means…","'पहले खुद को देना' का मतलब…"),
      [L("Spend, then save leftovers","खर्च करें, फिर बचा-खुचा बचाएँ"),L("Save a part before spending","खर्च से पहले एक हिस्सा बचाएँ"),L("Never save","कभी न बचाएँ"),L("Pay friends first","पहले दोस्तों को दें")],1,L("Save before spending.","खर्च से पहले बचाएँ।")),
    q(L("You should enter your UPI PIN to…","आपको UPI PIN डालना चाहिए…"),
      [L("Receive money","पैसा पाने के लिए"),L("Send money","पैसा भेजने के लिए"),L("Read an SMS","SMS पढ़ने के लिए"),L("Check balance only","सिर्फ़ बैलेंस देखने के लिए")],1,L("PIN sends money; never to receive.","PIN पैसा भेजता है; पाने के लिए कभी नहीं।")),
    q(L("Which usually has the highest risk and return?","आमतौर पर सबसे ज़्यादा जोखिम और रिटर्न किसमें?"),
      [L("Savings account","बचत खाता"),L("Fixed deposit","फिक्स्ड डिपॉज़िट"),L("Stocks","शेयर"),L("Cash at home","घर की नकद")],2,L("Stocks: high risk, high return.","शेयर: ऊँचा जोखिम, ऊँचा रिटर्न।")),
    q(L("A loan at 10% per MONTH is…","10% प्रति माह का कर्ज़ है…"),
      [L("Cheap","सस्ता"),L("A likely debt trap","संभावित कर्ज़-जाल"),L("Interest-free","ब्याज-मुक्त"),L("A savings plan","बचत योजना")],1,L("~120%/yr — a debt trap.","~120%/साल — कर्ज़-जाल।")),
    q(L("An emergency fund is for…","आपातकालीन फंड किसके लिए है…"),
      [L("A new phone","नया फ़ोन"),L("Genuine emergencies","सच्ची आपात स्थितियाँ"),L("Daily snacks","रोज़ का नाश्ता"),L("A holiday","छुट्टी")],1,L("Only real emergencies.","सिर्फ़ असली आपात।"))
  ],
  start(main){
    main.innerHTML = `
      <h1>${UI.T(L("Start Here","यहाँ से शुरू करें"))}</h1>
      <p class="muted">${UI.T(L("A 6-question check to find your starting point. There's no pass or fail — it just points you to the right modules.","6-प्रश्न जाँच जो आपकी शुरुआत बताती है। न पास, न फेल — बस सही मॉड्यूल सुझाती है।"))}</p>
      <div class="card"><div data-quiz></div></div>
      <div data-rec></div>`;
    const sq = Quiz.prepare(this.DIAG, (typeof QUIZBANK!=="undefined" && QUIZBANK.start) || [], this.DIAG.length);
    UI.quiz(main.querySelector("[data-quiz]"), sq, {
      submitLabel: UI.T(L("See my path","मेरा रास्ता देखें")),
      onResult:(correct,total)=>{
        Store.saveStartQuiz({ score:correct/total });
        let rec, mods;
        if(correct<=2){ rec=L("Start from the beginning — build strong foundations.","शुरुआत से शुरू करें।"); mods=["1","2","3"]; }
        else if(correct<=4){ rec=L("You know the basics. Focus on budgeting, saving and safe banking.","बुनियाद पता है। बजट, बचत और सुरक्षित बैंकिंग पर ध्यान दें।"); mods=["3","4","5"]; }
        else { rec=L("Strong start! Stretch into debt, protection and investing.","बढ़िया! कर्ज़, सुरक्षा और निवेश की ओर बढ़ें।"); mods=["6","7","8"]; }
        main.querySelector("[data-rec]").innerHTML = `
          <section class="section card" style="background:var(--green-050)">
            <h2>${UI.T(L("Your recommended path","आपका सुझाया रास्ता"))}</h2>
            <p>${UI.esc(UI.T(rec))}</p>
            <div class="lp-modules">${mods.map(i=>this._moduleCard(this.mod(i))).join("")}</div>
          </section>`;
        main.querySelector("[data-rec]").scrollIntoView({behavior:"smooth"});
      }
    });
  },

  /* ================================ TOOLS ================================ */
  tools(main){
    main.innerHTML = `
      <h1>${UI.T(L("Tools & Calculators","टूल और कैलकुलेटर"))}</h1>
      <p class="muted">${UI.T(L("Simple, instant calculators for real decisions. Sign in to save your results and download them as PDF.","असल फैसलों के लिए सरल, तुरंत कैलकुलेटर। सेव करने और PDF के लिए साइन इन करें।"))}</p>
      <div class="cards" style="margin-top:1rem">
        ${Tools.catalog.map(t=>`
          <a class="card module-card" href="#/tool/${t.name}">
            <div class="num">${t.icon} ${t.saveable?UI.T(L("Saveable","सेव-योग्य")):UI.T(L("Quick tool","त्वरित टूल"))}</div>
            <h3>${UI.esc(UI.T(t.title))}</h3>
            <p class="muted" style="flex:1">${UI.esc(UI.T(t.blurb))}</p>
            <span class="btn btn--ghost btn--sm">${I18N.t("btn.openTool")} →</span>
          </a>`).join("")}
      </div>`;
  },

  tool(main, name, artefactId){
    const meta = Tools.catalog.find(t=>t.name===name);
    if(!meta){ this.notFound(main); return; }
    const initial = artefactId ? Store.getArtefact(artefactId) : null;
    main.innerHTML = `
      ${UI.crumbs([{label:UI.T(L("Tools","टूल")),href:"#/tools"},{label:UI.T(meta.title)}])}
      <div class="card card--pad-lg"><div data-host></div></div>`;
    Tools.mount(name, main.querySelector("[data-host]"), initial);
  },

  /* ================================ GAMES ================================ */
  GAME_TABS: [
    { key:"budget",   icon:"🎮", label:L("Budget Challenge","बजट चुनौती"),     blurb:L("A random income each play, graded on realism & savings.","हर बार रैंडम आय, वास्तविकता व बचत पर ग्रेड।") },
    { key:"scenarios",icon:"🧩", label:L("Scenario Challenges","परिदृश्य चुनौतियाँ"), blurb:L("Random real-life money dilemmas from a 100+ bank.","100+ बैंक से रैंडम असल-जीवन दुविधाएँ।") },
    { key:"year",     icon:"📅", label:L("Year of Money","पैसे का साल"),        blurb:L("A 12-month life sim — build the highest net worth.","12-महीने का सिम — सबसे ज़्यादा संपत्ति बनाएँ।") },
    { key:"inbox",    icon:"📨", label:L("Scam Inbox","ठगी इनबॉक्स"),           blurb:L("Endless scam-or-safe triage. Build your streak.","अनंत ठगी-या-सुरक्षित जाँच। लगातार बढ़ाएँ।") },
    { key:"invest",   icon:"📈", label:L("Investor's Decade","निवेशक का दशक"),   blurb:L("A 10-year investing sim — see risk & compounding.","10-साल निवेश सिम — जोखिम व चक्रवृद्धि देखें।") }
  ],
  games(main){
    main.innerHTML = `
      <h1>${UI.T(L("Games & Challenges","गेम और चुनौतियाँ"))}</h1>
      <p class="muted">${UI.T(L("Learn by doing. Each game is different every time you play — pick one to start.","करके सीखें। हर गेम हर बार अलग होता है — एक चुनें।"))}</p>
      <div class="game-tabs" data-tabs>
        ${this.GAME_TABS.map(t=>`
          <button class="game-tab" data-game="${t.key}">
            <span class="game-tab__ic">${t.icon}</span>
            <span class="game-tab__txt"><strong>${UI.esc(UI.T(t.label))}</strong><span>${UI.esc(UI.T(t.blurb))}</span></span>
          </button>`).join("")}
      </div>
      <section class="section" data-stage></section>`;

    const stage = main.querySelector("[data-stage]");
    const tabs = main.querySelectorAll(".game-tab");
    const launch = (key)=>{
      tabs.forEach(b=>b.classList.toggle("is-active", b.dataset.game===key));
      const fn = { budget:"budgetSim", scenarios:"scenarios", year:"yearOfMoney", inbox:"scamInbox", invest:"investorDecade" }[key];
      Game[fn](stage);
    };
    tabs.forEach(b=>b.addEventListener("click", ()=>launch(b.dataset.game)));
    launch("budget");
  },

  /* ================================ DASHBOARD ================================ */
  dashboard(main){
    const user = Auth.current();
    if(!user){
      main.innerHTML = `<div class="card center card--pad-lg">
        <h1>${I18N.t("nav.dashboard")}</h1>
        <p class="muted">${UI.T(L("Sign in to see your progress, badges and saved work — synced across your devices.","अपनी प्रगति, बैज और सेव किया काम देखने के लिए साइन इन करें।"))}</p>
        <div class="row" style="justify-content:center">
          <a class="btn btn--primary" href="#/signin">${I18N.t("nav.signin")}</a>
          <a class="btn btn--ghost" href="#/signup">${I18N.t("nav.signup")}</a>
        </div></div>`;
      return;
    }
    const p = Store.load();
    const dist = Mastery.distribution(p);
    const totalLessons = Object.values(dist).reduce((a,b)=>a+b,0);
    const readiness = Mastery.readiness(p);
    const mastered = Mastery.modulesMastered(p);

    const distColors = { notstarted:"var(--st-notstarted)", attempted:"var(--st-attempted)",
      familiar:"var(--st-familiar)", proficient:"var(--st-proficient)", mastered:"var(--st-mastered)" };
    const distBar = Object.entries(dist).map(([k,v])=>v>0?`
      <span class="dist-seg" style="flex:${v};background:${distColors[k]};color:${k==='familiar'?'#3a2c00':'#fff'}" title="${I18N.t('status.'+k)}: ${v}">${v}</span>`:"").join("");

    const roadRows = Curriculum.modules.map(m=>{
      const st = Mastery.moduleStatus(m.id, p);
      const need = m.lessons.filter(l=>!Mastery.isProficient(p.lessons[l.id]));
      const quizPassed = p.modules[m.id]?.overviewPassed;
      return `<div class="card" style="padding:.9rem 1rem">
        <div class="between">
          <strong>${m.icon} ${UI.T(L("Module","मॉड्यूल"))} ${m.id} — ${UI.esc(UI.T(m.title))}</strong>
          ${st==="mastered"?`<span class="pill pill--mastered">🏆</span>`:UI.pill(st)}
        </div>
        ${UI.progress(Mastery.moduleProgress(m.id,p), st==="mastered")}
        <div class="muted" style="font-size:.85rem;margin-top:.4rem">
          ${st==="mastered"
            ? UI.T(L("Completed — well done!","पूरा — शाबाश!"))
            : (need.length
                ? `${need.length} ${UI.T(L("lesson(s) need Proficient","पाठ निपुण चाहिए"))}: ${need.map(l=>l.id).join(", ")}`
                : (quizPassed?UI.T(L("All lessons Proficient & quiz passed.","सभी पाठ निपुण व क्विज़ पास।")):UI.T(L("All lessons Proficient — take the Mastery Check!","सभी पाठ निपुण — मास्टरी जाँच दें!"))))}
          ${(!need.length && !quizPassed)?` · <a href="#/modulequiz/${m.id}">${UI.T(L("Take quiz","क्विज़ दें"))}</a>`:""}
        </div>
      </div>`;
    }).join("");

    const arts = p.artefacts.slice().sort((a,b)=>b.updatedAt-a.updatedAt);
    const artHTML = arts.length ? arts.map(a=>this._artefactCard(a)).join("")
      : `<p class="muted">${UI.T(L("No saved work yet. Build a budget or savings plan in Tools and hit Save.","अभी कुछ सेव नहीं। टूल में बजट/योजना बनाकर सेव करें।"))}</p>`;

    main.innerHTML = `
      <div class="between">
        <h1>${UI.T(L("Hi","नमस्ते"))}, ${UI.esc(user.name)} 👋</h1>
        <a class="btn btn--ghost btn--sm" href="#/signout">${I18N.t("nav.signout")}</a>
      </div>

      <div class="stat-grid section">
        <div class="stat"><div class="n">${readiness}</div><div class="l">${UI.T(L("Readiness score","तैयारी स्कोर"))}</div></div>
        <div class="stat"><div class="n">${mastered}/${Curriculum.modules.length}</div><div class="l">${UI.T(L("Modules mastered","मॉड्यूल मास्टर"))}</div></div>
        <div class="stat"><div class="n">${dist.proficient+dist.mastered}/${totalLessons}</div><div class="l">${UI.T(L("Lessons proficient+","निपुण+ पाठ"))}</div></div>
        <div class="stat"><div class="n">${Badges.earned(p).length}/${Badges.DEFS.length}</div><div class="l">${UI.T(L("Badges earned","अर्जित बैज"))}</div></div>
      </div>

      <section class="section card">
        <h2>${UI.T(L("Lesson status","पाठ स्थिति"))}</h2>
        <div class="dist-bar">${distBar||'<span class="dist-seg" style="flex:1;background:var(--line);color:var(--muted)">—</span>'}</div>
        <div class="row" style="margin-top:.6rem;font-size:.82rem">
          ${Object.keys(dist).map(k=>`<span class="pill pill--${k}">${I18N.t('status.'+k)}: ${dist[k]}</span>`).join("")}
        </div>
      </section>

      <section class="section">
        <h2>🏅 ${UI.T(L("Badges","बैज"))}</h2>
        <div class="cards">
          ${Badges.DEFS.map(b=>{
            const got = p.badges.includes(b.id);
            return `<div class="badge ${got?'':'locked'}">
              <div class="ic">${got?b.icon:"🔒"}</div>
              <div><strong>${UI.esc(UI.T(b.name))}</strong><div class="muted" style="font-size:.82rem">${UI.esc(UI.T(b.desc))}</div></div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="section">
        <h2>🛣️ ${UI.T(L("Road to Mastery","महारत का रास्ता"))}</h2>
        <div class="stack">${roadRows}</div>
      </section>

      <section class="section">
        <h2>💾 ${UI.T(L("Saved work","सेव किया काम"))}</h2>
        <div class="cards" data-arts>${artHTML}</div>
      </section>`;

    // wire artefact actions (open/delete/pdf)
    main.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click", ()=>{
      const a = Store.getArtefact(b.dataset.open);
      if(a.type==="reflection"){ location.hash = "#/lesson/"+a.data.lessonId.split(".")[0]+"/"+a.data.lessonId; }
      else location.hash = `#/tool/${a.type}/${a.id}`;
    }));
    main.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>{
      Store.deleteArtefact(b.dataset.del); this.dashboard(main);
    }));
    main.querySelectorAll("[data-pdf]").forEach(b=>b.addEventListener("click", ()=>{
      const a = Store.getArtefact(b.dataset.pdf); this._artefactPDF(a);
    }));
  },

  _artefactCard(a){
    const typeLabel = { budget:"📊", savings:"🎯", emergency:"🛟", vampire:"🧛", goal:"📈", income:"🧮", reflection:"📝" }[a.type]||"📄";
    return `<div class="card">
      <div class="num">${typeLabel} ${UI.esc(a.type)}</div>
      <h3>${UI.esc(a.title)}</h3>
      <div class="muted" style="font-size:.8rem">${UI.T(L("Updated","अपडेट"))}: ${new Date(a.updatedAt).toLocaleDateString()}</div>
      <div class="tool-actions" style="margin-top:.6rem">
        <button class="btn btn--primary btn--sm" data-open="${a.id}">${UI.T(L("Open / edit","खोलें/संपादित"))}</button>
        <button class="btn btn--subtle btn--sm" data-pdf="${a.id}">📄 PDF</button>
        <button class="btn btn--danger btn--sm" data-del="${a.id}">${UI.T(L("Delete","हटाएँ"))}</button>
      </div>
    </div>`;
  },

  _artefactPDF(a){
    const r = Tools.rupee;
    let rows=[], summary=[], note="";
    if(a.type==="budget"){
      rows=[["Monthly income", r(a.data.income)], ...a.data.items.map(i=>[i.name, r(i.amount)])];
      const spent=a.data.items.reduce((x,y)=>x+(+y.amount||0),0);
      summary=[["Total expenses", r(spent)],["Money left over", r(a.data.income-spent)]];
    } else if(a.type==="savings"){
      rows=[["Goal", r(a.data.goal)],["Per week", r(a.data.perWeek||0)],["Weeks", a.data.weeks||"—"]];
    } else if(a.type==="emergency"){
      rows=[["Monthly expenses", r(a.data.monthly)],["Months of cover", a.data.months],["Monthly saving", r(a.data.save)]];
      summary=[["Target fund", r(a.data.monthly*a.data.months)]];
    } else if(a.type==="goal"){
      rows=[["Goal", a.data.name],["Target", r(a.data.target)],["Saved", r(a.data.saved)]];
    } else if(a.type==="income"){
      rows=[["Income", r(a.data.income)],["Spend", a.data.spend+"%"],["Save", a.data.save+"%"],["Share", a.data.share+"%"]];
    } else if(a.type==="reflection"){
      rows=[["Lesson", a.data.lessonId]]; note=a.data.text;
    } else if(a.type==="vampire"){
      rows=[["Expense", a.data.label],["Amount", r(a.data.amount)],["Frequency", a.data.per]];
    }
    PDF.export(a.title, rows, { summary, note });
  },

  /* ================================ WORKSHOP HUB ================================ */
  workshops(main){
    main.innerHTML = `
      <h1>${UI.T(L("Workshop Hub","वर्कशॉप हब"))}</h1>
      <p class="muted">${UI.T(L("Common Cents runs free in-person sessions at schools and NGOs. This hub helps facilitators run a session — online or fully offline.","कॉमन सेंट्स स्कूलों व NGO में मुफ़्त सत्र चलाता है। यह हब फैसिलिटेटर की मदद करता है — ऑनलाइन या ऑफ़लाइन।"))}</p>

      <section class="section two-col">
        <div class="card">
          <h3>👩‍🏫 ${UI.T(L("For teachers & NGOs","शिक्षकों व NGO के लिए"))}</h3>
          <ul>
            <li><a href="#/resources">${UI.T(L("Lesson plans (PDF) for all 8 modules","सभी 8 मॉड्यूल की पाठ योजना (PDF)"))}</a></li>
            <li><a href="#/resources">${UI.T(L("Printable worksheets & posters","प्रिंट करने योग्य वर्कशीट व पोस्टर"))}</a></li>
            <li><a href="#/tools">${UI.T(L("Live tools to use during the session","सत्र में इस्तेमाल के लिए लाइव टूल"))}</a></li>
            <li><a href="#/games">${UI.T(L("Budget game for a group activity","समूह गतिविधि के लिए बजट गेम"))}</a></li>
          </ul>
        </div>
        <div class="card">
          <h3>🗺️ ${UI.T(L("How to run a session","सत्र कैसे चलाएँ"))}</h3>
          <ol>
            <li>${UI.T(L("Open 'Start Here' together to gauge the group's level.","समूह का स्तर जानने के लिए 'यहाँ से शुरू करें' खोलें।"))}</li>
            <li>${UI.T(L("Teach one module; pause at each Quick Check.","एक मॉड्यूल पढ़ाएँ; हर त्वरित जाँच पर रुकें।"))}</li>
            <li>${UI.T(L("Do a live tool (e.g., Budget Builder) on screen.","स्क्रीन पर एक लाइव टूल (जैसे बजट बिल्डर) करें।"))}</li>
            <li>${UI.T(L("Play the budget game as a group.","समूह में बजट गेम खेलें।"))}</li>
            <li>${UI.T(L("Hand out the printable worksheet to take home.","घर ले जाने के लिए वर्कशीट दें।"))}</li>
          </ol>
        </div>
      </section>

      <section class="section card" style="background:var(--green-050)">
        <h2>💬 ${UI.T(L("Feedback & stories","प्रतिक्रिया व कहानियाँ"))}</h2>
        <div class="two-col">
          <form data-feedback class="stack">
            <div class="field"><label>${UI.T(L("Name (optional)","नाम (वैकल्पिक)"))}</label><input type="text" name="name"></div>
            <div class="field"><label>${UI.T(L("Age group","आयु वर्ग"))}</label>
              <select name="age"><option>13–15</option><option>16–18</option><option>19–20</option><option>${UI.T(L("Adult / facilitator","वयस्क/फैसिलिटेटर"))}</option></select></div>
            <div class="field"><label>${UI.T(L("Your experience","आपका अनुभव"))}</label><textarea name="msg" placeholder="${UI.esc(UI.T(L("What did you learn or find useful?","आपने क्या सीखा या उपयोगी लगा?")))}"></textarea></div>
            <button class="btn btn--primary" type="submit">${UI.T(L("Send feedback","प्रतिक्रिया भेजें"))}</button>
          </form>
          <div class="stack">
            ${[
              L("\"I finally understand why I should never share my UPI PIN.\" — workshop participant, 17","\"अब समझ आया कि UPI PIN कभी क्यों न साझा करूँ।\" — प्रतिभागी, 17"),
              L("\"The budget game made my class actually talk about money.\" — NGO facilitator","\"बजट गेम ने मेरी कक्षा को पैसे पर बात करने पर मजबूर किया।\" — NGO फैसिलिटेटर"),
              L("\"I started saving ₹20 a day after the savings lesson.\" — first-time earner, 19","\"बचत पाठ के बाद मैंने रोज़ ₹20 बचाना शुरू किया।\" — पहली बार कमाने वाला, 19")
            ].map(qt=>`<div class="box box--idea">${UI.esc(UI.T(qt))}</div>`).join("")}
          </div>
        </div>
      </section>`;
    main.querySelector("[data-feedback]").addEventListener("submit", e=>{
      e.preventDefault(); e.target.reset(); UI.toast(UI.T(L("Thank you! Feedback noted.","धन्यवाद! प्रतिक्रिया दर्ज।")), "ok");
    });
  },

  /* ================================ RESOURCES ================================ */
  resources(main){
    // Stacked card: title/subtitle on top, Download button BELOW (not beside).
    const dl = (icon, title, sub, key)=>`
      <div class="card dl-card">
        <div class="dl-card__text">
          <strong>${icon} ${UI.esc(UI.T(title))}</strong>
          <div class="muted" style="font-size:.85rem">${UI.esc(UI.T(sub))}</div>
        </div>
        <button class="btn btn--ghost dl-card__btn" data-dl="${key}">⬇ ${UI.T(L("Download","डाउनलोड"))} PDF</button>
      </div>`;
    main.innerHTML = `
      <h1>${UI.T(L("Resources & Downloads","संसाधन व डाउनलोड"))}</h1>
      <p class="muted">${UI.T(L("Low-data, print-friendly resources for offline use. Every item below downloads a real one-page PDF you can print or share on WhatsApp.","कम-डेटा, प्रिंट-योग्य संसाधन। नीचे हर चीज़ एक असली एक-पृष्ठ PDF देती है जिसे आप प्रिंट या WhatsApp पर साझा कर सकते हैं।"))}</p>

      <section class="section">
        <h2>🧾 ${UI.T(L("Printable worksheets","प्रिंट वर्कशीट"))}</h2>
        <div class="cards">
          ${dl("📝", L("Daily/Weekly expense tracker","दैनिक/साप्ताहिक खर्च ट्रैकर"), L("One-page spending log","एक-पृष्ठ खर्च लॉग"), "tracker")}
          ${dl("🎯", L("Savings goal poster","बचत लक्ष्य पोस्टर"), L("Colour-in thermometer","रंग भरने वाला थर्मामीटर"), "poster")}
          ${dl("✉️", L("Envelope budget labels","लिफ़ाफ़ा बजट लेबल"), L("For cash budgeting","नकद बजट के लिए"), "envelopes")}
          ${dl("🛡️", L("Scam checklist card","ठगी चेकलिस्ट कार्ड"), L("5 checks before you pay","भुगतान से पहले 5 जाँच"), "scam")}
          ${dl("📊", L("Monthly budget worksheet","मासिक बजट वर्कशीट"), L("Plan income, needs, wants & savings","आय, ज़रूरत, चाहत व बचत की योजना"), "budget")}
          ${dl("🐖", L("50/30/20 planner","50/30/20 योजनाकार"), L("Split any income three ways","किसी भी आय को तीन भागों में बाँटें"), "fiftythirty")}
        </div>
      </section>

      <section class="section">
        <h2>📚 ${UI.T(L("Facilitator lesson plans","फैसिलिटेटर पाठ योजना"))}</h2>
        <p class="muted" style="font-size:.9rem">${UI.T(L("A ready-to-run plan for each module: big idea, outcomes, lesson outline, a timed session flow and the project brief.","हर मॉड्यूल के लिए तैयार योजना: बड़ा विचार, परिणाम, पाठ रूपरेखा, समयबद्ध सत्र प्रवाह और प्रोजेक्ट।"))}</p>
        <div class="cards">
          ${Curriculum.modules.map(m=>dl(m.icon, L("Module "+m.id+" plan","मॉड्यूल "+m.id+" योजना"), m.title, "plan:"+m.id)).join("")}
        </div>
      </section>

      <section class="section card">
        <h2>🔗 ${UI.T(L("Trusted external sources","भरोसेमंद बाहरी स्रोत"))}</h2>
        <ul>
          <li><strong>RBI / NPCI</strong> — ${UI.T(L("official UPI & banking safety material","आधिकारिक UPI व बैंकिंग सुरक्षा सामग्री"))}</li>
          <li><strong>${UI.T(L("Govt financial literacy portals","सरकारी वित्तीय साक्षरता पोर्टल"))}</strong></li>
          <li><strong>Investopedia</strong> — ${UI.T(L("plain-English definitions","सरल अंग्रेज़ी परिभाषाएँ"))}</li>
        </ul>
        <p class="muted" style="font-size:.85rem">${UI.T(L("We link only to non-commercial, vetted sources. Common Cents never sells products.","हम केवल गैर-व्यावसायिक, जाँचे स्रोतों से लिंक करते हैं।"))}</p>
      </section>`;
    main.querySelectorAll("[data-dl]").forEach(b=>b.addEventListener("click", ()=>{
      this._downloadResource(b.dataset.dl);
      UI.toast(UI.T(L("Preparing your PDF…","आपका PDF तैयार हो रहा है…")), "ok");
    }));
  },

  /* Build & download a resource PDF. PDFs are English (font reasoning in pdf.js). */
  _downloadResource(key){
    const en = x => (x && typeof x==="object" && "en" in x) ? x.en : (x||"");
    if(key.startsWith("plan:")){ this._modulePlanPDF(this.mod(key.slice(5))); return; }
    const G = {
      tracker: ()=>PDF.doc("Daily / Weekly Expense Tracker",
        [
          { p:"Write down everything you spend for one week. Tick whether each item was a NEED or a WANT. At the end of the week, add up each column — the totals usually reveal where money quietly leaks." },
          { table:{ headers:["Date","What I spent on","Need / Want","Amount ₹"], rows:Array.from({length:16}).map(()=>["","","",""]) } },
          { sub:"Weekly totals" },
          { table:{ headers:["Total NEEDS ₹","Total WANTS ₹","Grand total ₹"], rows:[["","",""]] } },
          { h:"Reflect" },
          { p:"Which one WANT surprised you the most? What is one small change you could make next week?" },
          { lines:4 }
        ], { subtitle:"One-page spending log · print and fill by hand" }),

      poster: ()=>PDF.doc("My Savings Goal",
        [
          { box:"My goal: ______________________________      Target amount: ₹__________" },
          { p:"By when: __________________        I will save ₹________ every week / month." },
          { h:"Colour in one block each time you save" },
          { table:{ headers:["25%","50%","75%","100% 🎉"], rows:[["□ □ □","□ □ □","□ □ □","□ □ □"]] } },
          { p:" " },
          { table:{ headers:["Week","Amount saved ₹","Running total ₹","✓"], rows:Array.from({length:12}).map((_,i)=>["Week "+(i+1),"","",""]) } },
          { box:"Pay yourself first: move the money to savings the DAY it arrives, before you spend on anything else." }
        ], { subtitle:"Stick this where you will see it every day" }),

      envelopes: ()=>PDF.doc("Envelope Budget Labels",
        [
          { p:"Cash budgeting: at the start of the month, put the planned amount of cash into each labelled envelope. When an envelope is empty, that category is done for the month. Cut along the lines and fold around your envelopes." },
          { table:{ headers:["Envelope","Planned amount ₹"], rows:[
            ["🏠 Rent / Home",""],["🍲 Food & groceries",""],["🚌 Transport",""],
            ["📱 Phone / Data",""],["🐖 Savings (pay first!)",""],["🛟 Emergencies",""],
            ["💊 Health / Medicine",""],["🎬 Fun / Wants",""],["🎁 Giving / Share",""],["📦 Other",""]
          ] } },
          { box:"Tip: fill the Savings and Emergencies envelopes BEFORE the Fun envelope, not with whatever is left over." }
        ], { subtitle:"For cash budgeting · cut out and reuse each month" }),

      scam: ()=>PDF.doc("Scam-Spotter Card — 5 checks before you pay",
        [
          { h:"Before you pay or share anything, ask:" },
          { ol:[
            "Did I expect this contact? Unexpected calls/SMS/links are the #1 warning sign.",
            "Is someone creating urgency or fear ('act now', 'account blocked')? Real banks give you time.",
            "Are they asking for an OTP, PIN or password? NEVER share these — no genuine staff will ask.",
            "Do I have to pay a fee to receive a prize, job or refund? That is always a scam.",
            "Have I verified using an official number I found myself (not the one they gave me)?"
          ] },
          { box:"Remember: your UPI PIN only SENDS money. You never need it to RECEIVE money." },
          { h:"If something feels wrong" },
          { ul:[
            "Stop. Do not pay, do not share, do not click.",
            "Report financial fraud to the Cyber Crime Helpline: 1930 (India).",
            "Tell a trusted person — scammers rely on you staying silent."
          ] }
        ], { subtitle:"Cut out and keep in your wallet or phone case" }),

      budget: ()=>PDF.doc("Monthly Budget Worksheet",
        [
          { sub:"Step 1 — Income" },
          { table:{ headers:["Source of money","Amount ₹"], rows:[["",""],["",""],["Total income",""]] } },
          { sub:"Step 2 — Needs (pay these first)" },
          { table:{ headers:["Need","Amount ₹"], rows:[["Rent / Home",""],["Food",""],["Transport",""],["Phone / Bills",""],["Health",""],["Total needs",""]] } },
          { sub:"Step 3 — Savings & emergencies (pay yourself before wants)" },
          { table:{ headers:["Goal","Amount ₹"], rows:[["Savings",""],["Emergency fund",""],["Total saved",""]] } },
          { sub:"Step 4 — Wants (only what is left)" },
          { table:{ headers:["Want","Amount ₹"], rows:[["",""],["",""],["Total wants",""]] } },
          { box:"Income − Needs − Savings − Wants = ₹________  (aim for zero or positive — give every rupee a job)" }
        ], { subtitle:"Plan first, spend second" }),

      fiftythirty: ()=>PDF.doc("50 / 30 / 20 Planner",
        [
          { p:"A simple rule for any income: 50% to NEEDS, 30% to WANTS, 20% to SAVINGS. It is a starting point, not a law — adjust to your life, but always pay savings first." },
          { table:{ headers:["Bucket","Share","Your income ₹","This month ₹"], rows:[
            ["Needs","50%","",""],["Wants","30%","",""],["Savings & debt","20%","",""]
          ] } },
          { h:"What goes where" },
          { ul:[
            "NEEDS (50%): rent, food, transport, bills, basic health — things you cannot skip.",
            "WANTS (30%): eating out, subscriptions, new gadgets, outings — nice but optional.",
            "SAVINGS (20%): emergency fund, goals, and paying off any high-interest debt."
          ] },
          { box:"Tight month? Protect the 20% savings and trim the 30% wants first." }
        ], { subtitle:"Split any income three ways" })
    };
    (G[key] || (()=>UI.toast("Resource not found","err")))();
  },

  _modulePlanPDF(m){
    if(!m){ UI.toast("Module not found","err"); return; }
    const en = x => (x && typeof x==="object" && "en" in x) ? x.en : (x||"");
    const dur = this.MOD_DURATION[m.id] || 40;
    PDF.doc(`Module ${m.id}: ${en(m.title)} — Facilitator Plan`,
      [
        { h:"Big idea" },
        { p:en(m.bigIdea) },
        { h:"Learning outcomes" },
        { ul:m.outcomes.map(en) },
        { h:"Essential questions" },
        { ul:m.essentials.map(en) },
        { h:"Lessons in this module" },
        { table:{ headers:["#","Lesson","First objective"], rows:m.lessons.map(l=>[l.id, en(l.title), en(l.objectives && l.objectives[0])]) } },
        { h:`Suggested session flow (~${dur} min)` },
        { ol:[
          "Warm-up (5 min): ask the group one of the essential questions above and gather quick answers.",
          "Teach (15–20 min): walk through the lesson sections; pause at each 'Quick Check' on the site.",
          "Live tool (5–10 min): open a relevant calculator from the Tools page on a shared screen.",
          "Activity (10 min): play the budget game or run a scenario challenge as a group.",
          "Wrap-up (5 min): each person writes one action step they will take this week."
        ] },
        { h:"Module project" },
        { p:en(m.project) },
        { h:"Facilitator notes" },
        { ul:[
          "No internet at the venue? Print the worksheets in this Resources section beforehand.",
          "Keep it discussion-led — real examples from the group's own lives stick best.",
          "Never ask participants to share real PINs, account numbers or balances."
        ] }
      ], { subtitle:`${en(m.tagline)} · Level: ${m.level}` });
  },

  /* ================================ ABOUT & IMPACT ================================ */
  about(main){
    main.innerHTML = `
      <h1>${UI.T(L("About & Impact","हमारे बारे में व प्रभाव"))}</h1>
      <div class="two-col section">
        <div class="card">
          <h3>${UI.T(L("Our story","हमारी कहानी"))}</h3>
          <p>${UI.T(L("Common Cents is a student-led CAS project. We build free, bilingual financial-literacy lessons and run workshops for underprivileged youth and first-time earners across India.","कॉमन सेंट्स एक छात्र-नेतृत्व CAS प्रोजेक्ट है। हम मुफ़्त, द्विभाषी वित्तीय-साक्षरता पाठ बनाते हैं और वंचित युवाओं व पहली बार कमाने वालों के लिए वर्कशॉप चलाते हैं।"))}</p>
          <p>${UI.T(L("We are independent and non-profit. We do not sell financial products, take commissions, or ask for your bank details.","हम स्वतंत्र व गैर-लाभकारी हैं। हम न उत्पाद बेचते हैं, न कमीशन लेते हैं, न बैंक जानकारी माँगते हैं।"))}</p>
        </div>
        <div class="card box--warning" style="border-width:1px">
          <h3>🔒 ${UI.T(L("Privacy & safety","गोपनीयता व सुरक्षा"))}</h3>
          <ul>
            <li>${UI.T(L("We store only your email, name and learning progress.","हम केवल आपका ईमेल, नाम व प्रगति रखते हैं।"))}</li>
            <li>${UI.T(L("We never ask for your PIN, OTP, card number or password.","हम कभी PIN, OTP, कार्ड नंबर या पासवर्ड नहीं माँगते।"))}</li>
            <li>${UI.T(L("Your data is never sold or shared.","आपका डेटा कभी बेचा/साझा नहीं होता।"))}</li>
          </ul>
        </div>
      </div>
      ${this._foundersSection()}

      <section class="section card">
        <h3>🤝 ${UI.T(L("Partners","साझेदार"))}</h3>
        <p class="muted">${UI.T(L("We collaborate with local schools and NGOs. Want to host a workshop? Use the feedback form in the Workshop Hub.","हम स्थानीय स्कूलों व NGO के साथ काम करते हैं। वर्कशॉप चाहिए? वर्कशॉप हब का फ़ॉर्म इस्तेमाल करें।"))}</p>
        <a class="btn btn--primary" href="#/workshops">${UI.T(L("Workshop Hub","वर्कशॉप हब"))} →</a>
      </section>`;
  },

  privacy(main){ this.about(main); },

  /* ================================ AUTH ================================ */
  signup(main){ this._authForm(main, "signup"); },
  signin(main){ this._authForm(main, "signin"); },

  _authForm(main, mode){
    if(Auth.current()){ location.hash="#/dashboard"; return; }
    const isSignup = mode==="signup";
    main.innerHTML = `
      <div class="auth-wrap card card--pad-lg">
        <h1>${isSignup?I18N.t("auth.signupTitle"):I18N.t("auth.signinTitle")}</h1>
        <p class="muted">${I18N.t("auth.why")}</p>
        <form data-form class="stack">
          ${isSignup?`<div class="field"><label>${I18N.t("auth.name")}</label><input type="text" name="name" required autocomplete="name"></div>`:""}
          <div class="field"><label>${I18N.t("auth.email")}</label><input type="email" name="email" required autocomplete="email"></div>
          <div class="field"><label>${I18N.t("auth.password")}</label><input type="password" name="password" required autocomplete="${isSignup?'new-password':'current-password'}" minlength="6"></div>
          <button class="btn btn--primary btn--block btn--lg" type="submit">${isSignup?I18N.t("nav.signup"):I18N.t("nav.signin")}</button>
        </form>
        <div class="row" style="justify-content:space-between;margin-top:1rem">
          ${isSignup
            ? `<span class="muted">${I18N.t("auth.haveAcct")} <a href="#/signin">${I18N.t("nav.signin")}</a></span>`
            : `<span class="muted">${I18N.t("auth.noAcct")} <a href="#/signup">${I18N.t("nav.signup")}</a></span>
               <a href="#" data-reset>${I18N.t("auth.forgot")}</a>`}
        </div>
      </div>`;

    main.querySelector("[data-form]").addEventListener("submit", async e=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      const data = Object.fromEntries(fd.entries());
      try{
        if(isSignup) await Auth.signUp(data); else await Auth.signIn(data);
        Store.mergeGuestInto(Auth.current().id);   // keep any guest progress
        if(Auth.current().lang && Auth.current().lang!==I18N.lang) I18N.set(Auth.current().lang);
        UI.toast(UI.T(L("Welcome!","स्वागत है!")), "ok");
        location.hash = "#/dashboard";
      }catch(err){ UI.toast(err.message, "err"); }
    });

    const reset = main.querySelector("[data-reset]");
    if(reset) reset.addEventListener("click", async e=>{
      e.preventDefault();
      const email = prompt(UI.T(L("Enter your account email to reset your password:","पासवर्ड रीसेट के लिए अपना ईमेल भरें:")));
      if(!email) return;
      const ok = await Auth.requestReset(email);
      UI.toast(ok ? UI.T(L("If this email exists, a reset link would be sent.","यदि ईमेल मौजूद है, रीसेट लिंक भेजा जाएगा।"))
                  : UI.T(L("No account found for that email.","इस ईमेल का कोई अकाउंट नहीं।")), ok?"ok":"err");
    });
  },

  signout(main){
    Auth.signOut();
    UI.toast(UI.T(L("Signed out.","साइन आउट हो गए।")), "");
    location.hash = "#/";
  },

  /* ================================ 404 ================================ */
  notFound(main){
    main.innerHTML = `<div class="card center card--pad-lg">
      <h1>404</h1><p class="muted">${UI.T(L("Page not found.","पेज नहीं मिला।"))}</p>
      <a class="btn btn--primary" href="#/">${UI.T(L("Go home","होम जाएँ"))}</a></div>`;
  }
};
