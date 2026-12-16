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
  /* WHAT THE QUIZ ASKS: what this child met in their own lessons and missions (PR.cover → s.covered), not random
     words. Order: the last session's mission first, then what the child missed in lessons, then the rest of their
     lessons (older and already well known last). The quiz's own answers never count as « talked about ». */
  RC.QUIZZABLE = /^(c|n|pos|num|hab|meteo|acc):/;
  /* The words a lesson talks about: every noun and colour written in its French (story, captions, questions,
     tutor lines), as review keys. Used after what the child was scored on, so even a short lesson fills a quiz. */
  const VOCAB = {};
  RC.lessonVocab = function (id) {
    if (VOCAB[id]) return VOCAB[id];
    const LX = ARA.lex, CUR = ARA.curriculum, L = CUR && (CUR.byId[id] || (CUR.adventures || []).find(x => x.id === id));
    if (!L) return (VOCAB[id] = []);
    const forms = {};
    Object.keys(LX.nouns).forEach(k => { const n = LX.nouns[k]; if (k.charAt(0) === '_' || ['vet', 'acc', 'ani', 'nour', 'obj'].indexOf(n.cat) < 0 || (n.tier || 0) > 2) return; [n.sg, n.pl].forEach(f => { if (f) forms[f.toLowerCase()] = 'n:' + k; }); });
    Object.keys(LX.colors).forEach(k => { const c = LX.colors[k]; if (/ /.test(c.m) || (c.tier || 0) > 1) return; ['m', 'f', 'mp', 'fp'].forEach(g => { if (c[g]) forms[c[g].toLowerCase()] = 'c:' + k; }); });
    const out = {}, seen = new Set();
    const walk = (v, key) => { if (v == null || seen.has(v)) return; if (typeof v === 'string') { if (['id', 'type', 'gen', 'en', 'goal', 'skill', 'note', 'help'].indexOf(key) >= 0) return; v.toLowerCase().split(/[^a-zà-ÿœ]+/).forEach(w => { if (forms[w]) out[forms[w]] = (out[forms[w]] || 0) + 1; }); return; }
      if (typeof v === 'object') { seen.add(v); if (Array.isArray(v)) v.forEach(x => walk(x)); else Object.keys(v).forEach(k => { if (['en', 'goal', 'skill'].indexOf(k) < 0) walk(v[k], k); }); } };
    walk(L.steps); walk(L.quest);
    return (VOCAB[id] = Object.keys(out).sort((a, b) => out[b] - out[a] || a.localeCompare(b)));
  };
  /* WHAT THE CHILD JUST WORKED ON comes first: from the last session's missions (PR.did → s.work), the story
     questions they answered, the speaking prompts they had (★ prompts: the line and the same answer cards), and their
     own silly story (« Ton histoire : … Qu’est-ce que tu as choisi ? »). Mixed: story, own story, speaking, story… */
  const H = 36e5;
  RC.lastWork = function (s) {
    const work = (s && s.work) || [];
    if (!work.length) return [];
    const last = work[work.length - 1].t, Ls = [];
    for (let i = work.length - 1; i >= 0 && last - work[i].t < 12 * H; i--) if (Ls.indexOf(work[i].L) < 0) Ls.push(work[i].L);
    return Ls;   // the last session's missions, the latest first
  };
  const strip = (p) => p.replace(/^(Écoute et regarde|Écoute|Lis la question|Lis)\.\s*/, '');
  function speakQ(it, L, rng) {
    if (!it || !it.choose || !it.say || !it.choose.opts || it.choose.opts.length < 2) return null;
    const m = (ARA.parler.MAP || {})[L] || {}, who = it.voice === 'anon' || it.voice === 'self' ? null : ARA.characters[m.who] ? m.who : 'lila';
    const name = who ? ARA.characters[who].name : '';
    const prompt = strip(it.prompt).replace(/\{who\}/g, name || 'mon ami');
    const ord = rng.shuffle(it.choose.opts.map((_, i) => i));
    return { text: (who ? name + ' : ' : '') + '« ' + it.say + ' » ' + prompt, opts: ord.map(i => ({ html: ARA.acts.parler.block(it.choose.opts[i]) })), ans: ord.indexOf(it.choose.ans),
      key: 'mq:' + L + ':parler:' + it.id, keys: ['speak:' + it.lesson], say: it.model || it.say, what: 'parler' };
  }
  function storyQ(e) {
    const q = e.q || {}; if (!q.q) return null;
    const key = 'mq:' + e.L + ':q:' + e.id;
    if (q.kind === 'vf') return { text: q.q, textOpts: ['Vrai', 'Faux'], right: q.ans ? 'Vrai' : 'Faux', key, keys: ['q:lit'], what: 'q' };
    if (q.pics) return { text: q.q, opts: q.pics.map(W2), ans: q.ans, key, keys: ['q:lit'], what: 'q', shuffle: true };
    if (q.opts) return { text: q.q, textOpts: q.opts.slice(), right: q.opts[q.ans], key, keys: ['q:lit'], what: 'q', shuffle: true };
    return null;
  }
  const W2 = (p) => ARA.widgets.qPic(p);
  // a tap round of an activity (a picture to choose, things to count, a card to sort, a list to fill, a sentence to
  // build, an outfit, a place): the same words and the same choices, in a new order
  function roundQ(e) {
    const r = e.r || {}, key = 'mq:' + e.L + ':round:' + e.id;
    if (!r.text) return null;
    const q = { text: r.text, key, keys: r.keys || [], say: r.say, what: 'round', act: e.act, step: String(e.id).split(':')[0], shuffle: true, missedThere: !!e.miss };
    if (r.textOpts) { if (r.textOpts.indexOf(r.right) < 0) return null; return Object.assign(q, { textOpts: r.textOpts.slice(), right: r.right, pic: r.pic }); }
    if (!r.opts || !r.opts[r.ans]) return null;
    return Object.assign(q, { opts: r.opts.slice(), ans: r.ans });
  }
  RC.missionQs = function (s, rng) {
    const work = (s && s.work) || [], out = [];
    RC.lastWork(s).forEach(L => {
      const mine = work.filter(e => e.L === L), story = [], speak = [], silly = [], rounds = {};
      mine.forEach(e => {
        try {
          if (e.kind === 'round') { const q = roundQ(e); if (q) (rounds[q.step] = rounds[q.step] || []).push(q); }
          else if (e.kind === 'q') { const q = storyQ(e); if (q) story.push(q); }
          else if (e.kind === 'parler') { const it = ((ARA.parler.byId[e.bank] || {}).byId || {})[e.id], q = speakQ(it, L, rng); if (q) speak.push(q); }
          else if (e.kind === 'rigolo' && ARA.rigolo && ARA.rigolo.quizQs) silly.push(...ARA.rigolo.quizQs(e, rng));
        } catch (err) { /* skip this one */ }
      });
      // the mission's speaking step was all spoken prompts (no cards to touch): its ★ prompts for this place stand in
      if (!speak.length && mine.some(e => e.kind === 'parler')) {
        const bank = mine.find(e => e.kind === 'parler').bank, Ld = ARA.curriculum.byId[L], g = ARA.parler.gradeOf(s);
        ARA.parler.items(bank, g).filter(it => it.step === 1 && it.choose && (!it.ctx || !Ld || it.ctx.indexOf(Ld.loc) >= 0)).slice(0, 2).forEach(it => { const q = speakQ(it, L, rng); if (q) speak.push(q); });
      }
      // the activities' rounds: one from each activity in turn (not all the sorting first)
      const acts = Object.keys(rounds).map(k => rounds[k]), tap = [];
      for (let k = 0; acts.some(x => x.length); k++) { const x = acts[k % acts.length]; if (x.length) tap.push(x.shift()); }
      tap.sort((a, b) => (b.missedThere ? 1 : 0) - (a.missedThere ? 1 : 0));   // what the child missed there first
      story.concat(tap).forEach(q => { if (q.shuffle) { const n = (q.opts || q.textOpts).length, ord = rng.shuffle(Array.from({ length: n }, (_, i) => i)); if (q.opts) { q.opts = ord.map(i => q.opts[i]); q.ans = ord.indexOf(q.ans); } else q.textOpts = ord.map(i => q.textOpts[i]); } });
      const lists = [story, tap, silly, speak];
      for (let k = 0; lists.some(x => x.length); k++) { const x = lists[k % lists.length]; if (x.length) out.push(x.shift()); }
    });
    return out;
  };
  RC.plan = function (s) {
    const cv = (s && s.covered) || {}, LX = ARA.lex, items = (s && s.items) || {};
    const keys = Object.keys(cv).filter(k => RC.QUIZZABLE.test(k) && (k.indexOf('n:') !== 0 || (LX.nouns[k.slice(2)] && !/^_/.test(k.slice(2)) && ['vet', 'acc', 'ani', 'nour', 'obj'].indexOf(LX.nouns[k.slice(2)].cat) >= 0)));
    // the missions the child just worked in (their story, speaking, own story) count as the last session too
    const work = (s && s.work) || [], wLast = work.length ? work[work.length - 1].t : 0, worked = RC.lastWork(s);
    // after a mission: only what the child answered in it (the latest mission first), never words they only saw
    if (worked.length && keys.every(k => (cv[k].t || 0) - wLast < 12 * H)) {
      const mine = keys.filter(k => worked.indexOf(cv[k].L) >= 0 && wLast - (cv[k].t || 0) < 12 * H);
      return mine.sort((a, b) => worked.indexOf(cv[a].L) - worked.indexOf(cv[b].L) || (cv[b].miss ? 1 : 0) - (cv[a].miss ? 1 : 0) || a.localeCompare(b))
        .map(k => ({ key: k, recent: true, missed: !!cv[k].miss, L: cv[k].L, exact: true }));
    }
    if (!keys.length) return worked.reduce((a, L) => a.concat(RC.lessonVocab(L).filter(k => !a.some(m => m.key === k)).map(k => ({ key: k, recent: true, missed: false, L, text: true }))), []).slice(0, 14);
    const last = Math.max(wLast, ...keys.map(k => cv[k].t || 0));
    const lastL = new Set(keys.filter(k => last - (cv[k].t || 0) < 12 * H).map(k => cv[k].L).concat(last - wLast < 12 * H ? worked : []));     // the last session's lessons
    const score = (k) => { const e = cv[k], it = items[k] || {};
      return (lastL.has(e.L) && last - e.t < 12 * H ? 100 : 0) + (e.miss ? 40 + Math.min(20, e.miss * 5) - (e.missT && last - e.missT > 14 * 24 * H ? 20 : 0) : 0)
        + (it.box ? (5 - it.box) * 4 : 8) - Math.min(30, (last - e.t) / (24 * H)); };
    const scored = keys.sort((a, b) => score(b) - score(a) || a.localeCompare(b)).map(k => ({ key: k, recent: lastL.has(cv[k].L) && last - cv[k].t < 12 * H, missed: !!cv[k].miss, L: cv[k].L }));
    // then the words the same lessons talk about (the last session's lessons first), so a short lesson still fills a quiz
    const Ls = [...lastL].concat([...new Set(keys.map(k => cv[k].L))].filter(L => !lastL.has(L)));
    const more = [];
    Ls.forEach(L => RC.lessonVocab(L).forEach(k => { if (!cv[k] && !more.some(m => m.key === k)) more.push({ key: k, recent: lastL.has(L), missed: false, L, text: true }); }));
    // only what was just worked on when that is enough for a quiz (older lessons, clothes and colours from other
    // missions, stay out); older lessons only fill in a very short last session
    const recentK = scored.filter(x => x.recent), recentM = more.filter(x => x.recent);
    if (recentK.length + recentM.length >= 6) return recentK.concat(recentM.slice(0, Math.max(0, 14 - recentK.length)));
    return scored.concat(more.slice(0, Math.max(0, 14 - scored.length)));
  };
  /* A covered key, asked at this step's level: from step 3 a bare word is too easy, so a covered thing comes back in a
     sentence about that same thing (the pull in a colour, the rabbit in a place, the apples counted). */
  function richQ(key, ctx, step, s) {
    const RV = ARA.review, LX = ARA.lex, FR = ARA.fr, A = ARA.art, r = ctx.rng, [kind, val] = key.split(':');
    if (kind === 'c') {
      // a colour comes back on the thing it described in that lesson (the red pull, not a random red pencil)
      const cv = (s && s.covered) || {}, L0 = (cv[key] || {}).L;
      const own = Object.keys(cv).filter(k => k.indexOf('n:') === 0 && cv[k].L === L0).map(k => k.slice(2))
        .filter(t => LX.nouns[t] && ARA.reading.colourable(t) && LX.nouns[t].cat !== 'ani' && (!LX.nouns[t].colors || LX.nouns[t].colors.indexOf(val) >= 0));
      if (own.length && LX.colors[val]) {
        const t = r.pick(own), nn = LX.nouns[t];
        const pal = Object.keys(LX.colors).filter(c => c !== val && (!nn.colors || nn.colors.indexOf(c) >= 0) && (LX.colors[c].tier || 0) <= Math.max(1, ctx.tier, LX.colors[val].tier || 0) && !/ /.test(LX.colors[c].m));
        if (pal.length >= 2) {
          const target = { t, c: val }, opts = r.shuffle([val].concat(r.sample(pal, ctx.b === 0 ? 2 : 3))).map(c => ({ t, c }));
          return { text: ctx.b === 0 ? FR.np(target, { det: 'un' }) : 'Montre-moi ' + FR.np(target, { det: 'le' }) + '.', opts, ans: opts.findIndex(o => o.c === val), keys: [key, 'n:' + t], say: FR.cap(FR.np(target, { det: 'le' })) + '.' };
        }
      }
      if (ctx.exact) {
        // the colour of an animal of that lesson (« De quelle couleur est le lapin ? »), never a random thing in it
        const ani = Object.keys(cv).filter(k => k.indexOf('n:') === 0 && cv[k].L === L0).map(k => k.slice(2)).filter(t => LX.nouns[t] && LX.nouns[t].cat === 'ani' && (LX.nouns[t].colors || []).indexOf(val) >= 0 && LX.nouns[t].colors.length >= 3);
        if (!ani.length || !LX.colors[val]) return null;
        const t = r.pick(ani), nn = LX.nouns[t], cs = [val].concat(r.sample(nn.colors.filter(c => c !== val && LX.colors[c] && !/ /.test(LX.colors[c].m)), 2));
        if (cs.length < 3) return null;
        const words = r.shuffle(cs.map(c => FR.color(c, nn.g, false))), right = FR.color(val, nn.g, false);
        return { text: 'De quelle couleur est ' + FR.np({ t }, { det: 'le' }) + ' ?', pic: { t, c: val }, textOpts: words, right, keys: [key, 'n:' + t], say: FR.cap(FR.np({ t, c: val }, { det: 'le' })) + '.' };
      }
      return RV.build(key, ctx);
    }
    if (kind !== 'n' || step < 2 || ctx.exact) return RV.build(key, ctx);
    const nn = LX.nouns[val]; if (!nn) return null;
    if (nn.cat === 'ani') {
      const lms = ['banc', 'table', 'boite', 'arbre'].filter(t => A.landmarks[t]), lmT = r.pick(lms), P = Object.keys(A.landmarks[lmT].pos);
      const p = r.pick(P), others = r.sample(P.filter(x => x !== p), 2), spec = { t: val, c: nn.colors ? nn.colors[0] : undefined };
      const lm = { id: 'L', t: lmT, c: LX.nouns[lmT] && LX.nouns[lmT].colors ? LX.nouns[lmT].colors[0] : undefined, x: 500 };
      const poss = r.shuffle([p].concat(others)), text = FR.cap(FR.np(spec, { det: 'le' })) + ' est ' + FR.pos(p, { t: lmT, c: lm.c }) + '.';
      return { text, opts: poss.map(x => ({ scene: { bg: 'parc', landmarks: [lm], objects: [{ id: 'o', spec, pos: x, land: 'L' }] } })), ans: poss.indexOf(p), keys: [key, 'pos:' + p], say: text };
    }
    if (nn.cat === 'nour') {
      const n = r.int(2, Math.min(9, Math.max(3, ctx.numMax))), set = new Set([n]); let g = 0;
      while (set.size < 3 && g++ < 30) { const d = n + r.pick([-2, -1, 1, 2]); if (d >= 1 && d <= 10) set.add(d); }
      const nums = r.shuffle(Array.from(set)), text = 'Il y a ' + FR.qty(n, val) + '.';
      return { text, opts: nums.map(k => ({ t: val, n: k })), ans: nums.indexOf(n), keys: [key], say: text };
    }
    const pal = Object.keys(LX.colors).filter(c => (!nn.colors || nn.colors.indexOf(c) >= 0) && (LX.colors[c].tier || 0) <= Math.max(1, ctx.tier) && !/ /.test(LX.colors[c].m));
    if (pal.length < 3 || !ARA.reading.colourable(val)) return RV.build(key, ctx);
    const cs = r.sample(pal, ctx.b === 0 ? 3 : 4), target = { t: val, c: cs[0] }, opts = r.shuffle(cs).map(c => ({ t: val, c }));
    return { text: 'Montre-moi ' + FR.np(target, { det: 'le' }) + '.', opts, ans: opts.findIndex(o => o.c === cs[0]), keys: [key, 'c:' + cs[0]], say: FR.cap(FR.np(target, { det: 'le' })) + '.' };
  }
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
    const FAMILY = { c: 'couleur', n: 'mot', pos: 'position', num: 'nombreMot', hab: 'habitat', meteo: 'meteo', acc: 'accord' };
    // first: what this child met in their own lessons (the last mission first, then what they missed), one key at a time,
    // never twice in a quiz, never the same kind twice in a row
    const asked = recent.map(x => x.key).filter(Boolean), plan = RC.plan(s), mq = RC.missionQs(s, rng);
    const mission = (q) => { if (q.textOpts) q.ans = q.textOpts.indexOf(q.right); if (q.textOpts ? q.textOpts[q.ans] == null : !(q.opts && q.opts[q.ans])) return null; return Object.assign(q, { type: 'mission', covered: true, recentL: true, missed: !!q.missedThere, step: step }); };
    // first, what the child just did in the mission, as it was asked there (its story, its activities' rounds, their
    // own story, its speaking prompts)
    for (const q of mq) { if (asked.indexOf(q.key) < 0 && mission(q)) return q; }
    const fromPlan = (it, again) => {
      const fam = FAMILY[it.key.split(':')[0]];
      try { const q = richQ(it.key, Object.assign({}, ctx, { exact: !!it.exact }), step, s); if (q && (again || seen.indexOf(q.text) < 0) && (q.textOpts || (q.opts && q.opts[q.ans]))) { if (q.textOpts) q.ans = q.textOpts.indexOf(q.right); q.type = fam; q.key = it.key; q.covered = true; q.recentL = it.recent; q.missed = it.missed; q.step = step; return q; } } catch (e) { /* next */ }
      return null;
    };
    // when every covered thing has been asked once, they come back (a new variant: another place, another colour…);
    // random questions only fill in for a child with very little lesson history (fewer than 3 things)
    // (a word the mission's own questions already asked as it was met is not asked again in another form)
    const mqKeys = new Set([].concat(...mq.map(q => q.keys || [])));
    const fresh = plan.filter(it => asked.indexOf(it.key) < 0 && !(it.exact && mqKeys.has(it.key))), byAge = (k) => asked.lastIndexOf(k);
    const order = mq.length || plan.length < 3 ? fresh : fresh.concat(plan.filter(it => asked.indexOf(it.key) >= 0).sort((a, b) => byAge(a.key) - byAge(b.key)));
    for (const it of order) {
      if (asked.length && asked[asked.length - 1] === it.key) continue;
      const fam = FAMILY[it.key.split(':')[0]];
      if (lastTypes.length && lastTypes[lastTypes.length - 1] === fam && order.some(o => FAMILY[o.key.split(':')[0]] !== fam)) continue;
      const q = fromPlan(it, asked.indexOf(it.key) >= 0); if (q) return q;
    }
    // after a mission, once all of it was asked: the same questions again, the longest ago first (never new words)
    if (mq.length) {
      const back = mq.map(q => ({ key: q.key, q })).concat(plan.map(it => ({ key: it.key, it }))).filter(x => asked.indexOf(x.key) >= 0).sort((a, b) => byAge(a.key) - byAge(b.key));
      for (const x of back) {
        if (asked[asked.length - 1] === x.key && back.length > 1) continue;
        const q = x.q ? mission(x.q) : fromPlan(x.it, true); if (q) return q;
      }
    }
    // a child with little lesson history yet: their spaced review (every 3rd question on the lower steps, every 4th higher up),
    // otherwise questions of this step's kinds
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
  // the race / quiz log says how many questions came from the child's own lessons (for the tutor)
  RC.noteCovered = function (s, recent) { const e = RC.ensure(s).log.slice(-1)[0]; if (e) { e.fromLessons = (recent || []).filter(x => x.covered).length; e.n = (recent || []).length; } ARA.store.save(); };
  // for the tutor: what the next quiz will ask about, in order
  RC.preview = function (s, n) {
    const WHAT = { q: 'story question', rigolo: 'their own silly story', parler: 'speaking prompt', round: 'activity' };
    const ACTS = { pick: 'picture choice', pack: 'counting', sort: 'sorting', build: 'sentence blocks', dress: 'dressing', place: 'placing' };
    const all = RC.missionQs(s, ARA.util.rng(1)), mqKeys = new Set([].concat(...all.map(q => q.keys || [])));
    const mq = all.map(q => ({ key: q.key, label: (q.what === 'round' ? 'activity (' + (ACTS[q.act] || q.act) + ')' : WHAT[q.what]) + ': ' + q.text.replace(/ Qu’est-ce que tu as choisi \?$/, ''), recent: true, missed: !!q.missedThere, mission: true }));
    return mq.concat(RC.plan(s).filter(it => !(it.exact && mqKeys.has(it.key))).map(it => ({ key: it.key, label: ARA.progress.label(it.key), recent: it.recent, missed: it.missed, L: it.L }))).slice(0, n || 10);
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
