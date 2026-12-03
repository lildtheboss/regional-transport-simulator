/* LA COURSE DU QUARTIER — a reward game: the child races two neighbours; every right answer to a
   review question (French ↔ picture, from the child's own spaced review) boosts their car.
   Tickets: one per finished mission, or one for 1 ⭐ in Récompenses. Teaching mode (Tutor › Levels) = free races.
   The neighbours' speed adapts: after a loss they drive a little slower, after a win a little faster,
   so every child can win with effort. Silent and French-only, like the rest of the children's side. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const RC = ARA.race = {};
  RC.QUESTIONS = [6, 8, 8, 8];          // right answers needed to finish, by reading level (K, Gr 1, Gr 2, Gr 3)
  RC.SECONDS = [120, 105, 90, 80];      // how long the neighbours take to finish, by reading level (× speed factor)
  RC.PRIZE = [{ coins: 40, xp: 30, place: '1re place' }, { coins: 25, xp: 20, place: '2e place' }, { coins: 15, xp: 15, place: '3e place' }];
  RC.CARS = ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'orange'];
  RC.RIVALS = ['sami', 'ines', 'karim', 'lila', 'paul', 'leo'];

  RC.ensure = function (s) {
    // fill in missing fields IN PLACE (never replace the object: callers may hold a reference to it)
    const d = { tickets: 1, races: 0, wins: 0, podiums: 0, best: null, slow: 1, car: null, log: [] };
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
  // Seconds the neighbours need, for this child, today
  RC.rivalSeconds = (s, b) => RC.SECONDS[b] * RC.ensure(s).slow;
  // Finish: place 1–3, time in seconds; returns the prize given
  RC.finish = function (s, place, secs, right, asked) {
    const r = RC.ensure(s);
    r.races++; if (place === 1) r.wins++; if (place <= 3) r.podiums++;
    if (place === 1 && (r.best == null || secs < r.best)) r.best = Math.round(secs);
    // adaptive: lose → neighbours slower next time (more time to read); win → a little faster
    r.slow = Math.max(0.8, Math.min(1.8, r.slow * (place === 1 ? 0.94 : 1.12)));
    r.log.push({ t: new Date().toISOString(), place, secs: Math.round(secs), right, asked }); if (r.log.length > 30) r.log.shift();
    const pz = RC.PRIZE[place - 1] || RC.PRIZE[2];
    return ARA.progress.reward(s, pz.coins, pz.xp);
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
    return ctx.rng.shuffle(out);
  };
})(typeof window !== 'undefined' ? window : globalThis);
