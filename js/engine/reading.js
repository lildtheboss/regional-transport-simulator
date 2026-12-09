/* THE READING LADDER — questions drive the reading.
   Five rungs, like the five stars of La course, with one saved level per child — and EACH GRADE HAS ITS OWN FIVE
   (RD.LADDERS: the reading level in the child's settings picks the grade). A grade never reuses a question form of an
   earlier grade, except as a CALLBACK: the familiar review question that opens a lesson, and the easier question
   after a miss (« one demand taken away »); both are marked as callbacks and never move the ladder.
     K   ★ one word · ★★ one detail (colour or number) · ★★★ where it is · ★★★★ read a sentence and act · ★★★★★ a riddle
     G1  ★ two details in one phrase · ★★ a sentence with a detail, act · ★★★ one word changed, act again ·
         ★★★★ two people, two sentences: who? · ★★★★★ infer from two sentences, show the words
     G2  ★ find the wrong word · ★★ read past « ne… pas » · ★★★ three events in order · ★★★★ who has it at the end /
         what « le / la » stands for · ★★★★★ infer from a short passage, show the words
     G3  ★ the one true sentence (the others mix up the details) · ★★ a quantity that changes across sentences ·
         ★★★ « il » or « elle » between two people · ★★★★ an object passed through three people ·
         ★★★★★ infer (motive, cause, elimination) and prove it
   The ★★★★★ passages are hand-written (content/reading-bank.js), each one for ONE grade.
   Two independent first-try successes in a row move up; two misses at the current rung ease back one rung.
   After a miss the next question changes ONE demand (RD.bridge), then a fresh example checks the same skill again.
   « Read together » (the tutor supplied the words or the meaning) is practice: it never climbs, never counts as a
   miss, and a fresh example is owed later. Looking a word up is help, never a miss.
   This file has no DOM: it builds questions as plain data (js/activities/reading.js draws them). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util, FR = ARA.fr;
  const RD = ARA.reading = {};
  const LX = () => ARA.lex;

  // each grade's own five rungs: [form, English description for the tutor]
  RD.LADDERS = [
    [['word', 'Recognise one familiar written word'], ['detail', 'Read one detail in a phrase (a colour or a number)'], ['place', 'Read where something is'], ['act', 'Read one sentence and act on it'], ['riddle', 'Solve a riddle from two clues and show the clue']],
    [['detail2', 'Read two details in one phrase'], ['actcol', 'Read a sentence with a detail and act on it'], ['change', 'Act, then notice the one word that changed and act again'], ['who', 'Connect two sentences about two people: who?'], ['infer', 'Infer from two sentences and show the words that say so']],
    [['fix', 'Find the wrong word in a caption'], ['neg', 'Read past « ne… pas » to what really happens'], ['order3', 'Follow three events in order'], ['link2', 'Connect sentences: who has it at the end, what « le / la » stands for'], ['infer', 'Infer from a short passage and show the words that say so']],
    [['truth', 'Pick the one true sentence (the others mix up the details)'], ['count', 'Follow a quantity that changes across sentences'], ['pron2', 'Follow « il » or « elle » between two people'], ['give3', 'Follow an object passed through three people'], ['infer', 'Infer a motive, a cause or by elimination, and prove it']]];
  /* Grade 3 alternates at every rung between the form above and a question about a short story (content/reading-g3.js):
     the same demand level, five more kinds of reading. RD.next takes turns (the story first). */
  RD.ALTS = { 3: [['event', 'Recall an event of a short story (before, after, when …)'], ['meaning', 'Work out what a word means from the story'], ['cause', 'Cause and effect in a short story'], ['support', 'Find the sentence of the story that supports an idea'], ['decide', 'A character’s decision: why, then « Quels mots t’aident à comprendre ? »']] };
  RD.altAt = (g, r) => { const A = RD.ALTS[U.clamp(g || 0, 0, 3)]; return A && A[U.clamp(r, 0, 4)] ? A[U.clamp(r, 0, 4)][0] : null; };
  RD.GRADES = ['K', 'Grade 1', 'Grade 2', 'Grade 3'];
  RD.rungsFor = (g) => RD.LADDERS[U.clamp(g || 0, 0, 3)].map((x, r) => { const a = (RD.ALTS[U.clamp(g || 0, 0, 3)] || [])[r]; return { form: x[0], en: x[1] + (a ? ' — in turn with: ' + a[1].charAt(0).toLowerCase() + a[1].slice(1) : ''), alt: a ? a[0] : null }; });
  RD.formLabel = (g, form) => { const f = RD.LADDERS[U.clamp(g || 0, 0, 3)].concat(RD.ALTS[U.clamp(g || 0, 0, 3)] || []).find(x => x[0] === form); return f ? f[1] : ''; };
  RD.formAt = (g, r) => RD.LADDERS[U.clamp(g || 0, 0, 3)][U.clamp(r, 0, 4)][0];
  // which grade's ladder a child reads on: the reading level of their settings (today's, when the tutor set one)
  RD.gradeOf = function (s) {
    let set = (s && s.settings) || {};
    try { if (ARA.store && s && s.progress) set = ARA.store.effective(s); } catch (e) { /* a bare record */ }
    return U.clamp(set.read || 0, 0, 3);
  };
  RD.UP = 2; RD.DOWN = 2;
  RD.stars = (r) => '★'.repeat(r + 1) + '☆'.repeat(4 - r);
  RD.startRung = () => 0;       // every grade starts at its own ★ (already the level of that grade)

  // ---------- the child's saved ladder ----------
  RD.ensure = function (s) {
    if (!s.reading) s.reading = { rung: RD.startRung((s.settings || {}).read), streak: 0, misses: 0, log: [], owed: [], known: [], today: null };
    const R = s.reading; R.log = R.log || []; R.owed = R.owed || []; R.known = R.known || [];
    return R;
  };
  // the ladder in use: today's (when the tutor set a rung « just for today ») or the saved one
  RD.state = function (s) { const R = RD.ensure(s); return (R.today && R.today.date === U.today()) ? R.today : R; };
  RD.rung = (s) => RD.state(s).rung;
  RD.isToday = (s) => RD.state(s) !== RD.ensure(s);
  RD.setRung = function (s, rung, scope) {
    const R = RD.ensure(s); rung = U.clamp(rung, 0, 4);
    if (scope === 'profile') { R.rung = rung; R.streak = 0; R.misses = 0; R.today = null; }
    else R.today = { date: U.today(), rung: rung, streak: 0, misses: 0 };
    if (ARA.store) ARA.store.save();
  };
  function apply(S, e) {
    // S = ladder in use; e = log entry. Returns the move (+1, −1, 0).
    if (e.res === 'together' || e.bridge || e.review || (e.gave && e.res === 'indep')) return 0;
    if (e.res === 'indep') {
      if (e.rung < S.rung) return 0;                    // easier than the child's rung: good practice, no climb
      S.streak++;
      if (S.streak >= RD.UP && S.rung < 4) { S.rung++; S.streak = 0; S.misses = 0; return 1; }
      if (S.rung >= 4) S.streak = Math.min(S.streak, RD.UP);
      return 0;
    }
    if (e.rung > S.rung) return 0;                      // harder than the child's rung: not held against them
    S.streak = 0; S.misses++;
    if (S.misses >= RD.DOWN && S.rung > 0) { S.rung--; S.misses = 0; return -1; }
    return 0;
  }
  /* Record one finished challenge — once (the caller keeps a flag per challenge).
     o: { ch, ok (right at the first try), tries, help: null | 'words' | 'sense', look: [words looked up], lessonId, stepId } */
  RD.record = function (s, o) {
    const R = RD.ensure(s), S = RD.state(s), ch = o.ch;
    const e = { t: new Date().toISOString(), date: U.today(), lessonId: o.lessonId || null, stepId: o.stepId || null, cid: ch.id, rung: ch.rung, g: ch.g || 0, form: ch.form || null, at: S.rung,
      kind: ch.kind, q: ch.q || '', text: ch.text || ch.note || '', res: o.help ? 'together' : o.ok ? 'indep' : 'miss', help: o.help || null, tries: o.tries || 0,
      look: (o.look || []).slice(0, 8), w: (ch.words || [])[0] || null, bank: ch.bank || null, bridge: !!ch.bridge, review: !!ch.review, by: o.by || 'app', aloud: o.aloud ? 1 : 0,
      snap: { rung: S.rung, streak: S.streak, misses: S.misses, today: RD.isToday(s) } };
    // K ★ / ★★ ask the child to recognise a written word: if the meaning of an answer word was looked up, the answer is
    // good practice (same reward, never a miss) but it does not count toward moving up
    const keyW = ch.rung <= 1 && !(ch.g > 0) ? (ch.opts || []).concat(ch.note && ch.kind === 'pics' ? [ch.note] : []).join(' ').toLowerCase().split(/[^a-zà-ÿœ]+/).filter(w => w.length > 2) : [];
    e.gave = e.look.some(w => keyW.indexOf(String(w).toLowerCase()) >= 0);
    e.move = apply(S, e);
    R.log.push(e); if (R.log.length > 400) R.log.shift();
    if (e.res === 'indep') (ch.words || []).forEach(w => { if (R.known.indexOf(w) < 0) R.known.push(w); });
    if (R.known.length > 60) R.known = R.known.slice(-60);
    // a fresh example is owed after a supported read or a miss, to show the same skill independently
    if ((e.res === 'together' || e.res === 'miss') && !ch.review) { R.owed.push({ rung: ch.bridge ? ch.of : ch.rung, kind: ch.bridge ? ch.ofKind : ch.kind }); if (R.owed.length > 3) R.owed.shift(); }
    if (ARA.store) ARA.store.save();
    return e;
  };
  /* The tutor changes their mind about the LAST challenge (read alone ↔ read together): undo its effect, apply the new one. */
  RD.amend = function (s, cid, help) {
    const R = RD.ensure(s), e = R.log[R.log.length - 1];
    if (!e || e.cid !== cid) { const old = R.log.slice().reverse().find(x => x.cid === cid); if (old) { old.help = help || null; if (help) old.res = 'together'; } if (ARA.store) ARA.store.save(); return old || null; }
    const S = e.snap.today ? (R.today && R.today.date === U.today() ? R.today : R) : R;
    S.rung = e.snap.rung; S.streak = e.snap.streak; S.misses = e.snap.misses;
    e.help = help || null; e.res = help ? 'together' : e.tries ? 'miss' : 'indep'; e.by = 'tutor'; if (!help) e.gave = false;   // the tutor saw it: read alone
    e.move = apply(S, e);
    if (help && !e.review) R.owed.push({ rung: e.rung, kind: e.kind });
    if (ARA.store) ARA.store.save();
    return e;
  };
  RD.takeLooks = function () { const l = RD.looks || []; RD.looks = []; return l; };
  RD.takeOwed = function (s, rung) { const R = RD.ensure(s); const i = R.owed.findIndex(o => o.rung === rung); if (i < 0) return null; return R.owed.splice(i, 1)[0]; };

  /* What the tutor needs to see: the rung, what was read alone, and where help was useful — split into
     « needed help reading the words » and « read the words but needed help understanding ». */
  RD.report = function (s, sinceDate) {
    const R = RD.ensure(s), S = RD.state(s);
    const log = R.log.filter(e => !sinceDate || e.date >= sinceDate);
    const short = (e) => (e.text || e.q || '').slice(0, 90);
    const indep = log.filter(e => e.res === 'indep');
    // decoding help: the tutor said so, or a miss on a one-word / one-phrase question; meaning help: the tutor said so,
    // or a miss where the child had to connect or infer (the words were read, the sense was lost)
    const words = log.filter(e => e.help === 'words' || (e.res === 'miss' && e.rung <= 1));
    const sense = log.filter(e => e.help === 'sense' || (e.res === 'miss' && e.rung >= 3));
    const mid = log.filter(e => e.res === 'miss' && e.rung === 2 && !e.help);
    const looked = {}; log.forEach(e => (e.look || []).forEach(w => { looked[w] = (looked[w] || 0) + 1; }));
    return { rung: S.rung, saved: R.rung, today: RD.isToday(s), streak: S.streak, misses: S.misses, n: log.length,
      indep: indep.length, byRung: [0, 1, 2, 3, 4].map(r => indep.filter(e => e.rung === r).length),
      readAlone: indep.slice(-5).reverse().map(e => ({ rung: e.rung, text: short(e), q: e.q })),
      helpWords: words.slice(-5).reverse().map(e => ({ rung: e.rung, text: short(e), q: e.q, tutor: e.help === 'words', look: e.look })),
      helpSense: sense.slice(-5).reverse().map(e => ({ rung: e.rung, text: short(e), q: e.q, tutor: e.help === 'sense', look: e.look })),
      helpSentence: mid.slice(-3).reverse().map(e => ({ rung: e.rung, text: short(e), q: e.q, look: e.look })),
      looked: Object.keys(looked).sort((a, b) => looked[b] - looked[a]).slice(0, 12), owed: R.owed.length };
  };

  // ---------- themes: each lesson reads about its own adventure ----------
  const WHO = RD.WHO = [{ id: 'sami', n: 'Sami', g: 'm' }, { id: 'ines', n: 'Inès', g: 'f' }, { id: 'leo', n: 'Léo', g: 'm' }, { id: 'mamiejo', n: 'Mamie Jo', g: 'f' }, { id: 'lila', n: 'Madame Lila', g: 'f' }, { id: 'karim', n: 'Monsieur Karim', g: 'm' }];
  const C4 = ['rouge', 'bleu', 'jaune', 'vert'];
  RD.THEMES = {
    vet: { nouns: ['bonnet', 'manteau', 'pull', 'robe', 'chapeau', 'jupe', 'pantalon', 'bottes', 'echarpe', 'chemise', 'casquette'], num: true, col: C4.concat(['noir', 'blanc']), room: 'home', carry: ['bonnet', 'pull', 'chapeau', 'echarpe', 'bottes', 'manteau'] },
    ani: { nouns: ['chat', 'chien', 'lapin', 'poule', 'canard', 'oiseau', 'souris', 'tortue', 'cheval', 'mouton'], num: true, col: ['noir', 'blanc', 'marron', 'gris'], room: 'parc', carry: ['chat', 'chien', 'lapin', 'poule', 'souris', 'tortue'], animal: true },
    nour: { nouns: ['pomme', 'banane', 'fraise', 'poire', 'citron', 'carotte', 'tomate', 'gateau', 'baguette', 'fromage'], num: true, room: 'home', carry: ['pomme', 'banane', 'poire', 'citron', 'carotte', 'tomate', 'baguette', 'fromage'] },
    meteo: { nouns: ['bottes', 'parapluie', 'bonnet', 'chapeau', 'manteau', 'lunettes', 'echarpe', 'gants', 'casquette', 'pull'], num: true, col: C4, room: 'home', carry: ['bonnet', 'chapeau', 'parapluie', 'gants', 'bottes', 'casquette'] },
    parc: { nouns: ['ballon', 'balle', 'chat', 'chien', 'livre', 'oiseau', 'lapin', 'fleur'], num: true, col: C4, room: 'parc', carry: ['ballon', 'balle', 'livre', 'chat', 'chien', 'lapin'] },
    fete: { nouns: ['cadeau', 'ballon', 'bougie', 'gateau', 'fleur', 'livre', 'tasse', 'assiette', 'drapeau', 'crayon'], num: true, col: C4, room: 'home', carry: ['cadeau', 'ballon', 'livre', 'tasse', 'crayon', 'bougie', 'fleur'] }
  };
  const UNIT_THEME = { 1: 'vet', 2: 'ani', 3: 'nour', 4: 'meteo', 5: 'parc', 6: 'fete', 8: 'fete' };
  // unit 7 visits every place: each lesson reads about its own (the market, the shelter, the party…)
  const LESSON_THEME = { u7l1: 'vet', u7l2: 'ani', u7l3: 'nour', u7l4: 'ani', u7l5: 'meteo', u7l6: 'fete' };
  RD.themeOf = (lesson) => (lesson && (LESSON_THEME[lesson.id] || UNIT_THEME[lesson.unit])) || 'vet';
  const ROOMS = {
    home: { bg: 'cabane', lands: [{ id: 'L0', t: 'table', c: 'vert', x: 200 }, { id: 'L1', t: 'chaise', c: 'bleu', x: 510 }, { id: 'L2', t: 'panier', x: 810 }], spots: [['sur', 'L0'], ['sous', 'L0'], ['sur', 'L1'], ['sous', 'L1'], ['dans', 'L2']] },
    parc: { bg: 'parc', lands: [{ id: 'L0', t: 'banc', c: 'vert', x: 200 }, { id: 'L1', t: 'boite', c: 'jaune', x: 510 }, { id: 'L2', t: 'panier', x: 810 }], spots: [['sur', 'L0'], ['sous', 'L0'], ['dans', 'L1'], ['dans', 'L2']] }
  };
  RD.ROOMS = ROOMS;

  // ---------- small French helpers ----------
  const noun = (t) => LX().nouns[t];
  const le = (spec) => FR.np(spec, { det: 'le' });
  const un = (spec) => FR.np(spec, { det: 'un' });
  const son = (spec) => FR.np(spec, { det: 'son' });
  const Cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const plural = (t) => { const n = noun(t); return !!(n.plOnly || n.pair); };
  const pro = (t) => plural(t) ? 'les' : noun(t).g === 'f' ? 'la' : 'le';                 // object pronoun
  const il = (g) => g === 'f' ? 'elle' : 'il';
  const quel = (t) => (plural(t) ? (noun(t).g === 'f' ? 'Quelles ' : 'Quels ') + noun(t).pl : (noun(t).g === 'f' ? 'Quelle ' : 'Quel ') + noun(t).sg);
  const que = (name) => /^[AEIOUYÉÈÊIÎHaeiouyéèêh]/.test(name) ? 'qu’' + name : 'que ' + name;   // qu’Inès, que Sami
  const landSpec = (room, id) => { const l = ROOMS[room].lands.find(x => x.id === id); return { t: l.t }; };
  const where = (room, spot) => FR.pos(spot[0], landSpec(room, spot[1]));
  let colCache = null;
  // a colour only makes a fair « detail » when the drawing really changes with it
  RD.colourable = function (t) {
    colCache = colCache || {};
    if (colCache[t] == null) { try { colCache[t] = ARA.art.item({ t: t, c: 'rouge' }) !== ARA.art.item({ t: t, c: 'bleu' }); } catch (e) { colCache[t] = false; } }
    return colCache[t];
  };
  const colsFor = (theme, t) => noun(t).cat === 'ani' ? ['noir', 'blanc', 'marron', 'gris'] : ((RD.THEMES[theme] || {}).col || C4);
  const things = (list) => { const l = list.filter(x => noun(x).cat !== 'ani'); return l.length >= 2 ? l : ['livre', 'balle', 'ballon']; };
  const pool = (theme, tier, key) => { const T = RD.THEMES[theme] || RD.THEMES.vet; const list = (T[key || 'nouns']).filter(t => noun(t) && (noun(t).tier || 0) <= Math.max(1, tier || 0)); return list.length >= 3 ? list : T[key || 'nouns']; };
  let seq = 0;
  const mk = (rung, kind, o) => Object.assign({ id: 'c' + Date.now().toString(36) + (seq++).toString(36), rung: rung, kind: kind }, o);
  const shuffleAns = (rng, list) => { const ord = rng.shuffle(list.map((_, i) => i)); return { list: ord.map(i => list[i]), ans: ord.indexOf(0) }; };   // list[0] is the right one
  const pick2 = (rng, arr, not) => rng.shuffle(arr.filter(x => not.indexOf(x) < 0));

  // ---------- ★ one familiar word ----------
  function wordQ(theme, rng, o) {
    const P = pool(theme, o.tier), cand = P.filter(x => (o.avoid || []).indexOf(x) < 0), t = o.word || rng.pick(cand.length ? cand : P);
    const other = o.other || pick2(rng, P, [t])[0] || (t === 'bonnet' ? 'manteau' : 'bonnet');
    const name = (x) => plural(x) ? noun(x).pl : noun(x).sg;
    if (o.flip == null ? (o.notMode === 'pics' ? false : o.notMode === 'words' ? true : rng() < 0.5) : o.flip) {
      const a = shuffleAns(rng, [t, other]);
      return mk(0, 'pics', { mode: 'pics', q: 'Quelle image va avec le mot ?', note: name(t), pics: a.list, ans: a.ans, words: [t], text: name(t) });
    }
    const a = shuffleAns(rng, [name(t), name(other)]);
    return mk(0, 'words', { mode: 'words', q: 'Quel mot va avec l’image ?', pic: t, opts: a.list, ans: a.ans, words: [t], text: name(t) });
  }

  // ---------- ★★ one detail in a phrase (a colour, a number, a place) ----------
  function detailQ(theme, rng, o) {
    const T = RD.THEMES[theme] || RD.THEMES.vet, P = pool(theme, o.tier);
    const modes = [];
    const colN = P.filter(RD.colourable);
    if (T.col && colN.length) modes.push('col');
    if (T.num) modes.push('num');
    modes.push('pos');
    const mode = o.mode || rng.pick(modes);
    if (mode === 'col' && colN.length) {
      const t = o.word && RD.colourable(o.word) ? o.word : rng.pick(colN), cols = colsFor(theme, t), c = o.c || rng.pick(cols), c2 = rng.pick(cols.filter(x => x !== c));
      const a = shuffleAns(rng, [{ t: t, c: c }, { t: t, c: c2 }]);
      return mk(1, 'pics', { mode: 'col', q: noun(t).cat === 'ani' || rng() < 0.4 ? 'Quelle image va avec les mots ?' : quel(t) + rng.pick([' faut-il prendre ?', ' faut-il choisir ?']), note: le({ t: t, c: c }), pics: a.list, ans: a.ans, words: [t], text: le({ t: t, c: c }), part: { c: c } });
    }
    if (mode === 'num' && T.num) {
      const t = o.word || rng.pick(P.filter(x => !plural(x))), n = rng.int(1, 3), n2 = n === 1 ? 2 : rng() < 0.5 ? n - 1 : n + 1;
      const a = shuffleAns(rng, [{ t: t, n: n }, { t: t, n: n2 }]);
      const phrase = FR.np({ t: t, n: n }, { det: 'num' });
      return mk(1, 'pics', { mode: 'num', q: 'Quelle image va avec les mots ?', note: phrase, pics: a.list, ans: a.ans, words: [t], text: phrase });
    }
    // a place: the same thing, here or there
    const room = o.room || T.room, R = ROOMS[room], t = o.word || rng.pick(pool(theme, o.tier, 'carry'));
    const spot = o.spot || rng.pick(R.spots), others = R.spots.filter(s2 => s2[1] === spot[1] && s2[0] !== spot[0]);
    const spot2 = others.length ? rng.pick(others) : rng.pick(R.spots.filter(s2 => s2 !== spot && (s2[0] !== spot[0] || s2[1] !== spot[1])));
    const sc = (sp) => ({ scene: { bg: R.bg, landmarks: R.lands.filter(l => l.id === sp[1] || l.id === spot[1] || l.id === spot2[1]).map(l => Object.assign({}, l)), objects: [{ id: 'o', spec: { t: t }, pos: sp[0], land: sp[1] }] } });
    const a = shuffleAns(rng, [sc(spot), sc(spot2)]);
    return mk(1, 'pics', { mode: 'pos', q: (plural(t) ? 'Où sont ' : 'Où est ') + le({ t: t }) + ' ?', note: where(room, spot), pics: a.list, ans: a.ans, words: [t], text: where(room, spot), part: { spot: spot } });
  }

  // ---------- ★★★ a full sentence: read and act ----------
  function actQ(theme, rng, o) {
    const T = RD.THEMES[theme] || RD.THEMES.vet, room = o.room || T.room, R = ROOMS[room], C = pool(theme, o.tier, 'carry');
    const t = o.word || rng.pick(C.filter(x => (o.avoid || []).indexOf(x) < 0).concat(C));
    const spot = o.spot || rng.pick(R.spots), gi = R.spots.findIndex(s2 => s2[0] === spot[0] && s2[1] === spot[1]);
    const withCol = !!o.colour && T.col && RD.colourable(t), withNum = !withCol && !!o.count && !plural(t) && noun(t).cat !== 'ani';
    let tray, spec;
    if (withCol) { const cs = rng.sample(colsFor(theme, t), 2); spec = { t: t, c: cs[0] }; tray = [spec, { t: t, c: cs[1] }]; }
    else if (withNum) { const n = rng.int(2, 3); spec = { t: t, n: n }; tray = [spec, { t: t, n: n === 2 ? 3 : 2 }]; }
    else { spec = { t: t }; tray = [spec, { t: pick2(rng, C, [t])[0] || (t === 'livre' ? 'ballon' : 'livre') }]; }
    const a = shuffleAns(rng, tray);
    const np = (sp) => withNum ? FR.np(sp, { det: 'num' }) : le(sp);
    const sentence = (sp) => T.animal || (noun(t).cat === 'ani') ? Cap(np(spec)) + ' va ' + where(room, sp) + '.' : (o.verb || 'Mets') + ' ' + np(spec) + ' ' + where(room, sp) + '.';
    const ch = mk(2, 'act', { q: withNum ? 'Où vont les ' + noun(t).pl + ' ?' : (plural(t) ? 'Où vont ' : 'Où va ') + le({ t: t }) + ' ?', note: sentence(spot), room: room, tray: a.list, obj: a.ans, goal: gi, words: [t], text: sentence(spot), part: { spot: spot, word: t } });
    if (o.q) ch.q = o.q;
    if (o.noteText) ch.note = ch.text = o.noteText;
    if (o.change) {   // spot the changed word: the same note again with ONE word different
      const alt = R.spots.map((s2, i) => i).filter(i => i !== gi && (R.spots[i][1] === spot[1] || R.spots[i][0] === spot[0]));
      if (alt.length) { const g2 = rng.pick(alt); ch.change = { note: sentence(R.spots[g2]), goal: g2 }; ch.text += ' → ' + ch.change.note; }
    }
    return ch;
  }
  // a caption with one mistaken detail: which word puts it right?
  function fixQ(theme, rng, o) {
    const T = RD.THEMES[theme] || RD.THEMES.vet, room = T.room, R = ROOMS[room], t = rng.pick(pool(theme, o.tier, 'carry'));
    const land = rng.pick(R.lands.filter(l => R.spots.filter(s2 => s2[1] === l.id).length >= 2)) || R.lands[0];
    const two = rng.shuffle(R.spots.filter(s2 => s2[1] === land.id)).slice(0, 2), truth = two[0], lie = two[1];
    const third = ['sur', 'sous', 'dans', 'devant'].find(p => p !== truth[0] && p !== lie[0]);
    const caption = Cap(le({ t: t })) + (plural(t) ? ' sont ' : ' est ') + where(room, lie) + '.';
    const fix = (p) => LX().positions[p].fr;
    const a = shuffleAns(rng, [fix(truth[0]), fix(third)]);
    return mk(2, 'words', { q: 'Il y a une erreur. Quel mot faut-il à la place de « ' + fix(lie[0]) + ' » ?', pic: { scene: { bg: R.bg, landmarks: [Object.assign({}, land, { x: 500 })], objects: [{ id: 'o', spec: { t: t }, pos: truth[0], land: land.id }] } }, note: caption, opts: a.list, ans: a.ans, words: [t], text: caption, room: room, part: { spot: truth, word: t } });
  }

  // ---------- ★★★★ two sentences that must be connected ----------
  const LINKS = {
    // who has it in the end
    give(theme, rng, o) {
      const [A, B, C] = rng.sample(WHO, 3), t = rng.pick(things(pool(theme, o.tier, 'carry'))), box = rng.pick(['panier', 'boite']);
      const text = `${A.n} met ${son({ t })} dans ${le({ t: box })}. Puis ${il(A.g)} donne ${le({ t: box })} à ${B.n}.`;
      const a = shuffleAns(rng, [{ who: B.id }, { who: A.id }, { who: C.id }]);
      return { text, q: `Qui a ${le({ t: box })} à la fin ?`, pics: a.list, ans: a.ans, words: [t, box], say: `${B.n} a ${le({ t: box })}.`,
        lit: { text: `${A.n} met ${son({ t })} dans ${le({ t: box })}.`, q: `${plural(t) ? 'Où sont' : 'Où est'} ${le({ t })} ?`, opts: ['dans ' + le({ t: box }), 'sur la table'], } };
    },
    // follow a pronoun
    pron(theme, rng, o) {
      const A = rng.pick(WHO), t = rng.pick(pool(theme, o.tier, 'carry').filter(x => noun(x).cat !== 'ani').concat(['livre'])), box = rng.pick(['panier', 'boite']);
      const text = `${A.n} prend ${un({ t })}. ${Cap(il(A.g))} ${pro(t)} met dans ${le({ t: box })}.`;
      const a = shuffleAns(rng, [le({ t }), le({ t: box }), A.n]);
      return { text, q: `Dans la deuxième phrase, « ${pro(t)} », c’est…`, opts: a.list, ans: a.ans, words: [t], say: `« ${Cap(pro(t))} », ${plural(t) ? 'ce sont' : 'c’est'} ${le({ t })}.`,
        lit: { text: `${A.n} met ${le({ t })} dans ${le({ t: box })}.`, q: `${plural(t) ? 'Où sont' : 'Où est'} ${le({ t })} ?`, opts: ['dans ' + le({ t: box }), 'sous la chaise'] } };
    },
    // the order of three events (Grade 2): every object is in the text, only the order tells which one
    order3(theme, rng, o) {
      const A = rng.pick(WHO), three = rng.sample(pool(theme, o.tier, 'carry'), 3), k = rng.int(0, 2);
      const verb = (RD.THEMES[theme] || {}).animal ? 'caresse' : theme === 'nour' ? 'prend' : theme === 'vet' || theme === 'meteo' ? 'met' : 'range';
      const np = (t) => verb === 'met' ? son({ t }) : le({ t });
      const s1 = `D’abord, ${A.n} ${verb} ${np(three[0])}.`, s2 = `Ensuite, ${il(A.g)} ${verb} ${np(three[1])}.`;
      const text = `${s1} ${s2} Enfin, ${il(A.g)} ${verb} ${np(three[2])}.`, when = ['en premier', 'en deuxième', 'en dernier'][k];
      const a = shuffleAns(rng, [three[k]].concat(three.filter((_, i) => i !== k)));
      return { text, q: `Qu’est-ce ${que(A.n)} ${verb} ${when} ?`, pics: a.list, ans: a.ans, words: three, say: `${Cap(when)}, ${il(A.g)} ${verb} ${np(three[k])}.`,
        lit: { text: `${s1} ${s2}`, q: `Qu’est-ce ${que(A.n)} ${verb} en premier ?`, pics: [three[0], three[1]] } };
    },
    // not this one: that one
    neg(theme, rng, o) {
      const A = rng.pick(WHO), T = RD.THEMES[theme] || RD.THEMES.vet, P = pool(theme, o.tier, 'carry'), cn = P.filter(RD.colourable);
      const verb = T.animal ? 'caresse' : 'prend';
      let right, wrong, third;
      if (T.col && cn.length) { const t = rng.pick(cn), cs = rng.sample(colsFor(theme, t), 2), o3 = pick2(rng, P, [t])[0] || 'livre'; right = { t, c: cs[1] }; wrong = { t, c: cs[0] }; third = noun(o3).cat === noun(t).cat && RD.colourable(o3) ? { t: o3, c: cs[1] } : { t: o3 }; }
      else { const ts = rng.sample(P, 3); right = { t: ts[1] }; wrong = { t: ts[0] }; third = { t: ts[2] }; }
      const text = `${A.n} ne ${verb} pas ${le(wrong)}. ${Cap(il(A.g))} ${verb} ${le(right)}.`;
      const a = shuffleAns(rng, [right, wrong, third]);
      return { text, q: `Qu’est-ce ${que(A.n)} ${verb} ?`, pics: a.list, ans: a.ans, words: [right.t], say: `${Cap(il(A.g))} ${verb} ${le(right)}.`,
        lit: { text: `${A.n} ${verb} ${le(right)}.`, q: `Qu’est-ce ${que(A.n)} ${verb} ?`, pics: [right, wrong] } };
    },
    // two people (or two animals), two details: who is it?
    who(theme, rng, o) {
      const T = RD.THEMES[theme] || RD.THEMES.vet;
      if (T.animal || theme === 'parc') {
        const R = ROOMS.parc, two = rng.sample(['chat', 'chien', 'lapin', 'poule', 'canard', 'souris'], 2), sp = rng.sample(R.spots, 2), k = rng.int(0, 1);
        const text = `${Cap(le({ t: two[0] }))} est ${where('parc', sp[0])}. ${Cap(le({ t: two[1] }))} est ${where('parc', sp[1])}.`;
        const a = shuffleAns(rng, [two[k], two[1 - k]]);
        return { text, q: `Qui est ${where('parc', sp[k])} ?`, pics: a.list, ans: a.ans, words: two, say: `C’est ${le({ t: two[k] })}.`,
          lit: { text: `${Cap(le({ t: two[k] }))} est ${where('parc', sp[k])}.`, q: 'Quel animal est-ce ?', pics: [two[k], two[1 - k]] } };
      }
      const [A, B, C] = rng.sample(WHO, 3), P = pool(theme, o.tier, 'carry'), two = rng.sample(P, 2), k = rng.int(0, 1), verb = theme === 'vet' || theme === 'meteo' ? 'porte' : 'a';
      const text = `${A.n} ${verb} ${un({ t: two[0] })}. ${B.n} ${verb} ${un({ t: two[1] })}.`;
      const a = shuffleAns(rng, [{ who: [A, B][k].id }, { who: [A, B][1 - k].id }, { who: C.id }]);
      return { text, q: `Qui ${verb} ${un({ t: two[k] })} ?`, pics: a.list, ans: a.ans, words: two, say: `C’est ${[A, B][k].n}.`,
        lit: { text: `${[A, B][k].n} ${verb} ${un({ t: two[k] })}.`, q: `Qu’est-ce ${que([A, B][k].n)} ${verb} ?`, pics: [two[k], two[1 - k]] } };
    }
  };
  // ---------- Grade 3: every choice is made of words of the passage, so only reading the whole thing works ----------
  const NUMF = (n, g) => n === 1 ? (g === 'f' ? 'une' : 'un') : ['', '', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept'][n];
  const de = (w) => /^[aeiouyhàâéèêëîïôöûüœ]/i.test(w) ? 'd’' + w : 'de ' + w;
  Object.assign(LINKS, {
    // three people, three things: which sentence is true? (the wrong ones swap the details between them)
    truth(theme, rng, o) {
      const T = RD.THEMES[theme] || RD.THEMES.vet, P = pool(theme, o.tier, 'carry'), cn = T.col ? P.filter(RD.colourable) : [];
      const people = rng.sample(WHO, 3), verb = theme === 'vet' || theme === 'meteo' ? 'porte' : 'a';
      let specs;
      if (cn.length >= 3) { const ts = rng.sample(cn, 3), used = []; specs = ts.map(t => { const c = rng.pick(colsFor(theme, t).filter(x => used.indexOf(x) < 0)); used.push(c); return { t, c }; }); }
      else { const ts = rng.sample(P.filter(x => !plural(x)), 3), ns = rng.shuffle([2, 3, 4]); specs = ts.map((t, i) => ({ t, n: ns[i] })); }
      const np = (sp) => sp.n ? FR.np(sp, { det: 'num' }) : un(sp);
      const sent = (w, sp) => `${w.n} ${verb} ${np(sp)}.`;
      const k = rng.int(0, 2), j = (k + 1 + rng.int(0, 1)) % 3, A = people[k], mine = specs[k], other = specs[j];
      const mixed = other.c ? (colsFor(theme, mine.t).indexOf(other.c) >= 0 ? sent(A, { t: mine.t, c: other.c }) : sent(people[j], mine)) : sent(A, { t: mine.t, n: other.n });
      const a = shuffleAns(rng, [sent(A, mine), sent(A, other), mixed]);
      return { text: people.map((w, i) => sent(w, specs[i])).join(' '), q: 'Quelle phrase est vraie ?', opts: a.list, ans: a.ans, words: specs.map(x => x.t), say: sent(A, mine),
        lit: { text: sent(A, mine), q: `Qu’est-ce ${que(A.n)} ${verb} ?`, pics: [mine, other] } };
    },
    // a quantity that changes: « en donne une », « lui donne deux »
    count(theme, rng, o) {
      const P = pool(theme, o.tier, 'carry').filter(x => !plural(x)), t = rng.pick(P.length ? P : ['livre', 'balle']), N = noun(t);
      const [A, B] = rng.sample(WHO, 2), give = rng() < 0.5;
      let n, k, res;
      if (give) { n = rng.int(3, 5); k = rng.int(1, 2); if (n - k === k) k = 1; res = n - k; }
      else { k = rng.int(1, 2); n = rng.int(2, 4); if (n === k) n++; res = n + k; }
      const s1 = `${A.n} a ${NUMF(n, N.g)} ${N.pl}.`;
      const s2 = give ? `${Cap(il(A.g))} en donne ${NUMF(k, N.g)} à ${B.n}.` : `${B.n} lui donne ${NUMF(k, N.g)} ${k === 1 ? N.sg : N.pl}.`;
      const a = shuffleAns(rng, [NUMF(res, N.g), NUMF(n, N.g), NUMF(k, N.g)]);
      return { text: `${s1} ${s2}`, q: `Combien ${de(N.pl)} ${A.n} a-t-${il(A.g)} maintenant ?`, opts: a.list, ans: a.ans, words: [t], say: `${A.n} a ${NUMF(res, N.g)} ${res === 1 ? N.sg : N.pl}.`,
        lit: { text: s1, q: `Combien ${de(N.pl)} ${A.n} a-t-${il(A.g)} ?`, opts: [NUMF(n, N.g), NUMF(res, N.g)] } };
    },
    // « il » or « elle »: two people named together, then only pronouns
    pron2(theme, rng, o) {
      const T = RD.THEMES[theme] || RD.THEMES.vet, A = rng.pick(WHO.filter(w => w.g === 'f')), B = rng.pick(WHO.filter(w => w.g === 'm'));
      const C = rng.pick(WHO.filter(w => w !== A && w !== B)), named = rng() < 0.5 ? [A, B] : [B, A], acts = rng() < 0.5 ? [A, B] : [B, A];
      const two = rng.sample(pool(theme, o.tier, 'carry'), 2), verb = T.animal ? 'caresse' : 'prend', k = rng.int(0, 1), who = acts[k];
      const where2 = T.animal ? 'sont au parc' : theme === 'parc' ? 'jouent au parc' : 'rangent la cabane';
      const text = `${named[0].n} et ${named[1].n} ${where2}. ${Cap(il(acts[0].g))} ${verb} ${le({ t: two[0] })}. ${Cap(il(acts[1].g))} ${verb} ${le({ t: two[1] })}.`;
      const a = shuffleAns(rng, [{ who: who.id }, { who: acts[1 - k].id }, { who: C.id }]);
      return { text, q: `Qui ${verb} ${le({ t: two[k] })} ?`, pics: a.list, ans: a.ans, words: two, say: `C’est ${who.n} : « ${il(who.g)} », c’est ${who.n}.`,
        lit: { text: `${who.n} ${verb} ${le({ t: two[k] })}.`, q: `Qu’est-ce ${que(who.n)} ${verb} ?`, pics: [two[k], two[1 - k]] } };
    },
    // an object passed through three people
    give3(theme, rng, o) {
      const [A, B, C] = rng.sample(WHO, 3), t = rng.pick(things(pool(theme, o.tier, 'carry'))), box = rng.pick(['panier', 'boite']), end = rng() < 0.6;
      const text = `${A.n} met ${son({ t })} dans ${le({ t: box })}. Puis ${il(A.g)} donne ${le({ t: box })} à ${B.n}. Enfin, ${B.n} ${pro(box)} donne à ${C.n}.`;
      const a = shuffleAns(rng, end ? [{ who: C.id }, { who: B.id }, { who: A.id }] : [{ who: B.id }, { who: A.id }, { who: C.id }]);
      return { text, q: end ? `Qui a ${le({ t: box })} à la fin ?` : `Qui donne ${le({ t: box })} à ${C.n} ?`, pics: a.list, ans: a.ans, words: [t, box], say: end ? `${C.n} a ${le({ t: box })}.` : `C’est ${B.n}.`,
        lit: { text: `${B.n} donne ${le({ t: box })} à ${C.n}.`, q: `Qui a ${le({ t: box })} ?`, pics: [{ who: C.id }, { who: B.id }] } };
    }
  });
  function linkQ(theme, rng, o, allowed) {
    const kinds = allowed || ['give', 'pron'], k = o.link && kinds.indexOf(o.link) >= 0 ? o.link : rng.pick(kinds.filter(x => x !== o.notLink).length ? kinds.filter(x => x !== o.notLink) : kinds);
    const d = LINKS[k](theme, rng, o);
    return mk(3, 'text', Object.assign(d, { link: k }));
  }
  // ---------- Grade 1 ★: two details in one phrase (a colour or a number, and a place); each wrong picture gets one wrong ----------
  function detail2Q(theme, rng, o) {
    const T = RD.THEMES[theme] || RD.THEMES.vet, room = o.room || T.room, R = ROOMS[room], C = pool(theme, o.tier, 'carry'), cn = T.col ? C.filter(RD.colourable) : [];
    const spot = rng.pick(R.spots), near = R.spots.filter(s2 => s2[1] === spot[1] && s2[0] !== spot[0]);
    const spot2 = near.length ? rng.pick(near) : rng.pick(R.spots.filter(s2 => s2[0] !== spot[0] || s2[1] !== spot[1]));
    let t, a1, a2;
    if (cn.length) { t = o.word && cn.indexOf(o.word) >= 0 ? o.word : rng.pick(cn); const cs = rng.sample(colsFor(theme, t), 2); a1 = { t, c: cs[0] }; a2 = { t, c: cs[1] }; }
    else { const P = C.filter(x => !plural(x)); t = o.word && P.indexOf(o.word) >= 0 ? o.word : rng.pick(P); const n = rng.int(2, 3); a1 = { t, n }; a2 = { t, n: n === 2 ? 3 : 2 }; }
    const sc = (spec, sp) => ({ scene: { bg: R.bg, landmarks: R.lands.filter(l => l.id === spot[1] || l.id === spot2[1]).map(l => Object.assign({}, l)), objects: [{ id: 'o', spec: spec, pos: sp[0], land: sp[1] }] } });
    const a = shuffleAns(rng, [sc(a1, spot), sc(a2, spot), sc(a1, spot2)]);
    const note = (a1.n ? FR.np(a1, { det: 'num' }) : le(a1)) + ' ' + where(room, spot);
    return mk(0, 'pics', { q: 'Quelle image va avec les mots ?', note: note, pics: a.list, ans: a.ans, words: [t], text: note, part: { spot: spot, spec: a1 } });
  }

  // ---------- ★★★★★ inference + evidence (hand-written, content/reading-bank.js) ----------
  function inferQ(theme, rng, o) {
    const g = o.g || 0, all = (ARA.readingBank || {})[theme] || (ARA.readingBank || {}).vet || [];
    const B = all.filter(x => (x.g || 0) === g);                        // each passage belongs to ONE grade
    const fresh = B.filter(x => (o.seen || []).indexOf(x.id) < 0);
    const it = (o.pin && B.find(x => x.id === o.pin)) || rng.pick(fresh.length ? fresh : B);
    if (!it) return linkQ(theme, rng, o, ['who']);
    const a = shuffleAns(rng, it.pics || it.o);
    const ch = mk(4, 'text', { bank: it.id, text: it.t, q: it.q, ans: a.ans, words: it.words || [], say: it.say || '', why: it.why || '', lit: it.lit ? { text: it.t, q: it.lit.q, opts: it.lit.o, pics: it.lit.pics } : null });
    if (it.pics) ch.pics = a.list; else ch.opts = a.list;
    if (it.evp) { const ord = rng.shuffle(it.evp.map((_, i) => i)); ch.evp = ord.map(i => it.evp[i][0]); ch.evOk = ord.map(i => !!it.evp[i][1]); }
    else if (it.ev) ch.ev = it.ev.slice();
    ch.evq = it.evq || (it.evp ? 'Montre les mots qui le disent.' : 'Montre la phrase qui le dit.');
    return ch;
  }

  // ---------- Grade 3: a short story, one of five kinds of question (content/reading-g3.js) ----------
  const STORY_EVQ = 'Quels mots t’aident à comprendre ?';
  function storyQ(kind, theme, rng, o) {
    const SB = ARA.storyBank || {}, all = SB[theme] || SB.vet || [], key = (it) => 's:' + it.id + ':' + kind;
    const fresh = all.filter(it => (o.seen || []).indexOf(key(it)) < 0);
    const it = rng.pick(fresh.length ? fresh : all);
    if (!it) return linkQ(theme, rng, o, ['truth']);
    const Q = it.qs[kind], a = shuffleAns(rng, Q.o);
    const ch = mk(0, 'text', { bank: key(it), story: it.id, text: it.t, q: Q.q, opts: a.list, ans: a.ans, words: it.words || [], say: Q.o[0],
      lit: { text: it.t, q: it.lit.q, opts: it.lit.o } });
    if (Q.evp) { const ord = rng.shuffle(Q.evp.map((_, i) => i)); ch.evp = ord.map(i => Q.evp[i][0]); ch.evOk = ord.map(i => !!Q.evp[i][1]); ch.evq = STORY_EVQ; }
    else if (Q.ev) { ch.ev = Q.ev.slice(); ch.evq = 'Montre la phrase qui le dit.'; }
    return ch;
  }

  // ---------- every form, and the ladder of each grade ----------
  const detailMode = (theme, rng, o) => { const T = RD.THEMES[theme] || RD.THEMES.vet, m = []; if (T.col && pool(theme, o.tier).some(RD.colourable)) m.push('col'); if (T.num) m.push('num'); if (o.mode && o.mode !== 'pos') return o.mode; const m2 = m.filter(x => x !== o.notMode); return m2.length ? rng.pick(m2) : o.notMode && o.notMode !== 'pos' ? 'pos' : m.length ? rng.pick(m) : 'pos'; };
  const FORMS = {
    word: (th, rng, o) => wordQ(th, rng, o),
    detail: (th, rng, o) => detailQ(th, rng, Object.assign({}, o, { mode: detailMode(th, rng, o) })),
    place: (th, rng, o) => detailQ(th, rng, Object.assign({}, o, { mode: 'pos' })),
    act: (th, rng, o) => actQ(th, rng, Object.assign({}, o, { colour: false, change: false })),
    riddle: (th, rng, o) => inferQ(th, rng, Object.assign({}, o, { g: 0 })),
    detail2: detail2Q,
    actcol: (th, rng, o) => { const T = RD.THEMES[th] || RD.THEMES.vet, C = pool(th, o.tier, 'carry').filter(RD.colourable); return T.col && C.length ? actQ(th, rng, Object.assign({}, o, { colour: true, change: false, word: o.word && C.indexOf(o.word) >= 0 ? o.word : rng.pick(C) })) : actQ(th, rng, Object.assign({}, o, { count: true, change: false, word: o.word || rng.pick(pool(th, o.tier, 'carry').filter(x => !plural(x))) })); },
    change: (th, rng, o) => actQ(th, rng, Object.assign({}, o, { colour: false, change: true })),
    who: (th, rng, o) => linkQ(th, rng, o, ['who']),
    infer: (th, rng, o) => inferQ(th, rng, o),
    fix: fixQ,
    neg: (th, rng, o) => linkQ(th, rng, o, ['neg']),
    order3: (th, rng, o) => linkQ(th, rng, o, ['order3']),
    link2: (th, rng, o) => linkQ(th, rng, o, ['give', 'pron']),
    truth: (th, rng, o) => linkQ(th, rng, o, ['truth']),
    count: (th, rng, o) => linkQ(th, rng, o, ['count']),
    pron2: (th, rng, o) => linkQ(th, rng, o, ['pron2']),
    give3: (th, rng, o) => linkQ(th, rng, o, ['give3']),
    event: (th, rng, o) => storyQ('event', th, rng, o),
    meaning: (th, rng, o) => storyQ('meaning', th, rng, o),
    cause: (th, rng, o) => storyQ('cause', th, rng, o),
    support: (th, rng, o) => storyQ('support', th, rng, o),
    decide: (th, rng, o) => storyQ('decide', th, rng, o)
  };
  const HOME = {};      // the grade and rung where each form lives (infer: one per grade, from its own passages)
  RD.LADDERS.forEach((L, g) => L.forEach(([f], r) => { if (!HOME[f]) HOME[f] = { g, r }; }));
  Object.keys(RD.ALTS).forEach(g => RD.ALTS[g].forEach(([f], r) => { if (!HOME[f]) HOME[f] = { g: +g, r }; }));
  /* One question of a named form. o.g = the grade of the child (the ★★★★★ passages are per grade). */
  RD.form = function (name, theme, rng, o) {
    o = o || {};
    const home = HOME[name] || { g: 0, r: 0 }, g = name === 'infer' ? U.clamp(o.g || 1, 1, 3) : home.g;
    const ch = FORMS[name](theme, rng, Object.assign({}, o, { g: g }));
    ch.form = name; ch.g = g; ch.rung = home.r;
    return ch;
  };
  /* One fresh challenge at a rung of the child's own grade. o: { g, tier, avoid, seen, pin, word, spot … } */
  RD.make = function (rung, theme, rng, o) {
    o = o || {}; rung = U.clamp(rung, 0, 4);
    const g = U.clamp(o.g || 0, 0, 3), ch = RD.form(o.alt && RD.altAt(g, rung) ? RD.altAt(g, rung) : RD.formAt(g, rung), theme, rng, Object.assign({}, o, { g: g }));
    ch.rung = rung; ch.g = g;
    return ch;
  };

  /* After a miss: the same reading with ONE demand taken away (it never moves the ladder). When that easier question is a
     form of an earlier grade, it is a CALLBACK (marked so for the tutor). */
  RD.bridge = function (ch, theme, rng, tier) {
    let b = null; const o = { tier: tier }, g = ch.g || 0;
    const w = (ch.words || [])[0];
    if (ch.lit) { const L2 = ch.lit, list = L2.pics || L2.opts, a = shuffleAns(rng, list); b = mk(Math.max(0, ch.rung - 1), 'text', { text: L2.text, q: L2.q, ans: a.ans, words: ch.words || [] }); if (L2.pics) b.pics = a.list; else b.opts = a.list; b.form = 'lit'; b.g = g; }   // the same passage, one direct question
    else if (ch.kind === 'act') b = RD.form('place', theme, rng, Object.assign(o, { room: ch.room, spot: ch.part && ch.part.spot, word: w }));     // just the place phrase, two places
    else if (ch.form === 'fix') b = RD.form('place', theme, rng, Object.assign(o, { room: ch.room, spot: ch.part.spot, word: w }));              // where it really is
    else if (ch.form === 'detail2') b = RD.form('detail', theme, rng, Object.assign(o, ch.part.spec.c ? { mode: 'col', word: w, c: ch.part.spec.c } : { mode: 'num', word: w }));   // one detail, not two
    else if ((ch.form === 'detail' || ch.form === 'place') && w) b = RD.form('word', theme, rng, Object.assign(o, { word: w }));                // just the word
    if (!b) return null;
    b.bridge = true; b.of = ch.rung; b.ofKind = ch.kind; b.ofForm = ch.form; b.rung = Math.max(0, ch.rung - 1);
    if ((b.g || 0) < g) b.callback = true;
    return b;
  };
  /* The quick familiar question that opens a lesson: a word the child has already read alone, one rung of effort.
     It is a CALLBACK (a Kindergarten form with a known word, for every grade) and never moves the ladder. */
  RD.review = function (s, theme, rng, tier) {
    const R = RD.ensure(s), P = (RD.THEMES[theme] || RD.THEMES.vet).nouns, known = R.known.filter(w => noun(w));
    // reinforcement without sameness: not the word of the last reviews, and not the same kind of question twice in a row
    const lastW = (R.revW || []).slice(-3), recent = known.slice(-12), fresh = recent.filter(w => lastW.indexOf(w) < 0);
    const w = known.length ? rng.pick(fresh.length ? fresh : recent) : rng.pick(P.filter(x => lastW.indexOf(x) < 0).slice(0, 4).concat(P[0]));
    const inTheme = P.indexOf(w) >= 0 ? theme : Object.keys(RD.THEMES).find(k => RD.THEMES[k].nouns.indexOf(w) >= 0) || theme, T = RD.THEMES[inTheme] || RD.THEMES.vet;
    const kinds = ['pics', 'words'];
    if (RD.rung(s) >= 2) {
      if (T.col && RD.colourable(w)) kinds.push('col');
      if (T.num && !plural(w) && noun(w).cat !== 'ani') kinds.push('num');
      if ((T.carry || []).indexOf(w) >= 0) kinds.push('pos');
    }
    const own = RD.formAt(RD.gradeOf(s), RD.rung(s)), notOwn = (k) => !(own === 'place' && k === 'pos') && !(own === 'detail' && (k === 'col' || k === 'num'));
    const lastK = (R.revK || []).slice(-2), open = kinds.filter(k => lastK.indexOf(k) < 0 && notOwn(k)), k = rng.pick(open.length ? open : kinds.filter(x => x !== lastK[lastK.length - 1]));
    const ch = k === 'pics' || k === 'words' ? RD.form('word', inTheme, rng, { tier: tier, word: w, flip: k === 'pics' })
      : k === 'pos' ? RD.form('place', inTheme, rng, { tier: tier, word: w }) : RD.form('detail', inTheme, rng, { tier: tier, mode: k, word: w });
    R.revK = (R.revK || []).concat(ch.mode || k).slice(-4); R.revW = (R.revW || []).concat(w).slice(-4);
    ch.review = true; ch.callback = RD.gradeOf(s) > 0;
    return ch;
  };

  /* The next challenge for a child, in a lesson. slot: 'warm' | 'exit'; k = how many were done in this step;
     last = the challenge just finished + how it went. Order: bridge after a miss → an owed fresh example → the rung. */
  RD.next = function (s, o) {
    const rng = o.rng, theme = o.theme, tier = o.tier || 0, R = RD.ensure(s), rung = RD.rung(s), g = o.g != null ? U.clamp(o.g, 0, 3) : RD.gradeOf(s);
    if (o.last && o.last.miss && !o.last.ch.bridge && !o.last.ch.review) { const b = RD.bridge(o.last.ch, theme, rng, tier); if (b) return b; }
    const seen = R.log.map(e => e.bank).filter(Boolean);
    // Grade 3 takes turns at each rung: a short story, then the generated form, then a story … (bridges and reviews aside)
    const prevAt = R.log.filter(e => e.g === g && e.rung === rung && !e.bridge && !e.review).pop();
    const alt = !!RD.altAt(g, rung) && (!prevAt || prevAt.form !== RD.altAt(g, rung));
    const base = { g: g, tier: tier, seen: seen, alt: alt, avoid: R.log.slice(-4).map(e => e.w).filter(Boolean), notMode: o.last && o.last.ch.mode || null };
    const pin = (o.pins || {})[RD.formAt(g, rung)];      // a lesson's own example for the form at this rung of this grade
    if (pin && !o.usedPin) { const ch = RD.make(rung, theme, rng, Object.assign(base, pin, { alt: false })); ch.pinned = true; return ch; }
    const owed = RD.takeOwed(s, rung);
    if (owed) {   // the same skill, a fresh example, a familiar thing
      const ch = RD.make(rung, theme, rng, Object.assign(base, rung === 3 && o.last && o.last.ch.link ? { link: o.last.ch.link } : {}));
      ch.fresh = true; return ch;
    }
    return RD.make(rung, theme, rng, Object.assign(base, o.last && o.last.ch.link ? { notLink: o.last.ch.link } : {}));
  };

  // ---------- questions made from a passage that is already on the screen (stories) ----------
  const NUMW = ['deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
  const lowN = (w) => String(w).toLowerCase().replace(/’/g, '\'');
  let IDX = null;
  function index() {
    if (IDX) return IDX;
    const nouns = {}, cols = {};
    Object.keys(LX().nouns).forEach(id => { const n = LX().nouns[id]; if (id.charAt(0) === '_' || !n.en) return; nouns[lowN(n.sg)] = { id, pl: false }; if (n.pl !== n.sg) nouns[lowN(n.pl)] = { id, pl: true }; });
    Object.keys(LX().colors).forEach(id => { const c = LX().colors[id]; if ((c.tier || 0) > 1 || / /.test(c.m)) return; ['m', 'f', 'mp', 'fp'].forEach(k => { const f = lowN(c[k]); (cols[f] = cols[f] || []).push({ id, k }); }); });
    const names = {}; [['Sami', 'sami'], ['Inès', 'ines'], ['Léo', 'leo'], ['Jo', 'mamiejo'], ['Lila', 'lila'], ['Karim', 'karim'], ['Paul', 'paul']].forEach(([n, id]) => { names[lowN(n)] = id; });
    return (IDX = { nouns, cols, names });
  }
  const WORD = /[A-Za-zÀ-ÖØ-öø-ÿœŒ]+/g;
  function scan(sent) {
    // every word of a sentence with its place: [{w, i (char index), low}]
    const out = []; let m; WORD.lastIndex = 0;
    while ((m = WORD.exec(sent))) out.push({ w: m[0], i: m.index, low: lowN(m[0]) });
    return out;
  }
  const blank = (sent, tok) => sent.slice(0, tok.i) + '___' + sent.slice(tok.i + tok.w.length);
  const swap = (sent, tok, w) => sent.slice(0, tok.i) + w + sent.slice(tok.i + tok.w.length);
  const vowelStart = (w) => /^[aeiouyhàâéèêëîïôöûüœ]/i.test(w);
  /* RD.storyQs(text, rung, rng) → 1–2 questions about THIS exact text (so the short version of a story never gets a
     question about a detail only the long version has). Each: { q, opts | pics, ans, rung, kind:'text', ev? }. */
  RD.storyQs = function (text, rung, rng, authored) {
    const sents = ARA.phonics.sentences(FR.typo(text)), X = index();
    const all = sents.map(scan), flat = [].concat(...all.map((ts, si) => ts.map(t => Object.assign({ si }, t))));
    const inText = {}; flat.forEach(t => { inText[t.low] = 1; });
    const nounT = flat.filter(t => X.nouns[t.low] && ARA.lex.nouns[X.nouns[t.low].id].cat !== 'lieu' && !/^(a|est|son|sont|as|orange)$/.test(t.low));
    const colT = flat.filter(t => X.cols[t.low] && !(t.low === 'orange' && nounT.length === 0));
    const numT = flat.filter(t => NUMW.indexOf(t.low) >= 0);
    const nameT = flat.filter(t => X.names[t.low] && /^[A-ZÀ-Ý]/.test(t.w));
    const qs = [];
    const add = (r, o) => { qs.push(mk(r, 'text', Object.assign({ onText: true, text: sents.join(' ') }, o))); };
    const picQ = (r, n) => {   // which picture goes with the text
      if (!nounT.length) return false;
      const t = rng.pick(nounT), id = X.nouns[t.low].id, cat = ARA.lex.nouns[id].cat;
      const others = rng.shuffle(Object.keys(ARA.lex.nouns).filter(k => { const nn = ARA.lex.nouns[k]; return nn.cat === cat && k !== id && nn.en && (nn.tier || 0) <= 1 && !inText[lowN(nn.sg)] && !inText[lowN(nn.pl)]; })).slice(0, n - 1);
      if (others.length < n - 1) return false;
      const a = shuffleAns(rng, [id].concat(others));
      add(r, { q: 'Quelle image va avec le texte ?', pics: a.list, ans: a.ans, words: [id], ev: [t.si] }); return true;
    };
    const whoQ = (r) => {
      if (!nameT.length) return false;
      const t = rng.pick(nameT), id = X.names[t.low], present = {}; nameT.forEach(x => { present[X.names[x.low]] = 1; });
      const others = rng.shuffle(['sami', 'ines', 'leo', 'mamiejo', 'lila', 'karim', 'paul'].filter(k => !present[k])).slice(0, r >= 1 ? 2 : 1);
      const a = shuffleAns(rng, [{ who: id }].concat(others.map(k => ({ who: k }))));
      add(r, { q: 'Qui est dans le texte ?', pics: a.list, ans: a.ans, words: [], ev: [t.si] }); return true;
    };
    const spotQ = (r) => {   // always possible: which word is written in the text
      const cand = flat.filter(t => t.w.length >= 4 && !/['’]/.test(sents[t.si].charAt(t.i + t.w.length)) && !/['’]/.test(sents[t.si].charAt(t.i - 1))); const t = cand.length ? rng.pick(cand) : flat[0]; if (!t) return false;
      const not = rng.shuffle(['maison', 'jardin', 'soleil', 'école', 'bateau', 'dragon', 'lundi', 'fenêtre', 'musique', 'valise'].filter(w => !inText[w] && Math.abs(w.length - t.w.length) <= 4))[0] || 'dragon';
      const a = shuffleAns(rng, [t.low, not]);
      add(r, { q: 'Quel mot est écrit dans le texte ?', opts: a.list, ans: a.ans, words: [], ev: [t.si] }); return true;
    };
    const clozeQ = (r, n) => {   // a sentence of the text with one detail missing, and a word bank
      const tries = rng.shuffle(colT.map(t => ['c', t]).concat(numT.map(t => ['n', t]))).concat(rng.shuffle(nounT.map(t => ['t', t])));
      for (const [k, t] of tries) {
        let others = [];
        if (k === 'c') { const f = X.cols[t.low][0]; others = Object.keys(ARA.lex.colors).filter(c => (ARA.lex.colors[c].tier || 0) === 0 && c !== f.id).map(c => ARA.lex.colors[c][f.k]).filter(w => !inText[lowN(w)]); }
        else if (k === 'n') others = NUMW.filter(w => !inText[w]).slice(0, 6);
        else { const me = X.nouns[t.low], nn = ARA.lex.nouns[me.id]; others = Object.keys(ARA.lex.nouns).map(id => ARA.lex.nouns[id]).filter(o2 => o2.cat === nn.cat && o2.id !== nn.id && o2.g === nn.g && o2.en && !o2.plOnly === !nn.plOnly && !o2.pair === !nn.pair && (o2.tier || 0) <= 1).map(o2 => me.pl ? o2.pl : o2.sg).filter(w => !inText[lowN(w)] && vowelStart(w) === vowelStart(t.w)); }
        others = rng.shuffle(U.uniq(others)).slice(0, n - 1);
        if (others.length < n - 1) continue;
        const a = shuffleAns(rng, [t.w].concat(others));
        add(r, { q: 'Quel mot manque ?', frame: blank(sents[t.si], t), opts: a.list, ans: a.ans, words: k === 't' ? [X.nouns[t.low].id] : [], ev: [t.si] }); return true;
      }
      return false;
    };
    const STOP = /^(avec|dans|pour|mais|elle|elles|sont|cette|très|tout|tous|toute|être|avoir|chez|plus|bien|aussi|alors|puis|comme|quand|voici|voilà|nous|vous|leur|leurs|encore|déjà|quel|quelle|est-ce|parce|sans|sous|vers|entre|donc|ainsi|faire|fait|veut|peux|peut|dit|sur|les|des|une|son|ses|mes|mon|que|qui|pas|oui|non|là|oh)$/;
    const anyQ = (r, n) => {   // any telling word of the text is missing; at ★★★ the other choices are words of the same text
      const cand = flat.filter(t => t.w.length >= 4 && !STOP.test(t.low) && all[t.si].length >= 3 && !/[«»]/.test(sents[t.si]));
      if (!cand.length) return false;
      const t = rng.pick(cand), cap = /^[A-ZÀ-Ý]/.test(t.w);
      const same = U.uniq(flat.filter(x => x.low !== t.low && x.w.length >= 4 && !STOP.test(x.low) && all[t.si].every(y => y.low !== x.low) && /^[A-ZÀ-Ý]/.test(x.w) === cap).map(x => x.w));
      const proper = cap && t.i > 0 && !/[.!?:«]\s*$/.test(sents[t.si].slice(0, t.i));     // a name in the middle of a sentence
      const out = proper ? ['Sami', 'Inès', 'Léo', 'Karim', 'Lila', 'Paul', 'Moustache', 'Pompon'].filter(w => !inText[lowN(w)])
        : ['maison', 'jardin', 'soleil', 'bateau', 'dragon', 'fenêtre', 'musique', 'valise', 'cuisine', 'montagne'].filter(w => !inText[w]).map(w => cap ? Cap(w) : w);
      const others = (r >= 2 && !proper ? rng.shuffle(same).concat(rng.shuffle(out)) : rng.shuffle(out)).slice(0, n - 1);
      if (others.length < n - 1) return false;
      const a = shuffleAns(rng, [t.w].concat(others));
      add(r, { q: 'Quel mot manque ?', frame: blank(sents[t.si], t), opts: a.list, ans: a.ans, words: [], ev: [t.si] }); return true;
    };
    const vfQ = (r) => {   // vrai ou faux: a sentence of the text, sometimes with ONE word changed
      const decl = sents.map((s2, si) => si).filter(si => /\.$/.test(sents[si].trim()) && all[si].length >= 3 && !/[«»]/.test(sents[si]));
      const opts2 = [];
      decl.forEach(si => all[si].forEach(t => {
        const prev = (all[si][all[si].indexOf(t) - 1] || {}).low || '', pn = X.nouns[prev];
        if (X.cols[t.low] && pn && ARA.lex.nouns[pn.id]) { const nn = ARA.lex.nouns[pn.id], f = { id: X.cols[t.low][0].id, k: (nn.g === 'f' ? 'f' : 'm') + (pn.pl || nn.plOnly || nn.pair ? 'p' : '') }; const alt = rng.shuffle(Object.keys(ARA.lex.colors).filter(c => (ARA.lex.colors[c].tier || 0) === 0 && c !== f.id).map(c => ARA.lex.colors[c][f.k]).filter(w => !inText[lowN(w)]))[0]; if (alt) opts2.push({ si, t, alt }); }
        else if (NUMW.indexOf(t.low) >= 0) { const alt = rng.shuffle(NUMW.filter(w => !inText[w]))[0]; if (alt) opts2.push({ si, t, alt }); }
      }));
      if (!opts2.length) return false;
      const c = rng.pick(opts2), lie = rng() < 0.6;
      const stmt = lie ? swap(sents[c.si], c.t, c.t.w === c.t.w.toLowerCase() ? c.alt : Cap(c.alt)) : sents[c.si];
      add(r, { q: 'Vrai ou faux ?', frame: stmt, opts: ['Vrai', 'Faux'], ans: lie ? 1 : 0, vf: true, words: [], ev: [c.si] }); return true;
    };
    rung = U.clamp(rung, 0, 4);
    if (authored && rung >= 3) {   // hand-written question for this exact text (inference / connecting), when the child is ready for it
      const a = shuffleAns(rng, authored.o);
      add(Math.min(rung, authored.rung != null ? authored.rung : 4), { q: authored.q, opts: a.list, ans: a.ans, ev: authored.ev, evq: authored.evq || 'Montre la phrase qui le dit.', words: [], say: authored.say || '', hint: authored.hint || '' });
      return qs;
    }
    // questions about what the text SAYS (who, what, true or false); never a word to copy back into a gap
    if (rung === 0) { picQ(0, 2) || whoQ(0) || spotQ(0); }
    else if (rung === 1) { picQ(1, 3) || whoQ(1) || vfQ(1) || spotQ(0); }
    else { vfQ(2) || whoQ(2) || picQ(1, 3) || spotQ(0); }
    void clozeQ; void anyQ;
    // stronger readers show WHERE the text says it (the same passage, used again)
    const q0 = qs[0];
    if (q0 && sents.length >= 2 && q0.ev) {
      q0.evq = q0.vf && q0.ans === 1 ? 'Quelle phrase du texte dit la vérité ?' : 'Quelle phrase du texte le dit ?';
      if (rung >= 3 && q0.rung >= 2) q0.rung = 3; else q0.evSoft = true;       // for beginners, pointing to the sentence is practice: a wrong try costs nothing
    } else if (q0) delete q0.ev;
    return qs;
  };

  // ---------- a note to read during the movement break (the tutor watches what the child does) ----------
  RD.moveNote = function (rung, rng, pin) {
    const place = [['sous', 'la chaise'], ['sur', 'la chaise'], ['sous', 'la table'], ['sur', 'la table'], ['dans', 'le sac'], ['derrière', 'la porte']];
    const a = pin || rng.pick(place.slice(0, 4)), flip = { sous: 'sur', sur: 'sous', dans: 'sur', 'derrière': 'devant' }[a[0]];
    const P = (p) => p + ' ' + a[1];
    if (rung <= 0 && pin) { const n = pin[1].replace(/^(la|le|l’) ?/, ''), o2 = n === 'chaise' ? 'table' : 'chaise'; return { q: 'Où faut-il chercher ?', a: n, b: o2, en: 'One familiar word: the child goes and looks at that thing for real. Then change the word and see whether they go somewhere else.' }; }
    if (rung <= 0) { const v = rng.sample(['Saute !', 'Tourne !', 'Danse !', 'Marche !'], 2); return { q: 'Que dit le mot ?', a: v[0], b: v[1], en: 'One word to read and act out. Then change the word and see if the action changes.' }; }
    if (rung === 1) return { q: 'Où faut-il chercher ?', a: P(a[0]), b: P(flip), en: 'A phrase. Hide a flashcard there first; the child reads and looks in that place.' };
    if (rung === 2) return { q: 'Où faut-il chercher ?', a: 'Regarde ' + P(a[0]) + '.', b: 'Regarde ' + P(flip) + '.', en: 'The child reads the note and looks there for real. Then change one word and see whether they change where they look.' };
    if (rung === 3) return { q: 'Que faut-il faire ?', a: 'Prends une carte. Pose-la ' + P(a[0]) + '.', b: 'Prends une carte. Pose-la ' + P(flip) + '.', en: 'Two linked sentences: « la » is the card. The child does both actions.' };
    return { q: 'Où est la surprise ?', a: 'La surprise n’est pas sur la table. Elle est sous ce qui sert à s’asseoir.', b: 'La surprise n’est pas sous la chaise. Elle est sur le meuble où l’on mange.', en: 'An inference: « where you sit » = the chair (then « where you eat » = the table). Ask which words helped.' };
  };

  // ---------- weave reading into every lesson (called by curriculum.addUnit) ----------
  const T_LIRE = { fr: 'Lis la question, puis lis l’indice. Montre-moi.', en: 'A short reading question at this child’s own rung (★ to ★★★★★). Let them read alone first. If you read the words for them, tap « Read together » below: it still counts as practice, and a fresh example comes back later. Tapping a word shows its English meaning; that is help, never a mistake.', follow: 'Quel mot t’a aidé ?', answers: [] };
  RD.PINS = {   // the lesson a tutor can open to try the whole flow: the examples of the brief, exactly
    // warm-up: the hat and its two word cards, then « le bonnet rouge ». Movement: « Regarde sous la chaise. » (then « sur »).
    // exit check: a new note, « Le bonnet va dans le panier. »: putting the hat in the basket completes the check.
    // pins are keyed by FORM: they apply when the child's own ladder reaches that form (a passage pin: only in its grade)
    u7l1: { warm: { review: { word: 'bonnet', other: 'manteau', flip: false }, detail: { mode: 'col', word: 'bonnet', c: 'rouge' } },
      exit: { place: { word: 'bonnet', spot: ['dans', 'L2'] }, infer: { pin: 'v1' },
        last: { word: 'bonnet', spot: ['dans', 'L2'], q: 'Où vas-tu mettre le bonnet ?', noteText: 'Le bonnet va dans le panier.' } },
      note: ['sous', 'la chaise'] }
  };
  RD.weave = function (l) {
    if (!l || !l.steps || l.steps.some(s => s.woven)) return;
    const theme = RD.themeOf(l), V = ARA.voyelles || {}, pat = (V.forLesson || {})[l.id] || ((V.order || [])[(l.unit * 4 + l.n) % ((V.order || []).length || 1)]);
    const mkStep = (id, type, title, extra) => Object.assign({ id: id, type: type, title: title, min: 1, core: true, woven: true, skill: 'lecture', theme: theme, tutor: Object.assign({}, T_LIRE) }, extra || {});
    const warm = mkStep('lis1', 'lire', 'Le premier indice', { slot: 'warm', goal: 'Warm-up reading: one familiar review question, then one at the child’s rung.' });
    const exit = mkStep('lis2', 'lire', 'Le dernier indice', { slot: 'exit', goal: 'Exit check: a fresh written clue to read and act on. Doing it completes the check.' });
    // « Le son du jour » is no longer stopped for inside a mission: sounds have their own path (home › Les sons).
    // The lesson keeps its sound (l.sound) for the tutor drawer's « Les sons » button.
    l.sound = pat;
    const voy = null;
    const iWarm = l.steps.length && /^(speak|place)$/.test(l.steps[0].type) ? 1 : 0;   // right after the lesson's own opening retrieval
    l.steps.splice(iWarm, 0, warm);
    if (voy) { const iStory = l.steps.findIndex(s => s.type === 'story'); l.steps.splice(iStory >= 0 ? iStory + 1 : iWarm + 1, 0, voy); }
    l.steps.push(exit);
    l.steps.forEach(s => { if (s.type === 'offscreen') s.readNote = true; });
    // the reading moments are part of the hour, not added to it: their minutes come off the longest activities
    let debt = warm.min + exit.min + (voy ? voy.min : 0);
    for (let round = 0; round < 3 && debt > 0; round++) l.steps.filter(s => !s.woven).sort((a, b) => b.min - a.min).forEach(s => { if (debt > 0 && s.min >= 8) { s.min--; debt--; } });
    if (l.short) {
      const sh = l.short.slice(), w0 = l.steps[0] && sh.indexOf(l.steps[0].id) === 0 && iWarm === 1 ? 1 : 0;
      sh.splice(w0, 0, 'lis1');
      if (voy) { const st = l.steps.find(s => s.type === 'story'); const k = st ? sh.indexOf(st.id) : -1; sh.splice(k >= 0 ? k + 1 : w0 + 1, 0, 'voy'); }
      sh.push('lis2');
      l.short = sh;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
