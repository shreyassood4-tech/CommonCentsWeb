/* =========================================================================
   quizengine.js — randomised quiz delivery
   --------------------------------------------------------------------------
   Goal (per brief): never show the exact same quiz twice. For every set of
   questions (lesson Quick Checks, module Mastery Checks, the Start-Here
   diagnostic) we keep a POOL that is several times larger than the number of
   questions actually shown, then on each render we:

     1) de-duplicate the pool,
     2) randomly pick the display count,
     3) shuffle the question order, and
     4) shuffle each question's answer options (re-mapping the correct index,
        and preserving the optional `lessons` mastery mapping).

   So even a learner who only has the base questions still gets a fresh order
   and shuffled options every time; where a bank exists (data/quizbank.js) they
   also get different questions. Pure functions, no state, no dependencies
   beyond the question shape produced by q() in curriculum.js.
   ========================================================================= */

const Quiz = {
  /** Fisher–Yates in place. */
  _shuffle(arr){
    for(let i=arr.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [arr[i],arr[j]] = [arr[j],arr[i]];
    }
    return arr;
  },

  /** Stable key for a question (English text) so we can de-dupe pooled banks. */
  _key(qq){
    const t = qq && qq.q;
    return (t && (t.en || t)) || JSON.stringify(t);
  },

  /** Return a clone of the question with its options randomly re-ordered. */
  shuffleOptions(qq){
    const tagged = qq.opts.map((o,i)=>({ o, i }));
    this._shuffle(tagged);
    const answer = tagged.findIndex(x=>x.i === qq.answer);
    return Object.assign({}, qq, { opts: tagged.map(x=>x.o), answer });
  },

  /**
   * Build the question pool for a set: base questions + optional extra bank.
   * Deduplicated, original order preserved (used when we just want the pool).
   */
  pool(base, bank){
    const out = [], seen = new Set();
    [...(base||[]), ...(bank||[])].forEach(qq=>{
      if(!qq) return;
      const k = this._key(qq);
      if(seen.has(k)) return;
      seen.add(k); out.push(qq);
    });
    return out;
  },

  /**
   * Prepare the questions to actually render.
   * @param {Array} base   the original question set (defines the display count)
   * @param {Array} [bank] extra questions to draw from for variety
   * @param {number} [count] how many to show (defaults to base length)
   */
  prepare(base, bank, count){
    const all = this.pool(base, bank);
    const n = Math.min(count || (base ? base.length : all.length), all.length);
    const picked = this._shuffle(all.slice()).slice(0, n);
    return picked.map(qq => this.shuffleOptions(qq));
  }
};
