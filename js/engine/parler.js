/* SPEAKING BANKS — the recurring speaking lessons (« Raconte la suite », and the next two to come).
   A bank holds up to 20 authored items for each lesson at each grade (K = 0 … Grade 3 = 3): four prompts at each of
   five steps. ★ understand a model · ★★ complete a supported phrase · ★★★ say or ask it alone ·
   ★★★★ respond to a partner's new information · ★★★★★ transfer the skill to a new scene.
   The grade is the child's Speaking level (Tutor › Levels), so a tutor-selected level is always honoured.

   Picking (P.pick), per student, grade and lesson, remembered across sessions (s.parler):
   - unseen items first, then the least seen, then the longest ago; never the same item twice in one round;
   - two independent successes on DIFFERENT prompts at the current step → the next step (★★★★★ is the top);
   - after a supported answer (« With help ») → a different prompt at the same step, with less support;
   - after a miss (« Try again ») → the same skill one step lower with full support (the scaffold), and the missed step
     comes back later in a different context (a revisit, kept across sessions until it is served);
   - when no unused item is left at a step → an adjacent step; when none is left at all → the round ends and offers review.
   The round length (3, 4 or 6 turns) is separate from the bank size, so a tutor can play a shorter round. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util;
  const P = ARA.parler = { lessons: [], byId: {}, MAX: 20, STEPS: 5, ROUND: 4, ROUNDS: [3, 4, 6] };
  P.STARS = ['', '★', '★★', '★★★', '★★★★', '★★★★★'];
  P.STEP_EN = ['', 'understand a model', 'complete a supported phrase', 'say it alone', 'respond to new information', 'transfer to a new scene'];
  // the screen's default support at each step: frame + numbered cues · cues only · scene only
  P.SUPPORT = { 1: 'model', 2: 'frame', 3: 'cues', 4: 'cues', 5: 'none' };

  /* bank: { id, title, skill, grades: { 0: [items], 1: …, 2: …, 3: … }, … } */
  P.add = function (bank) {
    bank.byId = {};
    Object.keys(bank.grades).forEach(g => bank.grades[g].forEach((it, i) => {
      it.lesson = bank.id; it.grade = +g; it.skill = it.skill || bank.skill; it.rank = i;
      bank.byId[it.id] = it;
    }));
    P.lessons.push(bank); P.byId[bank.id] = bank;
    return bank;
  };
  P.items = (lesson, g) => ((P.byId[lesson] || {}).grades || {})[g] || [];
  P.gradeOf = (s) => U.clamp((ARA.store && ARA.store.effective ? ARA.store.effective(s) : (s.settings || {})).speak || 0, 0, 3);

  // ---------- memory: per student › lesson › grade ----------
  P.state = function (s, lesson, g) {
    s.parler = s.parler || {};
    const L = s.parler[lesson] = s.parler[lesson] || {};
    const R = L[g] = L[g] || { step: 1, seen: {}, last: {}, wins: {}, revisit: [], hist: [], top: false };
    R.seen = R.seen || {}; R.last = R.last || {}; R.wins = R.wins || {}; R.revisit = R.revisit || []; R.hist = R.hist || [];
    return R;
  };
  P.setStep = function (s, lesson, g, step) { const R = P.state(s, lesson, g); R.step = U.clamp(step, 1, P.STEPS); R.wins = {}; R.top = false; return R; };
  P.coverage = function (s, lesson, g) {
    const R = P.state(s, lesson, g), items = P.items(lesson, g);
    return { seen: items.filter(it => R.seen[it.id]).length, total: items.length,
      byStep: [1, 2, 3, 4, 5].map(st => ({ step: st, seen: items.filter(it => it.step === st && R.seen[it.id]).length, total: items.filter(it => it.step === st).length })) };
  };

  // ---------- a round ----------
  P.newRound = (n) => ({ id: Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), n: n || P.ROUND, k: 0, used: [], hist: [], next: null, ended: null });
  /* unseen first; among those, a prompt set in the mission's own place (it.ctx) first; then least seen, oldest, bank order */
  const fits = (it, ctx) => ctx && it.ctx && it.ctx.indexOf(ctx) >= 0 ? 0 : 1;
  const freshest = (R, ctx) => (a, b) => (R.seen[a.id] ? 1 : 0) - (R.seen[b.id] ? 1 : 0) || fits(a, ctx) - fits(b, ctx) || (R.seen[a.id] || 0) - (R.seen[b.id] || 0) || (R.last[a.id] || 0) - (R.last[b.id] || 0) || a.rank - b.rank;
  /* The next item, or null when the round is over ({ ended: 'done' | 'exhausted' } on the round). o.review: allow
     items already seen in earlier sessions, least recent first (an intentional review round). o.ctx: the mission's place
     (boutique, refuge, marche, place, parc, cabane), so that among equally fresh prompts the one set there comes first. */
  P.pick = function (s, lesson, g, round, o) {
    o = o || {};
    if (round.k >= round.n) { round.ended = 'done'; return null; }
    const R = P.state(s, lesson, g), items = P.items(lesson, g);
    const free = (st) => items.filter(it => it.step === st && round.used.indexOf(it.id) < 0);
    let want = R.step, support = P.SUPPORT[R.step], why = 'level', not = null, revisit = null;
    if (round.next) { want = round.next.step; support = round.next.support; why = round.next.why; not = round.next.not; }
    else {
      // a missed step comes back later, in another context: not right after the miss, and not the same item
      const due = R.revisit.find(v => v.at == null || v.at < round.k || v.round !== round.id);
      if (due && free(due.step).some(it => it.id !== due.from && it.kind !== due.kind)) { revisit = due; want = due.step; support = P.SUPPORT[due.step]; why = 'revisit'; }
    }
    let pool = free(want).filter(it => it.id !== not && (!revisit || (it.id !== revisit.from && it.kind !== revisit.kind)));
    if (!pool.length) {   // this step is used up in this round: an adjacent step
      const alt = [want - 1, want + 1].filter(x => x >= 1 && x <= P.STEPS).find(x => free(x).length);
      if (alt == null) { round.ended = 'exhausted'; return null; }
      want = alt; pool = free(alt); support = P.SUPPORT[alt]; why = 'adjacent';
    }
    if (o.review) pool.sort((a, b) => (R.last[a.id] || 0) - (R.last[b.id] || 0) || a.rank - b.rank);
    else pool.sort(freshest(R, o.ctx));
    const it = pool[0];
    if (revisit) R.revisit.splice(R.revisit.indexOf(revisit), 1);
    round.next = null; round.used.push(it.id);
    return { id: it.id, step: it.step, support: support, why: why };
  };
  /* Record one turn. res: 'indep' | 'help' | 'miss'. how: 'tap' (an on-screen choice) or 'oral' (the tutor heard it).
     Returns { advanced, step, top }. */
  P.mark = function (s, lesson, g, round, cur, res, how) {
    const R = P.state(s, lesson, g), it = (P.byId[lesson] || {}).byId[cur.id];
    if (!it) return { advanced: false, step: R.step };
    const now = Date.now();
    R.seen[it.id] = (R.seen[it.id] || 0) + 1; R.last[it.id] = now;
    if (ARA.progress && ARA.progress.did) ARA.progress.did(s, { kind: 'parler', id: it.id, bank: lesson });
    R.hist.push({ id: it.id, step: it.step, res: res, how: how || 'oral', t: now, why: cur.why }); if (R.hist.length > 200) R.hist.shift();
    round.hist.push({ id: it.id, step: it.step, res: res, support: cur.support, why: cur.why }); round.k++;
    let advanced = false;
    if (res === 'indep') {
      const w = R.wins[it.step] = R.wins[it.step] || [];
      if (w.indexOf(it.id) < 0) w.push(it.id);
      if (it.step === R.step && w.length >= 2) {
        if (R.step < P.STEPS) { R.step++; advanced = true; } else R.top = true;
      }
    } else if (res === 'help') {
      round.next = { step: it.step, support: 'less', why: 'after-help', not: it.id };
    } else if (res === 'miss') {
      round.next = { step: Math.max(1, it.step - 1), support: 'more', why: 'scaffold', not: it.id };
      if (!R.revisit.some(v => v.step === it.step)) R.revisit.push({ step: it.step, from: it.id, kind: it.kind, at: round.k, round: round.id });
    }
    return { advanced: advanced, step: R.step, top: R.top };
  };

  // ---------- the recurring speaking step in every mission ----------
  /* One speaking lesson per mission. P.MAP (content/parler-map.js) gives each mission the lesson that fits its story
     and a line from the story's character that sets up the reason to speak (the « bridge »); a mission not in the map
     takes the lessons in turn. The step goes right after the mission's first story picture (or after MAP.after), and
     its minutes come off the longest activities, so the mission keeps its length (45–75 min). */
  P.MAP = {};
  P.weave = function (L) {
    if (!P.lessons.length || !L || L.steps.some(st => st.type === 'parler')) return;
    const m = P.MAP[L.id] || {};
    const bank = P.byId[m.bank] || P.lessons[((L.unit || 1) * 4 + (L.n || 1)) % P.lessons.length];
    const step = { id: 'parler', type: 'parler', lesson: bank.id, title: bank.title, min: 6, core: true, woven: true, skill: 'parole',
      goal: bank.goal, tutor: { fr: bank.tutorFr, en: bank.tutorEn }, ctx: m.ctx || L.loc || null,
      bridge: m.fr ? { who: m.who, fr: m.fr, en: m.en } : null };
    const iAfter = m.after ? L.steps.findIndex(st => st.id === m.after) : -1;
    const iStory = L.steps.findIndex(st => st.type === 'story');
    const iWarm = L.steps.findIndex(st => st.id === 'lis1');
    const at = iAfter >= 0 ? iAfter + 1 : iStory >= 0 ? iStory + 1 : (iWarm >= 0 ? iWarm + 1 : Math.min(1, L.steps.length));
    L.steps.splice(at, 0, step);
    let debt = step.min;
    for (let round = 0; round < 4 && debt > 0; round++) L.steps.filter(st => !st.woven).sort((a, b) => b.min - a.min).forEach(st => { if (debt > 0 && st.min >= 5) { st.min--; debt--; } });
    if (L.short) {
      const prev = L.steps.slice(0, at).reverse().find(st => L.short.indexOf(st.id) >= 0);
      const k = prev ? L.short.indexOf(prev.id) : -1;
      L.short.splice(k >= 0 ? k + 1 : Math.min(1, L.short.length), 0, 'parler');
    }
  };
  P.weaveAll = () => (ARA.curriculum ? ARA.curriculum.lessons : []).forEach(P.weave);
})(typeof window !== 'undefined' ? window : globalThis);
