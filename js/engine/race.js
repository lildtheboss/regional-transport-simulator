/* LA COURSE DU QUARTIER — a reward game: the child races two neighbours; every right answer to a
   review question (French ↔ picture, from the child's own spaced review) boosts their car.
   Tickets: one per finished mission, or one for 1 ⭐ in Récompenses. Teaching mode (Tutor › Levels) = free races.
   The neighbours' speed adapts: after a loss they drive a little slower, after a win a little faster,
   so every child can win with effort. Silent and French-only, like the rest of the children's side. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const RC = ARA.race = {};
  RC.QUESTIONS = [6, 8, 10, 10];        // right answers needed to finish, by reading level (K, Gr 1, Gr 2, Gr 3)
  RC.READ = [1.5, 1.2, 1, 1];           // more time per question for younger readers
  /* Difficulty, chosen in the garage. perQ = the neighbours' seconds per question (before adapting);
     catchUp = how strongly a neighbour who falls behind speeds up (keeps races close);
     harder = the ladder starts a step higher (see RC.startStep); bonus = prize multiplier. */
  RC.MODES = [
    { id: 'tranquille', fr: 'Tranquille', icon: '🐢', perQ: 13, catchUp: 0, harder: false, bonus: 1 },
    { id: 'normal', fr: 'Normal', icon: '🚗', perQ: 6.5, catchUp: 1.2, harder: false, bonus: 1.25 },
    { id: 'rapide', fr: 'Rapide', icon: '🏎️', perQ: 4.6, catchUp: 1.8, harder: true, bonus: 1.6 },
    { id: 'champion', fr: 'Champion', icon: '🚀', perQ: 3.4, catchUp: 2.4, harder: true, bonus: 2.2 }
  ];
  RC.PRIZE = [{ coins: 40, xp: 30, place: '1re place' }, { coins: 25, xp: 20, place: '2e place' }, { coins: 15, xp: 15, place: '3e place' }];
  RC.CARS = ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'orange'];
  RC.RIVALS = ['sami', 'ines', 'karim', 'lila', 'paul', 'leo'];

  RC.ensure = function (s) {
    // fill in missing fields IN PLACE (never replace the object: callers may hold a reference to it)
    const d = { tickets: 1, races: 0, wins: 0, podiums: 0, best: null, slow: 1, car: null, log: [], mode: 1, adapt: [1, 1, 1, 1], bestBy: [null, null, null, null] };
    s.race = s.race || {};
    Object.keys(d).forEach(k => { if (s.race[k] === undefined) s.race[k] = d[k]; });
    return s.race;
  };
  RC.free = () => !!(ARA.store && ARA.store.db() && ARA.store.db().tutor.teachAll);
  RC.canRace = (s) => RC.free() || RC.ensure(s).tickets > 0;
  RC.grant = function (s, n) { RC.ensure(s).tickets += (n || 1); };
  RC.buyTicket = function (s) {
    if (ARA.store.available(s) < 1) return false;
    s.stars.spent = (s.stars.spent || 0) + 1; RC.ensure(s).tickets++; ARA.store.save(); return true;
  };
  /* Quiz style (Tutor › Levels › La course): same tickets, questions, ladder and prizes, but no cars and no
     neighbours — for a child who doesn't like cars or racing. The prize follows first-try answers. */
  RC.isQuiz = (s) => !!(ARA.store && ARA.store.effective(s).raceStyle === 'quiz');
  RC.label = (s) => RC.isQuiz(s) ? { icon: '🧠', name: 'Le quiz', full: 'Le grand quiz', go: 'On fait le quiz !', ticket: 'pour le quiz' }
    : { icon: '🏁', name: 'La course', full: 'La course du quartier', go: 'On fait la course !', ticket: 'pour la course' };
  RC.QUIZ_MEDAL = [0.8, 0.5];           // first-try share for 🥇 / 🥈 (below = 🥉)
  RC.finishQuiz = function (s, secs, first, asked, mi) {
    const r = RC.ensure(s); mi = mi == null ? r.mode : mi;
    const acc = asked ? first / asked : 0;
    const place = acc >= RC.QUIZ_MEDAL[0] ? 1 : acc >= RC.QUIZ_MEDAL[1] ? 2 : 3;
    r.quizzes = (r.quizzes || 0) + 1; if (place === 1) r.quizGold = (r.quizGold || 0) + 1;
    r.log.push({ t: new Date().toISOString(), quiz: true, place, secs: Math.round(secs), right: first, asked, mode: RC.MODES[mi].id }); if (r.log.length > 30) r.log.shift();
    const pz = RC.PRIZE[place - 1], bonus = RC.MODES[mi].bonus;
    return Object.assign({ place }, ARA.progress.reward(s, Math.round(pz.coins * bonus), Math.round(pz.xp * bonus)));
  };
  RC.useTicket = function (s) { const r = RC.ensure(s); if (RC.free()) return true; if (r.tickets <= 0) return false; r.tickets--; ARA.store.save(); return true; };
  RC.mode = (s) => RC.MODES[Math.max(0, Math.min(RC.MODES.length - 1, RC.ensure(s).mode))];
  // Seconds the faster neighbour needs to finish (without catching up), for this child, this mode
  RC.rivalSeconds = function (s, b, m) {
    const r = RC.ensure(s), mi = m == null ? r.mode : m;
    return RC.QUESTIONS[b] * RC.MODES[mi].perQ * RC.READ[b] * r.adapt[mi];
  };
  /* Finish: place 1–3, the child's time, and the faster neighbour's planned time. Returns the prize.
     Adapting (per mode): after a win, the next race is set so the neighbours would arrive just after the child's
     time (a big win tightens a lot); after a loss they slow down a little. */
  RC.finish = function (s, place, secs, right, asked, mi, plan) {
    const r = RC.ensure(s); mi = mi == null ? r.mode : mi;
    r.races++; if (place === 1) r.wins++; if (place <= 3) r.podiums++;
    if (place === 1 && (r.best == null || secs < r.best)) r.best = Math.round(secs);
    if (place === 1 && (r.bestBy[mi] == null || secs < r.bestBy[mi])) r.bestBy[mi] = Math.round(secs);
    const a = r.adapt[mi];
    if (place === 1) r.adapt[mi] = a * Math.max(0.6, Math.min(0.97, plan ? secs / plan + 0.08 : 0.94));
    else r.adapt[mi] = a * 1.1;
    r.adapt[mi] = Math.max(0.35, Math.min(2, r.adapt[mi]));
    r.slow = r.adapt[mi];
    r.log.push({ t: new Date().toISOString(), place, secs: Math.round(secs), right, asked, mode: RC.MODES[mi].id }); if (r.log.length > 30) r.log.shift();
    const pz = RC.PRIZE[place - 1] || RC.PRIZE[2];
    const bonus = RC.MODES[mi].bonus;
    return ARA.progress.reward(s, Math.round(pz.coins * bonus), Math.round(pz.xp * bonus));
  };
  /* THE LADDER: questions get harder as the child gets them right.
     Five steps; each uses longer French (text level b), bigger numbers and new kinds of questions.
     Two first-try right answers in a row = one step up; two misses on a step = one step down. */
  RC.LADDER = [
    { b: 0, tier: 0, num: 10, types: ['mot', 'couleur', 'nombre', 'animal'] },
    { b: 1, tier: 1, num: 20, types: ['couleur', 'position', 'animal', 'nombreMot', 'mot', 'nombre'] },
    { b: 2, tier: 1, num: 50, types: ['position', 'accord', 'meteo', 'animal', 'nombre', 'couleur', 'nombreMot'] },
    { b: 3, tier: 2, num: 100, types: ['animal', 'nuance', 'habitat', 'accord', 'nombre', 'meteo', 'position'] },
    { b: 3, tier: 2, num: 100, types: ['animal', 'nuance', 'habitat', 'accord', 'nombre', 'position', 'nombreMot'], top: true }
  ];
  RC.STEP_UP = 2; RC.STEP_DOWN = 2;
  // where the ladder starts: by reading level and difficulty (Tranquille starts one step lower, Champion one higher)
  RC.startStep = (b, mi) => Math.max(0, Math.min(4, b - 1 + [-1, 0, 1, 1][mi]));
  const POS = ['sous', 'sur', 'devant', 'derriere', 'cote', 'dans'];
  const BUCKETS = [[10, '1-5', '6-10'], [20, '11-20'], [50, '21-50'], [100, '51-100']];
  const bucketFor = (L, rng) => { const ok = BUCKETS.filter(x => x[0] <= L.num); const last = ok[ok.length - 1]; return rng.pick(last.slice(1)); };
  RC.makeQ = function (s, step, rng, set, recent) {
    const L = RC.LADDER[Math.max(0, Math.min(RC.LADDER.length - 1, step))];
    const RV = ARA.review, G = ARA.gen, LX = ARA.lex, FR = ARA.fr;
    const ctx = { rng, set, band: ['k', 'g1', 'g2', 'g3'][L.b], b: L.b, tier: Math.max(L.tier, set.vocab || 0), numMax: L.num, opt: {} };
    recent = recent || [];
    const lastTypes = recent.slice(-2).map(x => x.type), seen = recent.map(x => x.text);
    const build = {
      mot: () => { const pool = Object.keys(LX.nouns).filter(k => ['ani', 'nour', 'vet', 'obj'].indexOf(LX.nouns[k].cat) >= 0 && (LX.nouns[k].tier || 0) <= Math.max(1, ctx.tier)); return RV.build('n:' + rng.pick(pool), ctx); },
      couleur: () => { if (L.b === 0) return RV.build('c:' + rng.pick(['rouge', 'bleu', 'jaune', 'vert', 'noir', 'blanc', 'orange', 'rose']), ctx); const q = G.pickColor(Object.assign({}, ctx, { opt: { rounds: 1 } })).rounds[0]; return Object.assign(q, { keys: ['c:' + q.clue.c, 'n:' + q.clue.t] }); },
      nuance: () => { const q = G.pickColor(Object.assign({}, ctx, { tier: 2, opt: { rounds: 1, shades: true } })).rounds[0]; return Object.assign(q, { keys: ['c:' + q.clue.c, 'n:' + q.clue.t] }); },
      nombre: () => {
        const q = G.countRound(Object.assign({}, ctx, { opt: { rounds: 1, max: L.num } })).rounds[0];
        const t = q.spec.t;
        const nn = LX.nouns[t], de = nn.v && !nn.ha ? 'd’' : 'de '; // « Combien d’œufs ? » but « Combien de hérissons ? »
        return { text: L.b === 0 ? 'Combien ?' : 'Combien ' + de + nn.pl + ' ?', pic: q.spec, textOpts: q.labels, ans: q.ans, right: q.labels[q.ans], keys: ['num:' + ARA.progress.numBucket(q.spec.n)] };
      },
      nombreMot: () => RV.build('num:' + bucketFor(L, rng), ctx),
      position: () => RV.build('pos:' + rng.pick(POS), ctx),
      animal: () => { const q = G.pickAnimal(Object.assign({}, ctx, { opt: { rounds: 1 } })).rounds[0]; return Object.assign(q, { keys: ['n:' + q.clue.t, 'det:animal'] }); },
      accord: () => { const q = G.pickAgree(ctx).rounds[0]; return Object.assign(q, { keys: [q.akey] }); },
      meteo: () => RV.build('meteo:' + rng.pick(['chaud', 'froid', 'pluie', 'neige']), ctx),
      habitat: () => RV.build('hab:' + rng.pick(Object.keys(LX.habitats)), ctx)
    };
    // regularly (every 3rd question on the lower steps, every 4th higher up): something from the child's own
    // spaced review, at this step's text level. It counts as its kind (colour, number…) so kinds never repeat back to back.
    const FAMILY = { c: 'couleur', n: 'mot', pos: 'position', num: 'nombreMot', hab: 'habitat', meteo: 'meteo', acc: 'accord' };
    if (recent.length % (step >= 3 ? 4 : 3) === 2) {
      // from step 3 on, only kinds whose French gets longer with the level (a bare « Un pull » is too easy up there)
      const due = RV.pickKeys(s, null, 6).filter(k => (step >= 3 ? /^(pos|hab|meteo|acc):/ : step >= 2 ? /^(c|pos|num|hab|meteo|acc):/ : /^(c|n|pos|num|hab|meteo|acc):/).test(k));
      for (const k of rng.shuffle(due)) {
        const fam = FAMILY[k.split(':')[0]];
        if (lastTypes.indexOf(fam) >= 0) continue;
        try { const q = RV.build(k, ctx); if (q && seen.indexOf(q.text) < 0) { if (q.textOpts) q.ans = q.textOpts.indexOf(q.right); q.type = fam; q.review = true; q.step = step; return q; } } catch (e) { /* next */ }
      }
    }
    const types = rng.shuffle(L.types);
    for (let tries = 0; tries < 24; tries++) {
      const type = types[tries % types.length];
      if (tries < types.length && lastTypes.indexOf(type) >= 0) continue; // never the same kind twice in a row
      try {
        const q = build[type]();
        if (!q || seen.indexOf(q.text) >= 0) continue;
        if (q.textOpts && q.ans == null) q.ans = q.textOpts.indexOf(q.right);
        if (q.textOpts ? q.textOpts[q.ans] == null : !(q.opts && q.opts[q.ans])) continue;
        q.type = type; q.step = step;
        return q;
      } catch (e) { /* try another kind */ }
    }
    const q = RV.build('c:rouge', ctx); q.type = 'couleur'; q.step = step; return q;
  };
  // Move on the ladder after an answer (first try only). Returns +1, -1 or 0.
  RC.climb = function (R, firstTryRight) {
    if (firstTryRight) { R.streak++; R.missesHere = 0; if (R.streak >= RC.STEP_UP && R.step < RC.LADDER.length - 1) { R.step++; R.streak = 0; R.maxStep = Math.max(R.maxStep, R.step); return 1; } return 0; }
    R.streak = 0; R.missesHere++;
    if (R.missesHere >= RC.STEP_DOWN && R.step > 0) { R.step--; R.missesHere = 0; return -1; }
    return 0;
  };
  // A batch of questions climbing the ladder as if every answer were right (used by the checks)
  RC.questions = function (s, ctx, n, step) {
    const out = [], R = { step: step == null ? RC.startStep(ctx.b, 1) : step, streak: 0, missesHere: 0, maxStep: 0 };
    for (let i = 0; i < n; i++) { const q = RC.makeQ(s, R.step, ctx.rng, ctx.set || {}, out); out.push(q); RC.climb(R, true); }
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
