/* =========================================================================
   game.js — Games & Challenges
     1) budgetSim      : RANDOM monthly income each play; you allocate it, then
                         the month is played out with random events. Your plan is
                         GRADED (A+…F) on realism (needs not set unrealistically
                         low) and effectiveness (savings, no overspend, balance).
     2) scenarios      : random pick from a 100+ scenario bank (data/scenarios.js),
                         choices shuffled, with a running score. Reshuffle anytime.
     3) yearOfMoney    : a longer 12-month life simulation — each month brings a
                         random money dilemma; build the highest net worth.
     4) scamInbox      : endless scam-vs-safe triage; build your streak.
     5) investorDecade : a 10-year investing simulation showing risk & compounding.
   ========================================================================= */

const Game = {

  /* ----------------------------- small utils ----------------------------- */
  _rint(min,max){ return Math.floor(Math.random()*(max-min+1))+min; },
  _shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; },
  _letter(s){ return s>=90?"A+":s>=80?"A":s>=70?"B":s>=60?"C":s>=50?"D":"F"; },
  _gradeColor(s){ return s>=80?"var(--st-mastered)":s>=60?"var(--st-familiar)":"var(--danger)"; },

  /* ===================== 1) Budget Challenge (graded) ===================== */
  EVENTS: [
    { text:L("📱 Your phone screen cracked — repair costs ₹1,500.","📱 फ़ोन स्क्रीन टूटी — मरम्मत ₹1,500।"), expense:1500 },
    { text:L("💪 You picked up an extra work shift — you earn ₹1,000 more.","💪 आपने अतिरिक्त शिफ्ट की — ₹1,000 ज़्यादा कमाए।"), income:1000 },
    { text:L("🎁 A friend's birthday — a small gift costs ₹400.","🎁 दोस्त का जन्मदिन — छोटा उपहार ₹400।"), expense:400 },
    { text:L("🚌 Bus fares rose this month — transport costs ₹300 more.","🚌 बस किराया बढ़ा — आना-जाना ₹300 ज़्यादा।"), expense:300 },
    { text:L("📶 You switched to a cheaper data plan — you save ₹200.","📶 सस्ता डेटा प्लान लिया — ₹200 बचे।"), income:200 },
    { text:L("🩺 A minor illness meant ₹800 in medicine.","🩺 मामूली बीमारी — ₹800 की दवा।"), expense:800 },
    { text:L("😌 A quiet month — nothing unexpected happened.","😌 शांत महीना — कुछ अप्रत्याशित नहीं हुआ।"), income:0 },
    { text:L("🎉 A festival bonus landed — ₹1,500 extra.","🎉 त्योहार बोनस — ₹1,500 अतिरिक्त।"), income:1500 },
    { text:L("🔧 A sudden home repair cost ₹1,200.","🔧 अचानक घर मरम्मत — ₹1,200।"), expense:1200 }
  ],

  budgetSim(host){
    const INCOME = this._rint(10,24) * 1000;   // random each play
    const cats = [
      { key:"rent",  label:L("🏠 Rent / home","🏠 किराया/घर"),         need:true,  min:Math.max(2500, Math.round(0.22*INCOME)),  def:Math.round(0.25*INCOME) },
      { key:"food",  label:L("🍲 Food","🍲 खाना"),                      need:true,  min:Math.max(1800, Math.round(0.14*INCOME)),  def:Math.round(0.16*INCOME) },
      { key:"trans", label:L("🚌 Transport","🚌 आना-जाना"),             need:true,  min:Math.max(500,  Math.round(0.05*INCOME)),  def:Math.round(0.06*INCOME) },
      { key:"phone", label:L("📱 Phone / data","📱 फ़ोन/डेटा"),         need:true,  min:Math.max(199,  Math.round(0.015*INCOME)), def:Math.round(0.025*INCOME) },
      { key:"health",label:L("💊 Health / essentials","💊 स्वास्थ्य"),   need:true,  min:Math.max(300,  Math.round(0.03*INCOME)),  def:Math.round(0.035*INCOME) },
      { key:"fun",   label:L("🎬 Entertainment","🎬 मनोरंजन"),          need:false, def:Math.round(0.12*INCOME) },
      { key:"save",  label:L("🐖 Savings","🐖 बचत"),                    need:false, def:Math.round(0.18*INCOME) }
    ];
    const state = {}; cats.forEach(c=>state[c.key]=c.def);

    host.innerHTML = `
      <div class="card">
        <h3>🎮 ${UI.T(L("Random Budget Challenge","रैंडम बजट चुनौती"))}</h3>
        <p>${UI.T(L("This month you earn","इस महीने आप कमाते हैं"))} <strong style="font-size:1.15rem;color:var(--green-900)">${Tools.rupee(INCOME)}</strong>.
          ${UI.T(L("Split it realistically across the categories, then play the month. Your plan gets a grade for how realistic and effective it is.","इसे श्रेणियों में वास्तविक रूप से बाँटें, फिर महीना खेलें। आपकी योजना को वास्तविकता व प्रभाव पर ग्रेड मिलेगा।"))}</p>
        <div data-sliders></div>
        <div class="between" style="margin:.6rem 0">
          <strong>${UI.T(L("Allocated","आवंटित"))}: <span data-alloc></span> / ${Tools.rupee(INCOME)}</strong>
          <strong data-left></strong>
        </div>
        <button class="btn btn--accent btn--lg" data-play>▶️ ${UI.T(L("Play & grade the month","महीना खेलें और ग्रेड पाएँ"))}</button>
        <div data-result style="margin-top:1rem"></div>
      </div>`;

    const sliders = host.querySelector("[data-sliders]");
    sliders.innerHTML = cats.map(c=>`
      <div class="field">
        <label>${UI.esc(UI.T(c.label))}${c.need?` <span class="muted" style="font-size:.8rem">(${UI.T(L("realistic ≥","वास्तविक ≥"))} ${Tools.rupee(c.min)})</span>`:""}: <strong data-l="${c.key}">${Tools.rupee(c.def)}</strong></label>
        <input type="range" min="0" max="${INCOME}" step="100" data-c="${c.key}" value="${c.def}" style="width:100%"></div>`).join("");

    const refresh = ()=>{
      let alloc=0; cats.forEach(c=>{ alloc+=state[c.key]; host.querySelector(`[data-l="${c.key}"]`).textContent=Tools.rupee(state[c.key]); });
      host.querySelector("[data-alloc]").textContent = Tools.rupee(alloc);
      const left = INCOME-alloc;
      const lo = host.querySelector("[data-left]");
      lo.textContent = (left>=0? UI.T(L("Unallocated","बिना आवंटित"))+": " : UI.T(L("Over by","अधिक"))+": ") + Tools.rupee(Math.abs(left));
      lo.style.color = left<0 ? "var(--danger)" : "var(--muted)";
      host.querySelector("[data-play]").disabled = left<0;
    };
    sliders.querySelectorAll("[data-c]").forEach(s=>s.addEventListener("input", e=>{
      state[e.target.dataset.c]=Tools.num(e.target.value); refresh();
    }));
    refresh();

    host.querySelector("[data-play]").addEventListener("click", ()=>{
      const alloc = cats.reduce((a,c)=>a+state[c.key],0);
      const unalloc = INCOME-alloc;
      // 1–2 random events
      const pool = [...this.EVENTS]; const evs = [];
      const count = 1 + Math.round(Math.random());
      for(let i=0;i<count && pool.length;i++){ evs.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]); }
      const evIncome = evs.reduce((a,e)=>a+(e.income||0),0);
      const evExpense = evs.reduce((a,e)=>a+(e.expense||0),0);
      const endCash = state.save + unalloc + evIncome - evExpense;

      // ---------------- GRADE ----------------
      const notes = [];
      // Realism of needs (40): penalise unrealistically low essentials
      const W = { rent:14, food:10, trans:6, phone:4, health:6 };
      let realism = 0;
      cats.filter(c=>c.need).forEach(c=>{
        const ratio = c.min>0 ? Math.min(1, state[c.key]/c.min) : 1;
        realism += (W[c.key]||0) * ratio;
        if(state[c.key] < c.min*0.85)
          notes.push({ bad:true, t:`${UI.T(c.label)} ${UI.T(L("is unrealistically low — real life would cost more.","बहुत कम है — असल जीवन में ज़्यादा लगेगा।"))}` });
      });
      realism = Math.round(realism);
      // Savings (25): target 20% of income
      const savRate = state.save/INCOME;
      const savPts = Math.round(Math.max(0, Math.min(25, 25*savRate/0.20)));
      if(savRate < 0.10) notes.push({ bad:true, t:UI.T(L("Savings are thin — aim for around 20% of income.","बचत कम है — आय का ~20% रखें।")) });
      else if(savRate >= 0.20) notes.push({ bad:false, t:UI.T(L("Strong savings rate — you're paying yourself first.","मज़बूत बचत — आप पहले खुद को दे रहे हैं।")) });
      // Every rupee a job (15)
      let jobPts;
      if(unalloc<0){ jobPts=0; notes.push({ bad:true, t:UI.T(L("You overspent your income.","आपने आय से ज़्यादा खर्च किया।")) }); }
      else { jobPts=Math.round(15*(1-Math.min(1, unalloc/(0.2*INCOME)))); if(unalloc>0.1*INCOME) notes.push({ bad:true, t:UI.T(L("A lot is left unallocated — give every rupee a job.","बहुत कुछ बिना आवंटित — हर रुपये को काम दें।")) }); }
      // Wants balance (10): entertainment shouldn't dwarf savings
      const funCap = Math.max(state.save, 0.15*INCOME);
      const funPts = state.fun<=funCap ? 10 : Math.round(10*Math.max(0, 1-(state.fun-funCap)/(0.2*INCOME)));
      if(state.fun > funCap) notes.push({ bad:true, t:UI.T(L("Entertainment is high relative to savings.","बचत के मुक़ाबले मनोरंजन ज़्यादा है।")) });
      // Survival (10): did the plan absorb the month's surprises?
      const survPts = endCash>0?10:endCash===0?5:0;

      const score = realism + savPts + jobPts + funPts + survPts;
      const letter = this._letter(score);
      const gc = this._gradeColor(score);

      this._lastOutcome = { score, letter };
      Store.recordGame(letter, score);

      const bar = (label, got, max)=>`
        <div class="bar-row"><span>${label}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${Math.round(got/max*100)}%;background:${got/max>=0.6?'var(--green-600)':'var(--amber-500)'}"></span></span>
          <span>${got}/${max}</span></div>`;

      host.querySelector("[data-result]").innerHTML = `
        <div class="quiz__result" style="background:var(--green-050);color:var(--ink)">
          <div style="font-size:2rem;font-weight:800;color:${gc}">${UI.T(L("Grade","ग्रेड"))}: ${letter} <span style="font-size:1rem;color:var(--muted)">(${score}/100)</span></div>
          <div style="margin:.6rem 0">
            ${bar(UI.T(L("Realistic needs","वास्तविक ज़रूरतें")), realism, 40)}
            ${bar(UI.T(L("Savings","बचत")), savPts, 25)}
            ${bar(UI.T(L("Every rupee a job","हर रुपये को काम")), jobPts, 15)}
            ${bar(UI.T(L("Wants in balance","संतुलित चाहतें")), funPts, 10)}
            ${bar(UI.T(L("Survived surprises","झटके झेले")), survPts, 10)}
          </div>
        </div>
        <div class="box box--idea" style="margin-top:.8rem">
          <div class="box__title">${UI.T(L("This month's events","इस महीने की घटनाएँ"))}</div>
          <ul>${evs.map(e=>`<li>${UI.esc(UI.T(e.text))}</li>`).join("")}</ul>
          <div style="font-weight:600;margin-top:.3rem">${endCash>=0?"🎉 "+UI.T(L("You ended with","आपने महीना समाप्त किया"))+" "+Tools.rupee(endCash):"😟 "+UI.T(L("You ended the month short by","आप महीने में कम पड़े"))+" "+Tools.rupee(-endCash)}</div>
        </div>
        ${notes.length?`<div class="box ${notes.some(n=>n.bad)?'box--warning':'box--idea'}" style="margin-top:.8rem">
          <div class="box__title">${UI.T(L("Feedback on your plan","आपकी योजना पर प्रतिक्रिया"))}</div>
          <ul>${notes.map(n=>`<li>${n.bad?"⚠️ ":"✅ "}${UI.esc(n.t)}</li>`).join("")}</ul></div>`:""}
        <button class="btn btn--accent" data-again style="margin-top:.8rem">🔄 ${UI.T(L("New challenge (new amount)","नई चुनौती (नई राशि)"))}</button>`;
      host.querySelector("[data-again]").addEventListener("click", ()=>this.budgetSim(host));
    });
  },

  /* ===================== 2) Scenario challenges (bank) ===================== */
  SCENARIOS_FALLBACK: [
    { title:L("The loan dilemma"), text:L("You urgently need ₹5,000 for a medical bill. Who do you borrow from?"),
      choices:[
        { label:L("A moneylender at 10% per month"), ok:false, feedback:L("~120% a year — a classic debt trap.") },
        { label:L("Your emergency fund, if you have one"), ok:true, feedback:L("Best choice — that's what it's for.") },
        { label:L("A bank or trusted family at low interest"), ok:true, feedback:L("Reasonable — far better than a moneylender.") }
      ] }
  ],

  scenarios(host, count){
    const bank = (typeof SCENARIOS_BANK!=="undefined" && SCENARIOS_BANK.length) ? SCENARIOS_BANK : this.SCENARIOS_FALLBACK;
    const N = count || 6;
    const picks = this._shuffle(bank.slice()).slice(0, Math.min(N, bank.length))
      .map(sc=>Object.assign({}, sc, { choices:this._shuffle(sc.choices.slice()) }));

    let answered = 0, correct = 0;
    host.innerHTML = `
      <div class="between">
        <p class="muted" style="margin:0">${UI.T(L("Pick the best response. New, random scenarios appear each visit.","सबसे अच्छा जवाब चुनें। हर बार नए, रैंडम परिदृश्य।"))}</p>
        <button class="btn btn--ghost btn--sm" data-new>🔀 ${UI.T(L("New scenarios","नए परिदृश्य"))}</button>
      </div>
      <div data-score class="muted" style="font-weight:700;margin:.5rem 0"></div>
      <div class="stack" data-list></div>`;

    const scoreEl = host.querySelector("[data-score]");
    const updateScore = ()=>{ scoreEl.textContent = `${UI.T(L("Score","स्कोर"))}: ${correct}/${answered}`; };
    updateScore();

    const list = host.querySelector("[data-list]");
    picks.forEach(sc=>{
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>🧩 ${UI.esc(UI.T(sc.title))}</h3>
        <p>${UI.esc(UI.T(sc.text))}</p>
        <div class="stack" data-choices>
          ${sc.choices.map((c,ci)=>`<button class="btn btn--ghost" style="text-align:left;justify-content:flex-start" data-c="${ci}">${UI.esc(UI.T(c.label))}</button>`).join("")}
        </div>
        <div data-fb></div>`;
      card.querySelectorAll("[data-c]").forEach(btn=>btn.addEventListener("click", ()=>{
        const c = sc.choices[+btn.dataset.c];
        card.querySelectorAll("[data-c]").forEach(b=>{ b.disabled=true; });
        btn.classList.remove("btn--ghost");
        btn.classList.add(c.ok?"btn--primary":"btn--danger");
        card.querySelector("[data-fb]").innerHTML =
          `<div class="box ${c.ok?'box--idea':'box--warning'}"><div class="box__title">${c.ok?"✅":"⚠️"} ${c.ok?UI.T(L("Good choice","अच्छा चुनाव")):UI.T(L("Think again","फिर सोचें"))}</div><div>${UI.esc(UI.T(c.feedback))}</div></div>`;
        answered++; if(c.ok) correct++; updateScore();
      }));
      list.appendChild(card);
    });

    host.querySelector("[data-new]").addEventListener("click", ()=>this.scenarios(host, N));
  },

  /* ===================== 3) Year of Money (12-month sim) ===================== */
  MONTHLY: [
    { text:L("📱 Your phone breaks."), choices:[
      { label:L("Repair it cheaply (₹1,500)"), d:-1500, note:L("A sensible, frugal fix.") },
      { label:L("Buy the newest model on EMI"), d:-4500, note:L("A pricey want financed by debt.") },
      { label:L("Use an old spare phone for now"), d:0, note:L("Free fix — nicely done.") } ] },
    { text:L("🎉 You receive a ₹3,000 festival bonus."), choices:[
      { label:L("Save most of it"), d:2500, note:L("Windfalls are a chance to get ahead.") },
      { label:L("Spend it all celebrating"), d:-500, note:L("Fun, but the chance to build savings is gone.") },
      { label:L("Split: save some, treat yourself a little"), d:1500, note:L("Balanced and sustainable.") } ] },
    { text:L("🛍️ A big sale tempts you."), choices:[
      { label:L("Stick to your list"), d:500, note:L("Discipline keeps savings growing.") },
      { label:L("Splurge on wants"), d:-3000, note:L("Sales repeat; debt lingers.") },
      { label:L("Buy one planned item only"), d:-800, note:L("A controlled treat — okay.") } ] },
    { text:L("🩺 An unexpected medical bill of ₹4,000 arrives."), choices:[
      { label:L("Pay from your buffer"), d:-4000, note:L("This is exactly what a buffer is for.") },
      { label:L("Put it on a high-interest card"), d:-5200, note:L("Interest makes it cost much more.") },
      { label:L("Negotiate a payment plan"), d:-4000, note:L("Reasonable if you lack savings.") } ] },
    { text:L("💪 You're offered extra weekend work."), choices:[
      { label:L("Take it and save the earnings"), d:3000, note:L("Extra income, straight to savings.") },
      { label:L("Take it but spend it all"), d:200, note:L("You earned more but saved little.") },
      { label:L("Skip it to rest"), d:0, note:L("Rest matters too — no harm done.") } ] },
    { text:L("📺 Your subscriptions auto-renewed."), choices:[
      { label:L("Cancel the ones you don't use"), d:600, note:L("Cutting vampire expenses adds up.") },
      { label:L("Keep them all 'just in case'"), d:-900, note:L("Unused subscriptions quietly drain you.") } ] },
    { text:L("🚌 Transport costs jumped this month."), choices:[
      { label:L("Find a cheaper route / pass"), d:-300, note:L("You softened the blow smartly.") },
      { label:L("Switch to daily cabs out of habit"), d:-2500, note:L("Convenience got expensive.") } ] },
    { text:L("👛 A friend asks to borrow your rent money."), choices:[
      { label:L("Lend only what you can spare"), d:-500, note:L("You protected your essentials.") },
      { label:L("Lend your rent money"), d:-3000, note:L("Risky — never lend money you need.") },
      { label:L("Politely say not this time"), d:0, note:L("Your rent comes first — fair.") } ] },
    { text:L("💡 A 'guaranteed 5%/month' scheme is offered."), choices:[
      { label:L("Walk away — it's a scam"), d:300, note:L("You dodged a likely fraud.") },
      { label:L("Invest your savings"), d:-4000, note:L("Guaranteed high returns = scam. Ouch.") } ] },
    { text:L("🐖 A calm month with a small surplus."), choices:[
      { label:L("Move the surplus to savings"), d:1500, note:L("Quiet months build the buffer.") },
      { label:L("Let it sit and slowly get spent"), d:0, note:L("Idle money tends to disappear.") } ] },
    { text:L("🎁 It's gifting season."), choices:[
      { label:L("Set a gift budget and stick to it"), d:-1000, note:L("Generous within limits.") },
      { label:L("Overspend to impress"), d:-3500, note:L("Impressions fade; the debt stays.") } ] },
    { text:L("📈 You have ₹5,000 spare to put to work."), choices:[
      { label:L("Add to an emergency fund first"), d:1000, note:L("Safety net before risk — wise.") },
      { label:L("Invest via a diversified fund"), d:1800, note:L("Sensible growth for the long term.") },
      { label:L("Put it all in one hot tip"), d:-2000, note:L("Concentrated bets often burn you.") } ] }
  ],

  yearOfMoney(host){
    const baseSave = 1200;
    let month = 1, balance = 0, dipped = false;
    const deck = this._shuffle(this.MONTHLY.slice());

    const finish = ()=>{
      const score = Math.max(0, Math.min(100, Math.round(balance/250) + (dipped?0:15)));
      const letter = this._letter(score);
      Store.recordGame("year-"+letter, score);
      host.innerHTML = `
        <div class="card">
          <h3>📅 ${UI.T(L("Year of Money — results","पैसे का साल — परिणाम"))}</h3>
          <div class="tool__bignum" style="color:${balance>=0?'var(--green-900)':'var(--danger)'}">${Tools.rupee(balance)}</div>
          <div class="muted">${UI.T(L("net worth after 12 months","12 महीनों बाद कुल संपत्ति"))}</div>
          <div style="font-size:1.4rem;font-weight:800;color:${this._gradeColor(score)};margin:.5rem 0">${UI.T(L("Grade","ग्रेड"))}: ${letter}</div>
          <p>${dipped?UI.T(L("You slipped into debt at some point — an emergency fund helps avoid that.","आप कभी कर्ज़ में गए — आपातकालीन फंड इससे बचाता है।")):UI.T(L("You stayed out of debt all year — excellent resilience!","आप पूरे साल कर्ज़ से बचे — बढ़िया!"))}</p>
          <button class="btn btn--accent" data-restart>🔄 ${UI.T(L("Play another year","एक और साल खेलें"))}</button>
        </div>`;
      host.querySelector("[data-restart]").addEventListener("click", ()=>this.yearOfMoney(host));
    };

    const round = ()=>{
      if(month > 12){ finish(); return; }
      const ev = deck[(month-1) % deck.length];
      host.innerHTML = `
        <div class="card">
          <div class="between">
            <h3>📅 ${UI.T(L("Month","महीना"))} ${month} / 12</h3>
            <strong style="color:${balance>=0?'var(--green-900)':'var(--danger)'}">${UI.T(L("Net worth","कुल संपत्ति"))}: ${Tools.rupee(balance)}</strong>
          </div>
          ${UI.progress(month/12)}
          <p class="muted" style="margin:.4rem 0">${UI.T(L("You auto-save","आप अपने-आप बचाते हैं"))} ${Tools.rupee(baseSave)} ${UI.T(L("this month, then:","इस महीने, फिर:"))}</p>
          <p style="font-size:1.05rem;font-weight:600">${UI.esc(UI.T(ev.text))}</p>
          <div class="stack" data-choices>
            ${ev.choices.map((c,ci)=>`<button class="btn btn--ghost" style="text-align:left;justify-content:flex-start" data-c="${ci}">${UI.esc(UI.T(c.label))}</button>`).join("")}
          </div>
          <div data-fb></div>
        </div>`;
      host.querySelectorAll("[data-c]").forEach(btn=>btn.addEventListener("click", ()=>{
        const c = ev.choices[+btn.dataset.c];
        balance += baseSave + c.d;
        if(balance < 0) dipped = true;
        host.querySelectorAll("[data-c]").forEach(b=>b.disabled=true);
        btn.classList.remove("btn--ghost"); btn.classList.add(c.d>=0?"btn--primary":"btn--danger");
        host.querySelector("[data-fb]").innerHTML = `
          <div class="box ${c.d>=0?'box--idea':'box--warning'}">
            <div>${UI.esc(UI.T(c.note))} <strong>(${c.d>=0?"+":""}${Tools.rupee(c.d)})</strong></div>
          </div>
          <button class="btn btn--accent" data-next style="margin-top:.6rem">${month<12?UI.T(L("Next month","अगला महीना"))+" →":UI.T(L("See results","परिणाम देखें"))+" →"}</button>`;
        host.querySelector("[data-next]").addEventListener("click", ()=>{ month++; round(); });
      }));
    };
    round();
  },

  /* ===================== 4) Scam Inbox (endless triage) ===================== */
  MESSAGES: [
    { t:L("'Your KYC expires today. Update via this link or your account is blocked.'"), scam:true,  why:L("Banks never do KYC via random SMS links.") },
    { t:L("Your bank app shows a payment you just made to a known shop."), scam:false, why:L("A normal transaction you initiated.") },
    { t:L("'Congrats! You won ₹2 lakh. Pay ₹999 to release the prize.'"), scam:true,  why:L("You never pay to receive a prize.") },
    { t:L("An OTP from your bank for a login you just started."), scam:false, why:L("Expected OTP for your own action — don't share it though.") },
    { t:L("'I'm bank staff. Tell me your OTP to reverse a wrong charge.'"), scam:true,  why:L("Staff never ask for your OTP.") },
    { t:L("A friend calls (voice you recognise) about weekend plans."), scam:false, why:L("Verified, expected contact.") },
    { t:L("'Earn ₹5,000/day from home — just pay ₹1,500 registration.'"), scam:true,  why:L("Real jobs don't charge you to start.") },
    { t:L("Your electricity provider's official app shows your due bill."), scam:false, why:L("Checked via the official app — fine.") },
    { t:L("'Power will be cut tonight! Call this number and pay now.'"), scam:true,  why:L("Fear + urgency + random number = scam.") },
    { t:L("A delivery SMS with a tracking link from the courier you ordered with."), scam:false, why:L("Expected, from a known order — still hover before tapping.") },
    { t:L("'Click to claim your tax refund' from an unknown sender."), scam:true,  why:L("Tax refunds aren't claimed via random links.") },
    { t:L("Your UPI app asks you to APPROVE a 'collect request' to get a refund."), scam:true,  why:L("Approving sends YOUR money out. Decline.") },
    { t:L("A statement email from your bank's real domain, matching your activity."), scam:false, why:L("Consistent with your account — legitimate.") },
    { t:L("'Install AnyDesk so I can fix your account remotely.'"), scam:true,  why:L("Remote-access requests hand over control. Never.") },
    { t:L("A 2-factor prompt appears right after you typed your password."), scam:false, why:L("Part of your own secure login.") },
    { t:L("'Your parcel is held. Pay ₹40 customs via this link.'"), scam:true,  why:L("Classic small-fee phishing link.") },
    { t:L("Your salary credit alert matching your employer and amount."), scam:false, why:L("Expected, verifiable credit.") },
    { t:L("'Double your money in 7 days, guaranteed!' from a chat group."), scam:true,  why:L("Guaranteed fast returns are a scam.") },
    { t:L("A scheme asks for Aadhaar + OTP to 'verify' over a cold call."), scam:true,  why:L("Never share OTP; verify schemes officially.") },
    { t:L("Your own reminder to pay the rent you set last week."), scam:false, why:L("Something you created yourself.") }
  ],

  scamInbox(host){
    const deck = this._shuffle(this.MESSAGES.slice());
    let i = 0, score = 0, streak = 0, best = 0;

    const show = ()=>{
      if(i >= deck.length){ this._shuffle(deck); i = 0; }     // endless: reshuffle and continue
      const m = deck[i];
      host.innerHTML = `
        <div class="card">
          <div class="between">
            <h3>📨 ${UI.T(L("Scam Inbox","ठगी इनबॉक्स"))}</h3>
            <span class="muted">${UI.T(L("Streak","लगातार"))}: <strong>${streak}</strong> · ${UI.T(L("Best","सर्वश्रेष्ठ"))}: ${best} · ${UI.T(L("Score","स्कोर"))}: ${score}</span>
          </div>
          <p class="muted">${UI.T(L("Is this message a scam or safe?","यह संदेश ठगी है या सुरक्षित?"))}</p>
          <div class="box box--idea" style="font-size:1.05rem">📩 ${UI.esc(UI.T(m.t))}</div>
          <div class="row" style="margin-top:.8rem">
            <button class="btn btn--danger" data-a="scam">🚩 ${UI.T(L("Scam","ठगी"))}</button>
            <button class="btn btn--primary" data-a="safe">✅ ${UI.T(L("Safe","सुरक्षित"))}</button>
          </div>
          <div data-fb style="margin-top:.8rem"></div>
        </div>`;
      host.querySelectorAll("[data-a]").forEach(btn=>btn.addEventListener("click", ()=>{
        const guessedScam = btn.dataset.a==="scam";
        const right = guessedScam===m.scam;
        if(right){ score++; streak++; best=Math.max(best,streak); } else { streak=0; }
        host.querySelectorAll("[data-a]").forEach(b=>b.disabled=true);
        host.querySelector("[data-fb]").innerHTML = `
          <div class="box ${right?'box--idea':'box--warning'}">
            <div class="box__title">${right?"✅ "+UI.T(L("Correct","सही")):"❌ "+UI.T(L("Not quite","बिलकुल नहीं"))} — ${m.scam?UI.T(L("this was a SCAM","यह ठगी थी")):UI.T(L("this was SAFE","यह सुरक्षित थी"))}</div>
            <div>${UI.esc(UI.T(m.why))}</div>
          </div>
          <button class="btn btn--accent" data-next style="margin-top:.6rem">${UI.T(L("Next message","अगला संदेश"))} →</button>`;
        host.querySelector("[data-next]").addEventListener("click", ()=>{ i++; show(); });
      }));
    };
    show();
  },

  /* ===================== 5) Investor's Decade (10-year sim) ===================== */
  investorDecade(host){
    const CONTRIB = 12000;          // invested each year
    const PROFILES = {
      safe:    { label:L("🛡️ Safe (FD-like)","🛡️ सुरक्षित"),    lo:4,  hi:7 },
      balanced:{ label:L("⚖️ Balanced fund","⚖️ संतुलित"),       lo:-4, hi:16 },
      aggressive:{ label:L("🚀 Aggressive equity","🚀 आक्रामक"), lo:-18, hi:32 }
    };
    let year = 1, value = 0, invested = 0, safeBaseline = 0, log = [];

    const finish = ()=>{
      const gain = value - invested;
      Store.recordGame("invest", Math.max(0, Math.round(value/1000)));
      host.innerHTML = `
        <div class="card">
          <h3>📈 ${UI.T(L("Investor's Decade — results","निवेशक का दशक — परिणाम"))}</h3>
          <div class="tool__bignum" style="color:var(--green-900)">${Tools.rupee(value)}</div>
          <div class="muted">${UI.T(L("portfolio after 10 years","10 साल बाद पोर्टफोलियो"))}</div>
          <div style="margin:.6rem 0">
            <div class="bar-row"><span>${UI.T(L("You invested","आपने लगाया"))}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.round(invested/Math.max(value,invested)*100)}%;background:var(--amber-500)"></span></span><span>${Tools.rupee(invested)}</span></div>
            <div class="bar-row"><span>${UI.T(L("Growth","वृद्धि"))}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.round(Math.max(0,gain)/Math.max(value,invested)*100)}%;background:var(--green-600)"></span></span><span>${Tools.rupee(gain)}</span></div>
          </div>
          <div class="box box--idea">${UI.T(L("Pure FD-style saving would have grown to about","सिर्फ़ FD-जैसी बचत बनती लगभग"))} <strong>${Tools.rupee(Math.round(safeBaseline))}</strong>. ${UI.T(L("Higher risk can mean higher growth — but some years go down. Staying invested and diversified is what makes compounding work.","ज़्यादा जोखिम ज़्यादा वृद्धि दे सकता है — पर कुछ साल गिरते हैं। निवेशित और विविध रहना ही चक्रवृद्धि चलाता है।"))}</div>
          <button class="btn btn--accent" data-restart style="margin-top:.6rem">🔄 ${UI.T(L("Play again","फिर खेलें"))}</button>
        </div>`;
      host.querySelector("[data-restart]").addEventListener("click", ()=>this.investorDecade(host));
    };

    const round = ()=>{
      if(year > 10){ finish(); return; }
      host.innerHTML = `
        <div class="card">
          <div class="between">
            <h3>📈 ${UI.T(L("Year","साल"))} ${year} / 10</h3>
            <strong style="color:var(--green-900)">${UI.T(L("Portfolio","पोर्टफोलियो"))}: ${Tools.rupee(value)}</strong>
          </div>
          ${UI.progress(year/10)}
          <p class="muted" style="margin:.4rem 0">${UI.T(L("You invest","आप लगाते हैं"))} ${Tools.rupee(CONTRIB)} ${UI.T(L("this year. Choose how to invest it:","इस साल। कैसे लगाएँ चुनें:"))}</p>
          <div class="stack" data-choices>
            ${Object.entries(PROFILES).map(([k,p])=>`<button class="btn btn--ghost" data-p="${k}" style="text-align:left;justify-content:flex-start">${UI.esc(UI.T(p.label))} <span class="muted">(${p.lo}%…+${p.hi}%)</span></button>`).join("")}
          </div>
          <div data-fb></div>
          ${log.length?`<div class="muted" style="font-size:.82rem;margin-top:.6rem">${log.join(" · ")}</div>`:""}
        </div>`;
      host.querySelectorAll("[data-p]").forEach(btn=>btn.addEventListener("click", ()=>{
        const p = PROFILES[btn.dataset.p];
        const ret = this._rint(p.lo, p.hi);
        value = Math.round((value + CONTRIB) * (1 + ret/100));
        invested += CONTRIB;
        safeBaseline = Math.round((safeBaseline + CONTRIB) * (1 + this._rint(4,7)/100));
        log.push(`Y${year}: ${ret>=0?"+":""}${ret}%`);
        host.querySelectorAll("[data-p]").forEach(b=>b.disabled=true);
        btn.classList.remove("btn--ghost"); btn.classList.add(ret>=0?"btn--primary":"btn--danger");
        host.querySelector("[data-fb]").innerHTML = `
          <div class="box ${ret>=0?'box--idea':'box--warning'}" style="margin-top:.6rem">
            <div>${ret>=0?"📈":"📉"} ${UI.T(L("Market returned","बाज़ार ने दिया"))} <strong>${ret>=0?"+":""}${ret}%</strong>. ${UI.T(L("Portfolio now","पोर्टफोलियो अब"))} <strong>${Tools.rupee(value)}</strong>.</div>
          </div>
          <button class="btn btn--accent" data-next style="margin-top:.6rem">${year<10?UI.T(L("Next year","अगला साल"))+" →":UI.T(L("See results","परिणाम देखें"))+" →"}</button>`;
        host.querySelector("[data-next]").addEventListener("click", ()=>{ year++; round(); });
      }));
    };
    round();
  }
};
