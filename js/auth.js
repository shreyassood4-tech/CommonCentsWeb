/* =========================================================================
   auth.js — authentication service
   --------------------------------------------------------------------------
   ASSUMPTION (stated clearly, as the brief asks):

   A CAS project needs something that (a) runs with zero setup so volunteers
   can open it offline at a workshop, and (b) can later sync across devices
   through a real backend. So this file exposes ONE clean interface — Auth —
   with TWO interchangeable back ends:

     • LocalAuthProvider  (DEFAULT, active now)
         Email + password accounts stored in localStorage. Passwords are
         salted+hashed with SHA-256 via the Web Crypto API (never stored in
         clear text). This is enough for a demo / single-device offline use
         and requires NO server. It is NOT a substitute for real server-side
         auth in production.

     • FirebaseAuthProvider (DROP-IN, commented below)
         To get true cross-device sync, create a free Firebase project, paste
         the config into firebaseConfig, include the Firebase SDK in
         index.html, and set  Auth.use(FirebaseAuthProvider).  store.js is
         written against the same Auth + Store interface, so progress,
         budgets and badges then sync automatically through Firestore.

   The rest of the app NEVER talks to a provider directly — only to `Auth`.
   That indirection is what makes the backend swap a one-line change.
   ========================================================================= */

/* ---------- tiny crypto helper (no passwords stored in clear text) ---------- */
async function sha256(text){
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
}

/* ============================ LOCAL PROVIDER ============================ */
const LocalAuthProvider = {
  USERS_KEY:   "cc_users",      // { email: {id,name,email,salt,hash,lang,createdAt} }
  SESSION_KEY: "cc_session",    // current user id

  _users(){ try{ return JSON.parse(localStorage.getItem(this.USERS_KEY)) || {}; }catch{ return {}; } },
  _saveUsers(u){ localStorage.setItem(this.USERS_KEY, JSON.stringify(u)); },

  async signUp({ name, email, password }){
    email = (email||"").trim().toLowerCase();
    if(!name || !email || !password) throw new Error("Please fill in every field.");
    if(password.length < 6) throw new Error("Password must be at least 6 characters.");
    const users = this._users();
    if(users[email]) throw new Error("An account with this email already exists.");
    const salt = crypto.getRandomValues(new Uint32Array(2)).join("-");
    const hash = await sha256(salt + password);
    const id = "u_" + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
    users[email] = { id, name, email, salt, hash, lang:I18N.lang, createdAt:Date.now() };
    this._saveUsers(users);
    localStorage.setItem(this.SESSION_KEY, id);
    return this._publicUser(users[email]);
  },

  async signIn({ email, password }){
    email = (email||"").trim().toLowerCase();
    const users = this._users();
    const u = users[email];
    if(!u) throw new Error("No account found for that email.");
    const hash = await sha256(u.salt + password);
    if(hash !== u.hash) throw new Error("Incorrect password. Please try again.");
    localStorage.setItem(this.SESSION_KEY, u.id);
    return this._publicUser(u);
  },

  signOut(){ localStorage.removeItem(this.SESSION_KEY); },

  current(){
    const id = localStorage.getItem(this.SESSION_KEY);
    if(!id) return null;
    const u = Object.values(this._users()).find(x=>x.id===id);
    return u ? this._publicUser(u) : null;
  },

  patchProfile(patch){
    const cur = this.current(); if(!cur) return;
    const users = this._users();
    const entry = Object.values(users).find(x=>x.id===cur.id);
    if(entry){ Object.assign(entry, patch); this._saveUsers(users); }
  },

  // "Password reset" — local demo can only confirm the email exists.
  async requestReset(email){
    email = (email||"").trim().toLowerCase();
    const exists = !!this._users()[email];
    // In Firebase this calls sendPasswordResetEmail(auth, email).
    return exists;
  },

  _publicUser(u){ return { id:u.id, name:u.name, email:u.email, lang:u.lang }; }
};

/* ========================== FIREBASE PROVIDER (template) ==========================
   Uncomment, add the SDK to index.html, fill firebaseConfig, then:
       Auth.use(FirebaseAuthProvider)
   ---------------------------------------------------------------------------------
   const firebaseConfig = { apiKey:"…", authDomain:"…", projectId:"…", appId:"…" };
   const FirebaseAuthProvider = {
     async signUp({name,email,password}){
       const cred = await firebase.auth().createUserWithEmailAndPassword(email,password);
       await cred.user.updateProfile({ displayName:name });
       return { id:cred.user.uid, name, email };
     },
     async signIn({email,password}){
       const cred = await firebase.auth().signInWithEmailAndPassword(email,password);
       return { id:cred.user.uid, name:cred.user.displayName, email };
     },
     signOut(){ return firebase.auth().signOut(); },
     current(){ const u=firebase.auth().currentUser; return u && {id:u.uid,name:u.displayName,email:u.email}; },
     requestReset(email){ return firebase.auth().sendPasswordResetEmail(email).then(()=>true); },
     patchProfile(){}  // profile prefs live in Firestore via Store
   };
   ================================================================================= */

/* ============================ PUBLIC FACADE ============================ */
const Auth = {
  _p: LocalAuthProvider,                 // active provider
  _subs: [],                             // listeners notified on sign-in/out
  use(provider){ this._p = provider; },  // swap backend in one line

  onChange(fn){ this._subs.push(fn); },
  _notify(){ const u=this.current(); this._subs.forEach(fn=>fn(u)); },

  async signUp(d){ const u=await this._p.signUp(d); this._notify(); return u; },
  async signIn(d){ const u=await this._p.signIn(d); this._notify(); return u; },
  signOut(){ this._p.signOut(); this._notify(); },
  current(){ return this._p.current(); },
  patchProfile(p){ return this._p.patchProfile?.(p); },
  requestReset(e){ return this._p.requestReset(e); }
};
