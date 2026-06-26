/* =========================================================================
   app.js — bootstrap + hash router. Ties the static shell (index.html) to the
   view functions in views.js. Vanilla JS, no framework, so it loads fast on
   low-end phones and works offline once cached.
   ========================================================================= */

const Router = {
  /** Parse the hash into [segment, ...params]. */
  parse(){
    const raw = location.hash.replace(/^#\/?/, "");
    return raw.split("/").filter(Boolean).map(decodeURIComponent);
  },

  render(){
    const main = document.getElementById("main");
    const [seg, a, b] = this.parse();

    // Dispatch table
    switch(seg){
      case undefined: case "":      Views.home(main); break;
      case "start":                 Views.start(main); break;
      case "modules":               Views.modules(main); break;
      case "module":                Views.module(main, a); break;
      case "lesson":                Views.lesson(main, a, b); break;
      case "modulequiz":            Views.moduleQuiz(main, a); break;
      case "tools":                 Views.tools(main); break;
      case "tool":                  Views.tool(main, a, b); break;
      case "games":                 Views.games(main); break;
      case "dashboard":             Views.dashboard(main); break;
      case "workshops":             Views.workshops(main); break;
      case "resources":             Views.resources(main); break;
      case "about":                 Views.about(main); break;
      case "privacy":               Views.privacy(main); break;
      case "signup":                Views.signup(main); break;
      case "signin":                Views.signin(main); break;
      case "signout":               Views.signout(main); break;
      default:                      Views.notFound(main); break;
    }

    // After render: re-apply static i18n (covers any [data-i18n] we injected),
    // highlight the active nav link, and move focus/scroll for accessibility.
    I18N.applyStatic(main);
    this.markActive(seg);
    window.scrollTo({ top:0, behavior:"instant" in window ? "instant" : "auto" });
    main.focus({ preventScroll:true });
    closeMobileNav();
  },

  markActive(seg){
    const map = { "":"#/", "modules":"#/modules","module":"#/modules","lesson":"#/modules",
      "modulequiz":"#/modules","start":"#/start","tools":"#/tools","tool":"#/tools",
      "games":"#/games","workshops":"#/workshops","resources":"#/resources",
      "about":"#/about","dashboard":"#/dashboard" };
    const target = map[seg||""] || "";
    document.querySelectorAll(".main-nav a").forEach(a=>{
      a.classList.toggle("is-current", a.getAttribute("href")===target);
    });
  }
};

/* ---------- Auth slot in the header ---------- */
function renderAuthSlot(){
  const slot = document.getElementById("authSlot");
  const u = Auth.current();
  if(u){
    slot.innerHTML = `
      <a href="#/dashboard" class="btn btn--ghost btn--sm">👤 ${UI.esc(u.name.split(" ")[0])}</a>
      <a href="#/signout" class="btn btn--subtle btn--sm">${I18N.t("nav.signout")}</a>`;
  }else{
    slot.innerHTML = `
      <a href="#/signin" class="btn btn--ghost btn--sm">${I18N.t("nav.signin")}</a>
      <a href="#/signup" class="btn btn--primary btn--sm">${I18N.t("nav.signup")}</a>`;
  }
}

/* ---------- Mobile nav helpers ---------- */
function closeMobileNav(){
  const nav = document.getElementById("mobileNav");
  const btn = document.getElementById("navToggle");
  nav.classList.remove("is-open");
  btn.setAttribute("aria-expanded", "false");
}

/* ---------- App start ---------- */
function boot(){
  // language first so all early renders are localised
  I18N.init();
  I18N.applyStatic(document);
  document.querySelectorAll("[data-lang-set]").forEach(b=>{
    const on = b.getAttribute("data-lang-set")===I18N.lang;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on?"true":"false");
    b.addEventListener("click", ()=>I18N.set(b.getAttribute("data-lang-set")));
  });

  // year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // ribbon dismiss (remembers choice)
  if(localStorage.getItem("cc_ribbon")==="off") document.getElementById("safetyRibbon").style.display="none";
  document.getElementById("ribbonClose").addEventListener("click", ()=>{
    document.getElementById("safetyRibbon").style.display="none";
    localStorage.setItem("cc_ribbon","off");
  });

  // mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  navToggle.addEventListener("click", ()=>{
    const nav = document.getElementById("mobileNav");
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open?"true":"false");
  });

  // auth slot reacts to sign-in/out
  Auth.onChange(()=>{ renderAuthSlot(); });
  renderAuthSlot();

  // routing
  window.addEventListener("hashchange", ()=>Router.render());
  Router.render();
}

document.addEventListener("DOMContentLoaded", boot);
