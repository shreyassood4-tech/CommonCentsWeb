/* =========================================================================
   mastery.js — Khan-Academy-style proficiency & mastery rules + badges
   --------------------------------------------------------------------------
   LESSON STATUS (from the learner's BEST lesson-quiz result, never downgraded):
     not started  – no quiz attempt yet
     attempted    – best score  < 50%
     familiar     – best score >= 50% and < 100%
     proficient   – best score  = 100%
     mastered     – proficient  AND the module-overview question(s) mapped to
                    this lesson were answered correctly (overviewOK flag)

   MODULE STATUS:
     not started  – no lesson attempted
     in progress  – at least one lesson attempted, mastery not yet reached
     mastered     – EVERY lesson is at least "proficient" (100% each)  AND
                    the Module Overview Quiz is passed at >= 80%  (MODULE_PASS)

   We choose MODULE_PASS = 80% (stated explicitly): high enough to prove
   integrative understanding, but not so strict that one tricky question
   blocks an otherwise strong learner.
   ========================================================================= */

const Mastery = {
  MODULE_PASS: 0.80,   // module overview quiz threshold for mastery

  /** Compute a lesson's status object from its stored record. */
  lessonStatus(rec){
    if(!rec || !rec.attempts || rec.attempts.length === 0) return "notstarted";
    const best = rec.bestScore || 0;
    if(best >= 1){
      return rec.overviewOK ? "mastered" : "proficient";
    }
    if(best >= 0.5) return "familiar";
    return "attempted";
  },

  /** Is a lesson at least proficient (100% on its quiz)? */
  isProficient(rec){ return !!rec && (rec.bestScore||0) >= 1; },

  /** Module status given the whole progress doc. */
  moduleStatus(moduleId, progress){
    const mod = Curriculum.modules.find(m=>m.id===moduleId);
    if(!mod) return "notstarted";
    const lessonIds = mod.lessons.map(l=>l.id);
    const statuses = lessonIds.map(id=>this.lessonStatus(progress.lessons[id]));
    const anyStarted = statuses.some(s=>s!=="notstarted");
    if(!anyStarted) return "notstarted";

    const allProficient = lessonIds.every(id=>this.isProficient(progress.lessons[id]));
    const m = progress.modules[moduleId] || {};
    if(allProficient && m.overviewPassed) return "mastered";
    return "inprogress";
  },

  /** True if learner may attempt the Module Overview Quiz (all lessons proficient). */
  canTakeModuleQuiz(moduleId, progress){
    const mod = Curriculum.modules.find(m=>m.id===moduleId);
    return mod.lessons.every(l=>this.isProficient(progress.lessons[l.id]));
  },

  /** Per-module progress fraction (0..1) used for the progress bar:
   *  weights lessons-proficient + overview-passed. */
  moduleProgress(moduleId, progress){
    const mod = Curriculum.modules.find(m=>m.id===moduleId);
    const n = mod.lessons.length;
    let pts = 0;
    mod.lessons.forEach(l=>{
      const st = this.lessonStatus(progress.lessons[l.id]);
      if(st==="mastered" || st==="proficient") pts += 1;
      else if(st==="familiar") pts += 0.6;
      else if(st==="attempted") pts += 0.3;
    });
    // overview quiz counts as one extra "lesson-equivalent"
    const overviewPts = (progress.modules[moduleId]?.overviewPassed) ? 1 : 0;
    return Math.min(1, (pts + overviewPts) / (n + 1));
  },

  /** Count lessons by status across the whole curriculum (for the dashboard). */
  distribution(progress){
    const d = { notstarted:0, attempted:0, familiar:0, proficient:0, mastered:0 };
    Curriculum.modules.forEach(m=>m.lessons.forEach(l=>{
      d[this.lessonStatus(progress.lessons[l.id])]++;
    }));
    return d;
  },

  /** How many of the 8 modules are mastered. */
  modulesMastered(progress){
    return Curriculum.modules.filter(m=>this.moduleStatus(m.id, progress)==="mastered").length;
  },

  /** Overall "financial readiness" score 0..100 for the dashboard headline. */
  readiness(progress){
    const totalLessons = Curriculum.modules.reduce((a,m)=>a+m.lessons.length,0);
    const d = this.distribution(progress);
    const weighted = d.attempted*0.3 + d.familiar*0.6 + d.proficient*0.9 + d.mastered*1;
    const lessonScore = weighted/totalLessons;                 // 0..1
    const moduleScore = this.modulesMastered(progress)/Curriculum.modules.length; // 0..1
    return Math.round((lessonScore*0.7 + moduleScore*0.3) * 100);
  }
};

/* =========================================================================
   Badges — triggered by lesson/module status, saved artefacts and games.
   ========================================================================= */
const Badges = {
  DEFS: [
    { id:"first-steps",   icon:"👣", name:L("First Steps","पहला कदम"),
      desc:L("Complete your first lesson quiz","अपना पहला पाठ क्विज़ पूरा करें"),
      test:(p)=>Object.values(p.lessons).some(l=>l.attempts.length>0) },
    { id:"budget-boss",   icon:"📊", name:L("Budget Boss","बजट मास्टर"),
      desc:L("Reach Proficient on every Module 3 lesson","मॉड्यूल 3 के हर पाठ में निपुण बनें"),
      test:(p)=>moduleAllProficient("3",p) },
    { id:"saver",         icon:"🐖", name:L("Smart Saver","समझदार बचतकर्ता"),
      desc:L("Master Module 4: Savings & Interest","मॉड्यूल 4 में महारत पाएँ"),
      test:(p)=>Mastery.moduleStatus("4",p)==="mastered" },
    { id:"scam-shield",   icon:"🛡️", name:L("Scam Shield","ठगी से बचाव"),
      desc:L("Master Module 7: Risk, Insurance & Scams","मॉड्यूल 7 में महारत पाएँ"),
      test:(p)=>Mastery.moduleStatus("7",p)==="mastered" },
    { id:"first-budget",  icon:"💾", name:L("First Saved Budget","पहला सेव बजट"),
      desc:L("Save a budget to your account","अपना बजट अकाउंट में सेव करें"),
      test:(p)=>p.artefacts.some(a=>a.type==="budget") },
    { id:"planner",       icon:"🎯", name:L("Goal Planner","लक्ष्य योजनाकार"),
      desc:L("Save a savings or emergency-fund plan","बचत या आपातकालीन फंड योजना सेव करें"),
      test:(p)=>p.artefacts.some(a=>a.type==="savings"||a.type==="emergency") },
    { id:"survivor",      icon:"🎮", name:L("Month Survivor","महीना पार"),
      desc:L("End the budgeting game with savings","बजट गेम बचत के साथ खत्म करें"),
      test:(p)=>p.game?.bestOutcome==="saved" },
    { id:"halfway",       icon:"⭐", name:L("Halfway Hero","आधा सफ़र"),
      desc:L("Master any 4 of the 8 modules","8 में से कोई 4 मॉड्यूल मास्टर करें"),
      test:(p)=>Mastery.modulesMastered(p)>=4 },
    { id:"graduate",      icon:"🎓", name:L("Common Cents Graduate","कॉमन सेंट्स ग्रेजुएट"),
      desc:L("Master every module","हर मॉड्यूल मास्टर करें"),
      test:(p)=>Mastery.modulesMastered(p)===Curriculum.modules.length }
  ],

  /** Re-evaluate all badges; persist newly earned ones; toast on award. */
  evaluate(progress, store){
    let changed = false;
    this.DEFS.forEach(b=>{
      if(!progress.badges.includes(b.id) && b.test(progress)){
        progress.badges.push(b.id); changed = true;
        if(window.UI && UI.toast) UI.toast("🏅 " + I18N.txt(b.name), "ok");
      }
    });
    if(changed){
      localStorage.setItem(store._cacheKey(store.uid()), JSON.stringify(progress));
      store._syncOut(progress);
    }
  },

  earned(progress){ return this.DEFS.filter(b=>progress.badges.includes(b.id)); },
  locked(progress){ return this.DEFS.filter(b=>!progress.badges.includes(b.id)); }
};

/* helper used by a badge test */
function moduleAllProficient(moduleId, p){
  const mod = Curriculum.modules.find(m=>m.id===moduleId);
  return mod && mod.lessons.every(l=>Mastery.isProficient(p.lessons[l.id]));
}
