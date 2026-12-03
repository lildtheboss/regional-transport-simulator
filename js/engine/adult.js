/* MON PARCOURS ENGINE — the tutor's own game (CEFR A1 → C2).
   Content files (content/adult/*.js) register levels with AD.addLevel(level, lessons).
   The tutor plays as db.tutor.learner: a student-shaped record (coins, XP, shops, item mastery)
   that never appears in the children's lists. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const AD = ARA.adult = { levels: [], lessons: [], byId: {}, levelById: {}, levelOfLoc: {}, chunkById: {} };
  const DAY = 864e5;

  AD.addLevel = function (level, lessons) {
    level.lessons = lessons.map(l => l.id);
    level.n = AD.levels.length;
    AD.levels.push(level);
    AD.levelById[level.id] = level;
    AD.levelOfLoc[level.place] = level.id;
    lessons.forEach((l, i) => {
      l.level = level.id; l.place = level.place; l.n = i + 1;
      AD.lessons.push(l); AD.byId[l.id] = l;
      (l.chunks || []).forEach(c => { c.lesson = l.id; c.level = level.id; AD.chunkById[c.id] = c; });
    });
  };

  // The nine steps of every mission (the player renders them from the lesson data)
  AD.STEPS = [
    { id: 'briques', type: 'briques', fr: 'Les briques', en: 'Useful word groups' },
    { id: 'associe', type: 'associe', fr: 'Associe', en: 'Match French ↔ English' },
    { id: 'empilage', type: 'empilage', fr: 'Comment ça s’empile', en: 'How the blocks stack' },
    { id: 'empile', type: 'empile', fr: 'Empile !', en: 'Build sentences from English' },
    { id: 'dialogue', type: 'dialogue', fr: 'Conversation', en: 'Choose the right reply' },
    { id: 'lecture', type: 'lecture', fr: 'Lecture', en: 'Read and answer' },
    { id: 'trous', type: 'trous', fr: 'Les trous', en: 'Fill the gap' },
    { id: 'parle', type: 'parle', fr: 'À toi de parler', en: 'Say it aloud, then compare' },
    { id: 'defi', type: 'defi', fr: 'Le défi', en: 'Final challenge' }
  ];

  // ---------- the tutor-learner ----------
  AD.learner = function () {
    const ST = ARA.store, db = ST.db();
    let s = db.tutor.learner;
    if (!s) {
      s = ST.newStudent({ id: 'tutor-learner', name: 'Moi', grade: 'G3' });
      db.tutor.learner = s;
    }
    if (ARA.progress) ARA.progress.ensure(s);
    const d = { done: {}, current: null, start: 'A1', openAll: false, rate: 0.9, front: 'en', validated: {} };
    s.adult = s.adult || {};
    Object.keys(d).forEach(k => { if (s.adult[k] === undefined) s.adult[k] = d[k]; }); // in place: keep references valid
    if (ARA.audio) ARA.audio.rate = s.adult.rate;
    return s;
  };
  AD.reset = function () {
    const db = ARA.store.db();
    delete db.tutor.learner;
    ARA.store.save();
    return AD.learner();
  };

  // ---------- progress ----------
  AD.missionsDone = (s, levelId) => AD.levelById[levelId].lessons.filter(id => s.adult.done[id]).length;
  AD.chunksOf = (levelId) => AD.lessons.filter(l => l.level === levelId).reduce((a, l) => a.concat(l.chunks), []);
  AD.mastery = function (s, levelId) {
    const cs = AD.chunksOf(levelId);
    if (!cs.length) return 0;
    return cs.filter(c => { const it = s.items['chunk:' + c.id]; return it && it.box >= 3; }).length / cs.length;
  };
  AD.isValidated = (s, levelId) => AD.missionsDone(s, levelId) >= AD.levelById[levelId].lessons.length && AD.mastery(s, levelId) >= 0.8;
  // Returns the ids of levels that just became validated (for a celebration)
  AD.checkValidated = function (s) {
    const fresh = [];
    AD.levels.forEach(l => { if (!s.adult.validated[l.id] && AD.isValidated(s, l.id)) { s.adult.validated[l.id] = new Date().toISOString(); fresh.push(l.id); } });
    if (fresh.length) ARA.store.save();
    return fresh;
  };
  AD.isOpen = function (s, levelId) {
    const lv = AD.levelById[levelId];
    if (!lv) return false;
    if (s.adult.openAll) return true;
    const start = (AD.levelById[s.adult.start] || AD.levels[0]).n;
    if (lv.n <= start) return true;
    const prev = AD.levels[lv.n - 1];
    return AD.missionsDone(s, prev.id) >= 3;
  };
  AD.nextLesson = function (s) {
    const cur = s.adult.current;
    if (cur && AD.byId[cur.lessonId] && !cur.finished) return cur.lessonId;
    const start = (AD.levelById[s.adult.start] || AD.levels[0]).n;
    const order = AD.levels.slice(start).concat(AD.levels.slice(0, start));
    for (const lv of order) {
      if (!AD.isOpen(s, lv.id)) continue;
      const id = lv.lessons.find(x => !s.adult.done[x]);
      if (id) return id;
    }
    return AD.levels[start].lessons[0];
  };

  // ---------- flashcards (word groups) ----------
  AD.seeChunk = function (s, id) {
    const k = 'chunk:' + id;
    if (!s.items[k]) s.items[k] = { box: 1, right: 0, wrong: 0, hist: [], last: Date.now(), due: Date.now() };
  };
  AD.deck = (s) => Object.keys(s.items).filter(k => k.indexOf('chunk:') === 0 && AD.chunkById[k.slice(6)]);
  AD.dueCards = (s) => AD.deck(s).filter(k => (s.items[k].due || 0) <= Date.now()).sort((a, b) => s.items[a].box - s.items[b].box || (s.items[a].due || 0) - (s.items[b].due || 0));
  // grade: 0 = didn't know, 1 = almost (stay in the same box, see again tomorrow), 2 = knew it
  AD.rate = function (s, key, grade) {
    const PR = ARA.progress;
    if (grade === 1) {
      const it = s.items[key] = s.items[key] || { box: 1, right: 0, wrong: 0, hist: [] };
      it.hist.push(0.5); if (it.hist.length > 10) it.hist.shift();
      it.last = Date.now(); it.due = it.last + DAY;
      return it;
    }
    return PR.record(s.items, key, grade === 2);
  };

  // ---------- reports ----------
  const acc = (it) => it && it.hist.length ? it.hist.reduce((a, b) => a + b, 0) / it.hist.length : null;
  AD.report = function (s) {
    const lv = AD.levels.map(l => ({ id: l.id, title: l.title, done: AD.missionsDone(s, l.id), total: l.lessons.length, mastery: AD.mastery(s, l.id), validated: !!s.adult.validated[l.id], open: AD.isOpen(s, l.id) }));
    const weakChunks = AD.deck(s).filter(k => s.items[k].wrong && s.items[k].box <= 2).map(k => AD.chunkById[k.slice(6)]);
    const strongChunks = AD.deck(s).filter(k => s.items[k].box >= 4).map(k => AD.chunkById[k.slice(6)]);
    const skills = [['pat', 'Sentence stacking (patterns)'], ['dlg', 'Conversation'], ['read', 'Reading'], ['speak', 'Speaking (self-rated)']];
    const bySkill = skills.map(([p, label]) => {
      const ks = Object.keys(s.items).filter(k => k.indexOf(p + ':') === 0);
      const r = ks.reduce((a, k) => a + s.items[k].right, 0), w = ks.reduce((a, k) => a + s.items[k].wrong, 0);
      return { id: p, label, right: r, wrong: w, pct: r + w ? Math.round(100 * r / (r + w)) : null };
    });
    const patterns = AD.lessons.map(l => ({ lesson: l, it: s.items['pat:' + l.id] })).filter(x => x.it).map(x => ({ lesson: x.lesson, acc: acc(x.it), box: x.it.box }));
    return { levels: lv, weakChunks, strongChunks, bySkill, weakPatterns: patterns.filter(p => p.acc < 0.7 || p.box <= 1), strongPatterns: patterns.filter(p => p.acc >= 0.85 && p.box >= 3), due: AD.dueCards(s).length, deck: AD.deck(s).length };
  };

  // ---------- sentence stacking ----------
  // Join tiles: no space after an elided word (’) or before a hyphen-suffix (-t-il)
  AD.join = function (tiles) {
    let out = '';
    tiles.forEach(t => {
      if (!out) out = t;
      else if (/[’']$/.test(out) || /^-/.test(t)) out += t;
      else out += ' ' + t;
    });
    return out;
  };
  AD.normAnswer = (t) => String(t).toLowerCase().replace(/’/g, '\'').replace(/\s+/g, ' ').replace(/\s([,.;:!?])/g, '$1').trim();
  AD.sameAnswer = (a, b) => AD.normAnswer(a) === AD.normAnswer(b);
})(typeof window !== 'undefined' ? window : globalThis);
