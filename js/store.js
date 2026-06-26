/* =========================================================================
   store.js — user data: progress, quiz attempts, statuses, artefacts, badges
   --------------------------------------------------------------------------
   DATA MODEL  (one document per user; key = user id, or "guest" when signed out)

   progress = {
     lessons: {
       "1.1": {
         bestScore:   0.0..1.0,     // best lesson-quiz fraction ever achieved
         attempts:    [ {score, total, ts} ],
         read:        true|false,   // opened / "mark as read"
         overviewOK:  true|false    // related module-overview question(s) correct
       }, ...
     },
     modules:   { "1": { overviewBest:0..1, overviewPassed:bool } },
     reflections:{ "1.1": "free text the learner typed" },
     badges:    ["m1-mastery", ...],          // earned badge ids
     artefacts: [ {id,type,title,data,createdAt,updatedAt} ],  // budgets, plans…
     game:      { plays:0, bestSavings:null, bestOutcome:null },
     meta:      { lastLessonId, startQuiz:{score,path} }
   }

   PERSISTENCE
     • Always cached in localStorage under  cc_progress_<userId>  → instant,
       offline-friendly reads/writes (works at a workshop with no signal).
     • After every write we call _syncOut(): a no-op for the local provider,
       but the place where the Firebase/Supabase adapter would push the doc
       to the cloud (debounced). On sign-in, _syncIn() would pull + merge so
       the SAME progress appears on a different phone or laptop.
     • mergeGuestInto(userId) moves anything a visitor did before signing up
       into their new account, so nothing is lost at sign-up.
   ========================================================================= */

const Store = {
  _cacheKey(uid){ return "cc_progress_" + (uid || "guest"); },

  _empty(){
    return { lessons:{}, modules:{}, reflections:{}, badges:[], artefacts:[],
             game:{ plays:0, bestSavings:null, bestOutcome:null }, meta:{} };
  },

  /** Current user id, or "guest". */
  uid(){ const u = Auth.current(); return u ? u.id : "guest"; },

  /** Load this user's progress doc (from cache). */
  load(){
    try{ return Object.assign(this._empty(), JSON.parse(localStorage.getItem(this._cacheKey(this.uid()))) || {}); }
    catch{ return this._empty(); }
  },

  /** Persist + trigger remote sync. */
  save(p){
    localStorage.setItem(this._cacheKey(this.uid()), JSON.stringify(p));
    this._syncOut(p);
  },

  /* ---- remote sync hooks (Firebase/Supabase plug in here) ---- */
  _syncOut(/*p*/){
    // LOCAL: nothing to do. FIREBASE example:
    //   if(Auth.current()) db.collection("progress").doc(Auth.current().id).set(p, {merge:true});
  },
  async _syncIn(){
    // LOCAL: nothing to pull. FIREBASE example:
    //   const snap = await db.collection("progress").doc(uid).get();
    //   if(snap.exists) localStorage.setItem(this._cacheKey(uid), JSON.stringify(snap.data()));
  },

  /** Move guest progress into a freshly created/used account (called at sign-in/up). */
  mergeGuestInto(userId){
    const guest = localStorage.getItem(this._cacheKey("guest"));
    if(!guest) return;
    const g = JSON.parse(guest);
    const target = Object.assign(this._empty(), JSON.parse(localStorage.getItem(this._cacheKey(userId)))||{});
    // Lessons: keep best score / OR the read+overview flags
    for(const [id,gl] of Object.entries(g.lessons||{})){
      const tl = target.lessons[id] || { bestScore:0, attempts:[], read:false, overviewOK:false };
      tl.bestScore  = Math.max(tl.bestScore, gl.bestScore||0);
      tl.read       = tl.read || gl.read;
      tl.overviewOK = tl.overviewOK || gl.overviewOK;
      tl.attempts   = (tl.attempts||[]).concat(gl.attempts||[]);
      target.lessons[id] = tl;
    }
    for(const [id,gm] of Object.entries(g.modules||{})){
      const tm = target.modules[id] || { overviewBest:0, overviewPassed:false };
      tm.overviewBest   = Math.max(tm.overviewBest, gm.overviewBest||0);
      tm.overviewPassed = tm.overviewPassed || gm.overviewPassed;
      target.modules[id] = tm;
    }
    Object.assign(target.reflections, g.reflections||{});
    target.badges    = [...new Set([...(target.badges||[]), ...(g.badges||[])])];
    target.artefacts = (target.artefacts||[]).concat(g.artefacts||[]);
    if((g.game?.plays||0) > 0){
      target.game.plays += g.game.plays;
      if(g.game.bestSavings!=null && (target.game.bestSavings==null || g.game.bestSavings>target.game.bestSavings)){
        target.game.bestSavings = g.game.bestSavings; target.game.bestOutcome = g.game.bestOutcome;
      }
    }
    localStorage.setItem(this._cacheKey(userId), JSON.stringify(target));
    localStorage.removeItem(this._cacheKey("guest"));
  },

  /* ============== Lesson-level writes ============== */

  /** Record a lesson-quiz attempt. Returns the (possibly upgraded) lesson record. */
  recordQuiz(lessonId, correct, total){
    const p = this.load();
    const score = total ? correct/total : 0;
    const l = p.lessons[lessonId] || { bestScore:0, attempts:[], read:false, overviewOK:false };
    l.attempts.push({ score, total, ts:Date.now() });
    l.bestScore = Math.max(l.bestScore, score);   // never downgrade best status
    l.read = true;
    p.lessons[lessonId] = l;
    p.meta.lastLessonId = lessonId;
    this.save(p);
    Badges.evaluate(p, this);   // re-check badges after progress
    return l;
  },

  markRead(lessonId){
    const p = this.load();
    const l = p.lessons[lessonId] || { bestScore:0, attempts:[], read:false, overviewOK:false };
    l.read = true; p.lessons[lessonId] = l; p.meta.lastLessonId = lessonId;
    this.save(p);
  },

  saveReflection(lessonId, text){
    const p = this.load(); p.reflections[lessonId] = text; this.save(p);
    Badges.evaluate(p, this);
  },
  getReflection(lessonId){ return this.load().reflections[lessonId] || ""; },

  /* ============== Module-overview quiz ============== */

  /** Record module overview/mastery quiz result and award per-lesson overview credit. */
  recordModuleQuiz(moduleId, fraction, lessonsCreditedAllCorrect){
    const p = this.load();
    const m = p.modules[moduleId] || { overviewBest:0, overviewPassed:false };
    m.overviewBest = Math.max(m.overviewBest, fraction);
    if(fraction >= Mastery.MODULE_PASS) m.overviewPassed = true;
    p.modules[moduleId] = m;
    // Grant "overviewOK" to lessons whose mapped overview questions were all correct
    (lessonsCreditedAllCorrect||[]).forEach(lid=>{
      const l = p.lessons[lid] || { bestScore:0, attempts:[], read:false, overviewOK:false };
      l.overviewOK = true; p.lessons[lid] = l;
    });
    this.save(p);
    Badges.evaluate(p, this);
    return m;
  },

  /* ============== Saved artefacts (budgets, plans, reflections-as-docs) ============== */

  saveArtefact(art){
    const p = this.load();
    art.updatedAt = Date.now();
    if(art.id){
      const i = p.artefacts.findIndex(a=>a.id===art.id);
      if(i>=0){ p.artefacts[i] = Object.assign(p.artefacts[i], art); }
      else p.artefacts.push(art);
    }else{
      art.id = "a_" + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
      art.createdAt = Date.now();
      p.artefacts.push(art);
    }
    this.save(p);
    Badges.evaluate(p, this);
    return art.id;
  },
  getArtefact(id){ return this.load().artefacts.find(a=>a.id===id) || null; },
  listArtefacts(type){ const a=this.load().artefacts; return type ? a.filter(x=>x.type===type) : a; },
  deleteArtefact(id){ const p=this.load(); p.artefacts=p.artefacts.filter(a=>a.id!==id); this.save(p); },

  /* ============== Game outcomes ============== */
  recordGame(outcome, savings){
    const p = this.load();
    p.game.plays = (p.game.plays||0) + 1;
    if(savings!=null && (p.game.bestSavings==null || savings>p.game.bestSavings)){
      p.game.bestSavings = savings; p.game.bestOutcome = outcome;
    }
    this.save(p);
    Badges.evaluate(p, this);
  },

  /* ============== Diagnostic "Start here" ============== */
  saveStartQuiz(result){ const p=this.load(); p.meta.startQuiz=result; this.save(p); }
};
