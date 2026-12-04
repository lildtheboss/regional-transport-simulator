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
     harder = full-sentence questions with several details; bonus = prize multiplier. */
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
  // Questions: the child's own review items (due first), topped up with familiar ones
  RC.questions = function (s, ctx, n) {
    const RV = ARA.review;
    let keys = RV.pickKeys(s, null, n + 4);
    const extra = ['c:rouge', 'c:bleu', 'c:vert', 'c:jaune', 'n:chat', 'n:chien', 'n:pomme', 'n:pull', 'num:1-5', 'pos:sous', 'pos:sur', 'n:lapin', 'c:noir', 'num:6-10'];
    keys = keys.concat(extra.filter(k => keys.indexOf(k) < 0));
    const out = [];
    for (const k of keys) {
      if (out.length >= n + 4) break;
      try { const q = RV.build(k, ctx); if (q) { if (q.textOpts) q.ans = q.textOpts.indexOf(q.right); out.push(q); } } catch (e) { /* skip */ }
    }
    if (ctx.harder) {
      // full sentences with several details (« Le lapin blanc porte un ruban bleu. »): every wrong picture shares a detail
      const G = ARA.gen, hc = Object.assign({}, ctx, { tier: Math.max(1, ctx.tier), b: Math.max(1, ctx.b), opt: { rounds: Math.ceil(n / 2) + 2 } });
      const gen = [];
      try { G.pickAnimal(hc).rounds.forEach(q => gen.push(Object.assign(q, { keys: ['n:' + q.clue.t, 'det:animal'] }))); } catch (e) { /* skip */ }
      try { G.pickColor(Object.assign({}, hc, { opt: { rounds: 3, shades: hc.tier >= 2 } })).rounds.forEach(q => gen.push(Object.assign(q, { keys: ['c:' + q.clue.c, 'n:' + q.clue.t] }))); } catch (e) { /* skip */ }
      const mixed = []; const a = ctx.rng.shuffle(out), g = ctx.rng.shuffle(gen);
      while (a.length || g.length) { if (g.length) mixed.push(g.shift()); if (g.length && mixed.length % 3 !== 0) mixed.push(g.shift()); if (a.length) mixed.push(a.shift()); }
      return mixed;
    }
    return ctx.rng.shuffle(out);
  };
})(typeof window !== 'undefined' ? window : globalThis);
