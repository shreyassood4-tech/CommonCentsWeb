/* =========================================================================
   tools.js — self-contained calculator widgets
   --------------------------------------------------------------------------
   Each tool:
     • renders large, labelled inputs (mobile single-column, desktop 2-col),
     • updates its output INSTANTLY on input,
     • shows a plain-language "What this means for you" tied to the inputs,
     • for saveable tools, exposes Save-to-account, View-in-Dashboard and
       Download-PDF via the shared action bar.

   Embedding in lessons:
     A lesson block { t:"tool", name:"budget" } renders a placeholder
     <div data-tool="budget">. After a view is inserted, Tools.mountAll(root)
     finds these and mounts the live widget — so the SAME tool code runs on
     the Tools page and inside Module 3/4 lessons.
   ========================================================================= */

const Tools = {
  /** metadata used by the Tools page grid */
  catalog: [
    { name:"budget",     icon:"📊", saveable:true,  title:L("Budget Builder","बजट बिल्डर"),
      blurb:L("Plan your month: income, expenses and a smart saving target.","अपना महीना बनाएँ: आय, खर्च और बचत लक्ष्य।") },
    { name:"savings",    icon:"🎯", saveable:true,  title:L("Savings & Goal Calculator","बचत और लक्ष्य कैलकुलेटर"),
      blurb:L("How long to reach a goal — or how much to save each week.","लक्ष्य तक कितना समय — या हर हफ़्ते कितनी बचत।") },
    { name:"emergency",  icon:"🛟", saveable:true,  title:L("Emergency Fund Planner","आपातकालीन फंड योजना"),
      blurb:L("Set a safety-net target and a plan to reach it.","सुरक्षा-कवच लक्ष्य और उसे पाने की योजना।") },
    { name:"vampire",    icon:"🧛", saveable:true,  title:L("Vampire Expense Calculator","वैम्पायर खर्च कैलकुलेटर"),
      blurb:L("See what a small daily habit really costs per year.","छोटी रोज़ की आदत की सालाना कीमत देखें।") },
    { name:"inflation",  icon:"📉", saveable:false, title:L("Inflation Visualiser","महँगाई विज़ुअलाइज़र"),
      blurb:L("Watch how rising prices shrink what money can buy.","देखें कैसे बढ़ती कीमतें पैसे की ताक़त घटाती हैं।") },
    { name:"debt",       icon:"💳", saveable:false, title:L("Debt-Cost Visualiser","कर्ज़-लागत विज़ुअलाइज़र"),
      blurb:L("See total repayment vs the amount you actually borrowed.","कुल चुकौती बनाम वास्तविक उधार देखें।") },
    { name:"goal",       icon:"📈", saveable:true,  title:L("Goal Tracker","लक्ष्य ट्रैकर"),
      blurb:L("Track progress toward any savings goal.","किसी भी बचत लक्ष्य की प्रगति ट्रैक करें।") },
    { name:"income",     icon:"🧮", saveable:true,  title:L("Income Planner (Spend·Save·Share)","आय योजनाकार"),
      blurb:L("Split any income across spending, saving and giving.","किसी भी आय को खर्च, बचत और दान में बाँटें।") },
    { name:"scam",       icon:"🕵️", saveable:false, title:L("Scam-Spotter Checklist","ठगी-पहचान चेकलिस्ट"),
      blurb:L("Score any offer or message for scam red flags.","किसी ऑफ़र/संदेश का ठगी-स्कोर जाँचें।") }
  ],

  rupee(n){ return "₹" + Math.round(Number(n)||0).toLocaleString("en-IN"); },
  num(v){ const n = parseFloat(v); return isFinite(n) ? n : 0; },

  /** Mount any tool by name into a host element, optionally with saved data. */
  mount(name, host, initial){
    host.classList.add("tool");
    const fn = this["_"+name];
    if(fn) fn.call(this, host, initial||null);
  },

  /** Find every <div data-tool> in a rendered view and mount the live widget. */
  mountAll(root){
    root.querySelectorAll("[data-tool]").forEach(ph=>{
      const name = ph.getAttribute("data-tool");
      ph.innerHTML = "";
      this.mount(name, ph);
    });
  },

  /* ---------- shared save / pdf wiring ---------- */
  _wireActions(host, cfg){
    const bar = host.querySelector("[data-actions]");
    if(!bar) return;
    const save = bar.querySelector("[data-save]");
    const pdf  = bar.querySelector("[data-pdf]");

    if(save) save.addEventListener("click", ()=>{
      if(!Auth.current()){
        UI.toast(I18N.t("common.signinPrompt"), "err");
        location.hash = "#/signin"; return;
      }
      const id = Store.saveArtefact({
        id: host._artefactId || null,
        type: cfg.type,
        title: cfg.getTitle(),
        data: cfg.getData()
      });
      host._artefactId = id;
      UI.toast(I18N.t("common.saved"), "ok");
    });

    if(pdf) pdf.addEventListener("click", ()=>{
      PDF.export(cfg.getTitle(), cfg.getRows(), {
        subtitle: cfg.subtitle || "",
        summary: cfg.getSummary ? cfg.getSummary() : [],
        note: cfg.getMeaning ? cfg.getMeaning() : ""
      });
    });
  },

  meaning(html){ return `<div class="meaning"><strong>💬 ${I18N.lang==="hi"?"आपके लिए इसका मतलब":"What this means for you"}:</strong> ${html}</div>`; },

  /* =====================================================================
     1) BUDGET BUILDER
     ===================================================================== */
  _budget(host, initial){
    const d = initial?.data || { income:5000, items:[
      {name:I18N.lang==="hi"?"घर/किराया":"Home / Rent", amount:1500, type:"need"},
      {name:I18N.lang==="hi"?"खाना":"Food", amount:1200, type:"need"},
      {name:I18N.lang==="hi"?"आना-जाना":"Transport", amount:600, type:"need"},
      {name:I18N.lang==="hi"?"फ़ोन/डेटा":"Phone / Data", amount:300, type:"need"},
      {name:I18N.lang==="hi"?"मनोरंजन":"Entertainment", amount:400, type:"want"},
      {name:I18N.lang==="hi"?"बचत":"Savings", amount:500, type:"save"}
    ]};
    d.items.forEach(it=>{ if(!it.type) it.type = "want"; });   // back-compat for old saves
    host._artefactId = initial?.id || null;

    const TYPE = { need:{l:L("Need","ज़रूरत"),c:"var(--amber-500)"}, want:{l:L("Want","चाहत"),c:"var(--st-attempted)"}, save:{l:L("Save","बचत"),c:"var(--green-600)"} };

    host.innerHTML = `
      <h3>📊 ${UI.T(L("Budget Builder","बजट बिल्डर"))}</h3>
      <p class="muted">${UI.T(L("Enter your income, then each expense — and tag it Need, Want or Save. We score your plan against the 50/30/20 rule and show your savings rate.","अपनी आय और हर खर्च भरें — और उसे ज़रूरत/चाहत/बचत टैग करें। हम 50/30/20 नियम पर आपकी योजना जाँचते हैं।"))}</p>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("Monthly income","मासिक आय"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" inputmode="numeric" data-income value="${d.income}"></div></div>
          <div data-items></div>
          <button class="btn btn--subtle btn--sm" data-add>＋ ${UI.T(L("Add line","लाइन जोड़ें"))}</button>
        </div>
        <div class="tool__out" data-out></div>
      </div>
      ${UI.artefactActions()}`;

    const itemsBox = host.querySelector("[data-items]");
    const drawItems = ()=>{
      itemsBox.innerHTML = d.items.map((it,i)=>`
        <div class="field"><label>${UI.esc(it.name)}</label>
          <div class="row" style="flex-wrap:nowrap;gap:.4rem;align-items:stretch">
            <div class="input-prefix" style="flex:1 1 90px;min-width:80px"><span>₹</span>
              <input type="number" inputmode="numeric" data-amt="${i}" value="${it.amount}" style="min-width:0"></div>
            <select data-type="${i}" aria-label="Type" style="flex:0 0 96px;min-width:0">
              ${Object.keys(TYPE).map(k=>`<option value="${k}" ${it.type===k?"selected":""}>${UI.esc(UI.T(TYPE[k].l))}</option>`).join("")}
            </select>
            <button class="btn btn--danger btn--sm" data-del="${i}" aria-label="Remove" style="flex:0 0 auto">✕</button>
          </div></div>`).join("");
      itemsBox.querySelectorAll("[data-amt]").forEach(inp=>inp.addEventListener("input", e=>{
        d.items[+e.target.dataset.amt].amount = this.num(e.target.value); recompute();
      }));
      itemsBox.querySelectorAll("[data-type]").forEach(sel=>sel.addEventListener("change", e=>{
        d.items[+e.target.dataset.type].type = e.target.value; recompute();
      }));
      itemsBox.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", e=>{
        d.items.splice(+e.target.dataset.del,1); drawItems(); recompute();
      }));
    };

    const recompute = ()=>{
      const income = this.num(host.querySelector("[data-income]").value);
      const sum = t => d.items.filter(i=>i.type===t).reduce((a,b)=>a+this.num(b.amount),0);
      const needs = sum("need"), wants = sum("want"), saves = sum("save");
      const spent = needs + wants + saves;
      const remaining = income - spent;
      // unassigned leftover also counts toward saving potential
      const realSave = saves + Math.max(0, remaining);
      const pct = v => income>0 ? Math.round(v/income*100) : 0;
      const out = host.querySelector("[data-out]");

      const split = [
        { l:L("Needs","ज़रूरतें"), v:needs, c:TYPE.need.c, ideal:50 },
        { l:L("Wants","चाहतें"),  v:wants, c:TYPE.want.c, ideal:30 },
        { l:L("Savings","बचत"),   v:realSave, c:TYPE.save.c, ideal:20 }
      ];
      const bars = split.map(s=>`
        <div class="bar-row"><span>${UI.esc(UI.T(s.l))} <span class="muted">(${UI.T(L("ideal","आदर्श"))} ${s.ideal}%)</span></span>
          <span class="bar-track"><span class="bar-fill" style="width:${Math.min(100,pct(s.v))}%;background:${s.c}"></span></span>
          <span>${this.rupee(s.v)} · ${pct(s.v)}%</span></div>`).join("");

      // Insights
      const tips = [];
      if(remaining < 0) tips.push(`<span style="color:var(--danger)">⚠️ ${UI.T(L("You're overspending by","आप ज़्यादा खर्च कर रहे हैं"))} ${this.rupee(-remaining)}. ${UI.T(L("Trim wants first.","पहले चाहतें घटाएँ।"))}</span>`);
      if(pct(needs) > 55) tips.push(`${UI.T(L("Needs are high (over 55%). Look for cheaper essentials where possible.","ज़रूरतें ज़्यादा (55%+)। जहाँ हो सके सस्ते विकल्प देखें।"))}`);
      if(pct(wants) > 35) tips.push(`${UI.T(L("Wants are above 30% — an easy place to free up savings.","चाहतें 30% से ऊपर — बचत बढ़ाने की आसान जगह।"))}`);
      if(pct(realSave) >= 20) tips.push(`✅ ${UI.T(L("Great savings rate — you're paying yourself first.","बढ़िया बचत दर — आप पहले खुद को दे रहे हैं।"))}`);
      else if(remaining >= 0) tips.push(`${UI.T(L("Savings under 20%. Even a small automatic transfer on payday helps.","बचत 20% से कम। वेतन-दिन छोटा ऑटो-ट्रांसफ़र भी मदद करता है।"))}`);

      // simple health score
      const score = Math.max(0, Math.min(100,
        (remaining>=0?40:0) +
        Math.min(35, Math.round(pct(realSave)/20*35)) +
        (pct(needs)<=55?15:0) +
        (pct(wants)<=35?10:0)));

      out.innerHTML = `
        <div class="muted">${UI.T(L("Income left after this plan","इस योजना के बाद बचा"))}</div>
        <div class="tool__bignum" style="color:${remaining<0?'var(--danger)':'var(--green-900)'}">${this.rupee(remaining)}</div>
        <div class="muted" style="margin:.3rem 0 .6rem">${UI.T(L("Budget health","बजट सेहत"))}: <strong style="color:${remaining<0?'var(--danger)':'var(--green-700)'}">${score}/100</strong> · ${UI.T(L("Savings rate","बचत दर"))} ${pct(realSave)}%</div>
        <div style="margin:.4rem 0">${bars}</div>
        ${this.meaning(tips.map(t=>`<div style="margin:.15rem 0">${t}</div>`).join(""))}`;
      host._snapshot = { income, needs, wants, saves:realSave, spent, remaining, score };
    };

    host.querySelector("[data-income]").addEventListener("input", recompute);
    host.querySelector("[data-add]").addEventListener("click", ()=>{
      const name = prompt(UI.T(L("Name this line","इस लाइन का नाम")));
      if(name){ d.items.push({name, amount:0, type:"want"}); drawItems(); recompute(); }
    });
    drawItems(); recompute();

    this._wireActions(host, {
      type:"budget",
      getTitle:()=>UI.T(L("My Monthly Budget","मेरा मासिक बजट")),
      getData:()=>({ income:this.num(host.querySelector("[data-income]").value), items:d.items }),
      getRows:()=>[["Monthly income", this.rupee(host._snapshot.income)],
        ...d.items.map(it=>[`${it.name} (${it.type})`, this.rupee(it.amount)]),
        ["Total allocated", this.rupee(host._snapshot.spent)]],
      getSummary:()=>[["Needs", this.rupee(host._snapshot.needs)],["Wants", this.rupee(host._snapshot.wants)],
        ["Savings", this.rupee(host._snapshot.saves)],["Budget health", host._snapshot.score+"/100"]],
      getMeaning:()=>"A budget tells your money where to go before you spend it. Aim for roughly 50% needs, 30% wants and 20% savings, and pay savings first."
    });
  },

  /* =====================================================================
     2) SAVINGS & GOAL CALCULATOR  (two modes)
     ===================================================================== */
  _savings(host, initial){
    const d = initial?.data || { mode:"time", goal:10000, perWeek:500, weeks:20, rate:6 };
    if(d.rate==null) d.rate = 0;
    host._artefactId = initial?.id || null;
    host.innerHTML = `
      <h3>🎯 ${UI.T(L("Savings & Goal Calculator","बचत और लक्ष्य कैलकुलेटर"))}</h3>
      <div class="row" role="tablist" style="margin-bottom:.6rem">
        <button class="btn btn--sm" data-mode="time">${UI.T(L("How long will it take?","कितना समय लगेगा?"))}</button>
        <button class="btn btn--sm" data-mode="amount">${UI.T(L("How much per week?","हर हफ़्ते कितना?"))}</button>
      </div>
      <div class="tool__io">
        <div data-inputs></div>
        <div class="tool__out" data-out></div>
      </div>
      ${UI.artefactActions()}`;

    const inputs = host.querySelector("[data-inputs]");
    const rateField = ()=>`
      <div class="field"><label>${UI.T(L("Annual interest / return","सालाना ब्याज/रिटर्न"))}: <strong data-rl>${d.rate}%</strong>
        <span class="muted" style="font-size:.8rem">(${UI.T(L("e.g. RD/FD ~6%","जैसे RD/FD ~6%"))})</span></label>
        <input type="range" min="0" max="12" step="1" data-rate value="${d.rate}" style="width:100%"></div>`;

    const drawInputs = ()=>{
      host.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("btn--primary", b.dataset.mode===d.mode));
      if(d.mode==="time"){
        inputs.innerHTML = `
          <div class="field"><label>${UI.T(L("Goal amount","लक्ष्य राशि"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-goal value="${d.goal}"></div></div>
          <div class="field"><label>${UI.T(L("I can save each week","हर हफ़्ते बचा सकता/सकती हूँ"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-week value="${d.perWeek}"></div></div>
          ${rateField()}`;
      } else {
        inputs.innerHTML = `
          <div class="field"><label>${UI.T(L("Goal amount","लक्ष्य राशि"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-goal value="${d.goal}"></div></div>
          <div class="field"><label>${UI.T(L("Weeks until I want it","कितने हफ़्ते में चाहिए"))}</label>
            <input type="number" data-weeks value="${d.weeks}"></div>
          ${rateField()}`;
      }
      inputs.querySelectorAll("input").forEach(i=>i.addEventListener("input", recompute));
      recompute();
    };

    const milestones = (goal)=>{
      const parts = [25,50,75,100].map(p=>`<span class="muted" style="font-size:.82rem">${p}% = ${this.rupee(goal*p/100)}</span>`);
      return `<div class="row" style="gap:.6rem;margin:.4rem 0">${parts.join("")}</div>`;
    };

    const recompute = ()=>{
      const out = host.querySelector("[data-out]");
      d.goal = this.num(inputs.querySelector("[data-goal]").value);
      d.rate = this.num(inputs.querySelector("[data-rate]").value);
      const rl = inputs.querySelector("[data-rl]"); if(rl) rl.textContent = d.rate+"%";
      const r = d.rate/100/52;     // weekly rate

      if(d.mode==="time"){
        d.perWeek = this.num(inputs.querySelector("[data-week]").value);
        let weeks;
        if(d.perWeek<=0) weeks = Infinity;
        else if(r>0) weeks = Math.ceil(Math.log(1 + d.goal*r/d.perWeek)/Math.log(1+r));
        else weeks = Math.ceil(d.goal/d.perWeek);
        const months = isFinite(weeks) ? (weeks/4.345).toFixed(1) : "—";
        const contributed = isFinite(weeks) ? d.perWeek*weeks : 0;
        const interest = isFinite(weeks) ? Math.max(0, d.goal - contributed) : 0;
        host._snapshot = { goal:d.goal, perWeek:d.perWeek, weeks, rate:d.rate, interest };
        out.innerHTML = `
          <div class="muted">${UI.T(L("Time to reach your goal","लक्ष्य तक समय"))}</div>
          <div class="tool__bignum">${isFinite(weeks)?weeks:"∞"} ${UI.T(L("weeks","हफ़्ते"))}</div>
          <div class="muted">${UI.T(L("about","लगभग"))} ${months} ${UI.T(L("months","महीने"))}</div>
          ${milestones(d.goal)}
          ${this.meaning(isFinite(weeks)
            ? `${UI.T(L("Saving","बचत"))} ${this.rupee(d.perWeek)}/${UI.T(L("week reaches","हफ़्ता पहुँचाता है"))} ${this.rupee(d.goal)} ${UI.T(L("in","में"))} ${weeks} ${UI.T(L("weeks","हफ़्ते"))}.${d.rate>0?` ${UI.T(L("Interest does about","ब्याज करता है लगभग"))} ${this.rupee(interest)} ${UI.T(L("of the work for you.","का काम आपके लिए।"))}`:""} ${UI.T(L("Automating the transfer on payday makes it stick.","वेतन-दिन ऑटो-ट्रांसफ़र इसे टिकाता है।"))}`
            : UI.T(L("Enter a weekly amount above ₹0 to see your timeline.","₹0 से ऊपर साप्ताहिक राशि भरें।")))}`;
      } else {
        d.weeks = Math.max(1, this.num(inputs.querySelector("[data-weeks]").value));
        const perWeek = r>0 ? Math.ceil(d.goal*r/(Math.pow(1+r,d.weeks)-1)) : Math.ceil(d.goal/d.weeks);
        const perDay = Math.ceil(perWeek/7);
        const contributed = perWeek*d.weeks;
        const interest = Math.max(0, d.goal - contributed);
        host._snapshot = { goal:d.goal, perWeek, weeks:d.weeks, rate:d.rate, interest };
        out.innerHTML = `
          <div class="muted">${UI.T(L("Save each week","हर हफ़्ते बचाएँ"))}</div>
          <div class="tool__bignum">${this.rupee(perWeek)}</div>
          <div class="muted">${UI.T(L("about","लगभग"))} ${this.rupee(perDay)}/${UI.T(L("day","दिन"))}</div>
          ${milestones(d.goal)}
          ${this.meaning(`${UI.T(L("To reach","पाने के लिए"))} ${this.rupee(d.goal)} ${UI.T(L("in","में"))} ${d.weeks} ${UI.T(L("weeks, save","हफ़्ते, बचाएँ"))} ${this.rupee(perWeek)} ${UI.T(L("weekly","साप्ताहिक"))}.${d.rate>0?` ${UI.T(L("At","पर"))} ${d.rate}%, ${UI.T(L("interest contributes about","ब्याज देता है लगभग"))} ${this.rupee(interest)}.`:""} ${UI.T(L("That's about","यानी लगभग"))} ${this.rupee(perDay)}/${UI.T(L("day — a big goal made small.","दिन — बड़ा लक्ष्य छोटा।"))}`)}`;
      }
    };

    host.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click", ()=>{ d.mode=b.dataset.mode; drawInputs(); }));
    drawInputs();

    this._wireActions(host, {
      type:"savings",
      getTitle:()=>UI.T(L("My Savings Plan","मेरी बचत योजना")),
      getData:()=>({ ...d }),
      getRows:()=>[["Goal amount", this.rupee(host._snapshot.goal)],
        ["Save per week", this.rupee(host._snapshot.perWeek)],
        ["Weeks to reach", isFinite(host._snapshot.weeks)?host._snapshot.weeks:"—"],
        ["Assumed return", host._snapshot.rate+"%"],
        ["Interest earned", this.rupee(host._snapshot.interest||0)]],
      getMeaning:()=>"Pay yourself first: move the weekly amount to savings the moment income arrives. Keeping it in an interest-earning account lets compounding help."
    });
  },

  /* =====================================================================
     3) EMERGENCY FUND PLANNER
     ===================================================================== */
  _emergency(host, initial){
    const d = initial?.data || { monthly:4000, months:3, save:800, saved:0, stability:"stable" };
    if(d.saved==null) d.saved = 0;
    if(!d.stability) d.stability = "stable";
    host._artefactId = initial?.id || null;
    const STAB = {
      stable:  { l:L("Stable monthly salary","स्थिर मासिक वेतन"),     rec:3 },
      mixed:   { l:L("Mostly steady, some variation","ज़्यादातर स्थिर"), rec:4 },
      irregular:{ l:L("Irregular / gig / self-employed","अनियमित/गिग"),  rec:6 }
    };
    host.innerHTML = `
      <h3>🛟 ${UI.T(L("Emergency Fund Planner","आपातकालीन फंड योजना"))}</h3>
      <p class="muted">${UI.T(L("An emergency fund covers surprises like medical bills, repairs or lost income. How much you need depends on how steady your income is.","आपातकालीन फंड मेडिकल, मरम्मत या आय-हानि जैसे झटके संभालता है। कितना चाहिए यह आय की स्थिरता पर निर्भर करता है।"))}</p>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("Basic monthly expenses","बुनियादी मासिक खर्च"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-monthly value="${d.monthly}"></div></div>
          <div class="field"><label>${UI.T(L("How steady is your income?","आपकी आय कितनी स्थिर है?"))}</label>
            <select data-stab>${Object.keys(STAB).map(k=>`<option value="${k}" ${d.stability===k?"selected":""}>${UI.esc(UI.T(STAB[k].l))}</option>`).join("")}</select></div>
          <div class="field"><label>${UI.T(L("Months of cover","कितने महीने का कवर"))}: <strong data-mlabel>${d.months}</strong>
            <span class="muted" style="font-size:.8rem" data-rec></span></label>
            <input type="range" min="1" max="9" step="1" data-months value="${d.months}" style="width:100%"></div>
          <div class="field"><label>${UI.T(L("Already saved","पहले से बचत"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-saved value="${d.saved}"></div></div>
          <div class="field"><label>${UI.T(L("I can save each month","हर महीने बचा सकता/सकती हूँ"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-save value="${d.save}"></div></div>
        </div>
        <div class="tool__out" data-out></div>
      </div>
      ${UI.artefactActions()}`;

    const recompute = ()=>{
      d.monthly = this.num(host.querySelector("[data-monthly]").value);
      d.months  = this.num(host.querySelector("[data-months]").value);
      d.save    = this.num(host.querySelector("[data-save]").value);
      d.saved   = this.num(host.querySelector("[data-saved]").value);
      d.stability = host.querySelector("[data-stab]").value;
      host.querySelector("[data-mlabel]").textContent = d.months;
      const rec = STAB[d.stability].rec;
      host.querySelector("[data-rec]").textContent = `· ${UI.T(L("suggested","सुझाव"))} ${rec}`;
      const target = d.monthly*d.months;
      const shortfall = Math.max(0, target - d.saved);
      const frac = target>0 ? Math.min(1, d.saved/target) : 0;
      const monthsToReach = d.save>0 ? Math.ceil(shortfall/d.save) : (shortfall===0?0:Infinity);
      const coverNow = d.monthly>0 ? (d.saved/d.monthly) : 0;
      host._snapshot = { target, monthsToReach, shortfall, rec };
      host.querySelector("[data-out]").innerHTML = `
        <div class="muted">${UI.T(L("Your emergency-fund target","आपका आपातकालीन लक्ष्य"))}</div>
        <div class="tool__bignum">${this.rupee(target)}</div>
        <div class="muted" style="margin:.3rem 0">${UI.T(L("You have","आपके पास")) } ${this.rupee(d.saved)} — ${UI.T(L("about","लगभग"))} ${coverNow.toFixed(1)} ${UI.T(L("months of cover","महीने का कवर"))}</div>
        ${UI.progress(frac)}
        <div class="muted" style="margin:.5rem 0">${shortfall>0?`${UI.T(L("Still to save","अभी बचाना")) }: <strong>${this.rupee(shortfall)}</strong> · ${UI.T(L("Reached in","पहुँच"))} ${isFinite(monthsToReach)?monthsToReach:"∞"} ${UI.T(L("months","महीने"))}`:`✅ ${UI.T(L("Target reached — well done!","लक्ष्य पूरा — शाबाश!"))}`}</div>
        ${this.meaning(`${d.months<rec?`${UI.T(L("Given your income type, consider aiming for","आपकी आय के अनुसार लक्ष्य रखें"))} ${rec} ${UI.T(L("months.","महीने।"))} `:""}${UI.T(L("Keep this money in a separate, easy-to-access account (savings or a liquid fund) and only use it for genuine emergencies.","इस पैसे को अलग, आसानी से उपलब्ध खाते में रखें और सिर्फ़ असली आपात में इस्तेमाल करें।"))}`)}`;
    };
    host.querySelectorAll("input,select").forEach(i=>i.addEventListener("input", recompute));
    host.querySelector("[data-stab]").addEventListener("change", recompute);
    recompute();

    this._wireActions(host, {
      type:"emergency",
      getTitle:()=>UI.T(L("My Emergency Fund Plan","मेरी आपातकालीन योजना")),
      getData:()=>({ ...d }),
      getRows:()=>[["Monthly expenses", this.rupee(d.monthly)],
        ["Months of cover", d.months],
        ["Already saved", this.rupee(d.saved)],
        ["Monthly saving", this.rupee(d.save)]],
      getSummary:()=>[["Target fund", this.rupee(host._snapshot.target)],
        ["Still to save", this.rupee(host._snapshot.shortfall)],
        ["Months to reach", isFinite(host._snapshot.monthsToReach)?host._snapshot.monthsToReach:"—"]],
      getMeaning:()=>"Keep your emergency fund separate from everyday spending and only touch it for genuine emergencies."
    });
  },

  /* =====================================================================
     4) VAMPIRE EXPENSE CALCULATOR
     ===================================================================== */
  _vampire(host, initial){
    const d = initial?.data || { amount:40, per:"day", label:I18N.lang==="hi"?"रोज़ का नाश्ता":"Daily snack", years:10 };
    if(d.years==null) d.years = 10;
    host._artefactId = initial?.id || null;
    host.innerHTML = `
      <h3>🧛 ${UI.T(L("Vampire Expense Calculator","वैम्पायर खर्च कैलकुलेटर"))}</h3>
      <p class="muted">${UI.T(L("Small, repeated spends quietly drain your money. See the yearly cost — and what it could become if you invested it instead.","छोटे, बार-बार के खर्च चुपचाप पैसा सोखते हैं। सालाना कीमत और निवेश करने पर क्या बन सकता है, देखें।"))}</p>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("What is it?","यह क्या है?"))}</label>
            <input type="text" data-label value="${UI.esc(d.label)}"></div>
          <div class="field"><label>${UI.T(L("Amount each time","हर बार राशि"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-amt value="${d.amount}"></div></div>
          <div class="field"><label>${UI.T(L("How often?","कितनी बार?"))}</label>
            <select data-per>
              <option value="day" ${d.per==="day"?"selected":""}>${UI.T(L("Every day","हर दिन"))}</option>
              <option value="week" ${d.per==="week"?"selected":""}>${UI.T(L("Every week","हर हफ़्ते"))}</option>
              <option value="month" ${d.per==="month"?"selected":""}>${UI.T(L("Every month","हर महीने"))}</option>
            </select></div>
          <div class="field"><label>${UI.T(L("If invested instead, for","अगर निवेश करें, इतने सालों के लिए"))}: <strong data-yl>${d.years}</strong> ${UI.T(L("years","साल"))} ${UI.T(L("(at ~10%/yr)","(~10%/साल)"))}</label>
            <input type="range" min="1" max="30" step="1" data-years value="${d.years}" style="width:100%"></div>
        </div>
        <div class="tool__out" data-out></div>
      </div>
      ${UI.artefactActions()}`;
    const recompute = ()=>{
      d.amount = this.num(host.querySelector("[data-amt]").value);
      d.per = host.querySelector("[data-per]").value;
      d.label = host.querySelector("[data-label]").value;
      d.years = this.num(host.querySelector("[data-years]").value);
      host.querySelector("[data-yl]").textContent = d.years;
      const perYear = d.per==="day" ? d.amount*365 : d.per==="week" ? d.amount*52 : d.amount*12;
      const perMonth = perYear/12;
      // future value if the yearly amount were invested annually at 10%
      const r = 0.10;
      const fv = r>0 ? perYear*((Math.pow(1+r,d.years)-1)/r) : perYear*d.years;
      const totalSpent = perYear*d.years;
      host._snapshot = { perMonth, perYear, fv, totalSpent, years:d.years };
      host.querySelector("[data-out]").innerHTML = `
        <div class="muted">${UI.T(L("That habit costs you","यह आदत आपको पड़ती है"))}</div>
        <div class="tool__bignum">${this.rupee(perYear)} / ${UI.T(L("year","साल"))}</div>
        <div class="muted">${this.rupee(perMonth)} / ${UI.T(L("month","महीना"))}</div>
        <div style="margin:.7rem 0">
          <div class="bar-row"><span>${UI.T(L("Spent over","कुल खर्च"))} ${d.years} ${UI.T(L("yrs","साल"))}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.round(totalSpent/Math.max(fv,totalSpent)*100)}%;background:var(--danger)"></span></span><span>${this.rupee(totalSpent)}</span></div>
          <div class="bar-row"><span>${UI.T(L("If invested","अगर निवेश"))}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.round(fv/Math.max(fv,totalSpent)*100)}%;background:var(--green-600)"></span></span><span>${this.rupee(fv)}</span></div>
        </div>
        ${this.meaning(`${UI.esc(d.label||UI.T(L("This spend","यह खर्च")))} ${UI.T(L("adds up to","बनता है"))} ${this.rupee(perYear)} ${UI.T(L("a year. Over","साल में।"))} ${d.years} ${UI.T(L("years that's","साल में यह है"))} ${this.rupee(totalSpent)} ${UI.T(L("spent — or about","खर्च — या लगभग"))} ${this.rupee(fv)} ${UI.T(L("if invested. You don't have to quit — even halving it builds real wealth.","अगर निवेश करें। छोड़ना ज़रूरी नहीं — आधा करके भी संपत्ति बनती है।"))}`)}`;
    };
    host.querySelectorAll("input,select").forEach(i=>i.addEventListener("input", recompute));
    recompute();

    this._wireActions(host, {
      type:"vampire",
      getTitle:()=>UI.T(L("Vampire Expense","वैम्पायर खर्च")),
      getData:()=>({ ...d }),
      getRows:()=>[["Expense", d.label],["Amount", this.rupee(d.amount)],["Frequency", d.per]],
      getSummary:()=>[["Cost per month", this.rupee(host._snapshot.perMonth)],["Cost per year", this.rupee(host._snapshot.perYear)],
        [`Invested ${host._snapshot.years} yrs (~10%)`, this.rupee(host._snapshot.fv)]]
    });
  },

  /* =====================================================================
     5) INFLATION & PURCHASING-POWER VISUALISER
     ===================================================================== */
  _inflation(host){
    const d = { amount:1000, rate:6, years:10 };
    host.innerHTML = `
      <h3>📉 ${UI.T(L("Inflation Visualiser","महँगाई विज़ुअलाइज़र"))}</h3>
      <p class="muted">${UI.T(L("As prices rise, the same money buys less. See how purchasing power falls.","कीमतें बढ़ने पर वही पैसा कम खरीदता है। देखें ताक़त कैसे घटती है।"))}</p>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("Amount of money today","आज की राशि"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-amt value="${d.amount}"></div></div>
          <div class="field"><label>${UI.T(L("Inflation rate","महँगाई दर"))}: <strong data-rl>${d.rate}%</strong></label>
            <input type="range" min="2" max="12" step="1" data-rate value="${d.rate}" style="width:100%"></div>
          <div class="field"><label>${UI.T(L("Years from now","कितने साल बाद"))}: <strong data-yl>${d.years}</strong></label>
            <input type="range" min="1" max="30" step="1" data-years value="${d.years}" style="width:100%"></div>
        </div>
        <div class="tool__out" data-out></div>
      </div>`;
    const recompute = ()=>{
      d.amount=this.num(host.querySelector("[data-amt]").value);
      d.rate=this.num(host.querySelector("[data-rate]").value);
      d.years=this.num(host.querySelector("[data-years]").value);
      host.querySelector("[data-rl]").textContent=d.rate+"%";
      host.querySelector("[data-yl]").textContent=d.years;
      const power = d.amount / Math.pow(1+d.rate/100, d.years);
      const futureCost = d.amount * Math.pow(1+d.rate/100, d.years);
      const lostPct = Math.round((1-power/d.amount)*100);
      host.querySelector("[data-out]").innerHTML = `
        <div class="muted">${UI.T(L("In","अगले"))} ${d.years} ${UI.T(L("years,","साल में,"))} ${this.rupee(d.amount)} ${UI.T(L("will buy only what","केवल इतना खरीदेगा जितना आज"))}</div>
        <div class="tool__bignum">${this.rupee(power)}</div>
        <div class="muted">${UI.T(L("buys today — a","की ताक़त — यानी"))} ${lostPct}% ${UI.T(L("loss of purchasing power.","ताक़त की कमी।"))}</div>
        <div class="box box--idea" style="margin:.7rem 0">
          <div>🛒 ${UI.T(L("Something costing","आज जो चीज़ है"))} ${this.rupee(d.amount)} ${UI.T(L("today would cost about","कल लगभग होगी"))} <strong>${this.rupee(futureCost)}</strong> ${UI.T(L("in","में"))} ${d.years} ${UI.T(L("years.","साल।"))}</div>
          <div style="margin-top:.3rem">📈 ${UI.T(L("Just to keep up, your money must grow at least","बस बराबरी के लिए, पैसा कम से कम बढ़े"))} <strong>${d.rate}%/${UI.T(L("year.","साल।"))}</strong></div>
        </div>
        ${this.meaning(`${UI.T(L("Cash left idle slowly loses value. A savings account paying less than","बेकार पड़ा पैसा धीरे-धीरे मूल्य खोता है। महँगाई से कम ब्याज वाला खाता"))} ${d.rate}% ${UI.T(L("still loses ground to inflation, so long-term goals usually need careful investing that aims to beat it.","भी पीछे रहता है, इसलिए दीर्घकालिक लक्ष्यों के लिए महँगाई को मात देने वाला निवेश चाहिए।"))}`)}`;
    };
    host.querySelectorAll("input").forEach(i=>i.addEventListener("input", recompute));
    recompute();
  },

  /* =====================================================================
     6) DEBT-COST VISUALISER  (principal vs interest)
     ===================================================================== */
  _debt(host){
    const d = { amount:20000, rate:18, years:2 };
    host.innerHTML = `
      <h3>💳 ${UI.T(L("Debt-Cost Visualiser","कर्ज़-लागत विज़ुअलाइज़र"))}</h3>
      <p class="muted">${UI.T(L("Borrowing costs more than the sticker price. See total repayment vs what you borrowed.","उधार असल कीमत से ज़्यादा पड़ता है। कुल चुकौती बनाम उधार देखें।"))}</p>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("Amount borrowed","उधार राशि"))}</label>
            <div class="input-prefix"><span>₹</span><input type="number" data-amt value="${d.amount}"></div></div>
          <div class="field"><label>${UI.T(L("Interest rate per year","सालाना ब्याज दर"))}: <strong data-rl>${d.rate}%</strong></label>
            <input type="range" min="2" max="48" step="1" data-rate value="${d.rate}" style="width:100%"></div>
          <div class="field"><label>${UI.T(L("Repayment time","चुकौती समय"))}: <strong data-yl>${d.years}</strong> ${UI.T(L("years","साल"))}</label>
            <input type="range" min="1" max="7" step="1" data-years value="${d.years}" style="width:100%"></div>
        </div>
        <div class="tool__out" data-out></div>
      </div>`;
    const recompute = ()=>{
      d.amount=this.num(host.querySelector("[data-amt]").value);
      d.rate=this.num(host.querySelector("[data-rate]").value);
      d.years=this.num(host.querySelector("[data-years]").value);
      host.querySelector("[data-rl]").textContent=d.rate+"%";
      host.querySelector("[data-yl]").textContent=d.years;
      // EMI (reducing-balance) for realism
      const r = d.rate/100/12, n = d.years*12;
      const emi = r>0 ? (d.amount*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1) : d.amount/n;
      const total = emi*n, interest = total-d.amount;
      const pPct = Math.round(d.amount/total*100), iPct = 100-pPct;
      // Opportunity cost: investing the same EMI at ~10%/yr for the same months
      const rm = 0.10/12;
      const investedEMI = emi*((Math.pow(1+rm,n)-1)/rm);
      const intPct = Math.round(interest/d.amount*100);
      host.querySelector("[data-out]").innerHTML = `
        <div class="muted">${UI.T(L("Total you repay","कुल चुकौती"))}</div>
        <div class="tool__bignum">${this.rupee(total)}</div>
        <div class="muted">${UI.T(L("Monthly EMI","मासिक EMI"))}: ${this.rupee(emi)} · ${UI.T(L("Interest is","ब्याज है"))} ${intPct}% ${UI.T(L("of what you borrowed","उधार का"))}</div>
        <div style="margin:.8rem 0">
          <div class="bar-row"><span>${UI.T(L("Borrowed","उधार"))}</span><span class="bar-track"><span class="bar-fill" style="width:${pPct}%;background:var(--green-600)"></span></span><span>${this.rupee(d.amount)}</span></div>
          <div class="bar-row"><span>${UI.T(L("Interest","ब्याज"))}</span><span class="bar-track"><span class="bar-fill" style="width:${iPct}%;background:var(--danger)"></span></span><span>${this.rupee(interest)}</span></div>
        </div>
        <div class="box box--warning" style="margin:.6rem 0">
          💡 ${UI.T(L("Opportunity cost: investing that same EMI for","अवसर लागत: वही EMI निवेश करने पर"))} ${d.years} ${UI.T(L("years at ~10% could grow to about","साल ~10% पर बनती लगभग"))} <strong>${this.rupee(investedEMI)}</strong>.
        </div>
        ${this.meaning(`${UI.T(L("You borrow","आप उधार लेते हैं"))} ${this.rupee(d.amount)} ${UI.T(L("but repay","पर चुकाते हैं"))} ${this.rupee(total)} — ${UI.T(L("the extra","अतिरिक्त"))} ${this.rupee(interest)} ${UI.T(L("is interest. Higher rates and longer terms make borrowing far more expensive — and paying a bit extra each month, or borrowing less, saves a lot.","ब्याज है। ज़्यादा दर और लंबा समय उधार को बहुत महँगा बनाता है — हर महीने थोड़ा ज़्यादा चुकाना या कम उधार लेना बहुत बचाता है।"))}`)}`;
    };
    host.querySelectorAll("input").forEach(i=>i.addEventListener("input", recompute));
    recompute();
  },

  /* =====================================================================
     7) GOAL TRACKER (extra)
     ===================================================================== */
  _goal(host, initial){
    const d = initial?.data || { name:I18N.lang==="hi"?"नया फ़ोन":"New phone", target:15000, saved:4000, perMonth:2000 };
    if(d.perMonth==null) d.perMonth = 2000;
    host._artefactId = initial?.id || null;
    host.innerHTML = `
      <h3>📈 ${UI.T(L("Goal Tracker","लक्ष्य ट्रैकर"))}</h3>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("Goal name","लक्ष्य का नाम"))}</label><input type="text" data-name value="${UI.esc(d.name)}"></div>
          <div class="field"><label>${UI.T(L("Target amount","लक्ष्य राशि"))}</label><div class="input-prefix"><span>₹</span><input type="number" data-target value="${d.target}"></div></div>
          <div class="field"><label>${UI.T(L("Saved so far","अब तक बचत"))}</label><div class="input-prefix"><span>₹</span><input type="number" data-saved value="${d.saved}"></div></div>
          <div class="field"><label>${UI.T(L("I'll add each month","हर महीने जोड़ूँगा/जोड़ूँगी"))}</label><div class="input-prefix"><span>₹</span><input type="number" data-perm value="${d.perMonth}"></div></div>
        </div>
        <div class="tool__out" data-out></div>
      </div>
      ${UI.artefactActions()}`;
    const recompute = ()=>{
      d.name=host.querySelector("[data-name]").value;
      d.target=this.num(host.querySelector("[data-target]").value);
      d.saved=this.num(host.querySelector("[data-saved]").value);
      d.perMonth=this.num(host.querySelector("[data-perm]").value);
      const frac = d.target>0 ? d.saved/d.target : 0;
      const left = Math.max(0, d.target-d.saved);
      const months = d.perMonth>0 ? Math.ceil(left/d.perMonth) : Infinity;
      let eta = "—";
      if(left===0) eta = UI.T(L("done","पूरा"));
      else if(isFinite(months)){ const dt = new Date(); dt.setMonth(dt.getMonth()+months); eta = dt.toLocaleDateString(undefined,{month:"short",year:"numeric"}); }
      host._snapshot = { months, eta };
      host.querySelector("[data-out]").innerHTML = `
        <div class="muted">${UI.esc(d.name)}</div>
        <div class="tool__bignum">${Math.round(frac*100)}%</div>
        ${UI.progress(frac)}
        <div class="muted" style="margin-top:.5rem">${this.rupee(d.saved)} ${UI.T(L("of","में से"))} ${this.rupee(d.target)} — ${this.rupee(left)} ${UI.T(L("to go","बाकी"))}</div>
        ${left>0?`<div class="muted" style="margin-top:.3rem">${UI.T(L("At","पर"))} ${this.rupee(d.perMonth)}/${UI.T(L("month, done in","महीना, पूरा"))} <strong>${isFinite(months)?months:"∞"}</strong> ${UI.T(L("months","महीने"))} ${isFinite(months)?`(~${eta})`:""}</div>`:""}
        ${this.meaning(frac>=1 ? UI.T(L("Goal reached — well done! Set your next one.","लक्ष्य पूरा — शाबाश! अगला तय करें।")) : (isFinite(months)?`${UI.T(L("Keep adding","जोड़ते रहें"))} ${this.rupee(d.perMonth)} ${UI.T(L("a month and you'll get there around","महीना और आप पहुँचेंगे लगभग"))} ${eta}. ${UI.T(L("Automate it so it happens without thinking.","इसे ऑटो करें ताकि बिना सोचे हो जाए।"))}`:UI.T(L("Add a monthly amount above ₹0 to see your finish date.","₹0 से ऊपर मासिक राशि भरें।"))))}`;
    };
    host.querySelectorAll("input").forEach(i=>i.addEventListener("input", recompute));
    recompute();
    this._wireActions(host, {
      type:"goal",
      getTitle:()=>`${UI.T(L("Goal","लक्ष्य"))}: ${d.name}`,
      getData:()=>({ ...d }),
      getRows:()=>[["Goal", d.name],["Target", this.rupee(d.target)],["Saved", this.rupee(d.saved)],["Monthly add", this.rupee(d.perMonth)]],
      getSummary:()=>[["Progress", Math.round((d.target>0?d.saved/d.target:0)*100)+"%"],
        ["Months to finish", isFinite(host._snapshot.months)?host._snapshot.months:"—"]]
    });
  },

  /* =====================================================================
     8) INCOME PLANNER (Spend·Save·Share)  (extra)
     ===================================================================== */
  _income(host, initial){
    const d = initial?.data || { income:1000, spend:60, save:30, share:10 };
    host._artefactId = initial?.id || null;
    host.innerHTML = `
      <h3>🧮 ${UI.T(L("Income Planner","आय योजनाकार"))}</h3>
      <p class="muted">${UI.T(L("Give every rupee a job. Split income into Spend, Save and Share.","हर रुपये को काम दें। आय को खर्च, बचत और दान में बाँटें।"))}</p>
      <div class="tool__io">
        <div>
          <div class="field"><label>${UI.T(L("Income to plan","योजना के लिए आय"))}</label><div class="input-prefix"><span>₹</span><input type="number" data-income value="${d.income}"></div></div>
          <div class="field"><label>${UI.T(L("Spend","खर्च"))} <strong data-sl>${d.spend}%</strong></label><input type="range" min="0" max="100" data-spend value="${d.spend}" style="width:100%"></div>
          <div class="field"><label>${UI.T(L("Save","बचत"))} <strong data-vl>${d.save}%</strong></label><input type="range" min="0" max="100" data-save value="${d.save}" style="width:100%"></div>
          <div class="field"><label>${UI.T(L("Share","दान"))} <strong data-hl>${d.share}%</strong></label><input type="range" min="0" max="100" data-share value="${d.share}" style="width:100%"></div>
          <button class="btn btn--subtle btn--sm" data-balance>⚖️ ${UI.T(L("Balance to 100%","100% तक संतुलित करें"))}</button>
        </div>
        <div class="tool__out" data-out></div>
      </div>
      ${UI.artefactActions()}`;
    const recompute = ()=>{
      d.income=this.num(host.querySelector("[data-income]").value);
      d.spend=this.num(host.querySelector("[data-spend]").value);
      d.save=this.num(host.querySelector("[data-save]").value);
      d.share=this.num(host.querySelector("[data-share]").value);
      host.querySelector("[data-sl]").textContent=d.spend+"%";
      host.querySelector("[data-vl]").textContent=d.save+"%";
      host.querySelector("[data-hl]").textContent=d.share+"%";
      const total = d.spend+d.save+d.share;
      const warn = total!==100 ? `<div style="color:var(--danger);font-weight:600">${UI.T(L("Percentages add to","प्रतिशत जोड़"))} ${total}% — ${UI.T(L("use ‘Balance to 100%’.","‘100% तक संतुलित’ दबाएँ।"))}</div>` : "";
      const advice = d.save>=20
        ? `✅ ${UI.T(L("A 20%+ saving share is a strong, healthy habit.","20%+ बचत मज़बूत आदत है।"))}`
        : `${UI.T(L("Try to lift Save toward 20% — shift it from Spend first.","बचत को 20% की ओर बढ़ाएँ — पहले खर्च से घटाएँ।"))}`;
      host.querySelector("[data-out]").innerHTML = `
        <div class="bar-row"><span>${UI.T(L("Spend","खर्च"))}</span><span class="bar-track"><span class="bar-fill" style="width:${d.spend}%;background:var(--amber-500)"></span></span><span>${this.rupee(d.income*d.spend/100)}</span></div>
        <div class="bar-row"><span>${UI.T(L("Save","बचत"))}</span><span class="bar-track"><span class="bar-fill" style="width:${d.save}%;background:var(--green-600)"></span></span><span>${this.rupee(d.income*d.save/100)}</span></div>
        <div class="bar-row"><span>${UI.T(L("Share","दान"))}</span><span class="bar-track"><span class="bar-fill" style="width:${d.share}%;background:var(--st-proficient)"></span></span><span>${this.rupee(d.income*d.share/100)}</span></div>
        ${warn}
        ${this.meaning(`${advice} ${UI.T(L("Deciding these splits in advance — before you spend — is what 'paying yourself first' looks like in practice.","खर्च से पहले यह बँटवारा तय करना ही 'पहले खुद को देना' है।"))}`)}`;
    };
    host.querySelector("[data-balance]").addEventListener("click", ()=>{
      const total = d.spend+d.save+d.share;
      if(total>0){ d.spend=Math.round(d.spend/total*100); d.save=Math.round(d.save/total*100); d.share=100-d.spend-d.save; }
      else { d.spend=60; d.save=30; d.share=10; }
      host.querySelector("[data-spend]").value=d.spend;
      host.querySelector("[data-save]").value=d.save;
      host.querySelector("[data-share]").value=d.share;
      recompute();
    });
    host.querySelectorAll("input").forEach(i=>i.addEventListener("input", recompute));
    recompute();
    this._wireActions(host, {
      type:"income",
      getTitle:()=>UI.T(L("My Income Plan","मेरी आय योजना")),
      getData:()=>({ ...d }),
      getRows:()=>[["Income", this.rupee(d.income)],["Spend", d.spend+"%"],["Save", d.save+"%"],["Share", d.share+"%"]]
    });
  },

  /* =====================================================================
     9) SCAM-SPOTTER CHECKLIST  (extra)
     ===================================================================== */
  _scam(host){
    // `crit` flags are near-certain scam signs and weigh much more.
    const flags = [
      { f:L("It asks for your OTP, PIN or password","यह आपका OTP, PIN या पासवर्ड माँगता है"), crit:true },
      { f:L("It asks for an upfront fee to release a prize/job/refund","इनाम/नौकरी/रिफंड के लिए पहले फ़ीस माँगता है"), crit:true },
      { f:L("It asks you to install a screen-share/remote app","स्क्रीन-शेयर/रिमोट ऐप इंस्टॉल करने को कहता है"), crit:true },
      { f:L("It creates urgency or fear ('act in 10 minutes!')","जल्दबाज़ी या डर बनाता है ('10 मिनट में!')"), crit:false },
      { f:L("It promises guaranteed or unusually high returns","गारंटीड या असामान्य ऊँचा रिटर्न देता है"), crit:false },
      { f:L("The link or number looks odd or shortened","लिंक/नंबर अजीब या छोटा किया हुआ है"), crit:false },
      { f:L("The message has spelling/grammar mistakes","संदेश में वर्तनी/व्याकरण की गलतियाँ हैं"), crit:false },
      { f:L("You did not expect this contact","आपने इस संपर्क की उम्मीद नहीं की थी"), crit:false }
    ];
    host.innerHTML = `
      <h3>🕵️ ${UI.T(L("Scam-Spotter Checklist","ठगी-पहचान चेकलिस्ट"))}</h3>
      <p class="muted">${UI.T(L("Tick anything that matches the offer or message you received. ⚠️ marks a near-certain scam sign on its own.","जो भी लागू हो टिक करें। ⚠️ अकेले ही लगभग पक्की ठगी का संकेत है।"))}</p>
      <div data-flags>${flags.map((x,i)=>`
        <label class="quiz__opt"><input type="checkbox" data-f="${i}" data-crit="${x.crit?1:0}"><span>${x.crit?"⚠️ ":""}${UI.esc(UI.T(x.f))}</span></label>`).join("")}</div>
      <div class="tool__out" data-out style="margin-top:1rem"></div>`;
    const recompute = ()=>{
      const checked = [...host.querySelectorAll("[data-f]:checked")];
      const n = checked.length;
      const crit = checked.filter(c=>c.dataset.crit==="1").length;
      let verdict, color, plan;
      if(n===0){ verdict=UI.T(L("No red flags ticked yet.","अभी कोई खतरा नहीं।")); color="var(--muted)"; plan=""; }
      else if(crit>0){ verdict=UI.T(L("Almost certainly a SCAM — stop immediately.","लगभग निश्चित ठगी — तुरंत रुकें।")); color="var(--danger)"; }
      else if(n<=1){ verdict=UI.T(L("Be cautious — verify through official channels first.","सावधान — पहले आधिकारिक माध्यम से जाँचें।")); color="var(--st-familiar)"; }
      else if(n<=3){ verdict=UI.T(L("High risk — very likely a scam. Don't pay or share details.","ज़्यादा जोखिम — संभवतः ठगी। पैसा/जानकारी न दें।")); color="var(--st-attempted)"; }
      else { verdict=UI.T(L("Almost certainly a scam. Stop and report it.","लगभग निश्चित ठगी। रुकें और रिपोर्ट करें।")); color="var(--danger)"; }
      const risky = crit>0 || n>=2;
      plan = risky ? `<div class="box box--warning" style="margin-top:.7rem"><div class="box__title">${UI.T(L("What to do now","अब क्या करें"))}</div><ul>
          <li>${UI.T(L("Do not pay, click, or share any code/details.","भुगतान, क्लिक या कोई कोड/जानकारी साझा न करें।"))}</li>
          <li>${UI.T(L("Verify using an official number you find yourself — not one they gave you.","आधिकारिक नंबर खुद ढूँढकर जाँचें — उनका दिया नहीं।"))}</li>
          <li>${UI.T(L("If money was sent, report to 1930 (cyber-crime helpline) fast.","अगर पैसा गया, तुरंत 1930 पर रिपोर्ट करें।"))}</li>
        </ul></div>` : "";
      host.querySelector("[data-out]").innerHTML = `
        <div class="muted">${UI.T(L("Red flags ticked","चिह्नित खतरे"))} ${crit>0?`· ⚠️ ${crit} ${UI.T(L("critical","गंभीर"))}`:""}</div>
        <div class="tool__bignum" style="color:${color}">${n} / ${flags.length}</div>
        ${this.meaning(`<span style="color:${color};font-weight:700">${UI.esc(verdict)}</span> ${UI.T(L("Remember: a genuine bank or company never asks for your OTP/PIN, a fee for a prize, or remote access to your phone.","याद रखें: असली बैंक/कंपनी कभी OTP/PIN, इनाम के लिए फ़ीस, या फ़ोन का रिमोट एक्सेस नहीं माँगती।"))}`)}
        ${plan}`;
    };
    host.querySelectorAll("[data-f]").forEach(c=>c.addEventListener("change", recompute));
    recompute();
  }
};
