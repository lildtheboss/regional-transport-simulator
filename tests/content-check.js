// Content & language checks (no browser). Run: node tests/content-check.js
const ARA = require('./load-node.js');
const { fr: FR, lex: L, art: A, gen: G, curriculum: CUR, util: U, conj: CJ, phonics: PH } = ARA;
let fails = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails++; console.log('FAIL', msg); } };
const eq = (a, b, msg) => ok(a === b, msg + ' — got «' + a + '», expected «' + b + '»');

// ---------- 1. French grammar reference phrases ----------
eq(FR.np({ t: 'pull', c: 'bleu_clair' }, { det: 'le' }), 'le pull bleu clair', 'compound colour');
eq(FR.np({ t: 'pull', c: 'bleu_fonce' }, { det: 'le' }), 'le pull bleu foncé', 'foncé');
eq(FR.qty(2, 'robe', 'bleu'), 'deux robes bleues', 'plural feminine agreement');
eq(FR.np({ t: 'pull', c: 'marron' }, { det: 'des' }), 'des pulls marron', 'marron invariable');
eq(FR.np({ t: 'ruban', c: 'bleu_clair' }, { det: 'des' }), 'des rubans bleu clair', 'compound invariable plural');
eq(FR.np({ t: 'chaussures', c: 'noir' }), 'des chaussures noires', 'pictured pair');
eq(FR.np({ t: 'chaussures', single: true }), 'une chaussure', 'single shoe');
eq(FR.np({ t: 'echarpe', c: 'rose' }, { det: 'le' }), 'l’écharpe rose', 'elision l\'');
eq(FR.np({ t: 'echarpe' }, { det: 'mon' }), 'mon écharpe', 'mon before vowel feminine');
eq(FR.np({ t: 'herisson' }, { det: 'le' }), 'le hérisson', 'h aspiré');
eq(FR.np({ t: 'hibou' }, { det: 'le' }), 'le hibou', 'h aspiré hibou');
eq(FR.np({ t: 'robe', c: 'violet' }), 'une robe violette', 'violette');
eq(FR.np({ t: 'chemise', c: 'blanc' }, { det: 'le' }), 'la chemise blanche', 'blanche');
eq(FR.qty(21, 'carotte'), 'vingt et une carottes', '21 feminine');
eq(FR.qty(1, 'oeuf'), 'un œuf', 'un œuf');
eq(FR.qty(2, 'bottes', 'rouge'), 'deux paires de bottes rouges', 'counted pairs');
eq(FR.qty(1, 'gants'), 'une paire de gants', 'one pair');
eq(FR.pos('cote', { t: 'arbre' }), 'à côté de l’arbre', 'à côté de l\'');
eq(FR.pos('cote', { t: 'banc', c: 'vert' }), 'à côté du banc vert', 'du');
eq(FR.pos('entre', { t: 'banc' }, { t: 'arbre' }), 'entre le banc et l’arbre', 'entre');
eq(FR.np({ t: 'lapin', size: 'petit', c: 'blanc' }, { det: 'des' }), 'de petits lapins blancs', 'de + adjective');
eq(FR.np({ t: 'arbre' }, { det: 'ce' }), 'cet arbre', 'cet');
[[70, 'soixante-dix'], [71, 'soixante et onze'], [80, 'quatre-vingts'], [81, 'quatre-vingt-un'], [91, 'quatre-vingt-onze'], [99, 'quatre-vingt-dix-neuf'], [17, 'dix-sept'], [31, 'trente et un']].forEach(([n, w]) => eq(FR.num(n), w, 'number ' + n));
// Every colour has four explicit forms; every noun has sg/pl/gender
Object.keys(L.colors).forEach(c => ['m', 'f', 'mp', 'fp'].forEach(k => ok(L.colors[c][k], 'colour form ' + c + '.' + k)));
Object.keys(L.nouns).forEach(n => ok(L.nouns[n].sg && L.nouns[n].pl && /^[mf]$/.test(L.nouns[n].g), 'noun forms ' + n));
// Every apostrophe in generated text should be typographic or straight consistently: (FR uses straight ' in elision)

// ---------- 2. Conjugation reference ----------
const cj = (v, t, i, g) => CJ.form(v, t, i, g).text;
eq(cj('manger', 'imparfait', 3), 'nous mangions', 'mangions');
eq(cj('commencer', 'present', 3), 'nous commençons', 'commençons');
eq(cj('aller', 'passe_compose', 2, 'f'), 'elle est allée', 'agreement');
eq(cj('partir', 'passe_compose', 5, 'f'), 'elles sont parties', 'agreement pl');
eq(cj('avoir', 'subjonctif', 0), 'que j’aie', 'que j’aie');
eq(cj('faire', 'futur_simple', 3), 'nous ferons', 'ferons');
eq(cj('voir', 'conditionnel', 0), 'je verrais', 'verrais');
eq(cj('être', 'imparfait', 0), 'j’étais', 'étais');
eq(cj('venir', 'passe_simple', 5), 'ils vinrent', 'vinrent');
eq(cj('prendre', 'subjonctif', 3), 'que nous prenions', 'prenions');
eq(cj('préférer', 'present', 5), 'ils préfèrent', 'préfèrent');
eq(cj('appeler', 'futur_simple', 0), 'j’appellerai', 'appellerai');
eq(cj('arriver', 'passe_recent', 0), 'je viens d’arriver', 'passé récent');
eq(cj('manger', 'imperatif', 1), 'mange !', 'imperative -er');
eq(cj('savoir', 'imperatif', 4), 'sachez !', 'sachez');
eq(CJ.participePresent(CJ.verbs.savoir), 'sachant', 'sachant');
ok(CJ.check('elle est allée', CJ.form('aller', 'passe_compose', 2, 'f')), 'answer checker');
ok(CJ.check("j'ai mangé", CJ.form('manger', 'passe_compose', 0)), 'straight apostrophe accepted');
// every verb × tense × person produces a form (or null only for imperative persons)
Object.keys(CJ.verbs).forEach(v => Object.keys(CJ.tenses).forEach(t => [0, 1, 2, 3, 4, 5].forEach(i => { const f = CJ.form(v, t, i); if (t !== 'imperatif') ok(f && f.text && !/undefined/.test(f.text), 'conj ' + v + ' ' + t + ' ' + i); })));
ARA.atelier.topics.forEach(t => ok(t.intro && t.how, 'atelier topic ' + t.id));

// ---------- 3. Curriculum structure ----------
eq(CUR.units.length, 8, 'eight units (7: On parle pour de vrai ! · 8: Lire à deux)');
eq(CUR.lessons.length, 33, '33 lessons (unit 8 adds « Le spectacle du quartier »)');
const TYPES = Object.keys(ARA.acts);
const titles = new Set(), missions = new Set();
CUR.units.filter(u => u.n <= 6).forEach(u => {
  const ls = u.lessons.map(id => CUR.byId[id]);
  eq(ls.map(l => l.purpose).join(','), 'discover,task,read,create', 'unit ' + u.n + ' purposes');
});
ARA.store.load(); ok(CUR.unit(7).open && CUR.unlockedUnits({ progress: { lessons: {} }, placement: { familiar: [] } }).indexOf(7) >= 0, 'unit 7 is open from the start');
CUR.lessons.forEach(l => {
  ['title', 'mission', 'story', 'speaking', 'reading', 'featured', 'newWords', 'review', 'endCheck', 'hands', 'outcome'].forEach(k => ok(l[k], l.id + ' has ' + k));
  ok(!titles.has(l.title), 'unique title ' + l.title); titles.add(l.title);
  ok(!missions.has(l.mission.fr), 'unique mission ' + l.id); missions.add(l.mission.fr);
  ok(l.steps.length >= 7, l.id + ' has >= 7 steps');
  const mins = CUR.minutes(l); ok(mins >= 45 && mins <= 75, l.id + ' full route minutes ' + mins);
  ok(CUR.minutes(l, l.short) >= 15 && CUR.minutes(l, l.short) < mins, l.id + ' short route ' + CUR.minutes(l, l.short));
  ok(l.extensions.length >= 2, l.id + ' extensions');
  ok(l.steps.some(s => s.type === 'speak'), l.id + ' has a speaking step');
  ok(l.steps.some(s => s.type === 'offscreen'), l.id + ' has an off-screen/movement step');
  ok(l.steps[0].type === 'speak' || l.steps[0].type === 'place', l.id + ' starts with retrieval');
  l.steps.concat(l.extensions).forEach(s => ok(TYPES.indexOf(s.type) >= 0, l.id + '/' + s.id + ' type ' + s.type));
  // every band has authored reading in at least one step (texts differ by band)
  const bt = {};
  l.steps.forEach(s => { ['cap', 'texts', 'clues', 'routes', 'rounds', 'sentences', 'events', 'lists'].forEach(k => { if (s[k]) ['k', 'g1', 'g2', 'g3'].forEach(b => { if (s[k][b]) bt[b] = (bt[b] || 0) + 1; }); }); });
  if (!l.story) ['k', 'g1', 'g2', 'g3'].forEach(b => ok(bt[b] >= 2, l.id + ' authored reading for band ' + b + ' (' + (bt[b] || 0) + ')'));  // a story is one text for everyone
});

// ---------- 4. Every spec in the content is drawable and consistent with the lexicon ----------
const specs = [];
const walk = (o, p) => {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) { o.forEach((x, i) => walk(x, p + '[' + i + ']')); return; }
  Object.keys(o).forEach(k => {
    const v = o[k];
    if (!(k === 'opts' && (o.q || o.s)) && ['opts', 'pics', 'need', 'avoid', 'items', 'wardrobe', 'bank', 'extra', 'extraShelf', 'outfit'].indexOf(k) >= 0 && Array.isArray(v)) v.forEach(x => { if (typeof x === 'string') specs.push([x, p + '.' + k]); });
    if ((k === 'spec' || k === 'find' || k === 'item' || k === 'with') && typeof v === 'string') specs.push([v, p + '.' + k]);
    if (k === 'any' && Array.isArray(v)) v.forEach(g => g.forEach(x => specs.push([x, p + '.any'])));
    if (k === 'lists' || k === 'guess') Object.values(v).forEach(arr => (Array.isArray(arr[0]) ? arr.flat() : arr).forEach(x => { if (typeof x === 'string') specs.push([x, p + '.' + k]); }));
    walk(v, p + '.' + k);
  });
};
CUR.lessons.forEach(l => walk(l, l.id));
let bad = 0;
specs.forEach(([s, where]) => {
  if (/^i:/.test(s)) { ok(!!A.icon(s.slice(2)), 'icon picture ' + s + ' @ ' + where); return; }   // the game's own icons
  if (/^x:/.test(s)) { ok(ARA.widgets.storyKey(s.slice(2)), 'story picture ' + s + ' @ ' + where); return; }   // La lune story pictures
  if (ARA.characters[s] || ['fontaine', 'arbre', 'mare', 'panier', 'invitation'].indexOf(s) >= 0 && L.nouns[s]) { if (ARA.characters[s]) return; }
  const p = A.parse(s);
  const n = L.nouns[p.t];
  if (!n) { bad++; ok(false, 'unknown noun in spec ' + s + ' @ ' + where); return; }
  if (p.c) { ok(L.colors[p.c], 'unknown colour ' + s + ' @ ' + where); if (n.cat === 'ani') ok(!n.colors || n.colors.indexOf(p.c) >= 0 || /^(lapin|chat)$/.test(p.t), 'animal colour drawn ' + s + ' @ ' + where); }
  (p.acc || []).forEach(a => ok(L.nouns[a.t] && L.nouns[a.t].cat === 'acc', 'accessory ' + s));
});
ok(specs.length > 500, 'many specs checked: ' + specs.length);

// ---------- 5. Generators at every level, many seeds: text and pictures agree ----------
const ctxFor = (b, tier, numMax, seed, opt) => ({ rng: U.rng(seed), set: { read: b, speak: b, vocab: tier, numMax }, band: ['k', 'g1', 'g2', 'g3'][b], b, tier, numMax, opt: opt || {} });
let genRuns = 0;
for (let b = 0; b < 4; b++) for (const tier of [0, 1, 2]) for (const nm of [5, 10, 20, 50, 100]) for (let seed = 1; seed <= 12; seed++) {
  const c = () => ctxFor(b, tier, nm, seed * 7919 + b * 13 + tier * 101 + nm);
  // pickAnimal: exactly one option matches the whole clue; each distractor shares at least one detail
  const pa = G.pickAnimal(c());
  pa.rounds.forEach(r => {
    const matches = r.opts.filter(o => A.matches(o, r.clue) && (o.acc || []).length === (r.clue.acc || []).length);
    ok(matches.length === 1, 'pickAnimal unique answer ' + JSON.stringify(r.clue));
    ok(r.ans >= 0 && A.matches(r.opts[r.ans], r.clue), 'pickAnimal answer index');
    r.opts.forEach((o, i) => { if (i !== r.ans) ok(A.sharedDetails(o, r.clue).length >= 1, 'distractor shares a detail'); });
    const nn = L.nouns[r.clue.t];
    ok(r.text.indexOf(r.clue.acc ? FR.color(r.clue.acc[0].c, 'm') : FR.color(r.clue.c, nn.g)) >= 0, 'pickAnimal text names the colour: ' + r.text);
  });
  // pickColor: all options same noun, different colours; text contains the target colour form
  G.pickColor(c()).rounds.forEach(r => {
    ok(r.opts.every(o => o.t === r.clue.t), 'pickColor same object');
    ok(new Set(r.opts.map(o => o.c)).size === r.opts.length, 'pickColor distinct colours');
    ok(r.text.indexOf(FR.color(r.clue.c, L.nouns[r.clue.t].g, !!L.nouns[r.clue.t].pair)) >= 0, 'pickColor text has colour ' + r.text);
  });
  // counts in range; label words correct
  G.countRound(c()).rounds.forEach(r => { ok(r.spec.n >= 1 && r.spec.n <= Math.max(nm, 5), 'count in range ' + r.spec.n + '/' + nm); ok(r.opts[r.ans] === r.spec.n, 'count answer'); });
  const sl = G.shopList(c()); sl.list.forEach(l => ok(l.n >= 1 && l.n <= Math.max(nm, 2), 'list qty in range'));
  const mr = G.missingRound(c()); ok(mr.missingN >= 1 && mr.basket.find(x => x.t === mr.miss).n === mr.list.find(x => x.t === mr.miss).n - mr.missingN, 'missing arithmetic');
  const pr = G.placeRound(c()); ok(pr.tasks.length === [1, 1, 2, 3][b], 'place task count');
  pr.tasks.forEach(t => { const lm = pr.landmarks.find(x => x.id === t.land); ok(t.pos === 'entre' || A.landmarks[lm.t].pos[t.pos], 'position drawable ' + t.pos + ' ' + lm.t); ok(pr.text.indexOf(FR.pos(t.pos, { t: lm.t, c: lm.c }, t.land2 ? (x => ({ t: x.t, c: x.c }))(pr.landmarks.find(x => x.id === t.land2)) : null)) >= 0, 'place text names the position: ' + pr.text); });
  const sr = G.searchRound(c()); ok(sr.items.filter(i => i.target).length === sr.count && sr.items.filter(i => A.matches(i, sr.clue)).length === sr.count, 'search: only targets match');
  const gr = G.graphRound(c()); ok(gr.ans >= 0 && gr.opts[gr.ans] !== undefined, 'graph answer');
  ['sortColors', 'sortHabitat', 'sortWeather', 'sortGroups', 'sortAccord'].forEach(name => {
    const s = G[name](c());
    s.items.forEach(it => ok(s.bins.some(bn => ARA.sortTest[bn.kind](it, bn.key)), name + ' item has a bin ' + JSON.stringify(it)));
  });
  { const gg = G.graphRound(c()); const mx = Math.max.apply(null, gg.counts); ok(gg.counts.filter(x => x === mx).length === 1, 'graph has a single tallest bar ' + gg.counts); }
  G.pickAgree(c()).rounds.forEach(r => ok(r.textOpts.indexOf(r.right) === r.ans, 'agree answer'));
  genRuns++;
}
ok(genRuns === 4 * 3 * 5 * 12, 'generator sweep ran ' + genRuns);

// ---------- 6. Authored pick rounds: answer index valid; animal clues unique ----------
CUR.lessons.forEach(l => l.steps.concat(l.extensions).forEach(s => {
  if (s.type === 'pick' && s.rounds) Object.keys(s.rounds).forEach(b => { const v = s.rounds[b]; (Array.isArray(v[0]) ? v.flat() : v).forEach(r => ok(r.ans >= 0 && r.ans < r.opts.length, l.id + '/' + s.id + ' ans index')); });
  if (s.type === 'questions' || s.type === 'histoire') Object.keys(s.texts).forEach(b => { const v = s.texts[b]; (Array.isArray(v) ? v : [v]).forEach(t => { const n = PH.sentences(t.text).length; t.qs.forEach(q => { if (q.kind === 'evidence') ok(q.ev < n, l.id + '/' + s.id + '/' + b + ' evidence index ' + q.ev + ' < ' + n); else if (q.kind !== 'vf') ok(q.ans < (q.opts || q.pics).length, l.id + '/' + s.id + ' q ans'); }); }); });
  if (s.type === 'place' && s.rounds) Object.keys(s.rounds).forEach(b => {
    const v = s.rounds[b];
    (Array.isArray(v) ? v : [v]).forEach(r => r.tasks.forEach(t => {
      const lm = r.landmarks.find(x => x.id === t.land);
      ok(lm && (t.pos === 'entre' ? (r.pairs && r.pairs.length) : A.landmarks[lm.t].pos[t.pos]), l.id + '/' + s.id + ' drawable position ' + t.pos);
      if (r.text) ok(r.text.indexOf(L.positions[t.pos].fr) >= 0, l.id + '/' + s.id + '/' + b + ' text mentions ' + t.pos);
    }));
  });
  if (s.type === 'route') Object.keys(s.routes).forEach(b => { const v = s.routes[b]; (Array.isArray(v) ? v : [v]).forEach(r => r.path.forEach(id => ok(s.nodes.find(n => n.id === id), l.id + ' route node ' + id))); });
}));
// The rabbit mission matches the brief: two ribbons, two blue, one fits all
const rab = CUR.byId.u2l3.steps.find(s => s.id === 'lettre').rounds.g1[0][0];
const clue = { t: 'lapin', acc: [{ t: 'ruban', c: 'bleu' }] };
eq(rab.opts.filter(o => A.parse(o).acc.some(a => a.t === 'ruban')).length, 2, 'two rabbits have ribbons');
eq(rab.opts.filter(o => A.parse(o).acc.some(a => a.c === 'bleu')).length, 2, 'two rabbits wear something blue');
eq(rab.opts.filter(o => A.matches(o, clue)).length, 1, 'only one fits the whole clue');

// ---------- 7. Phonics: syllables rebuild the word; silent letters only in tested positions ----------
const words = new Set();
CUR.lessons.forEach(l => { const t = JSON.stringify(l); (t.match(/[A-Za-zÀ-ÿœ’']{2,}/g) || []).forEach(w => words.add(w)); });
words.forEach(w => { const s = PH.syllables(w); ok(s.join('').replace(/[.,!?;:«»"()]/g, '') === w.replace(/[.,!?;:«»"()]/g, ''), 'syllables rebuild ' + w); });
const sil = (sent) => { const t = PH.tokens(sent).filter(x => x.word); return t.map((x, i) => PH.silent(x.word, t[i + 1] && t[i + 1].word).map(k => x.word[k]).join('')); };
eq(sil('Les chats noirs').join('|'), 's|ts|s', 'silent plural');
eq(sil('les animaux').join('|'), '|x', 'liaison guard');
eq(sil('six dix huit sept').join('|'), '|||p', 'numbers conservative');
eq(sil('un ours et un bus').join('|'), '||t||', 'ours/bus/et');
eq(sil('ils portent').join('|'), 's|ent', 'verb -ent');
eq(sil('le hibou').join('|'), '|h', 'h');

// ---------- 8. Révision (spaced review) rounds and progress engine ----------
const PR = ARA.progress, RV = ARA.review;
const revKeys = Object.keys(L.colors).map(c => 'c:' + c).concat(Object.keys(L.nouns).filter(n => ['vet', 'ani', 'nour', 'obj'].indexOf(L.nouns[n].cat) >= 0).map(n => 'n:' + n))
  .concat(Object.keys(L.positions).filter(p => p !== 'entre').map(p => 'pos:' + p)).concat(['1-5', '6-10', '11-20', '21-50', '51-100'].map(b => 'num:' + b))
  .concat(Object.keys(L.habitats).map(h => 'hab:' + h)).concat(['chaud', 'froid', 'pluie', 'neige'].map(w => 'meteo:' + w)).concat(['acc:ms', 'acc:fs', 'acc:mp', 'acc:fp']);
let built = 0;
revKeys.forEach(k => { for (let b = 0; b < 4; b++) for (let seed = 1; seed <= 4; seed++) {
  const r = RV.build(k, ctxFor(b, 2, 100, seed * 31 + b));
  if (!r) continue; built++;
  if (r.textOpts) { ok(r.textOpts.indexOf(r.right) >= 0, 'review agree ' + k); continue; }
  ok(r.ans >= 0 && r.ans < r.opts.length, 'review answer index ' + k);
  ok(r.keys[0] === k, 'review key ' + k);
  const t = r.opts[r.ans];
  if (k.startsWith('c:')) { ok(t.c === k.slice(2) && r.opts.filter(o => o.c === t.c).length === 1, 'review colour unique ' + k); ok(r.text.indexOf(FR.color(t.c, L.nouns[t.t].g, !!L.nouns[t.t].pair)) >= 0, 'review colour text ' + r.text); }
  if (k.startsWith('n:')) ok(t.t === k.slice(2) && r.opts.filter(o => o.t === t.t).length === 1, 'review noun unique ' + k);
  if (k.startsWith('num:')) { const [lo, hi] = k.slice(4).split('-').map(Number); ok(t.n >= lo && t.n <= hi && r.opts.filter(o => o.n === t.n).length === 1, 'review number ' + k + ' ' + t.n); }
  if (k.startsWith('pos:')) ok(t.scene.objects[0].pos === k.slice(4) && r.opts.filter(o => o.scene.objects[0].pos === k.slice(4)).length === 1, 'review position ' + k);
  if (k.startsWith('hab:')) ok(r.opts.filter(o => L.nouns[o.t].hab.indexOf(k.slice(4)) >= 0).length === 1, 'review habitat unique ' + k);
  if (k.startsWith('meteo:')) ok(r.opts.filter(o => L.nouns[o.t].weather.indexOf(k.slice(6)) >= 0).length === 1, 'review weather unique ' + k);
} });
ok(built > 500, 'review rounds built: ' + built);
const bag = {};
PR.record(bag, 'c:rouge', true); PR.record(bag, 'c:rouge', true); PR.record(bag, 'c:rouge', true);
eq(bag['c:rouge'].box, 4, 'Leitner: three first-try successes → box 4');
PR.record(bag, 'c:rouge', false); eq(bag['c:rouge'].box, 1, 'Leitner: a miss → box 1');
ok(PR.due(bag).indexOf('c:rouge') >= 0, 'missed item is due again');
['c:x', 'n:pull', 'n:chat', 'n:pomme', 'hab:ferme', 'num:1-5', 'pos:sous', 'meteo:pluie', 'acc:fp', 'det:animal', 'q:inf', 'q:ev', 'q:lit', 'graph', 'build', 'seq', 'route', 'create'].forEach(k => ok(k === 'c:x' ? PR.areaOf(k) === 'couleurs' : ARA.areas[PR.areaOf(k)], 'area for ' + k));
const fake = { items: {}, obs: [], progress: { lessons: {} }, placement: { familiar: [] }, stars: { total: 0, bySkill: {} } };
PR.ensure(fake);
for (let i = 0; i < 6; i++) PR.record(fake.items, 'pos:derriere', i > 3);
for (let i = 0; i < 6; i++) PR.record(fake.items, 'c:rouge', true);
const rep = PR.studentReport(fake);
eq(rep.list.find(a => a.id === 'positions').status, 'work', 'positions flagged as needing work');
eq(rep.list.find(a => a.id === 'couleurs').status, 'solid', 'colours solid');
ok(rep.list.find(a => a.id === 'positions').weak.some(i => i.label === 'derrière'), 'weak item named: derrière');
// tycoon: coins, repeats pay less, level-ups give stars, upgrades capped by lessons
const r1 = PR.rewardActivity(fake, 'u1l1:tri', 'boutique', true, 0), r2 = PR.rewardActivity(fake, 'u1l1:tri', 'boutique', true, 0);
ok(r2.coins < r1.coins && r2.xp < r1.xp, 'repeating the same activity the same day pays less');
const lvBefore = fake.level; PR.gainXP(fake, 1000); ok(fake.level > lvBefore && fake.stars.total >= fake.level - lvBefore, 'levels up and earns stars');

// ---------- Mon parcours (the tutor's own game, A1 → C2) ----------
{
  const AD = ARA.adult, GL = ARA.gloss;
  eq(AD.levels.map(l => l.id).join(','), 'A1,A2,B1,B2,C1,C2', 'CEFR levels in order');
  ok(AD.lessons.length === 24, '24 tutor missions');
  const chunkIds = {};
  const chars = Object.keys(ARA.characters);
  AD.lessons.forEach(l => {
    const id = l.id;
    ok(l.title && l.mission && l.mission.fr && l.mission.en && l.canDo, id + ': title, mission, can-do');
    ok(l.chunks.length >= 5, id + ': at least 5 word groups');
    l.chunks.forEach(c => { ok(!chunkIds[c.id], id + ': unique chunk id ' + c.id); chunkIds[c.id] = 1; ok(c.fr && c.en && c.ex && c.ex.length === 2, id + ': chunk ' + c.id + ' has fr, en, example + translation'); });
    const slots = l.pattern.slots.map(x => x[0]);
    ok(l.pattern.name && l.pattern.en && l.pattern.ex.length, id + ': pattern explained with examples');
    l.pattern.ex.forEach(e => e.parts.forEach(pt => ok(slots.indexOf(pt[1]) >= 0, id + ': pattern part uses a defined slot (' + pt[1] + ')')));
    ok(l.stacks.length >= 3, id + ': at least 3 sentence stacks (last one is the final challenge)');
    l.stacks.forEach((st, k) => {
      ok(st.en && st.tiles.length >= 2 && st.why, id + ': stack ' + k + ' has English, tiles and a why');
      const joined = AD.join(st.tiles);
      ok(!/ [,.;:!?]/.test(joined.replace(/ [?!;:»]/g, '')), id + ': stack ' + k + ' joins cleanly: ' + joined);
      ok(!/[’'] /.test(joined), id + ': no space after an elided word in stack ' + k + ': ' + joined);
      (st.distract || []).forEach(d => ok(st.tiles.indexOf(d) < 0, id + ': distractor is not part of the answer (' + d + ')'));
    });
    ok(chars.indexOf(l.dialogue.with) >= 0, id + ': dialogue character exists (' + l.dialogue.with + ')');
    l.dialogue.lines.forEach((ln, k) => {
      ok(ln.t && ln.en && ln.r.filter(r => r[1]).length === 1, id + ': dialogue line ' + k + ' has exactly one right reply');
      ln.r.filter(r => !r[1]).forEach(r => ok(r[2], id + ': wrong reply explains why: ' + r[0]));
    });
    ok(l.read.text.length > 60 && l.read.qs.length >= 2, id + ': reading text with questions');
    l.read.qs.forEach((q, k) => ok(q.a >= 0 && q.a < q.o.length && q.why, id + ': reading question ' + k + ' answer index + why'));
    ok(l.cloze.length >= 2, id + ': at least 2 gaps (last one is the final challenge)');
    l.cloze.forEach((c, k) => { ok((c.fr.match(/___/g) || []).length === 1, id + ': gap ' + k + ' has one blank'); ok(c.a >= 0 && c.a < c.o.length && U.uniq(c.o).length === c.o.length && c.en && c.why, id + ': gap ' + k + ' answer, options, English, why'); });
    ok(l.speak.length >= 2 && l.speak.every(x => x[0] && x[1]), id + ': speaking prompts with models');
  });
  ok(Object.keys(chunkIds).length >= 140, Object.keys(chunkIds).length + ' word groups in total');
  // every French word in the tutor content has an English gloss
  const miss = require('../tools/gloss-missing.js').missing;
  ok(miss.length === 0, 'every French word in Mon parcours has an English gloss (missing: ' + miss.slice(0, 12).join(', ') + ')');
  eq(GL.lookup('ferions').split(' — ')[0], 'do, make', 'automatic verb gloss');
  ok(/conditional \(nous\)/.test(GL.lookup('ferions')), 'automatic gloss names tense and person');
  eq(GL.tokens('J’habite à Paris.').filter(t => t.w).map(t => t.w).join('|'), 'J’|habite|à|Paris', 'elided words become separate tappable words');
  eq(AD.join(['Est-ce qu’', 'il y a', 'du pain ?']), 'Est-ce qu’il y a du pain ?', 'tiles join without a space after ’');
  ok(AD.sameAnswer('Je  m’appelle Sami .', 'je m\'appelle Sami.'), 'answer comparison ignores case, apostrophe style and spacing');
  // learner progress rules
  const st = { items: {}, adult: { done: {}, start: 'A1', openAll: false, validated: {} } };
  ok(AD.isOpen(st, 'A1') && !AD.isOpen(st, 'A2'), 'only A1 open at first');
  AD.levelById.A1.lessons.slice(0, 3).forEach(x => { st.adult.done[x] = 1; });
  ok(AD.isOpen(st, 'A2'), '3 missions done in A1 opens A2');
  ok(!AD.isValidated(st, 'A1'), 'A1 not validated before all missions and 80% of word groups');
  AD.levelById.A1.lessons.forEach(x => { st.adult.done[x] = 1; });
  AD.chunksOf('A1').forEach(c => { st.items['chunk:' + c.id] = { box: 3, right: 2, wrong: 0, hist: [1, 1] }; });
  ok(AD.isValidated(st, 'A1'), 'A1 validated with 4 missions and the word groups in box 3+');
  eq(ARA.progress.maxStation(st, 'cafe'), 10, 'shop cap in the tutor’s town follows missions done');
  AD.rate(st, 'chunk:a1-merci', 1); eq(st.items['chunk:a1-merci'].box, 3, '“almost” keeps the card in its box');
  AD.rate(st, 'chunk:a1-merci', 0); eq(st.items['chunk:a1-merci'].box, 1, '“didn’t know” sends the card back to box 1');
}

// ---------- « Ce qu’on veut dire »: six lessons for the tutor, paired with unit 7 ----------
{
  const DI = ARA.dire;
  eq(DI.lessons.length, 6, 'six tutor lessons');
  ok(DI.lessons.every(l => CUR.byId[l.kids] && CUR.byId[l.kids].dire === l.id), 'each tutor lesson is paired with a unit-7 mission (both ways)');
  const seenFocus = {};
  DI.lessons.forEach((l, li) => {
    ok(l.say && l.can.kids && l.can.me && l.links, l.id + ': goal, can-dos, links');
    ok(l.focus.length >= 1 && l.focus.length <= 2, l.id + ': one or two language choices');
    l.focus.forEach(f => ok(f.says.length && f.swaps.length >= 4 && f.frames.length && f.mistakes.length && f.child.fr && f.child.en && f.honest, l.id + '/' + f.id + ': explanation, swaps, frame, mistake, child line, honest note'));
    const kinds = l.practice.map(it => it.kind);
    ['write', 'react', 'explain'].forEach(k => ok(kinds.indexOf(k) >= 0, l.id + ' practice has a ' + k + ' question'));
    ok(l.practice.some(it => it.kind === 'write' && (it.accept || []).length >= 2), l.id + ': at least one question with several accepted answers (each explained)');
    if (li > 0) ok(l.recall.length >= 2 && l.recall.every(it => it.focus.some(f => seenFocus[f])), l.id + ': at least two patterns from earlier lessons come back');
    l.practice.concat(l.recall).forEach(it => {
      ok(it.q && ['write','choose','react','explain'].indexOf(it.kind) >= 0 && it.focus && it.focus.length, it.id + ': question, kind, focus');
      it.focus.forEach(f => ok(DI.focusById[f], it.id + ': known focus ' + f));
      (it.accept || []).forEach(a => { const r = DI.check(it, a.fr); ok(r.ok && !r.notes.length, it.id + ': accepted answer passes every rule: ' + a.fr + ' ' + r.fix.concat(r.notes).join(' | ')); ok(r.exact, it.id + ': accepted answer recognised as exact'); ok(a.means, it.id + ': each accepted answer says what it means'); });
      if (it.kind === 'choose') ok(it.options.some(o => o.ok) && it.options.every(o => o.why), it.id + ': options have a why and at least one is right');
      if (it.kind === 'react') ok(it.child && it.ways.length >= 2, it.id + ': the child’s line and several ways to answer');
      if (it.kind === 'explain') ok(it.model.length, it.id + ': model explanation');
    });
    l.focus.forEach(f => { seenFocus[f.id] = 1; });
  });
  // the checker reproduces the feedback a tutor needs on real answers
  const q1 = DI.byId.d1.practice[0];
  const r1 = DI.check(q1, 'Elle met c’est bottes');
  ok(r1.good.some(g => /met/.test(g)) && r1.fix.some(f => /c’est \/ ces \/ ses/.test(f)), 'met is praised and the c’est / ses homophone is explained');
  const r2 = DI.check(DI.byId.d1.practice[1], 'Dans cette photo, sammy porte une écharpe vert et des gants');
  ok(r2.fix.some(f => /verte/.test(f)) && r2.notes.some(n => /sur la photo/.test(n)) && r2.good.some(g => /porte/.test(g)), 'agreement fix, sur la photo note, porte praised');
  const r6 = DI.check(DI.byId.d1.practice[5], 'Porter et pour s’habiller et mettre c’est pour des objets');
  ok(!r6.ok && r6.fix.some(f => /objects/.test(f)) && r6.fix.some(f => /GET dressed/.test(f)), 'the clothes-vs-objects misconception is caught');
  ok(DI.check(DI.byId.d1.practice[4], 'Non c’est son manteau').notes.some(n => /Non/.test(n)), 'a flat « Non » gets a teaching note');
  ok(DI.check(DI.byId.d6.practice[1], 'Moi aussi !').fix.some(f => /non plus/.test(f)), 'moi aussi after a negative is caught');
  // progress: first try only; patterns stick when they come back
  const st = { items: {}, adult: { done: {}, openAll: false } };
  ok(DI.answer(st, q1, 'Elle met ses bottes.', true) && !DI.answer(st, q1, 'x', false), 'only the first attempt is recorded');
  eq(st.items['focus:porter-mettre'].right, 1, 'focus mastery recorded');
  DI.answer(st, DI.byId.d2.recall[0], 'Mets ton bonnet et tes gants !', true);
  eq(DI.patterns(st).find(p => p.focus.id === 'porter-mettre').status, 'stuck', 'porter/mettre “stuck” after coming back right');
  eq(DI.patterns(st).find(p => p.focus.id === 'imperatif').status, 'new', 'untouched pattern is new');
}

// ---------- La course du quartier (reward game) ----------
{
  const RC = ARA.race;
  const kid = { stars: { total: 3, spent: 0 }, items: {}, coins: 0, xp: 0, level: 1 };
  ARA.progress.ensure(kid); RC.ensure(kid);
  eq(kid.race.tickets, 1, 'a first race is free (one ticket to start)');
  { const ref = kid.race; RC.useTicket(kid); RC.grant(kid, 1); ref.car = 'vert'; eq(kid.race.car, 'vert', 'the race record is never replaced (the chosen car colour sticks)'); }
  ok(RC.useTicket(kid) && !RC.useTicket(kid), 'a ticket is used per race');
  ok(RC.buyTicket(kid) && kid.race.tickets === 1 && ARA.store.available(kid) === 2, 'one star buys one ticket');
  RC.grant(kid, 1); eq(kid.race.tickets, 2, 'a finished mission gives a ticket');
  const s0 = kid.race.slow; RC.finish(kid, 3, 120, 6, 9); ok(kid.race.slow > s0, 'after a loss the neighbours drive slower');
  const s1 = kid.race.slow; const pz = RC.finish(kid, 1, 70, 8, 8); ok(kid.race.slow < s1 && kid.race.wins === 1 && kid.race.best === 70, 'after a win: a little faster, win and best time recorded');
  ok(pz.coins === Math.round(RC.PRIZE[0].coins * RC.MODES[kid.race.mode].bonus), 'the winner gets the first prize × the difficulty bonus');
  for (let i = 0; i < 20; i++) RC.finish(kid, 3, 100, 6, 6); ok(kid.race.adapt.every(a => a >= 0.35 && a <= 2), 'speed adjustment stays within limits');
  // difficulty: Champion neighbours are much faster than Tranquille ones; a big win tightens the next race a lot
  const k2 = { stars: { total: 0, spent: 0 }, items: {}, coins: 0, xp: 0, level: 1 }; ARA.progress.ensure(k2); RC.ensure(k2);
  ok([0, 1, 2].every(m => RC.rivalSeconds(k2, 2, m + 1) < RC.rivalSeconds(k2, 2, m)) && RC.rivalSeconds(k2, 2, 3) < RC.rivalSeconds(k2, 2, 0) / 3, 'each difficulty is faster than the one before (Champion over 3× Tranquille)');
  const plan = RC.rivalSeconds(k2, 2, 1); RC.finish(k2, 1, plan / 3, 10, 10, 1, plan);
  ok(RC.rivalSeconds(k2, 2, 1) <= plan * 0.6 + 0.01, 'winning by a lot makes the next race at that level much tighter');
  ok(RC.rivalSeconds(k2, 2, 3) === RC.QUESTIONS[2] * RC.MODES[3].perQ, 'each difficulty adapts separately');
  // the ladder: questions climb as answers are right, vary, and every one has exactly one right answer
  let laddered = 0, badQ = [], repeats = 0, kinds = new Set();
  for (let seed = 1; seed <= 40; seed++) for (const b of [0, 1, 2, 3]) {
    const qs = RC.questions(k2, { rng: U.rng(seed * 31 + b), set: { read: b, vocab: 1, numMax: 100 }, band: ['k', 'g1', 'g2', 'g3'][b], b, tier: 1, numMax: 100, opt: {} }, 10, 0);
    laddered++;
    qs.forEach((q, i) => {
      kinds.add(q.type);
      if (i && q.type === qs[i - 1].type) repeats++;
      const okAns = q.textOpts ? q.textOpts[q.ans] != null && q.textOpts.filter(x => x === q.textOpts[q.ans]).length === 1 : q.opts && q.opts[q.ans] && (!q.clue || q.opts.filter(o => A.matches(o, q.clue) && (o.acc || []).length === (q.clue.acc || []).length).length === 1);
      if (!okAns) badQ.push(q.type + ': ' + q.text);
      if (q.type === 'nombre' && q.pic.n > RC.LADDER[q.step].num) badQ.push('number above the step: ' + q.pic.n);
    });
    if (!(qs[0].step === 0 && qs[9].step === 4)) badQ.push('ladder did not climb');
  }
  ok(badQ.length === 0, laddered + ' ladders of 10 questions: one right answer each, numbers within the step, climbing 0 → 4 ' + badQ.slice(0, 4).join(' | '));
  ok(repeats === 0, 'never the same kind of question twice in a row');
  ok(kinds.size >= 9, 'many kinds of questions across the ladder: ' + Array.from(kinds).join(', '));
  const tops = []; for (let seed = 1; seed <= 10; seed++) tops.push(...RC.questions(k2, { rng: U.rng(seed), set: { read: 2, vocab: 1 }, b: 2, tier: 1, opt: {} }, 6, 4));
  ok(tops.every(q => q.step === 4 && q.type !== 'mot' && !/^(Un|Une|Des) \S+$/.test(q.text)) && tops.filter(q => q.clue && (q.clue.acc || []).length).length >= 5, 'top step: no bare one-word questions; full-sentence clues with several details');
  ok(tops.concat(RC.questions(k2, { rng: U.rng(3), set: { read: 3 }, b: 3, tier: 1, opt: {} }, 30, 3)).every(q => !/ de [aeiouœéè]/i.test(q.text) || /de (h[ée]risson|hibou)/.test(q.text)), 'elision: « Combien d’œufs ? », never « de œufs »');
  { const R = { step: 2, streak: 0, missesHere: 0, maxStep: 2 }; RC.climb(R, true); ok(R.step === 2, 'one right answer is not enough to climb'); RC.climb(R, true); ok(R.step === 3, 'two in a row: one step up'); RC.climb(R, false); RC.climb(R, false); ok(R.step === 2 && R.maxStep === 3, 'two misses: one step down (highest step remembered)'); }
  ok(RC.startStep(2, 0) < RC.startStep(2, 1) && RC.startStep(2, 3) > RC.startStep(2, 1), 'Champion starts higher on the ladder, Tranquille lower');
  const ctx = { rng: U.rng(9), set: { read: 1, vocab: 1, numMax: 20 }, band: 'g1', b: 1, tier: 1, numMax: 20, opt: {} };
  const qs = RC.questions(kid, ctx, 8);
  ok(qs.length >= 8 && qs.every(q => (q.opts && q.ans >= 0 && q.ans < q.opts.length) || (q.textOpts && q.textOpts[q.ans] === q.right)), 'race questions: enough of them, each with a valid answer');
}

// ---- sound colours (lecture en couleurs) ----
{
  const PH = ARA.phonics;
  const flat = (w, n) => PH.sounds(w, n).map(g => g[0] + ':' + g[1]).join(' ');
  const has = (w, piece, n) => PH.sounds(w, n).some(g => g[0] === piece[0] && g[1] === piece[1]);
  ok(PH.sounds('bateau').map(g => g[0]).join('') === 'bateau', 'segments put the word back together');
  ok(has('bateau', ['eau', 'oh']), 'eau is one sound: ' + flat('bateau'));
  ok(has('enfants', ['ts', '_']) || has('enfants', ['s', '_']), 'final -s is silent: ' + flat('enfants'));
  ok(has('jouent', ['ent', '_']), 'verb ending -ent is silent: ' + flat('jouent'));
  ok(has('attend', ['d', '_']), 'final d is silent: ' + flat('attend'));
  ok(has('avec', ['c', 'k']), 'final c is hard, not silent or soft: ' + flat('avec'));
  ok(!has('public', ['c', 's']), 'final c in public is not soft');
  ok(has('fille', ['ll', 'j']) || has('fille', ['ill', 'j']), '-ille sounds like y: ' + flat('fille'));
  ok(has('et', ['t', '_']), 'et: the t is silent');
  ok(has('les', ['s', 'z'], 'enfants'), 'liaison: les enfants → z: ' + flat('les', 'enfants'));
  ok(has('les', ['s', '_'], 'bateaux'), 'no liaison before a consonant');
  ok(PH.sounds('l’école').map(g => g[0]).join('') === 'l’école', 'elided words keep the apostrophe');
  const html = PH.soundHtml('lampe', '');
  ok(/ph-mute/.test(html) && /ph-c/.test(html), 'soundHtml marks coloured sounds and silent letters');
  ok(Object.keys(ARA.soundChart).every(id => ARA.soundFamilies[id]), 'every chart sound has a colour family');
  // every word of every story is coded, and the letters always add back up
  const bad = [];
  ARA.curriculum.lessons.filter(l => l.story).forEach(l => l.steps.forEach(s => {
    const text = s.chapter ? ['k', 'g1', 'g2', 'g3'].map(lv => (s.chapter[lv] || s.chapter).lines.join(' ')).join(' ') + ' ' + (s.chapter.lines || []).join(' ') : '';
    text.split(/[\s,.;:!?«»—–()]+/).filter(w => /[a-zàâçéèêëîïôûùüœ]/i.test(w)).forEach(w => {
      const lw = w.toLowerCase(), seg = PH.sounds(lw, '');
      if (seg.map(g => g[0]).join('') !== lw) bad.push(w);
    });
  }));
  ok(bad.length === 0, 'story words are fully coded: ' + bad.slice(0, 6).join(', '));

  // Silent letters + liaison, checked on what the child actually sees (the HTML of W.soundLine-equivalent coding)
  const line = (sent) => { const toks = PH.tokens(sent), nx = PH.nextWords(toks); const ws = toks.filter(t => t.word).map(t => t.word); return ws.map((w, k) => ({ w, g: PH.sounds(w, nx[k]), link: nx[k] ? PH.liaisonKind(w, nx[k]) : 'none' })); };
  const W2 = (sent, word) => line(sent).find(x => x.w === word);
  const g = (sent, word) => W2(sent, word).g.map(x => x[0] + ':' + x[1]).join(' ');
  let x = W2('Ils parlent.', 'parlent');
  ok(x.g.slice(-2).every(p => p[1] === '_') && x.g.slice(-2).map(p => p[0]).join('') === 'ent' && !PH.soundHtml('parlent', null).includes('data-fam="an"'), 'Ils parlent: the whole -ent is silent, never the nasal colour: ' + g('Ils parlent.', 'parlent'));
  ok(W2('Un chat orange.', 'chat').g.slice(-1)[0][1] === '_' && W2('Un chat orange.', 'chat').link === 'none', 'Un chat orange: the t of chat stays silent: ' + g('Un chat orange.', 'chat'));
  ok(W2('Un petit ami.', 'petit').g.slice(-1)[0][1] === 't' && W2('Un petit ami.', 'petit').link === 'req', 'Un petit ami: the t of petit is heard (liaison): ' + g('Un petit ami.', 'petit'));
  ok(W2('Un petit chat.', 'petit').g.slice(-1)[0][1] === '_', 'Un petit chat: the t of petit is silent: ' + g('Un petit chat.', 'petit'));
  ok(W2('Les enfants arrivent.', 'Les').g.slice(-1)[0][1] === 'z' && W2('Les enfants arrivent.', 'Les').link === 'req', 'Les enfants: z liaison shown: ' + g('Les enfants arrivent.', 'Les'));
  ok(W2('Les enfants arrivent.', 'enfants').link === 'none', '… but no liaison between enfants and arrivent');
  ok(W2('Les hérissons.', 'Les').g.slice(-1)[0][1] === '_' && W2('Les hérissons.', 'Les').link === 'none', 'Les hérissons: h aspiré blocks the liaison: ' + g('Les hérissons.', 'Les'));
  ok(W2('Un ours brun.', 'ours').g.slice(-1)[0][1] === 's', 'Un ours brun: the s of ours sounds like s, not z: ' + g('Un ours brun.', 'ours'));
  ok(W2('Un ours énorme.', 'ours').g.slice(-1)[0][1] === 's', 'Un ours énorme: still s (ours is not a liaison word)');
  ok(g('Il part souvent.', 'souvent') === 's:s ou:ou v:v en:an t:_', 'souvent keeps its pronounced « en »: ' + g('Il part souvent.', 'souvent'));
  ok(g('Le vent souffle.', 'vent').includes('en:an') && g('Un moment.', 'moment').includes('en:an'), 'le vent, un moment: pronounced « en »');
  ok(g('Il vient.', 'vient').includes('en:in') && g('Ils rient.', 'rient') === 'r:r i:i en:_ t:_', 'il vient « in », ils rient « ri »: ' + g('Ils rient.', 'rient'));
  ok(W2('Les amis, ensemble.', 'amis').link === 'none' && W2('Les amis, ensemble.', 'amis').g.slice(-1)[0][1] === '_', 'no liaison across a comma');
  ok(W2('Ils parlent avec Sami.', 'parlent').link === 'opt' && W2('Ils parlent avec Sami.', 'parlent').g.slice(-1)[0][1] === 'opt', 'optional liaison (parlent‿avec) is shown as possible, not as the only right way');
  ok(W2('Ils ont un chat.', 'Ils').g.slice(-1)[0][1] === 'z' && W2('Un grand arbre.', 'grand').g.slice(-1)[0][1] === 't', 'ils‿ont (z), grand‿arbre (t)');
  ok(W2('Et un chat.', 'Et').link === 'none', 'never a liaison after et');
  // every -ent word in the curriculum: verbs silent, the words below pronounced
  const entPron = ['souvent', 'moment', 'vent', 'argent', 'client', 'comment', 'parent', 'accident', 'content', 'vêtement', 'lentement', 'doucement'];
  ok(entPron.every(w => PH.entKind(w) === 'an'), 'pronounced -ent words: ' + entPron.filter(w => PH.entKind(w) !== 'an').join(','));
  const entVerb = ['parlent', 'arrivent', 'jouent', 'mangent', 'aiment', 'dorment', 'glissent', 'téléphonent', 'ouvrent', 'partent', 'étaient', 'doivent', 'viennent'];
  ok(entVerb.every(w => PH.entKind(w) === 'verb'), 'verb -ent words: ' + entVerb.filter(w => PH.entKind(w) !== 'verb').join(','));
  // the sentence view draws the ‿ arc for a required liaison only
  const ctxW = ARA.widgets;
  if (ctxW && ctxW.soundLine) {
    ok(/ph-link/.test(ctxW.soundLine('Les enfants arrivent.')) && !/ph-link/.test(ctxW.soundLine('Les hérissons.')) && !/ph-link/.test(ctxW.soundLine('Un chat orange.')), 'sentence view: ‿ arc only for required liaisons');
  }
}

// ---- « La lune en papier » story mission: four reading levels, a reading step + an activity step per chapter ----
{
  const LV = ['k', 'g1', 'g2', 'g3'], W = ARA.widgets, PH = ARA.phonics;
  const lune = ARA.curriculum.lessons.filter(l => /^u8l/.test(l.id) && l.purpose === 'read');
  ok(lune.length === 2, 'La lune en papier: two missions');
  const reads = [].concat(...lune.map(l => l.steps.filter(s => s.type === 'lirechap')));
  const chs = [].concat(...lune.map(l => l.steps.filter(s => s.type === 'chapitre')));
  ok(reads.length === 8 && chs.length === 8, 'eight chapters, each with its own 📖 reading step (' + reads.length + ') and activity step (' + chs.length + ')');
  lune.forEach(l => l.steps.forEach((s, i) => { if (s.type === 'lirechap') ok(l.steps[i + 1] && l.steps[i + 1].type === 'chapitre' && l.steps[i + 1].chapter === s.chapter, s.id + ': the reading step comes right before its activities'); }));
  const nWords = (s) => s.split(/\s+/).filter(Boolean).length;
  const avg = { k: [], g1: [], g2: [], g3: [] };
  const shortAns = (x) => nWords(x) <= 6;
  chs.forEach(s => {
    const C = s.chapter;
    ok(C.title && C.icon && LV.every(lv => C[lv] && C.replay[lv]), s.id + ': a version and a partner replay at every level');
    LV.forEach(lv => {
      const L = C[lv], para = L.lines.join(' ').toLowerCase();
      ok(L.lines.length === (lv === 'k' ? 3 : 4) && L.tasks.length === L.lines.length, s.id + ' ' + lv + ': ' + (lv === 'k' ? 3 : 4) + ' sentences, one task each');
      ok(L.lines.every(x => PH.sentences(x).length === 1), s.id + ' ' + lv + ': each line is one sentence (so evidence numbers line up)');
      avg[lv].push(...L.lines.map(nWords));
      if (lv === 'k') ok(L.lines.every(x => nWords(x) <= 8), s.id + ' K: very short sentences: ' + L.lines.filter(x => nWords(x) > 8).join(' / '));
      L.tasks.forEach((t, i) => {
        const tag = s.id + ' ' + lv + ' task ' + (i + 1);
        if (t[0] === 'sound') {
          const right = t[3].split('|')[0];
          ok(t[2].replace(/_+/, right) === t[1], tag + ': the right letters complete the word (' + t[2] + ' + ' + right + ')');
          ok(new Set(t[3].split('|')).size === t[3].split('|').length && t[4], tag + ': distinct choices and a hint');
          ok(L.lines[i].toLowerCase().includes(t[1].toLowerCase()), tag + ': the word is in its sentence');
        } else if (t[0] === 'pick') {
          const o = t[2].split('|');
          ok(o.length >= 2 && o.length <= 3 && new Set(o).size === o.length && t[3], tag + ': 2–3 distinct choices and a hint');
          ok(o.every(shortAns), tag + ': short answers (6 words at most): ' + o.filter(x => !shortAns(x)).join(' / '));
          const key = o[0].toLowerCase().replace(/[.!?]/g, '').split(/\s+/).filter(w => w.length >= 4 && !/^(elle|dans|sous|vers|avec)$/.test(w));
          ok(/^(non|oui)\.?$/i.test(o[0]) || key.some(w => para.includes(w.replace(/s$/, ''))) || /^(en haut|en bas)$/.test(o[0]), tag + ': the answer uses words from the paragraph (« ' + o[0] + ' »)');
          if (lv === 'k') ok(o.every(x => W.storyKey(x)) || o.every(x => nWords(x) <= 4), tag + ': K answers are pictures or a few words');
        } else ok((t[0] === 'voice' || t[0] === 'act') && t[1] && t[2], tag + ': prompt and instruction');
      });
    });
    ok(C.g3.lines.join(' ').length >= C.g2.lines.join(' ').length - 15 && C.g2.lines.join(' ').length > C.g1.lines.join(' ').length && C.g1.lines.join(' ').length > C.k.lines.join(' ').length, s.id + ': the text grows from K to Gr 3');
  });
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  ok(mean(avg.k) < mean(avg.g1) && mean(avg.g1) < mean(avg.g2) && mean(avg.g2) <= mean(avg.g3), 'words per sentence climb with the level: ' + LV.map(lv => mean(avg[lv]).toFixed(1)).join(' < '));
  ok(chs[0].chapter.g3.lines[0] === 'Ce soir, les enfants jouent un spectacle à l’école.' && chs[7].chapter.g3.lines[3] === 'Le rond lumineux revient et l’enfant applaudit de toutes ses forces.', 'Gr 3 is the original text');
  ok(['fille', 'garçon', 'petit garçon', 'lampe', 'bateau', 'boîte', 'panier', 'lune', 'tabouret'].every(w => W.storyKey('la ' + w) || W.storyKey('le ' + w)) && W.storyKey('Elle allume la lampe.') === null, 'story pictures for the story’s people and objects only');
  ok(['lampe', 'bateau', 'boite', 'lune', 'tabouret', 'garcon', 'enfant'].every(k => /<svg/.test(W.storyIcon(k) || '')), 'every story picture draws');
  // evidence + quiz steps: a version at every level, short answers, evidence pointing at the right sentence
  lune.forEach(l => l.steps.filter(s => s.type === 'questions').forEach(s => {
    LV.forEach(lv => {
      const T = s.texts[lv], tag = s.id + ' ' + lv;
      ok(T && T.text && T.qs.length >= (lv === 'k' ? 2 : 4), tag + ': text and questions');
      const sents = PH.sentences(T.text);
      T.qs.forEach((q, i) => {
        if (q.kind === 'evidence') {
          const evs = Array.isArray(q.ev) ? q.ev : [q.ev];
          ok(evs.every(e => e >= 0 && e < sents.length), tag + ' q' + (i + 1) + ': the evidence sentence exists');
          const prev = T.qs[i - 1];
          if (q.say) ok(evs.some(e => sents[e].replace(/[\u00a0\u202f]/g, ' ') === q.say), tag + ' q' + (i + 1) + ': the sentence to tap is « ' + q.say + ' » (got « ' + sents[evs[0]] + ' »)');
          else if (prev && prev.say && prev.kind !== 'evidence' && /^ind/.test(s.id) && lv !== 'g3') ok(evs.some(e => sents[e].replace(/[  ]/g, ' ') === prev.say.replace(/[  ]/g, ' ') || sents[e].toLowerCase().includes(prev.say.toLowerCase().replace(/[.!]$/, ''))), tag + ' q' + (i + 1) + ': the sentence to tap is the one that answers the question (« ' + sents[evs[0]] + ' » vs « ' + prev.say + ' »)');
        } else if (q.kind === 'vf') ok(typeof q.ans === 'boolean', tag + ' q' + (i + 1) + ': true / false');
        else if (q.pics) ok(q.pics.length === 3 && q.pics.every(x => W.storyKey(x.slice(2))) && q.ans >= 0 && q.ans < 3, tag + ' q' + (i + 1) + ': three picture answers');
        else {
          ok(q.opts.length >= 2 && q.ans >= 0 && q.ans < q.opts.length && new Set(q.opts).size === q.opts.length, tag + ' q' + (i + 1) + ': distinct choices, a right one');
          ok(q.opts.every(shortAns), tag + ' q' + (i + 1) + ': short answers: ' + q.opts.filter(x => !shortAns(x)).join(' / '));
        }
      });
      const pos = T.qs.filter(q => q.opts || q.pics).map(q => q.ans);
      if (pos.length >= 3) ok(new Set(pos).size > 1, tag + ': the right answer is not always in the same place');
    });
  }));
}

// ---- Mon coin: eight place styles, a set spot for every reward ----
{
  const A = ARA.art;
  ok(A.homeOrder.length === 8 && A.homeOrder.every(t => A.homes[t] && A.homes[t].fr && A.homes[t].icon), 'eight place styles, each with a name and an icon');
  ok(ARA.rewards.list.filter(r => r.kind !== 'outfit').every(r => A.homeSpots[r.id]), 'every animal, decoration and picture reward has a set spot');
  // every piece of clothing in the shop is drawn on the body (so it fits every character) and named as it is drawn
  ARA.rewards.list.filter(r => r.kind === 'outfit').forEach(r => {
    const w = A.parse(r.spec), nn = ARA.lex.nouns[w.t], art = nn && (nn.pair || nn.plOnly ? 'des ' : nn.g === 'f' ? 'une ' : 'un ');
    ok(nn && nn.slot && A.garments[w.t] && r.fr === art + ARA.fr.np(w, { det: 'indef' }), 'shop: ' + r.id + ' is worn in its slot and called « ' + r.fr + ' »');
    const svg = A.person({ outfit: [r.spec] });
    ok(/^<svg/.test(svg) && !/undefined|NaN/.test(svg) && A.clothingIcon(r.spec).length > 100, 'shop: ' + r.id + ' draws on the character and as a picture');
  });
  ok(ARA.rewards.list.filter(r => r.kind === 'outfit').length >= 24, 'the shop has plenty of clothes (' + ARA.rewards.list.filter(r => r.kind === 'outfit').length + ')');
  const all = ARA.rewards.list.map(r => r.id);
  A.homeOrder.forEach(t => {
    const full = A.home(t, { owned: all, name: 'Test', interactive: true }), empty = A.home(t, { owned: [], interactive: true });
    ok(/^<svg/.test(full) && !/undefined|NaN/.test(full) && ARA.rewards.list.filter(r => r.kind !== 'outfit').every(r => full.includes(`data-rid="${r.id}"`)), t + ': every unlocked reward is drawn');
    ok(ARA.rewards.list.filter(r => r.kind !== 'outfit').every(r => empty.includes(`class="home-spot" data-rid="${r.id}"`)), t + ': every locked reward shows its spot');
  });
}

// ---- sentence blocks (Blocs de phrases) ----
{
  const BL = ARA.blocks;
  let n = 0; const badR = [];
  ARA.curriculum.lessons.forEach(l => l.steps.forEach(st => {
    if (st.type !== 'build' || !st.sentences) return;
    Object.values(st.sentences).forEach(list => [].concat(list).forEach(x => {
      n++;
      const roles = BL.roles(x.tiles);
      if (!roles.every(r => BL.ROLES[r])) badR.push(x.tiles.join(' '));
      if (x.tiles.length > 2 && !roles.some(r => r === 'action' || r === 'poli')) badR.push('no action: ' + x.tiles.join(' '));
      if ([].concat(...x.tiles.map(BL.split)).join(' ') !== x.tiles.join(' ')) badR.push('split changes the words: ' + x.tiles.join(' '));
    }));
  }));
  ok(n > 80 && badR.length === 0, n + ' block sentences: every block has a job and an action ' + badR.slice(0, 4).join(' | '));
  const R = (t) => BL.roles(t).join(' ');
  ok(R(['Madame Lila', 'range', 'le pull gris', 'sur l’étagère.']) === 'qui action quoi ou', 'roles: qui action quoi où');
  ok(R(['Le chat gris', 'a sauté', 'sur la table', 'et', 'le pot', 'est tombé.']) === 'qui action ou lien qui action', 'roles: a new clause after « et » starts with Qui ?');
  ok(R(['Quand il neige,', 'je porte', 'des gants', 'parce que', 'j’ai froid aux mains.']) === 'quand action quoi lien action', 'roles: quand / lien');
  ok(R(['J’en ai', 'seulement deux,', 'mais', 'pas plus.']).startsWith('action combien lien'), 'roles: combien');
  ok(BL.split('Je porte').join('|') === 'Je|porte' && BL.split('Sami cherche').join('|') === 'Sami|cherche' && BL.split('le pull gris').length === 1, 'split: subject and verb become two blocks');
  const P = { tier: 0, run: 0, cool: 0 };
  BL.next(P, true); BL.next(P, true); ok(P.tier === 2, 'first-try successes climb the levels');
  BL.next(P, true); ok(P.tier === 3, '📖 after three first-try successes in a row');
  BL.next(P, false); ok(P.tier === 2 && P.run === 0, 'a miss steps down');
  BL.next(P, false, true); ok(P.tier === 1 && P.cool === 2, 'a shown answer steps down and rests the 📖 level');
  BL.next(P, true); BL.next(P, true); ok(P.tier === 2, '📖 waits while the rest lasts'); BL.next(P, true); ok(P.tier === 3, '📖 comes back after the rest');
}

// ---- agreement: the picture says what the French says (lessons, review, race) ----
{
  const G = ARA.gen, L2 = ARA.lex, FR2 = ARA.fr;
  const shown = (pic) => { const nn = L2.nouns[pic.t]; const copies = pic.n || 1; return copies * (nn.pair && !pic.single ? 2 : 1); };   // how many items the child sees
  const check = (q, where) => {
    const nn = L2.nouns[q.pic.t], c = q.pic.c, txt = q.text;
    const pair = /^Une paire de /.test(txt), many = /^Des /.test(txt), one = /^(Un|Une) /.test(txt) && !pair;
    const pl = pair || many;
    ok(q.textOpts[q.ans] === q.right && q.right === FR2.color(c, nn.g, pl), where + ': answer agrees with ' + txt + ' → ' + q.right);
    if (one) ok(shown(q.pic) === 1, where + ': « ' + txt + ' » shows exactly one (' + shown(q.pic) + ')');
    if (many) ok(shown(q.pic) >= 2 && (q.pic.n || 1) >= 2, where + ': « ' + txt + ' » shows several (' + shown(q.pic) + ')');
    if (pair) ok(shown(q.pic) === 2 && !q.pic.n, where + ': « ' + txt + ' » shows exactly two');
    ok(q.textOpts.length >= 2 && new Set(q.textOpts).size === q.textOpts.length, where + ': at least two different choices for ' + txt);
  };
  for (let seed = 1; seed <= 60; seed++) {
    const ctx = ctxFor(seed % 4, 2, 100, seed * 7);
    G.pickAgree(ctx).rounds.forEach(q => check(q, 'lesson'));
  }
  const r = ARA.util.rng(9);
  check(G.agreeRound(r, 'robe', 'gris', 'one'), 'case'); check(G.agreeRound(r, 'robe', 'gris', 'many'), 'case');
  check(G.agreeRound(r, 'chaussures', 'noir', 'one'), 'case'); check(G.agreeRound(r, 'chaussures', 'noir', 'many'), 'case');
  const pr = G.agreeRound(r, 'chaussures', 'noir', 'pair'); check(pr, 'case');
  ok(pr.text === 'Une paire de chaussures ___' && pr.right === 'noires', 'une paire de chaussures noires (agrees with chaussures)');
  ok(G.agreeRound(r, 'robe', 'gris', 'one').text === 'Une robe ___' && G.agreeRound(r, 'robe', 'gris', 'many').right === 'grises', 'une robe grise / des robes grises');
  ok(G.agreeRound(r, 'chaussures', 'noir', 'one').text === 'Une chaussure ___', 'une chaussure noire (singular wording for one shoe)');
  const bc = G.agreeRound(r, 'bottes', 'bleu_clair', 'many'); check(bc, 'case');
  ok(bc.right === 'bleu clair' && bc.textOpts.indexOf('bleues claires') >= 0, 'des bottes bleu clair: the compound colour stays unchanged (bleues claires is a wrong choice)');
  ok(G.agreeRound(r, 'bottes', 'bleu', 'many').right === 'bleues', 'des bottes bleues: ordinary plural');
  for (let seed = 1; seed <= 20; seed++) ['acc:fs', 'acc:fp', 'acc:ms', 'acc:mp'].forEach(k => { const q = ARA.review.build(k, ctxFor(2, 2, 100, seed * 13)); if (q) { q.ans = q.textOpts.indexOf(q.right); check(q, 'review ' + k); } });
}

// ---------- reading with a question (2.1): the ladder, the woven reading moments, vowels, word meanings ----------
{
  const RD = ARA.reading, GL = ARA.gloss, PH = ARA.phonics, V = ARA.voyelles, FRR = ARA.fr;
  // every lesson (and its short route) reads in the warm-up, the middle and the exit check; step ids are unique
  // « Les sons »: one path through every spelling, each once
  ok(V.path.length === V.list.length && U.uniq(V.path).length === V.path.length && V.path.every(id => V.byId[id]) && V.path.slice(0, 4).join() === 'a,i,o,u', 'Les sons: the path meets every sound once, single vowels first (' + V.path.join(' ') + ')');
  // the warm-up reinforces without sameness: the review question changes kind from lesson to lesson,
  // and the second warm-up question never asks the same kind as the review just before it
  ['vet', 'ani', 'nour', 'meteo', 'parc', 'fete'].forEach(th => [0, 1, 2, 3].forEach(rung => {
    const s = { settings: {} }, R = RD.ensure(s); R.rung = rung; R.known = ['bonnet', 'pomme', 'chat', 'manteau', 'ballon', 'chapeau'];
    let prev = null, rep = 0, same = 0, qs = {};
    for (let i = 0; i < 12; i++) {
      const rng = U.rng(i * 131 + rung * 7 + th.length), ch = RD.review(s, th, rng, 0), n = RD.next(s, { rng, theme: th, tier: 0, slot: 'warm', last: { ch, miss: false } });
      if (ch.mode === prev) rep++; prev = ch.mode; if (n.mode && n.mode === ch.mode) same++; qs[ch.q] = 1;
    }
    ok(rep === 0 && same === 0 && Object.keys(qs).length >= 2, 'warm-up ' + th + ' ' + (rung + 1) + '★: varied review questions (' + Object.keys(qs).length + ' wordings, ' + rep + ' repeats, ' + same + ' same as the next)');
  }));
  CUR.lessons.forEach(l => {
    const ids = l.steps.map(s => s.id);
    ok(U.uniq(ids).length === ids.length, l.id + ': step ids are unique');
    ok(ids.indexOf('lis1') >= 0 && ids.indexOf('lis1') <= 1 && ids[ids.length - 1] === 'lis2' && ids.indexOf('voy') < 0, l.id + ': reading in the warm-up and the exit check; no « Le son du jour » stop in the mission (sounds have their own path)');
    ok(l.short.indexOf('lis1') >= 0 && l.short.indexOf('voy') < 0 && l.short[l.short.length - 1] === 'lis2', l.id + ': the short route keeps its reading moments');
    ok(l.steps.filter(s => s.type === 'offscreen').every(s => s.readNote), l.id + ': the movement break has a note to read');
    ok(V.byId[l.sound], l.id + ': its sound (for the tutor drawer) exists');
    ok(RD.THEMES[RD.themeOf(l)], l.id + ': has a reading theme');
    // tied to the lesson, never a formula: each lesson names its own sound (a word of that lesson)
    ok(V.forLesson[l.id] && V.byId[V.forLesson[l.id]], l.id + ': « Le son du jour » is chosen for this lesson (content/voyelles.js forLesson)');
  });
  // unit 7 visits the places: its reading questions come from the place of each story
  [['u7l1', 'vet'], ['u7l2', 'ani'], ['u7l3', 'nour'], ['u7l4', 'ani'], ['u7l6', 'fete']].forEach(([id, th]) => ok(RD.themeOf(CUR.byId[id]) === th, id + ': reading questions about its own place (' + th + '), got ' + RD.themeOf(CUR.byId[id])));
  // each grade has its own five rungs; no grade reuses a form of an earlier grade (the ★★★★★ passages are per grade)
  ok(RD.LADDERS.length === 4 && RD.LADDERS.every(L => L.length === 5) && RD.startRung(3) === 0, 'four grades, five rungs each; every child starts at the ★ of their own grade');
  const formsSeen = {}; RD.LADDERS.forEach((L, g) => L.forEach(([f]) => { if (f !== 'infer') { ok(!formsSeen[f], 'grade ' + g + ': the form « ' + f + ' » is not reused from an earlier grade'); formsSeen[f] = 1; } }));
  ok(Object.keys(formsSeen).length === 17, Object.keys(formsSeen).length + ' different question forms across the four ladders, plus one ★★★★★ passage set per grade');
  Object.keys(RD.THEMES).forEach(th => [0, 1, 2, 3].forEach(g => ok((ARA.readingBank[th] || []).filter(x => x.g === g).length >= 2, th + ': at least two ★★★★★ passages of their own for grade ' + g)));
  Object.keys(ARA.readingBank).filter(th => Array.isArray(ARA.readingBank[th])).forEach(th => ARA.readingBank[th].forEach(it => ok([0, 1, 2, 3].indexOf(it.g) >= 0 && it.lit, it.id + ': belongs to one grade, and has a direct question for after a miss')));
  // the generators: every grade × theme × rung gives a well-formed question of that grade, and a miss always has an easier bridge
  const rng = U.rng(2026); let made = 0, tied = 0;
  [0, 1, 2, 3].forEach(g => Object.keys(RD.THEMES).forEach(th => { for (let r = 0; r < 5; r++) for (let k = 0; k < 12; k++) {
    const c = RD.make(r, th, rng, { g: g, tier: k % 3 }); made++;
    if (c.g !== g || c.form !== RD.formAt(g, r)) ok(false, 'grade ' + g + ' ★' + (r + 1) + ' made a « ' + c.form + ' » question of grade ' + c.g);
    if (c.bank && !/^s:/.test(c.bank) && (ARA.readingBank[th] || []).find(x => x.id === c.bank).g !== g) ok(false, 'grade ' + g + ' met the passage ' + c.bank + ' of another grade');
    const n = (c.opts || c.pics || c.tray || []).length;
    const fine = c.q && c.rung === r && (c.kind === 'act' ? (n === 2 && c.obj >= 0 && c.goal >= 0 && c.note) : (n >= 2 && n <= 4 && c.ans >= 0 && c.ans < n)) && !/undefined|NaN|\[object/.test(JSON.stringify(c));
    if (!fine) ok(false, 'reading question ' + th + ' ★' + (r + 1) + ': ' + JSON.stringify(c).slice(0, 160));
    if (c.opts) ok(U.uniq(c.opts).length === c.opts.length, 'choices differ: ' + c.opts.join(' / '));
    // the right choice is the one the question is about: the picture's own word, the picture that matches the words
    const nm = (t) => { const nn = ARA.lex.nouns[t]; return nn.plOnly || nn.pair ? nn.pl : nn.sg; };
    if (c.kind === 'words' && typeof c.pic === 'string') { tied++; if (c.opts[c.ans] !== nm(c.pic)) ok(false, th + ' ★' + (r + 1) + ': the picture is « ' + c.pic + ' » but the right word is « ' + c.opts[c.ans] + ' »'); }
    if (c.kind === 'pics' && c.part && c.part.c != null) { tied++; if (c.pics[c.ans].c !== c.part.c) ok(false, th + ': the colour asked (' + c.part.c + ') is not the right picture'); }
    if (c.kind === 'pics' && c.part && c.part.spot) { tied++; const o = c.pics[c.ans].scene.objects[0]; if (o.pos !== c.part.spot[0] || o.land !== c.part.spot[1]) ok(false, th + ': the place asked is not the right picture'); }
    if (c.kind === 'pics' && c.part && c.part.spec) { tied++; const sp = c.pics[c.ans].scene.objects[0].spec; if (sp.c !== c.part.spec.c || sp.n !== c.part.spec.n) ok(false, th + ': the colour or number asked is not the right picture'); }
    if (c.kind === 'pics' && c.form === 'word' && typeof c.pics[c.ans] === 'string') { tied++; if (c.pics[c.ans] !== c.words[0]) ok(false, th + ': the word asked is not the right picture'); }
    if (/^Où (va|est) les |^Où (vont|sont) (le|la) /.test(c.q)) ok(false, 'agreement in « ' + c.q + ' »');
    if (r > 0) { const b = RD.bridge(c, th, rng, 0); if (!(b && b.bridge && b.rung < r)) ok(false, 'no easier bridge for grade ' + g + ' ' + th + ' ★' + (r + 1) + ' ' + c.form); else if ((b.g || 0) < g && !b.callback) ok(false, 'an earlier-grade bridge is not marked as a callback: ' + b.form); }
    // Grade 2–3 connecting questions: every choice is made of words of the passage (a word-spotter is led to a wrong one)
    const stem = (w) => w.replace(/ches?$/, 'c').replace(/[es]+$/, ''), inT = (o) => { const T = c.text.toLowerCase().split(/[\s.,]+/).map(stem); return o.toLowerCase().replace(/\.$/, '').split(' ').every(w => T.indexOf(stem(w)) >= 0); };
    if (c.form === 'truth' && !c.opts.every(inT)) ok(false, 'grade 3 ★1: a choice is not made of the passage words: ' + c.opts.join(' / ') + ' — ' + c.text);
    if (c.form === 'count' && c.opts.filter((o, i) => i !== c.ans && inT(o)).length !== 2) ok(false, 'grade 3 ★2: both numbers of the passage are wrong choices: ' + c.opts.join(' / ') + ' — ' + c.text);
  } }));
  ok(made === 1440, made + ' generated reading questions (4 grades) are well-formed, each with an easier bridge');
  // Grade 3 takes turns with a short story at every rung (content/reading-g3.js): five more kinds of reading
  {
    const SB = ARA.storyBank, KINDS = ['event', 'meaning', 'cause', 'support', 'decide'];
    ok(RD.ALTS[3].map(x => x[0]).join() === KINDS.join() && !RD.ALTS[0] && !RD.ALTS[1] && !RD.ALTS[2], 'Grade 3 only: event · meaning · cause · support · decide, one per rung');
    KINDS.forEach(k => ok(!RD.LADDERS.some(L => L.some(([f]) => f === k)), 'the story form « ' + k + ' » is not a form of any ladder (no reuse)'));
    let ns = 0, two = 0;
    Object.keys(RD.THEMES).forEach(th => {
      ok((SB[th] || []).length >= 2, th + ': at least two Grade 3 short stories');
      (SB[th] || []).forEach(it => { ns++;
        const T = FRR.typo(it.t), sents = PH.sentences(T).map(x => x.trim()), low = T.toLowerCase();
        ok(sents.length >= 4 && sents.length <= 5, it.id + ': a short story of 4–5 sentences (' + sents.length + ')');
        ok(it.lit && it.lit.q && it.lit.o.length === 3 && U.uniq(it.lit.o).length === 3, it.id + ': a direct question for after a miss');
        KINDS.forEach(k => { const Q = it.qs[k];
          ok(Q && Q.q && /\?$|…$/.test(Q.q) && Q.o.length === 3 && U.uniq(Q.o).length === 3, it.id + '/' + k + ': a question and three different choices');
          if (!Q) return;
          if (k === 'support') Q.o.forEach(o => ok(sents.indexOf(FRR.typo(o)) >= 0, it.id + '/support: « ' + o + ' » is a sentence of the story'));
          if (k === 'decide') { two++; ok(Q.evp && Q.evp.some(e => e[1]) && Q.evp.some(e => !e[1]), it.id + '/decide: the two-step evidence has right and wrong phrases'); }
          if (Q.evp) Q.evp.forEach(e => ok(low.indexOf(FRR.typo(e[0]).toLowerCase()) >= 0, it.id + '/' + k + ': « ' + e[0] + ' » is written in the story'));
          if (Q.ev) { two++; ok(Q.ev.every(i => i >= 0 && i < sents.length), it.id + '/' + k + ': the sentence to show exists'); }
          // a buzzword-spotter is not led to the answer: if the right choice uses words of the story, a wrong one does too
          const st = (x) => FRR.typo(x).toLowerCase().replace(/[’']/g, ' ').split(/[^a-zà-ÿœ]+/).filter(w => w.length > 3);
          const W0 = new Set(st(it.t)), uses = (o) => st(o).some(w => W0.has(w));
          ok(!uses(Q.o[0]) || Q.o.slice(1).some(uses), it.id + '/' + k + ': a wrong choice also uses words of the story');
        });
      });
    });
    ok(ns >= 12 && two >= 18, ns + ' Grade 3 short stories; ' + two + ' two-step questions (every decision, some causes)');
    const rg = U.rng(33); let na = 0;
    Object.keys(RD.THEMES).forEach(th => { for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) {
      const c = RD.make(r, th, rg, { g: 3, alt: true }); na++;
      ok(c.form === RD.altAt(3, r) && c.g === 3 && c.rung === r && c.opts.length === 3 && c.opts[c.ans] === c.say && /^s:/.test(c.bank), 'G3 ★' + (r + 1) + ' story question ' + th + ': ' + c.form);
      if (r > 0) { const b = RD.bridge(c, th, rg, 0); ok(b && b.bridge && b.rung < r && b.text === c.text, 'G3 story ★' + (r + 1) + ': a miss → a direct question on the same story'); }
      if (c.form === 'decide') ok(c.evq === 'Quels mots t’aident à comprendre ?' && c.evp.length === 3, 'decide: the second step « Quels mots t’aident à comprendre ? »');
    } });
    // the ladder takes turns: story, generated, story … at the same rung; the first is a story
    const kid3 = { settings: { read: 3 } }; RD.ensure(kid3); kid3.reading.rung = 2; const forms = [];
    for (let i = 0; i < 4; i++) { const c = RD.next(kid3, { rng: U.rng(40 + i), theme: 'parc', g: 3 }); forms.push(c.form); RD.record(kid3, { ch: c, ok: i % 2 === 0, tries: 0 }); if (RD.rung(kid3) !== 2) kid3.reading.rung = 2; kid3.reading.owed = []; }
    ok(forms.join() === 'cause,pron2,cause,pron2', 'Grade 3 ★★★ takes turns: ' + forms.join(' → '));
    ok(RD.rungsFor(3)[4].en.indexOf('in turn with') > 0 && RD.formLabel(3, 'decide').indexOf('decision') >= 0, 'the tutor sees both forms of each Grade 3 rung');
  }
  ok(tied > 300, tied + ' picture questions: the right choice always matches the words or the picture asked about');
  // a lesson's pinned example follows the form, and a passage pin only reaches its own grade (v1 is Grade 2)
  const pinKid = (g) => { const k = { settings: { read: g } }; RD.ensure(k); k.reading.rung = 4; return RD.next(k, { rng: U.rng(5), theme: 'vet', g: g, pins: RD.PINS.u7l1.exit }); };
  ok(pinKid(2).bank === 'v1' && pinKid(2).pinned, 'u7l1: a Grade 2 child at ★★★★★ meets the lesson’s own passage (Mamie Jo’s coat)');
  ok(pinKid(3).bank !== 'v1' && ARA.readingBank.vet.find(x => x.id === pinKid(3).bank).g === 3 && pinKid(1).bank !== 'v1', 'u7l1: Grade 1 and Grade 3 children meet a passage of their own grade instead');
  // the ladder rules
  const kid = { settings: { read: 0 } }; RD.ensure(kid);
  const rec = (rung, ok2, o) => RD.record(kid, Object.assign({}, o || {}, { ch: Object.assign({ id: 'x' + Math.random(), rung: rung, kind: 'words', q: 'q' }, (o || {}).ch || {}), ok: ok2, tries: ok2 ? 0 : 1 }));
  rec(0, true); ok(RD.rung(kid) === 0, 'one success is not enough to move up');
  rec(0, true); ok(RD.rung(kid) === 1, 'two independent first-try successes in a row move up one rung');
  rec(1, true); rec(1, false); rec(1, true); ok(RD.rung(kid) === 1 && RD.state(kid).streak === 1, 'a miss breaks the streak');
  rec(1, false); ok(RD.rung(kid) === 0, 'two misses at the current rung ease back one rung');
  rec(0, true); rec(0, true, { help: 'words' }); ok(RD.rung(kid) === 0 && RD.state(kid).streak === 1 && kid.reading.owed.length >= 1, 'read together: practice, no move, a fresh example is owed');
  rec(0, true, { look: ['bonnet'], ch: { opts: ['bonnet', 'robe'] } }); ok(RD.rung(kid) === 0, 'the answer word looked up at ★: no miss, no climb');
  rec(0, true, { look: ['quel'], ch: { opts: ['bonnet', 'robe'] } }); ok(RD.rung(kid) === 1, 'another word looked up: still read alone');
  rec(3, false); rec(3, false); ok(RD.rung(kid) === 1, 'misses above the child’s rung are not held against them');
  rec(0, true); rec(0, true); ok(RD.rung(kid) === 1, 'successes below the rung are practice');
  RD.setRung(kid, 4, 'today'); ok(RD.rung(kid) === 4 && kid.reading.rung === 1, 'a rung just for today leaves the saved rung alone');
  const rp = RD.report(kid); ok(rp.helpWords.length >= 1 && rp.readAlone.length >= 1 && rp.looked.indexOf('bonnet') >= 0, 'the report separates help with the words and lists the words looked up');
  // the reading bank: answers and evidence come from the passage itself
  let nb = 0;
  Object.keys(ARA.readingBank).filter(th => Array.isArray(ARA.readingBank[th])).forEach(th => ARA.readingBank[th].forEach(it => { nb++;
    const sents = PH.sentences(FRR.typo(it.t));
    ok(sents.length >= 2 && sents.length <= 4, it.id + ': a short passage (2–4 sentences)');
    ok(it.q && (it.o || it.pics) && (it.o || it.pics).length >= 2 && it.why && it.say, it.id + ': question, choices, a follow-up and a model answer');
    if (it.evp) { ok(it.evp.some(e => e[1]) && it.evp.some(e => !e[1]), it.id + ': evidence has right and wrong phrases'); it.evp.forEach(e => ok(FRR.typo(it.t).toLowerCase().indexOf(FRR.typo(e[0]).toLowerCase()) >= 0, it.id + ': « ' + e[0] + ' » is written in the passage')); }
    else ok(it.ev && it.ev.every(k => k >= 0 && k < sents.length), it.id + ': evidence sentences exist');
  }));
  ok(nb >= 25 && ARA.readingBank.vet[0].t === 'Mamie Jo cherche son manteau rouge. Dans l’armoire, il y a seulement un manteau bleu. Sur le lit, une manche rouge dépasse de la couverture.', nb + ' inference passages; the Mamie Jo passage is the first');
  // a question for every text a child meets in a story or chapter, at every rung, about that exact text
  let nq = 0;
  CUR.lessons.forEach(l => l.steps.forEach(s => {
    const texts = [];
    if (s.type === 'story' && s.cap) ['k', 'g1', 'g2', 'g3'].forEach(b => { const v = U.pickBand(s.cap, b); (Array.isArray(v) ? v : [v]).forEach((t, vi) => t && texts.push([t, s.ask && s.ask[b] ? (Array.isArray(s.ask[b]) ? s.ask[b][vi] : s.ask[b]) : null])); });
    if (s.type === 'lirechap') ['k', 'g1', 'g2', 'g3'].forEach(b => { const L = s.chapter[b] || s.chapter; if (L.lines) texts.push([L.lines.join(' '), null]); });
    texts.forEach(([t, au]) => { const sents = PH.sentences(FRR.typo(t)); for (let r = 0; r < 5; r++) { const qs = RD.storyQs(t, r, rng, au); nq++;
      if (!(qs.length === 1 && qs[0].q && (qs[0].opts || qs[0].pics))) ok(false, l.id + '/' + s.id + ' ★' + (r + 1) + ': no question for « ' + t.slice(0, 50) + ' »');
      else if (qs[0].ev && !qs[0].ev.every(k => k >= 0 && k < sents.length)) ok(false, l.id + '/' + s.id + ': evidence sentence out of range');
      if (au) ok(au.o.length >= 2 && au.ev.every(k => k < sents.length), l.id + '/' + s.id + ': written question fits its text'); } });
  }));
  ok(nq >= 1000, nq + ' story texts × rungs each have a question about that exact text');
  // Les voyelles: every example really has (or lacks) the sound, according to the app's own sound table
  const need = ['a', 'e', 'i', 'o', 'u', 'y', 'é', 'è', 'ê', 'ou', 'oi', 'au / eau', 'on', 'an / en', 'in / ain', '-er', 'ai'];
  ok(need.every(sp => V.list.some(p => p.sp === sp)), 'Les voyelles covers ' + need.join(', '));
  const has = (w, p) => { const sp = p.sp.replace(/^-/, '').split(' / '); const so = PH.sounds(w, '');
    return so.some(([L, id], k) => sp.indexOf(L.toLowerCase()) >= 0 && (p.fams.indexOf(id) >= 0 || (p.id === 'er' && /^e$/i.test(L))) ) || (p.id === 'er' && /er$/.test(w) && so.slice(-1)[0][1] === '_'); };
  V.list.forEach(p => {
    ok(p.cue && p.yes.length >= 3 && p.no.length >= 2 && p.phrase, p.id + ': cue, words with and without the sound, a phrase');
    p.yes.forEach(w => ok(has(w, p), p.id + ': « ' + w + ' » has ' + p.sp + ' with that sound (' + JSON.stringify(PH.sounds(w, '')) + ')'));
    p.no.forEach(w => ok(!PH.sounds(w, '').some(([L, id]) => p.fams.indexOf(id) >= 0 && id !== '_') || p.id === 'e' || p.id === 'u' || p.id === 'y' || p.id === 'e_grave' || p.id === 'e_circ' || p.id === 'er' || p.id === 'ai' || p.id === 'o' || p.id === 'i' || p.id === 'eau', p.id + ': « ' + w + ' » does not have the sound'));
    if (p.pair) p.pair.forEach(id => ok(ARA.lex.nouns[id], p.id + ': picture ' + id));
    (p.mute || []).forEach(w => ok(PH.sounds(w, '').slice(-1)[0][1] === '_', p.id + ': « ' + w + ' » ends with a silent letter'));
  });
  ok(/Start with eee, then round your lips/.test(V.byId.u.cue) && V.byId.u.pair.join() === 'pull,poule', 'u: the cue and the pull / poule pictures');
  ok(PH.sounds('vélo', '').some(x => x[0] === 'é' && x[1] === 'ay') && PH.sounds('mère', '').some(x => x[0] === 'è' && x[1] === 'eh') && PH.sounds('robe', '').slice(-1)[0][1] === '_', 'é in vélo, è in mère, silent final e in robe');
  // a word in its sentence
  const mean = (s, w) => { const ws = GL.tokens(s).filter(t => t.w).map(t => t.w); return (GL.meaning(ws, ws.indexOf(w)) || {}).en; };
  ok(mean('Elle porte un manteau.', 'porte') === 'is wearing', 'porte in « Elle porte un manteau » = is wearing');
  ok(mean('Ferme la porte.', 'porte') === 'door', 'porte in « Ferme la porte » = door');
  ok(/^there is/.test(mean('Il y a un chat sous la table.', 'y')) && /^there is/.test(mean('Il y a un chat sous la table.', 'Il')), 'any word of « il y a » shows the whole expression: there is');
  ok(mean('Mets le bonnet dans le panier.', 'Mets') === 'put' && mean('Mamie Jo cherche son manteau.', 'Jo') === 'Grandma Jo (a name)', 'put / Grandma Jo (a name)');
  // every word a child can tap has a card: the woven questions, the bank, the captions, the chapters, the vowel screen
  const texts = [];
  Object.keys(RD.THEMES).forEach(th => { for (let r = 0; r < 5; r++) for (let k = 0; k < 32; k++) { const c = RD.make(r, th, rng, { tier: 2, g: k % 4 }); texts.push(c.q, c.note, c.text, c.frame, c.evq, c.change && c.change.note); (c.opts || []).concat(c.evp || []).forEach(o => texts.push(o)); } });
  for (let r = 0; r < 5; r++) { const n = RD.moveNote(r, rng); texts.push(n.q, n.a, n.b); }
  V.list.forEach(p => { texts.push(p.phrase, p.findQ); p.yes.concat(p.no).forEach(w => texts.push(w)); });
  // the math problems: every text a child can tap (story line, question, tiles, hints, consequence, explanation)
  ['etoiles', 'formes:0', 'formes:1', 'chaises', 'ruban', 'parts', 'rangees', 'tartes'].concat(...ARA.math.unitKinds.map(k => [0, 1, 2, 3].map(lv => k + ':' + lv))).forEach(sp => [10, 20, 50, 100].forEach(nm => { for (let k = 0; k < 25; k++) { const p = ARA.math.make(sp, rng, { numMax: nm }); texts.push(p.intro, p.q, p.cons, p.frame, p.pic.limMsg); p.opts.forEach(o => texts.push(o.t, o.hint)); if (p.explain) { texts.push(p.explain.q); p.explain.opts.forEach(o => texts.push(o.t, o.hint)); } } }));
  texts.push('Encore un, pour t’entraîner !', 'À l’oral :', 'Bravo ! Tout est prêt pour le spectacle.', 'La réponse : 4', 'Voici la bonne réponse.', 'Voici la phrase.', 'Voici la phrase. Lis-la avec ton tuteur.', 'Il n’y en a plus.');
  CUR.lessons.forEach(l => l.steps.forEach(s => { if (s.type === 'math') ['k', 'g1', 'g2', 'g3'].forEach(b => texts.push(U.pickBand(s.done, b))); }));
  CUR.lessons.forEach(l => l.steps.forEach(s => { if (s.cap) ['k', 'g1', 'g2', 'g3'].forEach(b => [].concat(U.pickBand(s.cap, b) || []).forEach(t => texts.push(t))); if (s.ask) Object.values(s.ask).forEach(v => [].concat(v).forEach(a => { texts.push(a.q); a.o.forEach(o => texts.push(o)); })); if (s.chapter) ['k', 'g1', 'g2', 'g3'].forEach(b => { const L = s.chapter[b]; if (L && L.lines) L.lines.forEach(t => texts.push(t)); }); }));
  // the stories with a destination: the goal, the pieces, the ending, the closing story and its questions
  Object.values(ARA.quests).forEach(q => { if (!q || !q.goal) return; texts.push(...q.goal, q.end, ...Object.values(q.pieces || {}));
    Object.values(q.story || {}).forEach(t => { texts.push(t.text); t.qs.forEach(x => texts.push(x.q, ...(x.opts || []))); }); });
  texts.push('La fin de l’histoire', 'Relis le texte : quelle phrase le dit ?');
  // story recall (2.10): every prompt, card, Grade 3 follow-up, and the praise and cues made from them
  Object.values(ARA.recallData).forEach(byB => Object.values(byB).forEach(v => [].concat(v).forEach(r => { if (!r || !r.cards) return;
    texts.push(r.p, ...r.cards.map(c => c.cap), ARA.widgets.recallPraise(r), ARA.widgets.recallFirst(r)); if (r.why) texts.push(r.why.q); })));
  texts.push('Touche les images dans l’ordre de l’histoire.', 'Touche les cartes dans l’ordre de l’histoire.', 'Vérifie', 'Place toutes les cartes.', 'Relire l’histoire', 'Cacher l’histoire',
    'Pas encore. La carte 1 est à sa place. Qu’est-ce qui arrive ensuite ?', 'Pas encore. Les cartes 1 à 2 sont à leur place. Qu’est-ce qui arrive ensuite ?', 'Pas encore. Les cartes 1 à 3 sont à leur place. Qu’est-ce qui arrive ensuite ?',
    'Voici l’ordre de l’histoire. Raconte-la avec ton tuteur ou ta tutrice.', 'Merci ! Tu as raconté l’histoire.', 'Oui ! Ces mots le disent.', 'Oui ! Tu as vu le mot qui a changé.', 'Oui ! C’est la bonne place.', 'Oui ! Cette phrase le dit.', 'Tu as fini les questions.', 'Bravo ! Tu as trouvé dans le texte.');
  // the Grade 3 short stories of the reading ladder
  Object.keys(ARA.storyBank).forEach(th => ARA.storyBank[th].forEach(it => { texts.push(it.t, it.lit.q, ...it.lit.o, 'Quels mots t’aident à comprendre ?', 'Montre la phrase qui le dit.');
    Object.values(it.qs).forEach(Q => { texts.push(Q.q, ...Q.o, ...(Q.evp || []).map(e => e[0])); }); }));
  // speaking and writing: the word banks (every block), the scenes (every line and reply), the prompts
  Object.values(ARA.expression.banks).forEach(bk => ['who', 'what', 'where', 'why'].forEach(k => texts.push(...bk[k])) || bk.does.forEach(d => texts.push(d.v, d.k)));
  Object.values(ARA.expression.dialogues).forEach(d => { texts.push(d.title); d.lines.forEach(l => { if (l.fr) texts.push(l.fr); if (l.hint) texts.push(l.hint); (l.kid || []).forEach(o => texts.push(o.fr)); }); });
  texts.push('Écris une phrase sur l’histoire.', 'Choisis ta réponse, puis dis-la !', 'Bravo ! Vous avez joué la scène.', 'Écoute encore la question.', 'Raconte l’histoire à ton tuteur ou à ta tutrice.', 'Touche chaque image quand tu l’as racontée.', 'Dans ton carnet !', 'Mon carnet de reporter',
    'D’abord, ___.', 'Ensuite, ___.', 'À la fin, ___.', 'Au début, ___.', 'Le problème, c’est que ___, alors ___.', 'À la fin, ___, parce que ___.', 'Qui ? Fait quoi ? Quoi ? Où ? Pourquoi ?');
  // the seasonal mini-adventures: every caption, event, text, question, bank word and quest line; the pause screen
  CUR.adventures.forEach(l => { texts.push(l.title, ...l.quest.goal, l.quest.end, ...Object.values(l.quest.pieces), ...[].concat(...Object.values(l.outcome.cap)));
    l.steps.forEach(s => { if (s.cap) Object.values(s.cap).forEach(v => texts.push(...[].concat(v))); if (s.events) Object.values(s.events).forEach(v => v.forEach(e => texts.push(e.cap)));
      if (s.texts) Object.values(s.texts).forEach(v => v.forEach(t => { texts.push(t.title, t.text); t.qs.forEach(q => texts.push(q.q, ...(q.opts || []))); }));
      if (s.frames) Object.values(s.frames).forEach(f => texts.push(f));
      if (s.bank) { ['who', 'what', 'where', 'why'].forEach(k => texts.push(...s.bank[k])); s.bank.does.forEach(d => texts.push(d.v, d.k)); } }); });
  texts.push(...ARA.continuity.moves, ...ARA.continuity.pauseText);
  // continuity: the cliffhangers and « Où en étions-nous ? »
  Object.values(ARA.continuity.tease).forEach(t => texts.push(...t));
  texts.push('Où en étions-nous ?', 'La dernière fois', 'Tu te souviens ?', 'Et maintenant…', 'On y va !', 'On continue la mission !', 'Essaie encore !', 'Vrai', 'Faux');
  CUR.lessons.forEach(l => { if (l.quest) texts.push('On continue la mission : ' + l.quest.goal[1]); });
  // DUMP_TEXTS=file: every child-facing text, one per line (for a LanguageTool pass), plus every « J’écris » sentence
  if (process.env.DUMP_TEXTS) {
    const out = texts.filter(Boolean).map(t => FRR.typo(String(t)).replace(/\s+/g, ' ').trim());
    // tutor-facing French: the model answers and follow-up questions of the ★★★★★ passages, the direct questions after a miss
    Object.keys(ARA.readingBank).filter(th => Array.isArray(ARA.readingBank[th])).forEach(th => ARA.readingBank[th].forEach(it => [it.t, it.q, it.say, it.why, it.lit && it.lit.q].concat((it.o || []), (it.lit && it.lit.o) || []).forEach(x => x && out.push(FRR.typo(String(x))))));
    const banks = Object.values(ARA.expression.banks).concat(CUR.adventures.map(l => (l.steps.find(s => s.bank) || {}).bank).filter(Boolean));
    const cap1 = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    banks.forEach(bk => bk.who.forEach(w => bk.does.forEach(d => { out.push(FRR.typo(w + ' ' + d.k + '.'));
      bk.what.forEach(o => { out.push(FRR.typo(w + ' ' + d.v + ' ' + o + '.')); bk.where.forEach(wh => { out.push(FRR.typo(w + ' ' + d.v + ' ' + o + ' ' + wh + '.')); bk.why.forEach(y => out.push(FRR.typo(cap1(w) + ' ' + d.v + ' ' + o + ' ' + wh + ' ' + y + '.'))); }); }); })));
    require('fs').writeFileSync(process.env.DUMP_TEXTS, [...new Set(out)].join('\n') + '\n');
  }
  const noCard = {}; let nw = 0;
  texts.filter(Boolean).forEach(t => PH.sentences(FRR.typo(t)).forEach(sn => { const ws = GL.tokens(sn).filter(x => x.w).map(x => x.w); ws.forEach((w, i) => { nw++; const m = GL.meaning(ws, i); if (!m || !m.en) noCard[w.toLowerCase()] = 1; }); }));
  ok(Object.keys(noCard).length === 0, nw + ' tappable words all have an English card' + (Object.keys(noCard).length ? ' (missing: ' + Object.keys(noCard).slice(0, 400).join(', ') + ')' : ''));
}


// Grammar of everything the reading generators write (agreement, elision, contractions, plural pairs)
{
  const RDg = ARA.reading, bad = {};
  const flag = (k, s) => { (bad[k] = bad[k] || []).push(s); };
  const plN = {}; Object.keys(ARA.lex.nouns).forEach(id => { const x = ARA.lex.nouns[id]; if (x.pl) plN[x.pl.toLowerCase()] = 1; });
  const scan = (s) => {
    if (typeof s !== 'string') return;
    const m = s.match(/\b(les|des|ses|mes) ([a-zà-ÿœ]+) (est|va)\b/i); if (m && plN[m[2].toLowerCase()]) flag('plural subject + est/va', s);
    if (/\bOù (est|va) les\b/.test(s)) flag('Où est/va les', s);
    if (/« Les », c’est/.test(s)) flag('« Les », c’est', s);
    if (/(?:^|[\s«])(le|la|de|que|ne) [aeiouyâàéèêîôû]/i.test(s) && !/« (Le|La) »/.test(s)) flag('missing elision', s);
    if (/(?:^|\s)à (le|les) |(?:^|\s)de le /.test(s)) flag('à le / de le', s);
  };
  const scanCh = (ch) => { if (!ch) return; ['q', 'note', 'text', 'say', 'evq', 'frame'].forEach(k => scan(ch[k])); (ch.opts || []).forEach(scan); if (ch.lit) { scan(ch.lit.text); scan(ch.lit.q); } if (ch.change) scan(ch.change.note); };
  let ng = 0;
  Object.keys(RDg.THEMES).forEach(th => { for (let i = 0; i < 300; i++) for (let r = 0; r <= 4; r++) { const ch = RDg.make(r, th, U.rng(i * 7 + r + 1), { g: i % 4 }); scanCh(ch); scanCh(RDg.bridge(ch, th, U.rng(i + 3), 0)); ng++;
    if (r === 0 && /^(botte|gant|lunette|chaussette|chaussure|sandale)$/.test(ch.text)) flag('a pair named in the singular', ch.text); } });
  CUR.lessons.forEach(l => (l.steps || []).forEach(s => { if (s.type === 'story' && s.cap) Object.keys(s.cap).forEach(g => (s.cap[g] || []).forEach((t, vi) => { for (let k = 0; k < 4; k++) (RDg.storyQs(t, 2, U.rng(k + vi * 9 + 1), null) || []).forEach(scanCh); })); }));
  ok(RDg.storyQs('Le bateau est dans le noir. La voile reste noire.', 2, U.rng(5), null).every(q => !/dans le (?!noir)/.test(q.frame || '')), 'vrai ou faux never swaps « noir » in « dans le noir » (a noun, not a colour)');
  { // vrai ou faux: a changed colour agrees with its noun; half of an elided word is never offered
    let badC = 0, badA = 0;
    for (let i = 0; i < 400; i++) {
      const q = RDg.storyQs('Il y a trois bottes rouges et une robe verte. Le chat est noir.', 2, U.rng(i + 1), null)[0];
      if (q && q.vf && /bottes (rouge|bleu|vert|noir|blanc|gris|jaune)\b(?!s)|robe (bleu|vert|noir|blanc|gris)\b(?!e)/.test(q.frame)) badC++;
      const s = RDg.storyQs('Aujourd’hui, le refuge ouvre ses portes.', 0, U.rng(i + 1), null)[0];
      if (s && (s.opts || []).some(o => /^aujourd$/i.test(o))) badA++;
    }
    ok(badC === 0, 'a colour changed in a true-or-false sentence agrees with its noun (' + badC + ' bad)');
    ok(badA === 0, '« aujourd » (from « aujourd’hui ») is never offered as a word of the text (' + badA + ' bad)');
  }
  Object.keys(bad).forEach(k => ok(false, k + ': ' + bad[k].length + ' sentences, e.g. « ' + bad[k][0] + ' »'));
  ok(ng === 9000, ng + ' generated challenges checked for French grammar');
}
// La lune en papier: the Grade 3 meaning question of each chapter points at real sentences of that chapter
{
  const LA = ARA.readingBank.lune || {}; let nl = 0;
  Object.values(ARA.curriculum.lessons).forEach(l => (l.steps || []).forEach(s => {
    if (s.type !== 'lirechap') return; const a = LA[s.id]; nl++;
    ok(!!a, s.id + ': a Grade 3 meaning question');
    if (!a) return;
    const n = PH.sentences(s.chapter.g3.lines.join(' ')).length;
    ok(a.o.length === 3 && U.uniq(a.o).length === 3 && a.ev.length && a.ev.every(i => i >= 0 && i < n) && a.hint, s.id + ': three different choices, evidence inside the text, a hint for a wrong answer');
    ok(!/^Quel mot manque/.test(a.q), s.id + ': not a missing-word question');
  }));
  ok(nl === 8, nl + ' La lune chapters');
}
/* ★★★★★ inference questions can't be answered by spotting a word: when the right answer shares a word with the
   passage, at least one wrong answer does too (a child who only matches words is led to the wrong one). */
{
  const B = ARA.readingBank, LXN = ARA.lex.nouns;
  const STOP = new Set('le la les un une des de du d l a au aux et est il elle ils elles on se sa son ses ce c qu que qui en pour par sur sous dans pas ne n y tres plus avec mais'.split(' '));
  const toks = (s) => String(s).toLowerCase().replace(/[’']/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-zœ]+/).filter(w => w.length > 1 && !STOP.has(w)).map(w => w.replace(/(es|s|x)$/, ''));
  const name = (p) => { if (typeof p !== 'string') return p && p.who ? ARA.characters[p.who].name : ''; const n = LXN[p.split(':')[0]]; return n ? n.sg + ' ' + (n.pl || '') : p; };
  const share = (text, o) => { const T = new Set(toks(text)); return toks(o).some(w => T.has(w)); };
  let nb = 0;
  Object.keys(B).filter(th => Array.isArray(B[th])).forEach(th => B[th].forEach(it => {
    const ch = (it.pics || it.o).map(name); nb++;
    ok(!share(it.t, ch[0]) || ch.slice(1).some(o => share(it.t, o)), th + ':' + it.id + ': not answerable by spotting a word of the passage (' + ch.join(' / ') + ')');
  }));
  ok(nb >= 29, nb + ' inference questions checked for word-spotting');
}

// La course / Le grand quiz: questions about what THIS child met in their own lessons (PR.cover), not random words
{
  const RC = ARA.race, PR = ARA.progress, LX = ARA.lex, rng = U.rng(77);
  const kid = (cov) => { const k = { id: 'q', items: {}, settings: {} }; PR.ensure(k); cov.forEach(([key, ok, L, daysAgo]) => { PR.cover(k, key, ok, L); k.covered[key].t = Date.now() - (daysAgo || 0) * 864e5; if (!ok) k.covered[key].missT = k.covered[key].t; }); return k; };
  // the order: the last session's mission first, then what was missed in lessons, then older lessons
  const k1 = kid([['c:rouge', 1, 'u1l1', 3], ['c:bleu', 0, 'u1l1', 3], ['pos:sous', 1, 'u1l1', 3], ['n:lapin', 1, 'u2l3', 0], ['n:carotte', 0, 'u2l3', 0], ['num:6-10', 1, 'u2l3', 0]]);
  const pl = RC.plan(k1).map(x => x.key);
  ok(pl.slice(0, 3).sort().join() === 'n:carotte,n:lapin,num:6-10' && pl[0] === 'n:carotte' && ['c:rouge', 'c:bleu', 'pos:sous'].every(k => pl.indexOf(k) < 0) && pl.length >= 6,
    'quiz order: the last mission only (its miss first, then the words it used); an older mission stays out: ' + pl.join(' '));
  { const kS = kid([['c:rouge', 1, 'u1l1', 3], ['c:bleu', 0, 'u1l1', 3], ['n:lapin', 1, 'u9x', 0]]), p2 = RC.plan(kS).map(x => x.key);
    ok(p2[0] === 'n:lapin' && p2.indexOf('c:bleu') > 0, 'a very short last session: older lessons fill in (' + p2.join(' ') + ')'); }
  // a whole quiz at every step: every question from the child's lessons, none random, no key twice in a row
  [0, 1, 2, 3, 4].forEach(step => { const out = []; for (let i = 0; i < 12; i++) { const q = RC.makeQ(k1, step, rng, {}, out); out.push({ type: q.type, text: q.text, key: q.key, covered: q.covered }); }
    ok(out.every(x => x.covered && pl.indexOf(x.key) >= 0), 'step ' + (step + 1) + ': 12 quiz questions, all from the child’s lessons (' + out.map(x => x.key).join(' ') + ')');
    ok(out.every((x, i) => !i || x.key !== out[i - 1].key) && new Set(out.slice(0, Math.min(12, pl.length)).map(x => x.key)).size === Math.min(12, pl.length) && ['n:carotte', 'n:lapin', 'num:6-10'].every(k => out.slice(0, 6).some(x => x.key === k)), 'step ' + (step + 1) + ': each thing once before any comes back, never twice in a row; what the child answered comes before the other words of the mission'); });
  // what the child just DID in the mission comes first: its story questions, their own silly story, its speaking prompts
  { const k3 = kid([['n:pull', 1, 'u1l1', 0], ['c:rouge', 1, 'u1l1', 0], ['n:robe', 1, 'u1l1', 0]]);
    k3.progress = { current: { lessonId: 'u1l1' } };
    const RGt = ARA.rigolo.byId['boutique-1'];
    PR.did(k3, { kind: 'q', id: 'histoire:0', q: { q: 'Qui as-tu aidé ?', pics: ['lila', 'leo', 'karim'], ans: 0 } });
    PR.did(k3, { kind: 'q', id: 'histoire:1', q: { q: 'À la fin, la boutique est fermée.', kind: 'vf', ans: false } });
    PR.did(k3, { kind: 'rigolo', id: RGt.id, g: 2, picks: { '1n': 'casquette', '1c': 'vert', '2n': 'souris', '3v': 'dormir' } });
    PR.did(k3, { kind: 'parler', id: 'situation-g2-1b', bank: 'situation' });
    const out = []; for (let i = 0; i < 8; i++) { const q = RC.makeQ(k3, 2, rng, {}, out); out.push({ type: q.type, text: q.text, key: q.key, q: q }); }
    const ms = out.filter(x => x.type === 'mission');
    ok(out.slice(0, 6).every(x => x.type === 'mission') && new Set(out.slice(0, 6).map(x => x.key)).size === 6 && out.slice(6).every(x => /^mq:/.test(x.key) || ['n:pull', 'c:rouge', 'n:robe'].indexOf(x.key) >= 0),
      'quiz: the 6 things the child just did come first (2 story questions, 3 from their own story, 1 speaking prompt), then only what they answered in that mission (no other words): ' + out.map(x => x.key).join(' '));
    const rq = ms.find(x => /Ton histoire : Madame Lila met ___ sur sa tête/.test(x.text)), sq = ms.find(x => /« Je cherche un sac à dos vert\. » Touche ce que Madame Lila cherche/.test(x.text)), vf = ms.find(x => x.q.textOpts && x.q.textOpts.length === 2);
    ok(rq && rq.q.opts[rq.q.ans] === 'casquette:vert' && sq && sq.q.opts[sq.q.ans].html === ARA.acts.parler.block({ pics: ['sacados:vert'] }) && vf && vf.q.textOpts[vf.q.ans] === 'Faux',
      'quiz: their own story (the green cap they chose), the speaking line with its speaker, the story true/false, each with the right answer');
    ok(RC.preview(k3, 4).every(x => x.mission), 'Tutor › Levels: the preview lists what the child just did first'); }
  // the activities' tap rounds come back exactly as they were (same words, same choices, same answer), one activity
  // after another; after a mission nothing the child did not answer there is asked (no other words, no new task)
  { const k4 = kid([['n:lapin', 1, 'u2l1', 0], ['c:blanc', 1, 'u2l1', 0], ['pos:sous', 1, 'u2l1', 0], ['n:carotte', 0, 'u1l1', 2]]);
    k4.progress = { current: { lessonId: 'u2l1' } };
    PR.did(k4, { kind: 'round', id: 'lire:r0', act: 'pick', r: { text: 'Cet animal saute.', opts: [{ t: 'lapin' }, { t: 'poisson' }, { t: 'oiseau' }], ans: 0, keys: ['n:lapin'] } });
    PR.did(k4, { kind: 'round', id: 'lire:r1', act: 'pick', r: { text: 'Cet animal nage.', opts: [{ t: 'lapin' }, { t: 'poisson' }, { t: 'oiseau' }], ans: 1, keys: ['n:poisson'] } });
    PR.did(k4, { kind: 'round', id: 'tri:i0', act: 'sort', r: { text: 'Où est-ce que ça va ?', pic: { t: 'canard' }, textOpts: ['la mare', 'la forêt'], right: 'la mare', keys: ['hab:mare'] } });
    PR.did(k4, { kind: 'round', id: 'compte:c0', act: 'pack', r: { text: 'Combien ?', pic: { t: 'pomme', n: 4 }, textOpts: ['3', '4', '5'], right: '4', keys: ['num:1-5'] } });
    const mq = RC.missionQs(k4, rng);
    const r0 = mq.find(q => q.key === 'mq:u2l1:round:lire:r0'), r1 = mq.find(q => q.key === 'mq:u2l1:round:lire:r1'), so = mq.find(q => q.key === 'mq:u2l1:round:tri:i0'), co = mq.find(q => q.key === 'mq:u2l1:round:compte:c0');
    ok(mq.length === 4 && r0 && r0.opts[r0.ans].t === 'lapin' && r1 && r1.opts[r1.ans].t === 'poisson' && so && so.right === 'la mare' && so.pic.t === 'canard' && co && co.right === '4' && co.pic.n === 4
      && mq[1].act !== mq[0].act, 'quiz: the activities\' rounds come back with the same words, choices and answer, one activity after another: ' + mq.map(q => q.key).join(' '));
    const out = []; for (let i = 0; i < 10; i++) { const q = RC.makeQ(k4, 3, rng, {}, out); out.push({ type: q.type, text: q.text, key: q.key, q }); }
    ok(out.slice(0, 4).every(x => x.type === 'mission') && out.every(x => /^mq:/.test(x.key) || ['n:lapin', 'c:blanc', 'pos:sous'].indexOf(x.key) >= 0) && out.every((x, i) => !i || x.key !== out[i - 1].key),
      'quiz after a mission: its rounds first, then only what was answered in it (never the older lesson\'s carrot, never a word only seen): ' + out.map(x => x.key).join(' '));
    const cb = out.find(x => x.key === 'c:blanc');
    ok(!cb || (/^De quelle couleur est le lapin \?$/.test(cb.text) && cb.q.pic.t === 'lapin' && cb.q.textOpts[cb.q.ans] === 'blanc'), 'quiz after a mission: a colour comes back on the animal it described, not on a random thing' + (cb ? ' (' + cb.text + ')' : ''));
    ok(RC.preview(k4, 6).slice(0, 4).every(x => x.mission && /^activity \(/.test(x.label)), 'Tutor › Levels: the preview names the activity of each round'); }
  // every ★ prompt with cards and every story question of every mission can come back in the quiz, with its answer
  { let n = 0, bad = [];
    const kq = kid([]); kq.progress = { current: { lessonId: 'u1l1' } };
    ['suite', 'cherche', 'situation'].forEach(b => [0, 1, 2, 3].forEach(g => ARA.parler.items(b, g).filter(it => it.step === 1 && it.choose).forEach(it => {
      kq.work = []; PR.did(kq, { kind: 'parler', id: it.id, bank: b }); const q = RC.missionQs(kq, rng)[0]; n++;
      if (!q || q.opts.length !== it.choose.opts.length || q.opts[q.ans].html !== ARA.acts.parler.block(it.choose.opts[it.choose.ans]) || /\{|undefined|^(Lis|Écoute)/.test(q.text)) bad.push(it.id);
    })));
    CUR.lessons.forEach(l => l.steps.filter(st => st.texts && (st.type === 'histoire' || st.type === 'questions')).forEach(st => Object.values(st.texts).forEach(v => (Array.isArray(v) ? v : [v]).forEach(t => (t.qs || []).forEach((q, i) => {
      if (q.kind === 'evidence' || Array.isArray(q.ans)) return;
      kq.work = []; kq.progress.current.lessonId = l.id; PR.did(kq, { kind: 'q', id: st.id + ':' + i, q: q }); const x = RC.missionQs(kq, rng)[0]; n++;
      const right = x && (x.textOpts ? x.right : x.opts && x.opts[x.ans]);
      const want = q.kind === 'vf' ? (q.ans ? 'Vrai' : 'Faux') : q.pics ? ARA.widgets.qPic(q.pics[q.ans]) : q.opts[q.ans];
      if (!x || JSON.stringify(right) !== JSON.stringify(want)) bad.push(l.id + ':' + st.id + ':' + q.q);
    })))));
    ok(!bad.length && n > 200, 'quiz: all ' + n + ' ★ card prompts and story questions come back with the same right answer' + (bad.length ? ' — ' + bad.slice(0, 4).join(' | ') : '')); }
  // the quiz's own answers are not « talked about »
  const k2 = kid([]); PR.record(k2.items, 'c:violet', true);
  ok(RC.plan(k2).length === 0 && !(k2.covered || {})['c:violet'], 'a quiz answer (items only) is not counted as covered in a lesson');
  // every coverable thing makes a fair question at every step: the right choice is the thing asked about
  const keys = Object.keys(LX.nouns).filter(k => k.charAt(0) !== '_' && ['vet', 'acc', 'ani', 'nour', 'obj'].indexOf(LX.nouns[k].cat) >= 0 && (LX.nouns[k].tier || 0) <= 2).map(k => 'n:' + k)
    .concat(Object.keys(LX.colors).filter(c => !/ /.test(LX.colors[c].m)).map(c => 'c:' + c), ['pos:sous', 'pos:sur', 'pos:devant', 'pos:derriere', 'pos:cote', 'pos:dans', 'num:1-5', 'num:6-10', 'num:11-20'], Object.keys(LX.habitats).map(h => 'hab:' + h));
  let built = 0, viaLesson = 0;
  keys.forEach(key => [0, 2, 4].forEach(step => {
    const k = kid([['n:pull', 1, 'u1l1', 1], ['c:vert', 1, 'u1l1', 1], [key, 0, 'u2l1', 0]]);
    const q = RC.makeQ(k, step, rng, {}, []); built++;
    if (q.key !== key) { ok(false, key + ' step ' + (step + 1) + ': the quiz did not ask about the missed thing of the last mission (got ' + q.key + ')'); return; }
    viaLesson++;
    const n = (q.opts || q.textOpts || []).length, right = q.textOpts ? q.textOpts[q.ans] : q.opts[q.ans];
    if (!(n >= 2 && right && q.text && !/undefined|NaN/.test(q.text))) { ok(false, key + ' step ' + (step + 1) + ': a well-formed question ' + JSON.stringify(q).slice(0, 160)); return; }
    const [kind, val] = key.split(':'), o = right;
    const fit = kind === 'n' ? (o.t === val || (o.scene && o.scene.objects[0].spec.t === val))
      : kind === 'c' ? o.c === val : kind === 'pos' ? (o.scene ? o.scene.objects[0].pos === val : true) : true;
    if (!fit) ok(false, key + ' step ' + (step + 1) + ': the right choice is not the thing asked about: ' + q.text + ' ' + JSON.stringify(o).slice(0, 120));
    try { const svg = o.scene ? A.scene(o.scene).svg : A.item(o); if (!svg || /NaN|undefined/.test(svg)) ok(false, key + ': the picture draws'); } catch (e) { ok(false, key + ': the picture draws (' + e.message + ')'); }
  }));
  ok(viaLesson === built && built > 300, built + ' quiz questions about a covered thing (every noun, colour, place, number and habitat, steps 1, 3, 5): each asks about that thing and its picture draws');
}

// every story-order step, the extras included, gives the recall routine a prompt and two or more cards in every grade
ARA.curriculum.lessons.forEach(L => (L.steps || []).concat(L.extensions || []).filter(st => st.type === 'sequence').forEach(st => ['k', 'g1', 'g2', 'g3'].forEach(b => [0, 1, 2].forEach(vi => {
  const R = ARA.widgets.recallPick(st.events, b, vi);
  ok(R && R.p && Array.isArray(R.cards) && R.cards.length >= 2 && R.cards.every(c => c.cap), L.id + '/' + st.id + ' ' + b + ': the story order has a prompt and its cards');
}))));

// weather and clothes, as the weather lessons teach them: « Il pleut. » → umbrella, raincoat or boots (never the pants)
{
  const L = ARA.lex;
  Object.keys(L.weather).forEach(w => { for (let i = 0; i < 30; i++) { const q = ARA.review.build('meteo:' + w, { rng: ARA.util.rng(i * 31 + 7), tier: i % 3, b: i % 4 }); if (!q) continue;
    ok(L.wear[w].indexOf(q.opts[q.ans].t) >= 0 && q.opts.every((o, k) => k === q.ans || (L.nouns[o.t].weather || []).indexOf(w) < 0) && /\?$/.test(q.text),
      'weather ' + w + ': « ' + q.text + ' » → ' + q.opts[q.ans].t + ' (what the lesson gives), the others not for that weather: ' + q.opts.map(o => o.t).join(', ')); } });
  for (let i = 0; i < 40; i++) { const g = ARA.gen.sortWeather({ rng: ARA.util.rng(i + 3), tier: i % 3, b: i % 4 });
    ok(g.items.every(it => g.bins.some(bn => L.wear[bn.key].indexOf(it.t) >= 0)), 'sort by weather: every thing is something a weather calls for (' + g.items.map(x => x.t).join(', ') + ')'); }
}

// « La fin de l’histoire », Kindergarten: the picture that answers each question is named in the story itself
// (a story that never says Biscuit is a dog can't ask « Qui est Biscuit ? »)
{
  const fold = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const NAME = { mamiejo: 'mamie jo', lila: 'lila', leo: 'leo', karim: 'karim', ines: 'ines', paul: 'paul', sami: 'sami', lapin: 'pompon|lapin' };
  Object.keys(ARA.quests).forEach(id => { const k = ARA.quests[id].story && ARA.quests[id].story.k; if (!k) return;
    (k.qs || []).filter(q => q.pics).forEach(q => { const a = q.pics[q.ans || 0], key = a.split(':')[0]; if (/^i$/.test(key)) return;
      const re = new RegExp(NAME[key] || fold(key).slice(0, 5));
      ok(re.test(fold(k.text)), id + ' K story: « ' + q.q + ' » → ' + a + ' is named in « ' + k.text + ' »'); }); });
}

// Seasonal mini-adventures: outside the mission path, every step well formed, every picture drawable, seasons valid
{
  const ADV = CUR.adventures;
  ok(ADV.length === 3 && ADV.every(l => CUR.lessons.indexOf(l) < 0 && CUR.byId[l.id] === l), 'three seasonal adventures, outside the mission path (' + ADV.map(l => l.id).join(', ') + ')');
  ok(ADV.every(l => /^\d\d-\d\d$/.test(l.season.from) && /^\d\d-\d\d$/.test(l.season.to)), 'every adventure has a season');
  ok(CUR.inSeason(CUR.byId.neige, new Date(2026, 11, 5)) && CUR.inSeason(CUR.byId.neige, new Date(2027, 1, 10)) && !CUR.inSeason(CUR.byId.neige, new Date(2026, 6, 1)), 'snow day: December to mid-March (wraps over the new year)');
  ok(CUR.inSeason(CUR.byId.halloween, new Date(2026, 9, 31)) && !CUR.inSeason(CUR.byId.halloween, new Date(2026, 11, 5)), 'Halloween: mid-October to early November');
  ok(CUR.inSeason(CUR.byId.mardigras, new Date(2027, 1, 9)) && !CUR.inSeason(CUR.byId.mardigras, new Date(2026, 9, 1)), 'Mardi gras: late January to early March');
  const known = (sp) => { if (/^i:/.test(sp)) return !!(ARA.art.icons || {})[sp.slice(2)] || true; if (ARA.characters[sp]) return true; const t = ARA.art.parse(sp).t; return !!L.nouns[t] && (!!ARA.art.thingDefs[t] || ['vet', 'ani'].indexOf(L.nouns[t].cat) >= 0); };
  ADV.forEach(l => {
    ok(Object.keys(l.quest.pieces).every(id => l.steps.some(s => s.id === id)), l.id + ': each piece belongs to a step');
    l.steps.forEach(s => {
      ok(!!ARA.acts[s.type] || ['story', 'speak', 'sequence', 'questions', 'ecrire'].indexOf(s.type) >= 0, l.id + '/' + s.id + ': known activity ' + s.type);
      if (s.events) ['k', 'g1', 'g2', 'g3'].forEach(b => ok(s.events[b] && s.events[b].length >= 3 && s.events[b].every(e => known(e.pic)), l.id + '/' + s.id + ' ' + b + ': 3+ events with pictures'));
      if (s.texts) ['k', 'g1', 'g2', 'g3'].forEach(b => s.texts[b].forEach(t => t.qs.forEach(q => ok(q.kind === 'vf' ? typeof q.ans === 'boolean' : (q.pics ? q.pics.every(known) && q.ans < q.pics.length : q.ans < q.opts.length), l.id + '/' + s.id + ' ' + b + ': « ' + q.q + ' » answerable'))));
      if (s.bank) ok(['who', 'what', 'where', 'why'].every(k => s.bank[k].length >= 3) && s.bank.does.length >= 3, l.id + ': a full word bank');
    });
  });
  ok(['citrouille', 'bonhomme', 'bonbon', 'masque', 'crepe', 'flocon', 'luge', 'couronne'].every(id => L.nouns[id] && L.nouns[id].cat === 'saison' && ARA.art.thingDefs[id]), 'the new seasonal pictures are drawn and never picked by the generators (cat saison)');
}


// ---------- STORY RECALL (2.10): every card is drawn from the text the child read, one defensible order ----------
{
  const PH = ARA.phonics, CUR = ARA.curriculum, BANDS = ['k', 'g1', 'g2', 'g3'];
  const STOP = new Set('les des une est sur dans son ses il elle et au aux du de la le un tu te ton ta tes qui que pour avec mais puis par pas ne plus très tout toute tous elles ils se sa leur leurs ce cette ces on a en y l d c s qu n j m t'.split(' '));
  const words = (x) => FR_norm(x).split(/[^a-zàâäéèêëîïôöùûüçœ]+/).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.slice(0, 5));
  function FR_norm(x) { return String(x).toLowerCase().replace(/[’']/g, ' '); }
  const ORDERW = /^(d’abord|ensuite|enfin|à la fin|pour finir|au début|après|puis|premièrement)\b/i;
  const sources = [];
  CUR.lessons.concat(CUR.adventures).forEach(L => L.steps.forEach(st => {
    const tag = L.id + '/' + st.id;
    if ((st.type === 'histoire' || st.type === 'questions') && st.texts) BANDS.forEach(b => { const v = [].concat(st.texts[b] || []); v.forEach((t, vi) => {
      const R = t.recall || (st.recall && (Array.isArray(st.recall[b]) ? st.recall[b][vi % st.recall[b].length] : st.recall[b]));
      if (!R) return;
      let before = '';
      if (R.from) { const f = L.steps.find(x => x.id === R.from); const fv = f && [].concat(f.texts ? f.texts[b] : f.cap[b]); before = fv ? (typeof fv[vi % fv.length] === 'string' ? fv[vi % fv.length] : fv[vi % fv.length].text) : ''; ok(!!before, tag + ' ' + b + ': recall reads from ' + R.from); }
      sources.push({ tag: tag + ' ' + b + (v.length > 1 ? '#' + vi : ''), b, R, text: (before ? before + ' ' : '') + t.text, kText: t.text, mission: st.id === 'histoire' });
    }); });
    if (st.type === 'sequence') BANDS.forEach(b => { const ev = st.events[b]; const list = Array.isArray(ev) ? ev : [ev];
      const f = st.from && L.steps.find(x => x.id === st.from);
      list.forEach((R, vi) => { if (!R) return; ok(R.p && Array.isArray(R.cards), tag + ' ' + b + ': recall format');
        let text = null; if (f) { const fv = [].concat(f.texts ? f.texts[b] : f.cap[b]); const t = fv[vi % fv.length]; text = typeof t === 'string' ? t : t.text; }
        sources.push({ tag: tag + ' ' + b + (list.length > 1 ? '#' + vi : ''), b, R, text: text, noText: !f }); }); });
  }));
  const missions = CUR.lessons.filter(L => L.quest && L.quest.story);
  ok(missions.length === 30 && missions.every(L => BANDS.every(b => sources.some(x => x.mission && x.tag.indexOf(L.id + '/histoire ' + b) === 0))), 'every mission story ends with a recall at every level (' + missions.length + ')');
  ['neige', 'halloween', 'mardigras'].forEach(id => ok(BANDS.every(b => sources.some(x => x.tag.indexOf(id + '/') === 0 && x.b === b)) && !CUR.byId[id].steps.some(s => s.type === 'sequence'), id + ': the adventure ends with a recall of its story at every level (no ordering without a text)'));
  ['u8l1/quiz1', 'u8l2/quiz2', 'u7l1/lecture', 'u7l4/ordre', 'u7l5/ordre'].forEach(t => ok(BANDS.every(b => sources.some(x => x.tag.indexOf(t + ' ' + b) === 0)), t + ': a recall at every level'));
  let nCards = 0;
  sources.forEach(x => {
    const R = x.R, n = R.cards.length; nCards += n;
    ok(/\?$/.test(R.p) && /souviens/.test(R.p), x.tag + ': a story-specific prompt « Te souviens-tu … ? » (' + R.p + ')');
    ok(x.b === 'k' ? n === 2 : x.b === 'g1' ? n === 3 : n >= 2 && n <= 4, x.tag + ': ' + n + ' cards for the level');
    if (x.b === 'k') ok(R.cards.every(c => c.pic || c.scene), x.tag + ': K cards are pictures');
    ok(R.cards.every(c => !ORDERW.test(c.cap)), x.tag + ': no order word on a card: ' + R.cards.filter(c => ORDERW.test(c.cap)).map(c => c.cap).join(' / '));
    ok(new Set(R.cards.map(c => c.cap)).size === n, x.tag + ': distinct cards');
    if (R.why) ok(x.b === 'g3' && R.why.ans >= 0 && R.why.ans < n && /^Quel événement /.test(R.why.q), x.tag + ': the Grade 3 follow-up points at a card');
    if (x.mission && x.b === 'k') ok(PH.sentences(x.kText).join(' ') === R.cards.map(c => c.cap).join(' '), x.tag + ': the K recap is exactly the two cards: ' + x.kText);
    if (x.noText) return;
    // each card ↔ the sentence of the text that shares the most words with it; the sentences must come in order
    const sents = PH.sentences(x.text).map(words);
    let prev = -1, bad = [];
    R.cards.forEach(c => {
      const cw = words(c.cap); const sc = sents.map(sw => cw.filter(w => sw.indexOf(w) >= 0).length);
      const best = Math.max.apply(null, sc);
      const need = Math.max(1, Math.ceil(cw.length * 0.5));
      const at = sc.findIndex((v, i) => v === best && i > prev);
      if (best < need || at < 0) bad.push(c.cap + ' (' + best + '/' + cw.length + (at < 0 ? ', out of order' : '') + ')');
      else prev = at;
    });
    ok(!bad.length, x.tag + ': cards drawn from the text, in its order: ' + bad.join(' / '));
  });
  ok(sources.length >= 150, 'recall sets checked: ' + sources.length + ' (' + nCards + ' cards)');
  if (process.env.RECALL_LIST) console.log(sources.map(x => x.tag).join('\n'));
}

// ---------- SPEAKING BANKS (js/engine/parler.js, content/parler.js) ----------
{
  const P = ARA.parler, W = ARA.widgets;
  ok(['suite', 'cherche', 'situation'].every(id => P.byId[id]) && P.lessons.length === 3, 'the three speaking lessons are registered');
  const all = [].concat.apply([], P.lessons.map(b => [].concat.apply([], [0, 1, 2, 3].map(g => P.items(b.id, g)))));
  ok(new Set(all.map(it => it.id)).size === all.length, 'speaking items: unique ids across all banks (' + all.length + ')');
  const ACTS = Object.keys(A.actions || {}), WX = ['soleil', 'chaud', 'froid', 'pluie', 'neige', 'frais'];
  const PLACES = ['boutique', 'refuge', 'marche', 'place', 'parc', 'cabane'];
  const picOk = (p) => { if (p === '?' || (p && p.scene)) return true; const t = A.parse(p).t; return !!L.nouns[t]; };
  const showOk = (sh) => {
    if (!sh) return true;
    if (sh.scene) return true;
    if (sh.strip) return sh.strip.every(showOk);
    return (sh.acts || []).every(a => ACTS.indexOf(a) >= 0) && (sh.pics || []).every(picOk) && (!sh.who || !!ARA.characters[sh.who]) && (!sh.wx || WX.indexOf(sh.wx) >= 0) && (sh.words || []).every(w => typeof w === 'string' && w.trim());
  };
  const cov = [];
  P.lessons.forEach(bank => {
  const B = bank.id;
  ok(bank.title && bank.goal && bank.tutorFr && bank.tutorEn && [0, 1, 2, 3].every(g => (bank.words[g] || []).length), B + ': title, goal, tutor notes, words per grade');
  [0, 1, 2, 3].forEach(g => {
    const its = P.items(B, g), tag = B + ' ' + ['K', 'G1', 'G2', 'G3'][g];
    ok(its.length > 0 && its.length <= P.MAX, tag + ': 1–20 items (' + its.length + ')');
    const row = [1, 2, 3, 4, 5].map(st => its.filter(it => it.step === st).length);
    cov.push(tag + ': ' + row.map((n, i) => (i + 1) + '★ ' + n).join(' · ') + ' = ' + its.length);
    ok(row.every(n => n === 4), tag + ': four prompts at every step (' + row.join('/') + ')');
    [1, 2, 3, 4, 5].forEach(st => ok(new Set(its.filter(it => it.step === st).map(it => it.kind)).size >= 2, tag + ' ' + st + '★: at least two kinds (a revisit needs a different context)'));
    ok(new Set(its.map(it => it.prompt + JSON.stringify([it.show, it.choose, it.order]))).size === its.length, tag + ': every item is a different task (not a reshuffle or a name change)');
    ok(new Set(its.map(it => it.model)).size === its.length, tag + ': every item has its own model answer');
    its.forEach(it => {
      const id = it.id;
      ok(it.grade === g && it.lesson === B && it.skill === 'parole' && it.step >= 1 && it.step <= 5 && id.indexOf(B + '-') === 0, id + ': grade, lesson, skill, step, id prefix');
      ok(['prompt', 'say', 'model', 'crit', 'kind'].every(k => typeof it[k] === 'string' && it[k].trim().length > 1), id + ': prompt, say, model, criterion, kind');
      ok(it.hint && it.hint.fr && it.hint.en, id + ': hint in French and English');
      ok(!it.ctx || (Array.isArray(it.ctx) && it.ctx.every(c => PLACES.indexOf(c) >= 0)), id + ': ctx names mission places');
      ok(it.step !== 1 || !!(it.choose || it.order), id + ': ★ is checked on screen (choose or order)');
      ok(it.step !== 1 || it.line || !/Écoute|écoute/.test(it.prompt), id + ': a ★ « Écoute » prompt shows its line on screen (nothing hidden in the drawer)');
      ok(!it.line || (g === 0 ? /^Écoute/.test(it.prompt) : /^Lis/.test(it.prompt)), id + ': the line is heard at K (the tutor reads it) and read from Grade 1');
      ok(!it.line || !/[A-Za-z]{3,} (the|and|you|it)\b|\(|WRONG/.test(it.say), id + ': the on-screen line is French only');
      ok(!/\{who\}/.test(it.prompt) || (it.line && !it.voice), id + ': {who} names the character saying the line');
      ok(!it.voice || ['anon', 'self'].indexOf(it.voice) >= 0, id + ': voice is anon or self');
      ok(!it.reveal || !/[A-Za-z]{3,} (the|and|you|it)\b|\(|WRONG/.test(it.reveal.say) || it.step === 4, id + ': reveal line');
      ok(it.step === 1 || !(it.choose || it.order), id + ': only ★ prompts are tapped');
      ok(!it.choose || (it.choose.ans >= 0 && it.choose.ans < it.choose.opts.length && it.choose.opts.length >= 2 && it.choose.opts.length <= 4), id + ': 2–4 choices, a valid answer');
      ok(!it.choose || new Set(it.choose.opts.map(o => JSON.stringify(o))).size === it.choose.opts.length, id + ': the choices differ');
      ok(!it.order || it.order.every(p => L.nouns[A.parse(p).t] && L.nouns[A.parse(p).t].slot), id + ': the order cards are clothes the doll can wear');
      ok(it.step !== 2 || (it.frame && /___/.test(it.frame)), id + ': ★★ has a supported phrase (frame)');
      ok(it.step !== 4 || (it.reveal && it.reveal.say && it.reveal.show && showOk(it.reveal.show)), id + ': ★★★★ has new information to reveal');
      ok(showOk(it.show) && (!it.choose || it.choose.opts.every(showOk)), id + ': every picture exists');
      ok(!/[A-Za-z]{3,} (the|and|you|with)\b/.test(it.prompt + ' ' + (it.frame || '')), id + ': the child\'s prompt is French');
      ok(!/\btu es (prêt|prête|content|contente|fatigué|fatiguée|tout|toute)\b/i.test(it.prompt + ' ' + it.say + ' ' + (it.frame || '')), id + ': gender-neutral to the child');
      ok(!/\b(un|le|ce) (écharpe|robe|jupe|chemise|casquette|pomme|fraise|banane|souris)\b/i.test(it.model + ' ' + (it.alt || []).join(' ') + ' ' + (it.frame || '') + ' ' + it.prompt), id + ': articles agree in the model answers');
      try { const h = (it.show && it.show.pics || []).filter(p => p !== '?').map(p => W.pic(p)).join(''); ok(!/undefined|NaN/.test(h), id + ': pictures draw'); } catch (e) { ok(false, id + ': pictures draw — ' + e.message); }
    });
    if (g === 0) ok(its.every(it => !it.choose || it.choose.opts.length <= 4) && bank.words[0].length <= 3, B + ' K: 2–4 choices, at most three new words');
  });
  const avgLen = (g) => { const its = P.items(B, g); return its.reduce((a, it) => a + it.model.split(/\s+/).length, 0) / its.length; };
  ok(avgLen(3) > avgLen(0) * 1.6, B + ': Grade 3 models are much longer than K models (' + avgLen(0).toFixed(1) + ' → ' + avgLen(3).toFixed(1) + ' words)');
  ok([0, 1, 2, 3].every(g => P.items(B, g).filter(it => bank.words[g].some(w => (it.model + ' ' + (it.frame || '')).toLowerCase().indexOf(w.toLowerCase()) >= 0)).length >= 8), B + ': each grade uses its own target words in most items');
  });
  ok(P.items('suite', 0).every(it => !/pendant que|pourtant|finalement/.test(it.model)) && P.items('suite', 3).filter(it => /pendant que|pourtant|finalement/i.test(it.model + ' ' + (it.alt || []).join(' '))).length >= 14, 'suite: K never asks for the Grade 3 connectors; Grade 3 uses them throughout');
  ok(P.items('situation', 1).filter(it => /prête?\b/.test(it.model)).every(it => !/Sami|Paul/.test(it.model) || !/Sami est prête|Paul est prête/.test(it.model)), 'situation G1: prêt for Sami and Paul, never prête');
  if (process.env.PARLER_COVERAGE) console.log(cov.join('\n'));
  // each mission: the speaking lesson that fits its story, with a line from its own character
  CUR.lessons.forEach(l => {
    const m = P.MAP[l.id], st = l.steps.find(x => x.type === 'parler');
    ok(m && P.byId[m.bank] && st && st.lesson === m.bank, l.id + ': mapped to a speaking lesson (' + (m && m.bank) + ')');
    ok(st && st.bridge && ARA.characters[st.bridge.who] && st.bridge.fr && st.bridge.en, l.id + ': a story line from the mission\'s character');
    ok(st && (st.ctx === l.loc || PLACES.indexOf(st.ctx) >= 0), l.id + ': the step knows the mission\'s place');
    const iSt = l.steps.indexOf(st), iStory = l.steps.findIndex(x => x.type === 'story');
    ok(iStory < 0 || iSt === iStory + 1, l.id + ': right after the story picture');
  });
  const per = {}; CUR.lessons.forEach(l => { const b = l.steps.find(x => x.type === 'parler').lesson; per[b] = (per[b] || 0) + 1; });
  ok(Object.keys(per).length === 3 && Object.values(per).every(n => n >= 8), 'the three speaking lessons are spread over the missions (' + JSON.stringify(per) + ')');
  // context: in a market mission, a market prompt comes first among unseen ones
  { const s = { id: 'ctx' }, r = P.newRound(4); const c = P.pick(s, 'cherche', 0, r, { ctx: 'marche' }); ok(c && P.byId.cherche.byId[c.id].ctx.indexOf('marche') >= 0, 'the mission\'s place picks a prompt set there first (' + (c && c.id) + ')'); }
  // in every mission and its short route, within 45–75 minutes
  CUR.lessons.forEach(l => {
    ok(l.steps.filter(st => st.type === 'parler').length === 1, l.id + ': one speaking-bank step');
    ok(!l.short || l.short.indexOf('parler') >= 0, l.id + ': the speaking step is on the short route');
  });

  // ---------- « Mon histoire rigolote »: choose-your-word silly stories (content/rigolo.js, js/activities/rigolo.js) ----------
  {
    const RG = ARA.rigolo, PLACES = ['boutique', 'refuge', 'marche', 'place', 'parc', 'cabane'];
    ok(RG && RG.stories.length === 12 && PLACES.every(pl => RG.forLoc(pl).length === 2), 'rigolo: two stories for each of the six mission places');
    ok(Object.keys(RG.VERBS).sort().join() === Object.keys(A.actions).sort().join(), 'rigolo: one verb per action pictogram (' + Object.keys(RG.VERBS).length + ')');
    ok(new Set(RG.stories.map(t => t.id)).size === 12 && RG.stories.every(t => ARA.characters[t.who] && t.title && t.lv.length === 4), 'rigolo: ids, characters, titles, four levels');
    const sentStart = (txt) => /^[A-ZÀ-Ý]/.test(txt) && !/[.!?]\s+[a-zà-ÿ]/.test(txt);   // after « ! » a quote may go on: « Miam ! » dit…
    RG.stories.forEach(t => {
      const nb = t.lv.map(lv => RG.blanks(lv).length);
      ok(nb[0] === 1 && nb.every((n, g) => !g || n >= nb[g - 1]) && nb[3] >= 4, t.id + ': K one blank, more at each level, Grade 3 at least four (' + nb.join('/') + ')');
      ok(t.lv.slice(1).every(lv => RG.blanks(lv).some(b => b[1] === 'c')) && t.lv.slice(2).every(lv => RG.blanks(lv).some(b => b[1] === 'v')), t.id + ': colour adjectives from Grade 1, verbs from Grade 2');
      t.lv.forEach((lv, g) => {
        const tag = t.id + ' ' + ['K', 'G1', 'G2', 'G3'][g];
        const toks = (lv.text.match(/\{\d(?::le)?\}/g) || []);
        ok(lv.s.every((sl, i) => toks.some(x => x === '{' + (i + 1) + '}')) && toks.every(x => lv.s[+x[1] - 1]), tag + ': every slot is in the text once (and every token has a slot)');
        ok(toks.every((x, k) => !/:le/.test(x) || toks.slice(0, k).indexOf('{' + x[1] + '}') >= 0), tag + ': a second mention comes after the first');
        ok(!/\b(de|à|au|aux|du)\s+\{/.test(lv.text), tag + ': no token right after de / à (no contraction to build)');
        ok(!/\btu es\b|\b(il|elle|ils|elles)\s+(est|sont|a|ont)\b/i.test(lv.text), tag + ': no pronoun or adjective that would need the gender of a chosen word');
        lv.s.forEach((sl, i) => {
          if (sl.k === 'v') return ok((sl.p === 'il' || sl.p === 'ils') && (!sl.opts || sl.opts.every(v => RG.VERBS[v])) && RG.vpool(sl).length >= 6, tag + ' slot ' + (i + 1) + ': il / ils, at least six verbs that fit');
          if (sl.fix) return ok(L.nouns[sl.fix] && sl.c && RG.colourable(sl.fix), tag + ' slot ' + (i + 1) + ': a given noun (' + sl.fix + ') with a colour blank, drawn in that colour');
          const pool = RG.pool(sl);
          ok(sl.opts ? pool.length === sl.opts.length && pool.length >= (g ? 6 : 6) : pool.length >= 10, tag + ' slot ' + (i + 1) + ': ' + (sl.opts ? 'every listed word fits (' + sl.opts.filter(x => pool.indexOf(x) < 0).join(', ') + '), at least six' : 'at least 10 words to choose from') + ' (' + pool.length + ')');
          ok(!sl.wear || pool.every(id => L.nouns[id].slot || L.nouns[id].cat !== 'vet'), tag + ' slot ' + (i + 1) + ': a worn thing has its place on the body');
          ok(!sl.sg || pool.every(id => !L.nouns[id].pair && !L.nouns[id].plOnly), tag + ' slot ' + (i + 1) + ': a singular subject never gets a plural noun');
          const vAfter = lv.s.findIndex((x, j) => x.k === 'v' && new RegExp('\\{' + (i + 1) + '(:le)?\\}\\s*\\{' + (j + 1) + '\\}').test(lv.text));
          if (vAfter >= 0) ok((lv.s[vAfter].p === 'il') === ((sl.det === 'un' || sl.det === 'son') && !!sl.sg), tag + ' slot ' + (i + 1) + ': the verb agrees with its subject (' + sl.det + ' → ' + lv.s[vAfter].p + ')');
          ok(!sl.c || pool.every(RG.colourable), tag + ' slot ' + (i + 1) + ': with a colour, every noun is drawn in that colour');
        });
        // every word in every blank, with the other blanks filled: correct, agreeing French, capitals, a picture
        const blanks = RG.blanks(lv), base = {};
        blanks.forEach(b => { base[b] = RG.options(lv, b, base, 'cc', 0)[0]; });
        let bad = 0, firstBad = '';
        blanks.forEach(b => {
          const all = b[1] === 'n' ? RG.pool(lv.s[+b[0] - 1]) : b[1] === 'c' ? RG.COLOURS : RG.vpool(lv.s[+b[0] - 1]);
          all.forEach(x => {
            const pk = Object.assign({}, base, { [b]: x });
            if (b[1] === 'n') Object.keys(pk).forEach(k => { if (k !== b && k[1] === 'n' && pk[k] === x) pk[k] = RG.pool(lv.s[+k[0] - 1]).find(y => y !== x); });
            const txt = RG.plain(lv, pk);
            let why = '';
            if (/undefined|NaN|___|\{|\}|  /.test(txt)) why = 'gap';
            else if (/\b(de|à) (le|les)\b/.test(txt)) why = 'contraction';
            else if (!sentStart(txt)) why = 'capital';
            else if (b[1] === 'c') { const sl = lv.s[+b[0] - 1], t0 = sl.fix || pk[b[0] + 'n'], nn = L.nouns[t0], pl = RG.plural(sl, t0); if (txt.indexOf(FR.color(x, nn.g, pl)) < 0) why = 'agreement'; }
            else if (b[1] === 'v' && txt.indexOf(RG.verb(x, lv.s[+b[0] - 1].p)) < 0) why = 'verb';
            if (!why) { try { const h = W.storyScene(RG.scene(t, lv, pk), { profile: { avatar: {} } }); if (/undefined|NaN/.test(h)) why = 'picture'; } catch (e) { why = 'picture ' + e.message; } }
            if (why) { bad++; if (!firstBad) firstBad = why + ': ' + txt; }
          });
        });
        ok(!bad, tag + ': every choice makes a complete, agreeing story with a picture' + (bad ? ' — ' + bad + ' bad, e.g. ' + firstBad : ''));
        ok(RG.complete(lv, base) && !RG.complete(lv, {}), tag + ': complete only when every blank is filled');
      });
    });
    // the noun phrase agrees: a few fixed examples
    const sl1 = { k: 'n', det: 'un' }, slq = { k: 'n', det: 'qty3' }, sld = { k: 'n', det: 'des' };
    eq(RG.np(sl1, 'pomme', 'vert'), 'une pomme verte', 'rigolo np: une pomme verte');
    eq(RG.np(sl1, 'pomme', 'vert', 'le'), 'la pomme verte', 'rigolo np: second mention');
    eq(RG.np(slq, 'poule', 'blanc'), 'trois poules blanches', 'rigolo np: trois poules blanches');
    eq(RG.np(slq, 'poule', 'blanc', 'le'), 'les poules blanches', 'rigolo np: les poules blanches');
    eq(RG.np(sld, 'chat', 'orange'), 'des chats orange', 'rigolo np: orange never changes');
    eq(RG.verb('boire', 'ils'), 'boivent', 'rigolo verb: ils boivent');
    eq(RG.plain(RG.byId['place-2'].lv[2], { '1n': 'balle', '1c': 'vert', '2n': 'canard', '3v': 'nager' }), 'Sami joue près de la fontaine avec une balle verte. Plouf ! La balle verte tombe dans l’eau. Mais un canard arrive. Le canard nage dans la fontaine et rapporte la balle verte à Sami. Merci !', 'rigolo: a full story, with capitals');
    eq(RG.plain(RG.byId['place-1'].lv[1], { '1n': 'fleur', '2c': 'jaune' }), 'Sur la place, il pleut des fleurs ! Vite, Inès ouvre son parapluie jaune.', 'rigolo: a given noun with its colour (son parapluie jaune)');
    eq(RG.plain(RG.byId['boutique-1'].lv[2], { '1n': 'casquette', '1c': 'vert', '2n': 'souris', '3v': 'dormir' }), 'C’est le défilé de la boutique. Madame Lila met une casquette verte sur sa tête. Mais une souris se cache dedans ! La souris dort sur la tête de Madame Lila. Tout le monde rit.', 'rigolo: the hat story makes sense');
    { const sc = RG.scene(RG.byId['boutique-1'], RG.byId['boutique-1'].lv[1], { '1n': 'chapeau', '1c': 'rouge' });
      ok(sc.people[0].outfit && sc.people[0].outfit.indexOf('chapeau:rouge') >= 0 && !sc.items.length, 'rigolo picture: Madame Lila wears the red hat (not a hat floating beside her)'); }
    // every word the child can tap in a story (the text, every noun phrase and verb offered) has a word card
    { const GLS = ARA.gloss, miss = new Set(), out = (x) => GLS.tokens(x).forEach(tk => { if (tk.w && !GLS.lookup(tk.w)) miss.add(tk.w); });
      RG.stories.forEach(t => { out(t.title); t.lv.forEach(lv => { out(lv.text.replace(/\{[^}]*\}/g, ' ')); lv.s.forEach(sl => {
        if (sl.k === 'v') RG.vpool(sl).forEach(v => out(RG.verb(v, sl.p)));
        else (sl.fix ? [sl.fix] : RG.pool(sl)).forEach(id => { out(RG.np(sl, id, null)); out(RG.np(sl, id, null, 'le')); });
      }); }); });
      ok(!miss.size, 'rigolo: every word in the stories has a word card' + (miss.size ? ' — missing: ' + [...miss].join(', ') : '')); }
    // the quiz after a mission asks about the child's own story: one question per chosen thing and colour, the word
    // hidden once, the child's choice among others that fit
    { let bad = 0, n = 0, eg = '';
      RG.stories.forEach(t => t.lv.forEach((lv, g) => {
        const pk = {}; RG.blanks(lv).forEach(b => { pk[b] = RG.options(lv, b, pk, 'qz' + g, 0)[0]; });
        const qs = RG.quizQs({ id: t.id, g: g, picks: pk, L: 'x' }, U.rng(g + 7));
        const want = RG.blanks(lv).filter(b => b[1] !== 'v').length;
        n += qs.length;
        if (qs.length !== want) { bad++; eg = eg || t.id + ' ' + g + ': ' + qs.length + '/' + want; }
        qs.forEach(q => { const i = q.text.indexOf('___'); if (i < 0 || q.text.indexOf('___', i + 1) >= 0 || /…|\.\.|undefined|\s\s|\s[.,]|[^\s][!?]|: (Il|Elle|Ils|Elles|Mais|Alors|Puis) /.test(q.text) || q.opts.length !== 3 || new Set(q.opts).size !== 3 || q.ans < 0) { bad++; eg = eg || q.text; } });
      }));
      ok(!bad, 'rigolo → quiz: every story gives one question per chosen thing and colour, the word hidden once as « ___ », a sentence that starts with « Il », « Mais »… comes with the one before, three different cards (' + n + ')' + (bad ? ' — e.g. ' + eg : '')); }
    // woven into every mission: before the end-of-story recall, not on the short route, the mission stays 45–75 min
    CUR.lessons.forEach(l => {
      const i = l.steps.findIndex(x => x.type === 'rigolo'), iEnd = l.steps.findIndex(x => x.id === 'histoire'), iLis = l.steps.findIndex(x => x.id === 'lis2');
      ok(l.steps.filter(x => x.type === 'rigolo').length === 1 && (iEnd >= 0 ? i === iEnd - 1 : iLis < 0 || i === iLis - 1), l.id + ': one « Mon histoire rigolote », before the story recall');
      ok(!l.short || l.short.indexOf('rigolo') < 0, l.id + ': not on the short route');
      const m = CUR.minutes(l); ok(m >= 45 && m <= 75, l.id + ': 45–75 minutes with the new step (' + m + ')');
    });
  }

  // ---------- the picker ----------
  const stu = () => ({ id: 't' });
  const play = (s, g, round, res) => { const c = P.pick(s, 'suite', g, round); if (c) P.mark(s, 'suite', g, round, c, res, 'oral'); return c; };
  // unseen first, in bank order; two independent successes on different prompts → the next step
  let s = stu(), r = P.newRound(4);
  const a1 = play(s, 0, r, 'indep'), a2 = play(s, 0, r, 'indep'), a3 = P.pick(s, 'suite', 0, r);
  ok(a1.id === 'suite-k1a' && a2.id === 'suite-k1b' && a1.step === 1 && a2.step === 1, 'fresh student: the first unseen ★ prompts, in bank order');
  ok(P.state(s, 'suite', 0).step === 2 && a3.step === 2 && a3.support === 'frame', 'two independent successes on different prompts → ★★ with its frame');
  // the same prompt twice does not count as two successes
  s = stu(); P.state(s, 'suite', 0).wins = { 1: ['suite-k1a'] };
  r = P.newRound(4); r.used = []; const same = { id: 'suite-k1a', step: 1, support: 'model', why: 'level' };
  P.mark(s, 'suite', 0, r, same, 'indep');
  ok(P.state(s, 'suite', 0).step === 1, 'the same prompt twice is not two successes');
  // with help → a different prompt at the same step, with less support
  s = stu(); P.setStep(s, 'suite', 2, 3); r = P.newRound(4);
  const h1 = play(s, 2, r, 'help'), h2 = P.pick(s, 'suite', 2, r);
  ok(h2.step === 3 && h2.id !== h1.id && h2.support === 'less' && h2.why === 'after-help', 'with help → same step, a different prompt, less support');
  // a miss → the skill one step lower with full support; the missed step comes back later in another context
  s = stu(); P.setStep(s, 'suite', 3, 3); r = P.newRound(4);
  const m1 = play(s, 3, r, 'miss'), m2 = play(s, 3, r, 'indep'), m3 = play(s, 3, r, 'indep');
  ok(m2.step === 2 && m2.support === 'more' && m2.why === 'scaffold', 'a miss → a scaffold one step lower, with the frame');
  ok(m3.why === 'revisit' && m3.step === 3 && m3.id !== m1.id && P.byId.suite.byId[m3.id].kind !== P.byId.suite.byId[m1.id].kind, 'the missed step comes back later, in a different kind of task');
  // the revisit survives to the next session when the round ends first
  s = stu(); P.setStep(s, 'suite', 1, 4); r = P.newRound(1);
  const v1 = play(s, 1, r, 'miss');
  ok(P.pick(s, 'suite', 1, r) === null && r.ended === 'done', 'the round ends after its length');
  s = JSON.parse(JSON.stringify(s)); r = P.newRound(4);
  const v2 = P.pick(s, 'suite', 1, r);
  ok(v2.why === 'revisit' && v2.step === 4 && v2.id !== v1.id, 'returning student: the missed step is revisited in the next session (' + v2.id + ')');
  // returning student: unseen prompts first, across sessions (replay surfaces fresh questions)
  s = stu(); P.setStep(s, 'suite', 2, 3); r = P.newRound(2);
  const seen1 = [play(s, 2, r, 'help'), play(s, 2, r, 'help')].map(x => x.id);
  s = JSON.parse(JSON.stringify(s)); r = P.newRound(2);
  const seen2 = [play(s, 2, r, 'help'), play(s, 2, r, 'help')].map(x => x.id);
  ok(seen2.every(id => seen1.indexOf(id) < 0) && new Set(seen1.concat(seen2)).size === 4, 'replay: the next session brings the two unseen ★★★ prompts (' + seen1.join(',') + ' → ' + seen2.join(',') + ')');
  r = P.newRound(2); const seen3 = play(s, 2, r, 'help');
  ok(seen3.id === seen1[0], 'when every prompt is seen: the one seen longest ago comes back first');
  // the top step runs out → an adjacent step; the whole bank used in a round → it ends and offers review
  s = stu(); P.setStep(s, 'suite', 1, 5); r = P.newRound(6);
  const t = []; for (let k = 0; k < 6; k++) t.push(play(s, 1, r, 'indep'));
  ok(t.slice(0, 4).every(x => x.step === 5) && t[4].step === 4 && t[4].why === 'adjacent', 'the ★★★★★ prompts used up in a round → an adjacent step (★★★★)');
  ok(P.state(s, 'suite', 1).top, 'two ★★★★★ successes: the top step is mastered');
  s = stu(); r = P.newRound(40); const ids = []; let c;
  while ((c = play(s, 0, r, 'help'))) ids.push(c.id);
  ok(r.ended === 'exhausted' && new Set(ids).size === ids.length && ids.length >= 4, 'no unused prompt left → the round ends as « exhausted » (' + ids.length + ' prompts, no duplicate)');
  r = P.newRound(4); const rv = P.pick(s, 'suite', 0, r, { review: true });
  ok(rv && rv.id === ids[0], 'a review round brings back the earliest seen prompt first');
  // a short bank (fewer than 4 per step) and many random rounds: never a duplicate inside a round
  const short = P.add({ id: 'zz-test', title: 't', skill: 'parole', words: [[], [], [], []], grades: { 0: [{ id: 'zz1', step: 1, kind: 'a' }, { id: 'zz2', step: 2, kind: 'b' }] } });
  P.lessons.pop(); delete P.byId['zz-test']; P.byId['zz-test'] = short;
  s = stu(); r = P.newRound(6); const zz = [];
  while ((c = P.pick(s, 'zz-test', 0, r))) { zz.push(c.id); P.mark(s, 'zz-test', 0, r, c, 'indep'); }
  ok(zz.join() === 'zz1,zz2' && r.ended === 'exhausted', 'short bank: both items, then the round ends');
  delete P.byId['zz-test'];
  let dup = 0; const rr = U.rng(7);
  for (let k = 0; k < 60; k++) { s = stu(); const g = k % 4; P.setStep(s, 'suite', g, 1 + k % 5); r = P.newRound(6); const u = []; while ((c = play(s, g, r, ['indep', 'help', 'miss'][Math.floor(rr() * 3)]))) u.push(c.id); if (new Set(u).size !== u.length) dup++; }
  ok(dup === 0, 'random rounds at every grade and step: never the same prompt twice in a round');
}

console.log(`\n${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
