/* PROGRESS + TYCOON ENGINE
   - Item mastery with spaced repetition (Leitner boxes): every word, colour, number range,
     position, reading skill… gets a box 1–5. Correct first try → next box, a miss → box 1.
   - Areas: items roll up into learning areas with a status: Solide / En progrès / À travailler / Peu vu.
   - Tycoon: coins and XP from real learning, player levels, shop stations to upgrade, income to collect.
   The same item engine tracks the tutor's own Atelier practice (keys like "tense:subjonctif"). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util;
  const PR = ARA.progress = {};
  const DAY = 864e5;
  PR.INTERVALS = [0, 0, 1, 3, 7, 14]; // days until due, by box (1..5)

  // ---------- item mastery ----------
  PR.record = function (bag, key, ok) {
    const it = bag[key] = bag[key] || { box: 1, right: 0, wrong: 0, hist: [] };
    if (ok) { it.right++; it.box = Math.min(5, it.box + 1); } else { it.wrong++; it.box = 1; }
    it.hist.push(ok ? 1 : 0); if (it.hist.length > 10) it.hist.shift();
    it.last = Date.now();
    it.due = it.last + PR.INTERVALS[it.box] * DAY;
    return it;
  };
  /* WHAT WE TALKED ABOUT: every key the child met in a lesson or a mission (not in the quiz, not in the tutor's
     tools), with when, in which lesson, and how often it was missed there. The quiz after a mission asks about these. */
  PR.cover = function (s, key, ok, lessonId) {
    const cv = s.covered = s.covered || {}, e = cv[key] = cv[key] || { n: 0, miss: 0 };
    e.n++; if (!ok) { e.miss++; e.missT = Date.now(); } e.t = Date.now(); if (lessonId) e.L = lessonId;
    const ks = Object.keys(cv); if (ks.length > 400) ks.sort((a, b) => cv[a].t - cv[b].t).slice(0, ks.length - 400).forEach(k => { delete cv[k]; });
    return e;
  };
  /* WHAT THE CHILD JUST DID in a mission, for the quiz that follows: the story questions they answered, the speaking
     prompts they had, the silly story they wrote, every tap round of the activities as it was asked (kind 'q' | 'parler'
     | 'rigolo' | 'round'). The same thing done again replaces the older entry. Kept per child, the last 160. */
  PR.did = function (s, e) {
    const P = s && s.progress; if (!P) return null;
    const L = e.L || (P.side && P.side.lessonId) || (P.current && P.current.lessonId); if (!L) return null;
    const w = s.work = s.work || [], k = w.findIndex(x => x.L === L && x.kind === e.kind && x.id === e.id);
    if (k >= 0) w.splice(k, 1);
    const out = Object.assign({}, e, { L: L, t: Date.now() }); w.push(out);
    if (w.length > 160) w.splice(0, w.length - 160);
    return out;
  };
  PR.due = (bag, now) => Object.keys(bag).filter(k => (bag[k].due || 0) <= (now || Date.now())).sort((a, b) => bag[a].box - bag[b].box || (bag[a].due || 0) - (bag[b].due || 0));

  PR.areaOf = function (key) {
    const [kind, val] = key.split(':');
    if (kind === 'c') return 'couleurs';
    if (kind === 'n') { const n = ARA.lex.nouns[val]; if (!n) return null; return n.cat === 'vet' ? 'vetements' : n.cat === 'ani' ? 'animaux' : 'nourriture'; }
    return { hab: 'habitats', num: 'nombres', graph: 'donnees', pos: 'positions', meteo: 'meteo', acc: 'accord', det: 'details', q: { lit: 'comprehension', inf: 'inference', ev: 'preuve' }[val], build: 'phrases', seq: 'sequence', route: 'consignes', create: 'creation', speak: 'parole' }[kind] || null;
  };
  PR.label = function (key) {
    const [kind, val] = key.split(':');
    const L = ARA.lex, FR = ARA.fr;
    try {
      if (kind === 'c') return L.colors[val].m;
      if (kind === 'n') return FR.np({ t: val }, { det: 'un' });
      if (kind === 'hab') return L.habitats[val].fr;
      if (kind === 'num') return 'nombres ' + val.replace('-', '–');
      if (kind === 'pos') return L.positions[val].fr;
      if (kind === 'meteo') return L.weather[val].fr;
      if (kind === 'acc') return { ms: 'masculin singulier', fs: 'féminin singulier', mp: 'masculin pluriel', fp: 'féminin pluriel' }[val];
      if (kind === 'tense') return ARA.conj.tenses[val].fr;
      if (kind === 'verb') return val;
      if (kind === 'topic') return (ARA.atelier.topics.find(t => t.id === val) || {}).title || val;
    } catch (e) { /* fall through */ }
    return (ARA.areas[PR.areaOf(key)] || {}).fr || key;
  };
  PR.numBucket = (n) => n <= 5 ? '1-5' : n <= 10 ? '6-10' : n <= 20 ? '11-20' : n <= 50 ? '21-50' : '51-100';

  PR.STATUS = {
    solid: { fr: 'Solide', en: 'Solid', cls: 'st-solid' },
    progress: { fr: 'En progrès', en: 'Getting there', cls: 'st-progress' },
    work: { fr: 'À travailler', en: 'Needs work', cls: 'st-work' },
    new: { fr: 'Peu vu', en: 'Not enough data yet', cls: 'st-new' }
  };
  function classify(n, acc) { if (n < 3) return 'new'; if (acc >= 0.85) return 'solid'; if (acc >= 0.6) return 'progress'; return 'work'; }

  // Aggregate items into areas. groupFn maps key → group id.
  PR.groups = function (bag, groupFn) {
    const out = {};
    Object.keys(bag).forEach(k => {
      const g = groupFn(k); if (!g) return;
      const it = bag[k];
      const o = out[g] = out[g] || { n: 0, right: 0, items: [], mastered: 0 };
      o.n += it.hist.length; o.right += it.hist.reduce((a, b) => a + b, 0);
      if (it.box >= 4) o.mastered++;
      o.items.push({ key: k, label: PR.label(k), box: it.box, acc: it.hist.length ? it.hist.reduce((a, b) => a + b, 0) / it.hist.length : 0, n: it.right + it.wrong });
    });
    Object.values(out).forEach(o => { o.acc = o.n ? o.right / o.n : 0; o.status = classify(o.n, o.acc); o.weak = o.items.filter(i => i.n >= 1 && (i.acc < 0.6 || i.box <= 1)).sort((a, b) => a.acc - b.acc); o.strong = o.items.filter(i => i.box >= 4); });
    return out;
  };

  // Student report: areas from items + speaking from tutor marks
  PR.studentReport = function (s) {
    s.items = s.items || {};
    const areas = PR.groups(s.items, PR.areaOf);
    const marks = s.obs.filter(o => o.mark && o.mark !== 'cont');
    if (marks.length) {
      const indep = marks.filter(o => o.mark === 'indep').length;
      const recent = marks.slice(-12);
      const acc = recent.filter(o => o.mark === 'indep').length / recent.length + recent.filter(o => o.mark === 'help').length / recent.length * 0.5;
      areas.parole = { n: marks.length, right: indep, acc: acc, status: classify(marks.length, acc), items: [], weak: [], strong: [], mastered: indep,
        detail: `${indep} independent · ${marks.filter(o => o.mark === 'help').length} with help · ${marks.filter(o => o.mark === 'revisit').length} revisit` };
    }
    const order = ['work', 'progress', 'new', 'solid'];
    const list = Object.keys(ARA.areas).map(id => Object.assign({ id: id }, ARA.areas[id], areas[id] || { n: 0, acc: 0, status: 'new', items: [], weak: [], strong: [], mastered: 0 }));
    const due = PR.due(s.items).length;
    return { list, due, needs: list.filter(a => a.status === 'work').concat(list.filter(a => a.status === 'progress')), solid: list.filter(a => a.status === 'solid'), order };
  };

  // Tutor (Atelier) report
  PR.tutorReport = function () {
    const w = ARA.store.db().tutor.workshop; w.items = w.items || {};
    const tenses = PR.groups(w.items, k => k.indexOf('tense:') === 0 ? k : null);
    const verbs = Object.keys(w.items).filter(k => k.indexOf('verb:') === 0).map(k => ({ key: k, label: k.slice(5), it: w.items[k] }));
    const topics = PR.groups(w.items, k => k.indexOf('topic:') === 0 ? k : null);
    return { tenses, topics, weakVerbs: verbs.filter(v => v.it.box <= 1 && v.it.wrong).map(v => v.label), strongVerbs: verbs.filter(v => v.it.box >= 4).map(v => v.label), due: PR.due(w.items).length, answered: w.answered, correct: w.correct };
  };

  // ---------- tycoon ----------
  PR.rates = { base: 12, firstTry: 1.5, repeat: 0.25, perStationLevel: 0.08, incomePerLevelHour: 3, incomeCapHours: 8, lesson: 60, xpActivity: 15, xpFirstTry: 10, xpLesson: 80, xpReview: 4, coinsReview: 3 };
  PR.xpNeed = (lv) => 60 + 40 * lv;
  PR.cost = (lv) => Math.round(25 * Math.pow(1.55, lv));
  PR.ensure = function (s) {
    s.items = s.items || {};
    s.coins = s.coins || 0; s.xp = s.xp || 0; s.level = s.level || 1;
    s.stations = s.stations || {};
    s.income = s.income || { last: Date.now() };
    s.coinLog = s.coinLog || {};
    return s;
  };
  PR.locLevels = (s, loc) => { const st = (s.stations || {})[loc] || {}; return Object.values(st).reduce((a, b) => a + b, 0); };
  PR.multiplier = (s, loc) => 1 + PR.rates.perStationLevel * PR.locLevels(s, loc);
  PR.lessonsDone = (s, unit) => ARA.curriculum.units.find(u => u.n === unit).lessons.filter(id => (s.progress.lessons[id] && s.progress.lessons[id].completedAt) || (s.placement.familiar || []).indexOf(id) >= 0).length;
  // Upgrades are capped by real learning: complete lessons in that unit to raise the cap.
  PR.maxStation = function (s, loc) {
    const DI = ARA.dire, dl = s.adult && DI && DI.lessonOfPlace[loc];
    if (dl) { if (s.adult.openAll) return 10; const S = DI.status(s, dl); return Math.min(10, 3 + (S.read ? 1 : 0) + (S.done >= S.total ? 3 : 0) + (S.taught ? 3 : 0)); } // tutor's lesson places
    const AD = ARA.adult, lv = AD && AD.levelOfLoc[loc];
    if (lv) return s.adult && s.adult.openAll ? 10 : Math.min(10, 3 + 2 * AD.missionsDone(s, lv)); // tutor's own town (Mon parcours)
    return ARA.store.db().tutor.teachAll ? 10 : Math.min(10, 3 + 2 * PR.lessonsDone(s, ARA.tycoon.locUnit[loc]));
  };
  PR.incomePerHour = (s) => Object.keys(s.stations || {}).reduce((a, loc) => a + PR.locLevels(s, loc), 0) * PR.rates.incomePerLevelHour;
  PR.pending = function (s) {
    PR.ensure(s);
    const hrs = Math.min(PR.rates.incomeCapHours, (Date.now() - s.income.last) / 3600e3);
    return Math.floor(hrs * PR.incomePerHour(s));
  };
  PR.collect = function (s) { const c = PR.pending(s); s.coins += c; s.income.last = Date.now(); ARA.store.save(); return c; };
  PR.upgrade = function (s, loc, id) {
    PR.ensure(s);
    const st = s.stations[loc] = s.stations[loc] || {};
    const lv = st[id] || 0; const c = PR.cost(lv);
    if (lv >= PR.maxStation(s, loc) || s.coins < c) return false;
    if (PR.locLevels(s, loc) === 0 && !s.income.started) { s.income.last = Date.now(); s.income.started = true; }
    s.coins -= c; st[id] = lv + 1; ARA.store.save(); return true;
  };
  // Gain XP; returns number of levels gained (each level also gives a star to spend on rewards)
  PR.gainXP = function (s, xp) {
    PR.ensure(s);
    s.xp += xp; let up = 0;
    while (s.xp >= PR.xpNeed(s.level)) { s.xp -= PR.xpNeed(s.level); s.level++; up++; s.stars.total++; }
    return up;
  };
  /* Reward an on-screen activity. key = lesson:step, loc = location for the multiplier.
     Repeating the same activity on the same day pays only a quarter. */
  PR.rewardActivity = function (s, key, loc, firstTry, read) {
    PR.ensure(s);
    const today = U.today();
    const again = s.coinLog[key] === today;
    s.coinLog[key] = today;
    let coins = PR.rates.base * (firstTry ? PR.rates.firstTry : 1) * PR.multiplier(s, loc) + 2 * (read || 0);
    if (again) coins *= PR.rates.repeat;
    const xp = Math.round((PR.rates.xpActivity + (firstTry ? PR.rates.xpFirstTry : 0)) * (again ? PR.rates.repeat : 1));
    coins = Math.max(1, Math.round(coins));
    s.coins += coins;
    const up = PR.gainXP(s, xp);
    ARA.store.save();
    return { coins, xp, up };
  };
  PR.reward = function (s, coins, xp) { PR.ensure(s); s.coins += coins; const up = PR.gainXP(s, xp); ARA.store.save(); return { coins, xp, up }; };
})(typeof window !== 'undefined' ? window : globalThis);
