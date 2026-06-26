/* =========================================================================
   components.js — shared UI helpers + content/quiz renderers (the "UI" kit)
   Every view (lessons, tools, dashboard…) is built from these so the design
   stays consistent across modules on both mobile and laptop.
   ========================================================================= */

const UI = {
  /* ---------- primitives ---------- */
  esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, c=>(
    {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c])); },

  /** Resolve a bilingual {en,hi} or string for the current language. */
  T(x){ return I18N.txt(x); },

  /* ---------- toast notifications ---------- */
  toast(msg, type=""){
    const root = document.getElementById("toastRoot");
    const t = document.createElement("div");
    t.className = "toast" + (type?` toast--${type}`:"");
    t.textContent = msg;
    root.appendChild(t);
    setTimeout(()=>{ t.style.opacity="0"; setTimeout(()=>t.remove(), 250); }, 2600);
  },

  /* ---------- modal dialog ---------- */
  modal({ title, bodyHTML, actionsHTML }){
    const root = document.getElementById("modalRoot");
    root.innerHTML = `
      <div class="modal-backdrop" id="mb">
        <div class="modal" role="dialog" aria-modal="true" aria-label="${this.esc(title||'')}">
          ${title?`<h2>${this.esc(title)}</h2>`:""}
          <div class="modal__body">${bodyHTML||""}</div>
          <div class="row" style="margin-top:1rem;justify-content:flex-end">${actionsHTML||""}</div>
        </div>
      </div>`;
    root.querySelector("#mb").addEventListener("click", e=>{ if(e.target.id==="mb") this.closeModal(); });
  },
  closeModal(){ document.getElementById("modalRoot").innerHTML=""; },

  /* ---------- status pill (proficiency) ---------- */
  pill(status){
    const label = I18N.t("status."+status);
    return `<span class="pill pill--${status}">${this.esc(label)}</span>`;
  },

  /* ---------- progress bar ---------- */
  progress(frac, mastery=false){
    const pct = Math.round(Math.max(0,Math.min(1,frac))*100);
    return `<div class="progress ${mastery?'progress--mastery':''}" role="progressbar"
      aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress__fill" style="width:${pct}%"></div></div>`;
  },

  /* ---------- render lesson content blocks ---------- */
  blocks(arr){
    return (arr||[]).map(b=>this.block(b)).join("");
  },
  block(b){
    const T = x=>this.esc(this.T(x));
    switch(b.t){
      case "h":    return `<h3 class="lesson-sub">${T(b.x)}</h3>`;
      case "p":    return `<p>${T(b.x)}</p>`;
      case "def":  return this._box("def", I18N.t("lesson.def"), T(b.x));
      case "idea": return this._box("idea", I18N.t("lesson.idea"), T(b.x));
      case "eg":   return this._box("example", I18N.t("lesson.example"), T(b.x));
      case "warn": return this._box("warning", I18N.t("lesson.warn"), T(b.x));
      case "case": return this._box("case", I18N.t("lesson.case"), T(b.x));
      case "ul":   return `<ul>${b.items.map(i=>`<li>${T(i)}</li>`).join("")}</ul>`;
      case "ol":   return `<ol>${b.items.map(i=>`<li>${T(i)}</li>`).join("")}</ol>`;
      case "table":return this._table(b);
      case "steps":return this._steps(b);
      case "tool": return `<div class="tool-embed" data-tool="${b.name}"></div>`;
      default:     return "";
    }
  },
  _box(variant, title, html){
    const icon = {def:"📘",idea:"💡",example:"🧮",warning:"⚠️",case:"📂",key:"🔑",objectives:"🎯"}[variant]||"";
    return `<div class="box box--${variant}">
      <div class="box__title">${icon} ${this.esc(title)}</div><div>${html}</div></div>`;
  },
  _table(b){
    const head = b.headers.map(h=>`<th>${this.esc(this.T(h))}</th>`).join("");
    const rows = b.rows.map(r=>`<tr>${r.map(c=>`<td>${this.esc(this.T(c))}</td>`).join("")}</tr>`).join("");
    return `<div class="tbl-scroll"><table class="tbl"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  },
  _steps(b){
    return `<ul class="steps">${b.items.map(s=>`
      <li><span class="icon" aria-hidden="true">${s.icon||"•"}</span><span>${this.esc(this.T(s.text))}</span></li>`).join("")}</ul>`;
  },

  /* =======================================================================
     Interactive quiz renderer
     -----------------------------------------------------------------------
     Renders a list of questions into `container`, grades on submit, shows
     correct/incorrect + explanations, and calls onResult(correct,total,
     perQuestionCorrect[]). Supports retry. Used for lesson Quick Checks and
     module overview quizzes alike.
     ======================================================================= */
  quiz(container, questions, { onResult, submitLabel }={}){
    const idp = "q_"+Math.random().toString(36).slice(2,7);
    const render = ()=>{
      container.innerHTML = `
        <div class="quiz">
          ${questions.map((qq,qi)=>`
            <fieldset class="quiz__q" data-qi="${qi}">
              <legend class="qtext">${qi+1}. ${this.esc(this.T(qq.q))}</legend>
              ${qq.opts.map((op,oi)=>`
                <label class="quiz__opt">
                  <input type="radio" name="${idp}_${qi}" value="${oi}">
                  <span>${this.esc(this.T(op))}</span>
                </label>`).join("")}
              <div class="quiz__explain hidden" data-explain></div>
            </fieldset>`).join("")}
          <button class="btn btn--primary" data-submit>${this.esc(submitLabel||I18N.t("btn.submit"))}</button>
          <div class="quiz__result hidden" data-result tabindex="-1"></div>
        </div>`;

      container.querySelector("[data-submit]").addEventListener("click", ()=>grade());
    };

    const grade = ()=>{
      // ensure all answered
      const answers = questions.map((_,qi)=>{
        const sel = container.querySelector(`input[name="${idp}_${qi}"]:checked`);
        return sel ? Number(sel.value) : null;
      });
      if(answers.some(a=>a===null)){ this.toast(I18N.t("quiz.answerAll"), "err"); return; }

      let correct = 0;
      const perQ = [];
      questions.forEach((qq,qi)=>{
        const ok = answers[qi]===qq.answer;
        perQ.push(ok); if(ok) correct++;
        const fs = container.querySelector(`fieldset[data-qi="${qi}"]`);
        fs.querySelectorAll(".quiz__opt").forEach((opt,oi)=>{
          opt.classList.remove("correct","wrong");
          if(oi===qq.answer) opt.classList.add("correct");
          else if(oi===answers[qi]) opt.classList.add("wrong");
          opt.querySelector("input").disabled = true;
        });
        const ex = fs.querySelector("[data-explain]");
        ex.classList.remove("hidden");
        ex.innerHTML = (ok?"✅ ":"❌ ") + this.esc(this.T(qq.explain));
      });

      const total = questions.length;
      const pct = Math.round(correct/total*100);
      const res = container.querySelector("[data-result]");
      res.classList.remove("hidden");
      let cls = "var(--st-attempted)", msg = I18N.t("quiz.fewCorrect");
      if(correct===total){ cls="var(--st-proficient)"; msg=I18N.t("quiz.allCorrect"); }
      else if(pct>=50){ cls="var(--st-familiar)"; msg=I18N.t("quiz.someCorrect"); }
      res.style.background = "var(--green-050)";
      res.style.color = "var(--ink)";
      res.innerHTML = `<div style="font-size:1.4rem;color:${cls}">${I18N.t("quiz.scored")} ${correct}/${total} (${pct}%)</div>
        <div style="font-weight:500;margin-top:.3rem">${this.esc(msg)}</div>
        <button class="btn btn--ghost btn--sm" data-retry style="margin-top:.7rem">${I18N.t("btn.retry")}</button>`;
      res.focus();
      res.querySelector("[data-retry]").addEventListener("click", render);

      if(onResult) onResult(correct, total, perQ, answers);
    };

    render();
  },

  /* ---------- small building blocks ---------- */
  crumbs(items){
    return `<nav class="crumbs">${items.map((it,i)=>
      it.href ? `<a href="${it.href}">${this.esc(it.label)}</a>` : `<span>${this.esc(it.label)}</span>`
    ).join(" › ")}</nav>`;
  },

  levelTag(level){ return `<span class="level-tag level-${level}">${this.esc(level)}</span>`; },

  /** Save / View-in-Dashboard / Download-PDF action bar shared by every tool. */
  artefactActions(){
    return `
      <div class="tool-actions" data-actions>
        <button class="btn btn--primary" data-save>💾 ${I18N.t("btn.saveAcct")}</button>
        <a class="btn btn--ghost" href="#/dashboard" data-viewdash>${I18N.t("btn.viewDash")}</a>
        <button class="btn btn--subtle" data-pdf>📄 ${I18N.t("btn.pdf")}</button>
      </div>`;
  }
};
