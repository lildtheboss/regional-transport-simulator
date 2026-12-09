/* QUESTION GENERATORS — build fresh rounds from the verified lexicon and grammar helpers.
   Each generator receives ctx = {rng, set, band, b (0-3), tier, numMax, opt (step options)}
   and returns data for an activity. Every picture is drawn from the same structured
   spec the sentence was built from, so text and picture always agree.
   tests/content-check.js runs every generator at every level with many seeds. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const FR = ARA.fr, L = ARA.lex, A = ARA.art;
  const G = ARA.gen = {};

  const tierOf = (id) => (L.nouns[id].tier || 0);
  G.colorsFor = function (ctx, nounId, maxTier) {
    const tier = maxTier != null ? Math.min(maxTier, ctx.tier) : ctx.tier;
    let cols = L.colorTiers[tier];
    const nn = nounId && L.nouns[nounId];
    if (nn && nn.colors) cols = cols.filter(c => nn.colors.indexOf(c) >= 0);
    return cols;
  };
  G.nouns = function (ctx, cat, extra) {
    return Object.keys(L.nouns).filter(id => L.nouns[id].cat === cat && tierOf(id) <= ctx.tier && (!extra || extra(L.nouns[id])));
  };
  const cap = FR.cap;
  const numWord = (n, id) => FR.num(n, L.nouns[id] ? L.nouns[id].g : 'm');
  G.numLabel = function (ctx, n, id) {
    // K: digit; G1: digit + word; G2+: word (digits stay visible for tutor in the drawer)
    if (ctx.b === 0) return String(n);
    if (ctx.b === 1) return n + ' — ' + numWord(n, id);
    return numWord(n, id);
  };

  // ---------------- SORTING ----------------
  G.sortColors = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const nouns = (o.nouns || ['pull', 'robe', 'tshirt', 'jupe', 'pantalon', 'chapeau', 'chaussures', 'bonnet', 'echarpe', 'chemise']).filter(id => tierOf(id) <= Math.max(ctx.tier, 0));
    let pal = G.colorsFor(ctx);
    let colors;
    if (o.shades && ctx.tier >= 2) colors = r.shuffle(['bleu_clair', 'bleu_fonce', 'vert_clair', 'vert_fonce']).slice(0, ctx.b >= 2 ? 4 : 3);
    else colors = r.sample(pal.filter(c => !/_/.test(c)), ctx.b === 0 ? 3 : 4);
    const n = [4, 6, 8, 8][ctx.b];
    const items = [];
    for (let i = 0; i < n; i++) items.push({ t: r.pick(nouns), c: colors[i % colors.length] });
    return { bins: colors.map(c => ({ key: c, label: L.colors[c].m, swatch: ctx.b === 0 ? L.colors[c].hex : null, kind: 'color' })), items: r.shuffle(items) };
  };
  G.sortHabitat = function (ctx) {
    const r = ctx.rng;
    const habs = ctx.b >= 2 ? ['maison', 'ferme', 'foret', 'mare'] : ['maison', 'ferme', 'foret'];
    const pool = G.nouns(ctx, 'ani').filter(id => L.nouns[id].hab.some(h => habs.indexOf(h) >= 0));
    const n = [4, 6, 8, 9][ctx.b];
    const items = [];
    habs.forEach(h => { const c = r.pick(pool.filter(id => L.nouns[id].hab.indexOf(h) >= 0)); if (c) items.push(c); });
    while (items.length < n) { const c = r.pick(pool); if (items.indexOf(c) < 0 || pool.length < n) items.push(c); }
    return { bins: habs.map(h => ({ key: h, label: L.habitats[h].label, kind: 'hab' })),
      items: r.shuffle(items.slice(0, n)).map(t => { const nn = L.nouns[t]; return { t: t, c: nn.colors ? r.pick(G.colorsFor(ctx, t)) || undefined : undefined }; }) };
  };
  G.sortWeather = function (ctx) {
    const r = ctx.rng;
    const ws = ctx.b >= 2 ? ['chaud', 'froid', 'pluie', 'neige'] : ['chaud', 'froid', 'pluie'];
    const pool = G.nouns({ tier: Math.max(1, ctx.tier) }, 'vet', nn => nn.weather && nn.weather.some(w => ws.indexOf(w) >= 0));
    const items = [];
    ws.forEach(w => { const c = r.pick(pool.filter(id => (L.wear[w] || []).indexOf(id) >= 0)); if (c && items.indexOf(c) < 0) items.push(c); });   // one thing each weather calls for
    const n = [4, 6, 7, 8][ctx.b];
    let guard = 0;
    const typical = pool.filter(id => ws.some(w => (L.wear[w] || []).indexOf(id) >= 0));   // no pants or socks to sort under « Il pleut »
    while (items.length < n && guard++ < 50) { const c = r.pick(typical); if (items.indexOf(c) < 0) items.push(c); }
    return { bins: ws.map(w => ({ key: w, label: L.weather[w].label, kind: 'weather' })),
      items: r.shuffle(items).map(t => ({ t: t, c: r.pick(['rouge', 'bleu', 'jaune', 'vert', 'violet']) })) };
  };
  G.sortGroups = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const groups = o.groups || ['fruit', 'legume', 'classe'];
    const pool = Object.keys(L.nouns).filter(id => groups.indexOf(L.nouns[id].group) >= 0 && tierOf(id) <= Math.max(1, ctx.tier));
    const n = [4, 6, 8, 8][ctx.b];
    const items = groups.map(g => r.pick(pool.filter(id => L.nouns[id].group === g)));
    let guard = 0;
    while (items.length < n && guard++ < 60) { const c = r.pick(pool); if (items.indexOf(c) < 0) items.push(c); }
    return { bins: groups.map(g => ({ key: g, label: L.foodGroups[g].label, kind: 'group' })),
      items: r.shuffle(items).map(t => { const nn = L.nouns[t]; return { t: t, c: nn.colors && nn.cat === 'obj' ? r.pick(nn.colors.slice(0, 4)) : undefined }; }) };
  };
  // Noun-group agreement (Gr 2–3, "L'accord dans le groupe du nom")
  G.sortAccord = function (ctx) {
    const r = ctx.rng;
    const nouns = ['pull', 'robe', 'chapeau', 'jupe', 'chat', 'souris', 'lapin', 'poule', 'ballon', 'fleur', 'crayon', 'pomme', 'manteau', 'chemise'];
    const bins = [['m', false, 'masculin singulier'], ['f', false, 'féminin singulier'], ['m', true, 'masculin pluriel'], ['f', true, 'féminin pluriel']];
    const items = [];
    const n = ctx.b >= 3 ? 8 : 6;
    for (let i = 0; i < n; i++) {
      const [g, pl] = bins[i % 4];
      const t = r.pick(nouns.filter(x => L.nouns[x].g === g));
      const cols = G.colorsFor(Object.assign({}, ctx, { tier: 1 }), t).filter(c => L.colors[c].f !== L.colors[c].m || i % 2);
      const c = r.pick(cols.length ? cols : ['vert']);
      const spec = { t: t, c: c, n: pl ? r.int(2, 4) : undefined };
      const text = pl ? FR.np({ t: t, c: c }, { det: r.pick(['des', 'les']) }) : FR.np({ t: t, c: c }, { det: r.pick(['un', 'le']) });
      items.push({ t: t, c: c, n: spec.n, text: text, g: g, pl: pl });
    }
    return { textCards: true, bins: bins.map(([g, pl, lab]) => ({ key: g + (pl ? 'p' : 's'), label: lab, kind: 'accord' })), items: r.shuffle(items) };
  };

  // ---------------- PICK (read and choose the picture) ----------------
  // Colour word: same object, different colours — the student has to read the colour.
  G.pickColor = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const rounds = [];
    const nouns = (o.nouns || ['pull', 'robe', 'chapeau', 'jupe', 'tshirt', 'bonnet', 'chaussures', 'ballon', 'crayon']).filter(id => tierOf(id) <= Math.max(1, ctx.tier));
    for (let i = 0; i < (o.rounds || 3); i++) {
      const t = nouns[(i + r.int(0, 9)) % nouns.length];
      let pal = G.colorsFor(ctx, t);
      let opts;
      if (o.shades && ctx.tier >= 2) { const base = r.pick(['bleu', 'vert']); opts = [base, base + '_clair', base + '_fonce']; if (ctx.b >= 2) opts.push(r.pick(pal.filter(c => opts.indexOf(c) < 0 && !/_/.test(c)))); }
      else opts = r.sample(pal.filter(c => !/_/.test(c)), [2, 3, 4, 4][ctx.b]);
      const ans = r.int(0, opts.length - 1);
      const target = { t: t, c: opts[ans] };
      const text = ctx.b === 0 ? FR.np(target, { det: 'un' }) : ctx.b === 1 ? 'Je cherche ' + FR.np(target, { det: 'le' }) + '.' : cap(FR.np(target, { det: 'le' })) + ', s’il vous plaît !';
      rounds.push({ text: text, opts: r.shuffle(opts.map(c => ({ t: t, c: c }))), clue: target, say: FR.np(target, { det: 'le' }) });
    }
    rounds.forEach(rd => { rd.ans = rd.opts.findIndex(x => A.matches(x, rd.clue)); });
    return { rounds };
  };
  // Combine details: each distractor fits exactly one detail of the clue.
  G.pickAnimal = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const rounds = [];
    const species = (o.species || ['lapin', 'chat', 'chien', 'cheval', 'mouton', 'souris']).filter(id => tierOf(id) <= ctx.tier || ['lapin', 'chat', 'chien'].indexOf(id) >= 0);
    for (let i = 0; i < (o.rounds || 3); i++) {
      const t = r.pick(species);
      const cols = G.colorsFor(Object.assign({}, ctx, { tier: Math.max(ctx.tier, 1) }), t);
      if (ctx.b === 0) {
        const [c1, c2] = r.sample(cols, 2);
        const other = r.pick(species.filter(s => s !== t && (L.nouns[s].colors || []).indexOf(c1) >= 0)) || t;
        const opts = [{ t: t, c: c1 }, { t: t, c: c2 }];
        if (other !== t) opts.push({ t: other, c: c1 });
        rounds.push({ text: FR.np({ t: t, c: c1 }, { det: 'un' }), opts: r.shuffle(opts), clue: { t: t, c: c1 } });
        continue;
      }
      const body = r.pick(cols);
      const accT = r.pick(['ruban', 'collier']);
      const accPal = ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'rose', 'orange'].filter(c => c !== body);
      const [ac, ac2] = r.sample(accPal, 2);
      const other = accT === 'ruban' ? 'collier' : 'ruban';
      const target = { t: t, c: body, acc: [{ t: accT, c: ac }] };
      const opts = [target, { t: t, c: body, acc: [{ t: accT, c: ac2 }] }, { t: t, c: body, acc: [{ t: other, c: ac }] }];
      if (ctx.b >= 2) { const sp2 = r.pick(species.filter(s => s !== t)); opts.push({ t: sp2, c: r.pick(G.colorsFor(Object.assign({}, ctx, { tier: 1 }), sp2)), acc: [{ t: accT, c: ac }] }); }
      const NP = FR.np({ t: t }, { det: 'mon' }), acc = FR.np({ t: accT, c: ac }, { det: 'un' });
      const pr = FR.pron(t);
      let text;
      if (ctx.b === 1) text = cap(NP) + ' porte ' + acc + '.';
      else if (ctx.b === 2) text = 'J’ai perdu ' + NP + '. ' + cap(pr) + ' est ' + FR.color(body, L.nouns[t].g) + '. ' + cap(pr) + ' porte ' + acc + '.';
      else text = 'Bonjour ! J’ai perdu ' + NP + ' au parc. ' + cap(pr) + ' est ' + FR.color(body, L.nouns[t].g) + ' et ' + pr + ' porte ' + acc + '. ' + cap(pr) + ' ne porte pas de ' + L.nouns[other].sg + '. Merci de m’aider !';
      rounds.push({ text: text, opts: r.shuffle(opts), clue: target });
    }
    rounds.forEach(rd => { rd.ans = rd.opts.findIndex(x => A.matches(x, rd.clue) && (!rd.clue.acc || (x.acc || []).length === rd.clue.acc.length)); });
    return { rounds };
  };
  /* ONE agreement question, built from one description {noun, colour, quantity} so the words, the answer and the
     picture always say the same thing:
       'one'  → « Une robe ___ » (grise)            picture: one dress   (pair nouns: one shoe, « une chaussure »)
       'many' → « Des robes ___ » (grises)          picture: 2–3 dresses (pair nouns: two pairs = four shoes)
       'pair' → « Une paire de chaussures ___ » (noires: agrees with chaussures)   picture: exactly one pair (two shoes)
     Compound colours (bleu clair) never change: « Des bottes ___ » → bleu clair, with bleus clairs / bleues claires as
     the wrong choices. */
  G.agreeRound = function (r, t, c, qty, n) {
    const nn = L.nouns[t], g = nn.g, C = L.colors[c];
    if (!nn.pair && qty === 'pair') qty = 'many';
    const pl = qty !== 'one';
    const spec = qty === 'pair' ? { t, n: 1 } : qty === 'one' ? { t, single: nn.pair ? true : undefined } : { t };
    const np = FR.np(spec, { det: qty === 'many' ? 'des' : qty === 'pair' ? 'num' : 'un', pl: qty === 'many' });
    const pic = qty === 'one' ? (nn.pair ? { t, c, single: true } : { t, c })
      : qty === 'pair' ? { t, c }                                                    // a pair: two shoes
        : { t, c, n: n || (nn.pair ? 2 : r.int(2, 3)) };                             // several (pairs: two pairs)
    const right = FR.color(c, g, pl);
    let forms = Array.from(new Set([C.m, C.f, C.mp, C.fp]));
    if (forms.length === 1 && C.base) {                                             // bleu clair: invariable
      const B = L.colors[C.base], sh = C.shade, shF = (x) => sh === 'clair' ? x : x.replace(/é$/, 'ée');
      forms = [C.m, B.mp + ' ' + (sh === 'clair' ? 'clairs' : 'foncés'), B.fp + ' ' + (sh === 'clair' ? 'claires' : 'foncées'), B.f + ' ' + shF(sh) + (sh === 'clair' ? 'e' : '')];
      forms = Array.from(new Set(forms));
    } else if (forms.length === 1) forms = [C.m, C.m + 's'];                         // marron / orange
    const textOpts = r.shuffle(forms);
    return { text: cap(np) + ' ___', textOpts, right, ans: textOpts.indexOf(right), pic, qty, clue: { t, c }, akey: 'acc:' + g + (pl ? 'p' : 's') };
  };
  // Choose the right adjective form (agreement)
  G.pickAgree = function (ctx) {
    const r = ctx.rng;
    const rounds = [];
    const pool = ['robe', 'pull', 'jupe', 'chapeau', 'chaussures', 'gants', 'chemise', 'manteau', 'bottes'];
    const colorsVar = ['vert', 'noir', 'violet', 'bleu', 'gris', 'blanc'].concat(ctx.tier >= 2 || ctx.b >= 3 ? ['bleu_clair', 'vert_fonce'] : []);
    const qtys = r.shuffle(['one', 'many', 'one', 'many']);
    for (let i = 0; i < 4; i++) {
      const t = r.pick(pool);
      const c = r.pick(colorsVar);
      const qty = L.nouns[t].pair && ctx.b >= 2 && r() < 0.35 ? 'pair' : qtys[i];
      rounds.push(G.agreeRound(r, t, c, qty));
    }
    return { rounds, textMode: true };
  };

  // ---------------- PLACE (positions) ----------------
  G.landmarkSet = function (ctx, names) {
    const r = ctx.rng;
    const pick = names || r.pick([['banc', 'arbre', 'boite'], ['table', 'chaise', 'panier'], ['banc', 'fontaine', 'buisson'], ['banc', 'arbre', 'niche']]);
    const xs = pick.length === 2 ? [300, 700] : [190, 500, 810];
    return pick.map((t, i) => {
      const nn = L.nouns[t];
      return { id: 'L' + i, t: t, c: nn.colors ? r.pick(nn.colors) : undefined, x: xs[i] };
    });
  };
  G.positionsAllowed = function (ctx, lm) {
    const tierPos = Object.keys(L.positions).filter(p => L.positions[p].tier <= Math.max(ctx.tier, ctx.b >= 1 ? 1 : 0) && p !== 'entre');
    return tierPos.filter(p => A.landmarks[lm.t].pos[p]);
  };
  G.placeRound = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const lms = G.landmarkSet(ctx, o.landmarks);
    const animals = (o.animals || ['chat', 'chien', 'lapin', 'oiseau', 'herisson', 'ecureuil', 'canard', 'souris']).filter(a => tierOf(a) <= Math.max(ctx.tier, 1));
    const nTasks = [1, 1, 2, 3][ctx.b];
    const used = new Set();
    const tasks = [];
    const objs = r.sample(animals, nTasks).map((t, i) => { const cols = L.nouns[t].colors; return { id: 'o' + i, spec: { t: t, c: cols ? r.pick(G.colorsFor(Object.assign({}, ctx, { tier: Math.max(1, ctx.tier) }), t)) : undefined } }; });
    objs.forEach((ob, i) => {
      let pos, lm, lm2;
      for (let g = 0; g < 30; g++) {
        if (ctx.b >= 3 && i === nTasks - 1 && lms.length >= 2) { pos = 'entre'; lm = lms[0]; lm2 = lms[1]; }
        else { lm = r.pick(lms.filter(l => G.positionsAllowed(ctx, l).length)); pos = r.pick(G.positionsAllowed(ctx, lm)); }
        const k = pos + lm.id + (lm2 ? lm2.id : '');
        if (!used.has(k)) { used.add(k); break; }
      }
      tasks.push({ obj: ob.id, pos: pos, land: lm.id, land2: lm2 ? lm2.id : undefined });
    });
    const lmSpec = (id) => { const l = lms.find(x => x.id === id); return { t: l.t, c: l.c }; };
    const phrase = (tk) => FR.pos(tk.pos, lmSpec(tk.land), tk.land2 ? lmSpec(tk.land2) : null);
    const npObj = (tk, det) => FR.np(objs.find(o2 => o2.id === tk.obj).spec, { det: det });
    let text;
    if (ctx.b === 0) text = cap(npObj(tasks[0], 'le')) + ' : ' + phrase(tasks[0]);
    else if (ctx.b === 1) text = cap(npObj(tasks[0], 'le')) + ' est ' + phrase(tasks[0]) + '.';
    else if (ctx.b === 2) text = 'D’abord, mets ' + npObj(tasks[0], 'le') + ' ' + phrase(tasks[0]) + '. Puis, mets ' + npObj(tasks[1], 'le') + ' ' + phrase(tasks[1]) + '.';
    else text = 'D’abord, ' + npObj(tasks[0], 'le') + ' va ' + phrase(tasks[0]) + '. Ensuite, mets ' + npObj(tasks[1], 'le') + ' ' + phrase(tasks[1]) + '. Enfin, ' + npObj(tasks[2], 'le') + ' se cache ' + phrase(tasks[2]) + '.';
    const pairs = lms.length >= 2 ? [[lms[0].id, lms[1].id]] : [];
    return { landmarks: lms, objects: objs, tasks: tasks, text: text, pairs: pairs, say: tasks.map(tk => cap(npObj(tk, 'le')) + ' est ' + phrase(tk) + '.') };
  };

  // ---------------- PACK / COUNT ----------------
  const FOOD = ['pomme', 'banane', 'carotte', 'fraise', 'tomate', 'poire', 'citron', 'orangeF', 'oeuf', 'baguette', 'biscuit'];
  G.qtyMax = (ctx, cap0) => Math.max(2, Math.min(ctx.numMax, cap0 || 100));
  G.listLine = function (ctx, t, n, c) {
    const words = FR.qty(n, t, c);
    const k0 = n + ' ' + (n === 1 ? L.nouns[t].sg : L.nouns[t].pl) + (c ? ' ' + FR.color(c, L.nouns[t].g, n !== 1) : '');
    return { t: t, c: c, k: t + (c ? ':' + c : ''), n: n, text: ctx.b === 0 ? k0 : words, words: words };
  };
  G.shopList = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const pool = (o.items || FOOD).filter(t => tierOf(t) <= Math.max(1, ctx.tier));
    const lines = [1, 2, 3, 3][ctx.b];
    const items = r.sample(pool, lines);
    const max = G.qtyMax(ctx, o.max);
    const big = max > 20;
    const list = items.map((t, i) => G.listLine(ctx, t, i === 0 && big ? r.int(Math.min(11, max), max) : r.int(1, Math.min(max, big ? 10 : max))));
    const shelf = r.shuffle(items.concat(r.sample(pool.filter(t => items.indexOf(t) < 0), ctx.b === 0 ? 1 : 2)));
    return { list: list, shelf: shelf, pictureList: ctx.b === 0, bundles: max > 20, max: max };
  };
  G.countRound = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const pool = (o.items || FOOD.concat(['crayon', 'ballon', 'balle', 'fleur'])).filter(t => tierOf(t) <= Math.max(1, ctx.tier));
    const rounds = [];
    for (let i = 0; i < (o.rounds || 3); i++) {
      const t = r.pick(pool);
      const max = G.qtyMax(ctx, o.max);
      const n = r.int(Math.max(1, Math.floor(max / 3)), max);
      const nn = L.nouns[t];
      const c = nn.colors && nn.cat === 'obj' ? r.pick(nn.colors.slice(0, 5)) : undefined;
      const opts = new Set([n]);
      let guard = 0;
      while (opts.size < (ctx.b === 0 ? 3 : 4) && guard++ < 40) { const d = n + r.pick([-10, -2, -1, 1, 2, 10, 3]); if (d >= 1 && d <= Math.max(max, 5)) opts.add(d); }
      const arr = r.shuffle(Array.from(opts));
      rounds.push({ spec: { t: t, c: c, n: n }, opts: arr, ans: arr.indexOf(n), labels: arr.map(v => G.numLabel(ctx, v, t)), say: 'Il y a ' + FR.qty(n, t, c) + '.' });
    }
    return { rounds };
  };
  G.missingRound = function (ctx) {
    const sl = G.shopList(Object.assign({}, ctx, { b: Math.max(1, ctx.b) }));
    const r = ctx.rng;
    const miss = r.pick(sl.list);
    const missingN = miss.n > 1 ? r.int(1, Math.min(miss.n, 5)) : 1;
    const basket = sl.list.map(l => ({ t: l.t, n: l === miss ? l.n - missingN : l.n }));
    const qOpts = r.shuffle(Array.from(new Set([missingN, missingN + 1, Math.max(1, missingN - 1), missingN + 2]))).slice(0, 3);
    if (qOpts.indexOf(missingN) < 0) qOpts[0] = missingN;
    return { list: sl.list.map(l => G.listLine(ctx, l.t, l.n)), basket: basket, miss: miss.t, missingN: missingN, itemOpts: sl.list.map(l => l.t), nOpts: qOpts,
      say: 'Il me manque ' + FR.qty(missingN, miss.t) + '.' };
  };
  G.compareRound = function (ctx) {
    const r = ctx.rng;
    const t = r.pick(FOOD.slice(0, 7));
    const max = G.qtyMax(ctx, 50);
    let a = r.int(1, max), b = r.int(1, max); if (a === b) b = a + (a > 1 ? -1 : 1);
    const most = ctx.b >= 2 && r() < 0.5 ? 'moins' : 'plus';
    const ans = most === 'plus' ? (a > b ? 0 : 1) : (a < b ? 0 : 1);
    return { t: t, a: a, b: b, who: ['ines', 'sami'], q: 'Qui a le ' + most + ' de ' + L.nouns[t].pl + ' ?', ans: ans, say: (ans === 0 ? 'Inès' : 'Sami') + ' a le ' + most + ' de ' + L.nouns[t].pl + '.' };
  };

  // ---------------- SEARCH (find in a scene) ----------------
  G.searchRound = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const species = (o.species || ['chat', 'chien', 'lapin', 'oiseau', 'souris', 'mouton']).filter(s => tierOf(s) <= Math.max(1, ctx.tier));
    const t = r.pick(species);
    const cols = G.colorsFor(Object.assign({}, ctx, { tier: Math.max(1, ctx.tier) }), t);
    const c = r.pick(cols);
    const nT = Math.min([2, 3, 3, 4][ctx.b], ctx.numMax);
    const other = r.pick(species.filter(s => s !== t && (L.nouns[s].colors || []).indexOf(c) >= 0)) || r.pick(species.filter(s => s !== t));
    const c2 = r.pick(cols.filter(x => x !== c));
    const items = [];
    for (let i = 0; i < nT; i++) items.push({ t: t, c: c, target: true });
    for (let i = 0; i < [2, 3, 4, 5][ctx.b]; i++) items.push(i % 2 ? { t: t, c: c2 } : { t: other, c: (L.nouns[other].colors || []).indexOf(c) >= 0 ? c : undefined });
    const NP = FR.np({ t: t, c: c }, { det: 'les', pl: true });
    const text = ctx.b === 0 ? 'Trouve ' + NP + '.' : ctx.b === 1 ? 'Trouve ' + FR.qty(nT, t, c) + '.' : 'Il y a ' + FR.qty(nT, t, c) + ' dans le parc. Trouve-les !';
    return { items: r.shuffle(items), text: text, count: nT, clue: { t: t, c: c } };
  };

  // ---------------- GRAPH (bar graph, Gr K–3 data) ----------------
  G.graphRound = function (ctx) {
    const r = ctx.rng, o = ctx.opt || {};
    const cats = r.sample(o.items || ['pomme', 'banane', 'carotte', 'fraise', 'poire', 'tomate'], ctx.b === 0 ? 3 : 4);
    const max = Math.min(10, Math.max(4, ctx.numMax));
    let counts = cats.map(() => r.int(1, max));
    // guarantee a single tallest bar (a tie would make « Il y a plus de quoi ? » have two right answers)
    for (let g = 0; g < 50 && counts.filter(x => x === Math.max.apply(null, counts)).length > 1; g++) counts = cats.map(() => r.int(1, max));
    if (counts.filter(x => x === Math.max.apply(null, counts)).length > 1) counts = cats.map((_, i) => Math.max(1, max - i)); // fallback: all different
    let q, ans, opts;
    const top = counts.indexOf(Math.max.apply(null, counts));
    if (ctx.b === 0) { q = 'Il y a plus de quoi ?'; opts = cats.map(t => ({ t: t })); ans = top; }
    else {
      let i = r.int(0, cats.length - 1), j = r.int(0, cats.length - 1); let g = 0;
      while ((i === j || counts[i] <= counts[j]) && g++ < 40) { i = r.int(0, cats.length - 1); j = r.int(0, cats.length - 1); }
      if (counts[i] <= counts[j]) { i = top; j = counts.indexOf(Math.min.apply(null, counts)); }
      const diff = counts[i] - counts[j];
      q = 'Combien de ' + L.nouns[cats[i]].pl + ' de plus que de ' + L.nouns[cats[j]].pl + ' ?';
      const set = new Set([diff]); while (set.size < 4) set.add(Math.max(0, diff + r.pick([-2, -1, 1, 2, 3])));
      opts = r.shuffle(Array.from(set)); ans = opts.indexOf(diff);
    }
    return { cats: cats, counts: counts, q: q, opts: opts, ans: ans, max: 10 };
  };

  // ---------------- BUILD (sentence from word groups) ----------------
  G.buildRound = function (ctx) {
    const r = ctx.rng;
    const t = r.pick(['chat', 'chien', 'lapin', 'oiseau']);
    const c = r.pick(G.colorsFor(Object.assign({}, ctx, { tier: Math.max(1, ctx.tier) }), t));
    const lm = r.pick([{ t: 'banc', c: 'vert' }, { t: 'arbre' }, { t: 'table', c: 'marron' }, { t: 'boite', c: 'rouge' }]);
    const pos = lm.t === 'arbre' ? r.pick(['devant', 'derriere', 'cote']) : r.pick(['sous', 'devant', 'cote', lm.t === 'boite' ? 'dans' : 'sur']);
    const subj = cap(FR.np({ t: t, c: c }, { det: 'le' }));
    let tiles;
    if (ctx.b === 0) tiles = ['Je vois', FR.np({ t: t, c: c }, { det: 'un' }) + '.'];
    else if (ctx.b === 1) tiles = [subj, 'est', FR.pos(pos, lm) + '.'];
    else if (ctx.b === 2) tiles = [subj, 'dort', FR.pos(pos, lm), 'avec', FR.np({ t: 'balle', c: 'rouge' }, { det: 'son' }) + '.'];
    else tiles = ['Ce matin,', FR.np({ t: t, c: c }, { det: 'le' }), 'joue', FR.pos(pos, lm), 'parce qu’il fait beau.'];
    const pic = { scene: true, landmarks: [Object.assign({ id: 'L0', x: 500 }, lm)], objects: [{ id: 'o', spec: { t: t, c: c }, pos: pos, land: 'L0' }] };
    return { tiles: tiles, pic: ctx.b === 0 ? { item: { t: t, c: c } } : pic };
  };

  // Words for picture-supported word banks
  G.bank = function (specs) { return specs.map(s => { const sp = A.parse(s); return { spec: sp, word: FR.np(sp, { det: 'un' }) }; }); };
})(typeof window !== 'undefined' ? window : globalThis);
