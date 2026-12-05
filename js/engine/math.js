/* MATH IN THE NEIGHBOURHOOD — problem generators for the math activity (js/activities/math.js).
   Each problem is a small story moment in French: a picture the child can work on (stars on chairs, a row of ten
   seats, a ribbon ruler, rows of chairs, tarts cut in parts, shapes), a question, and answer tiles. Every wrong tile
   carries a hint aimed at the mistake that leads to it (counting every chair instead of the empty ones, adding the two
   lengths, counting places instead of rows, « 8 is bigger than 4 so an eighth is bigger »…). After a right answer the
   scene changes (the missing stars arrive, the audience sits down, the ribbon is long enough) and, from Grade 1, the
   child picks how they know (any sound strategy is accepted).
   The math level comes from the child's number range (Tutor › Levels › Number range), not from the reading level:
   up to 10 → K, 20 → Grade 1, 50 → Grade 2, 100 → Grade 3. « Simpler version » goes one level down.
   Standards (Maryland College and Career Ready Standards, used by PGCPS) are shown to the tutor only. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const MA = ARA.math = {};

  MA.level = (numMax) => numMax <= 10 ? 0 : numMax <= 31 ? 1 : numMax <= 50 ? 2 : 3;
  const pl = (n, sg, plu) => n === 1 ? 'une ' + sg : n + ' ' + plu;      // only feminine nouns here (chaise, étoile)
  // distinct options, the right one first in the list given; shuffled by the caller's rng
  const uniq = (opts) => { const seen = {}; return opts.filter(o => o && !seen[o.t] && (seen[o.t] = 1)); };
  const mix = (rng, opts) => rng.shuffle(uniq(opts));

  /* ---------------- K · « Une étoile sur chaque chaise » (K.CC.B.4, K.CC.C.6, K.OA.A.1) ---------------- */
  MA.etoiles = function (rng, o) {
    const max = Math.max(4, Math.min(6, o.numMax || 6));
    const c = rng.int(3, max), s = rng.int(Math.max(1, c - 3), c - 1), d = c - s;
    const wrong = [
      { t: String(c), hint: 'Tu as compté toutes les chaises. Compte seulement les chaises sans étoile.' },
      { t: String(s), hint: 'Ça, ce sont les étoiles qu’on a déjà. Combien de chaises n’ont pas d’étoile ?' },
      { t: String(d + 1), hint: 'Pose une étoile sur chaque chaise. Puis compte les chaises vides avec ton doigt.' }
    ];
    return {
      kind: 'etoiles', lv: 0, std: 'K.CC.B.4 · K.CC.C.6 · K.OA.A.1',
      intro: 'Il y a ' + pl(c, 'chaise', 'chaises') + ' pour le spectacle. Il y a ' + pl(s, 'étoile', 'étoiles') + '.',
      q: 'Pose une étoile sur chaque chaise. Combien d’étoiles manque-t-il ?',
      pic: { type: 'stars', chairs: c, stars: s }, manip: 'Touche une chaise : une étoile se pose dessus.',
      opts: mix(rng, [{ t: String(d), ok: true }].concat(wrong)),
      cons: 'Lina apporte ' + pl(d, 'étoile', 'étoiles') + '. Maintenant, chaque chaise a son étoile !',
      say: ['Il manque ' + pl(d, 'étoile', 'étoiles') + '.', 'Il y a ' + c + ' chaises et ' + pl(s, 'étoile', 'étoiles') + '.'],
      words: ['chaque', 'il manque'],
      en: c + ' chairs, ' + s + ' stars: how many stars are missing? (' + d + ') One star per chair (one-to-one), then count the empty chairs. Ask: « Montre-moi une chaise sans étoile. »'
    };
  };

  /* ---------------- K / Gr 1 · Les formes du décor (K.G.A.2, 1.G.A.1) ---------------- */
  const SHAPES = {
    triangle: { name: 'un triangle', sides: 3, use: 'la voile du bateau' },
    carre: { name: 'un carré', sides: 4, use: 'une fenêtre du décor' },
    cercle: { name: 'un cercle', sides: 0, use: 'la lune' },
    rectangle: { name: 'un rectangle', sides: 4, use: 'la porte du décor' }
  };
  MA.formes = function (rng, o) {
    const lv = o.lv || 0;
    if (lv === 0) {
      const t = rng.pick(['triangle', 'cercle', 'carre']), others = ['triangle', 'cercle', 'carre'].filter(x => x !== t);
      const H = { triangle: 'Un triangle a 3 côtés. Compte les côtés avec ton doigt.', cercle: 'Un cercle est tout rond. Il n’a pas de coins.', carre: 'Un carré a 4 côtés. Compte les côtés avec ton doigt.' };
      return {
        kind: 'formes', lv: 0, std: 'K.G.A.2',
        intro: 'Lina prépare le décor. Elle cherche ' + SHAPES[t].name + ' pour faire ' + SHAPES[t].use + '.',
        q: 'Touche ' + SHAPES[t].name + '.', pic: { type: 'shapes', target: t },
        opts: mix(rng, [{ shape: t, t: SHAPES[t].name, ok: true }].concat(others.map(x => ({ shape: x, t: SHAPES[x].name, hint: 'Ça, c’est ' + SHAPES[x].name + '. ' + H[t] })))),
        pics: true,
        cons: 'Lina colle ' + SHAPES[t].name + ' : voilà ' + SHAPES[t].use + ' !',
        say: ['C’est ' + SHAPES[t].name + '.'], words: ['un triangle', 'un cercle', 'un carré'],
        en: 'Name the shape (' + t + '). Then find one in the room together.'
      };
    }
    const asks = [
      { t: 'triangle', q: 'Lina cherche une forme avec 3 côtés et 3 coins. Laquelle ?' },
      { t: 'carre', q: 'Lina cherche une forme avec 4 côtés de la même longueur. Laquelle ?' },
      { t: 'cercle', q: 'Lina cherche une forme sans côtés et sans coins. Laquelle ?' },
      { t: 'rectangle', q: 'Lina cherche une forme avec 4 côtés : 2 longs et 2 courts. Laquelle ?' }
    ];
    const a = rng.pick(asks);
    const H = {
      triangle: 'Le triangle a 3 côtés. Relis : combien de côtés faut-il ?',
      carre: 'Le carré a 4 côtés pareils. Relis la question.',
      cercle: 'Le cercle n’a pas de coins. Relis la question.',
      rectangle: a.t === 'carre' ? 'Le rectangle a 4 côtés, mais 2 sont longs et 2 sont courts. Ils ne sont pas tous pareils.' : 'Le rectangle a 4 côtés : 2 longs et 2 courts. Relis la question.'
    };
    if (a.t === 'rectangle') H.carre = 'Le carré a 4 côtés, mais ils ont tous la même longueur.';
    return {
      kind: 'formes', lv: 1, std: '1.G.A.1',
      intro: 'Lina fabrique le décor du spectacle.', q: a.q, pic: { type: 'shapes', target: a.t },
      opts: mix(rng, Object.keys(SHAPES).map(x => x === a.t ? { shape: x, t: SHAPES[x].name, ok: true } : { shape: x, t: SHAPES[x].name, hint: H[x] })), pics: true,
      cons: 'Lina découpe ' + SHAPES[a.t].name + ' pour faire ' + SHAPES[a.t].use + '.',
      explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
        { t: a.t === 'cercle' ? 'Il est tout rond.' : 'J’ai compté les côtés.', ok: true },
        a.t === 'cercle' ? { t: 'J’ai compté les coins : il n’y en a pas.', ok: true } : { t: 'J’ai compté les coins.', ok: true },
        { t: 'C’est la forme la plus grande.', hint: 'La taille ne change pas le nom d’une forme. Compte les côtés et les coins.' }]) },
      say: ['C’est ' + SHAPES[a.t].name + '.'], words: ['un côté', 'un coin'],
      en: 'Defining attributes (sides, corners, equal sides), not size or colour. Ask: « Combien de côtés ? Combien de coins ? »'
    };
  };

  /* ---------------- Gr 1 · « On apporte des chaises » : faire 10 (1.OA.A.1, 1.OA.C.6) ---------------- */
  MA.chaises = function (rng, o) {
    const small = (o.numMax || 20) < 20;
    const a = small ? rng.int(3, 6) : rng.int(6, 9), b = small ? rng.int(1, 10 - a) : rng.int(11 - a, 9), n = a + b;
    const fill = 10 - a, rest = b - fill;
    const tenHint = small ? 'Mets les nouvelles chaises dans les places vides, une par une. Puis compte toutes les chaises.'
      : 'Remplis d’abord la rangée de 10 : ' + a + ' et ' + fill + ', ça fait 10. Il reste ' + pl(rest, 'chaise', 'chaises') + ' à placer.';
    const wrong = [
      { t: String(n - 1), hint: tenHint }, { t: String(n + 1), hint: tenHint },
      { t: String(Math.abs(a - b) || n + 2), hint: 'On apporte des chaises : il y en a plus qu’avant, pas moins.' }
    ];
    return {
      kind: 'chaises', lv: 1, std: '1.OA.A.1 · 1.OA.C.6',
      intro: 'Il y a ' + a + ' chaises. On en apporte ' + b + '.', q: 'Combien y en a-t-il maintenant ?',
      pic: { type: 'tenframe', have: a, add: b }, manip: 'Touche une nouvelle chaise : elle va dans une place vide.',
      opts: mix(rng, [{ t: String(n), ok: true }].concat(wrong)),
      cons: 'Les ' + n + ' spectateurs arrivent et s’assoient. Toutes les chaises sont prises !',
      explain: small ? null : { q: 'Comment as-tu trouvé ?', opts: mix(rng, [
        { t: a + ' + ' + fill + ' = 10, puis 10 + ' + rest + ' = ' + n + '.', ok: true },
        { t: 'J’ai compté à partir de ' + a + '.', ok: true },
        { t: Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + Math.abs(a - b) + '.', hint: 'On apporte des chaises : on ajoute. Fais d’abord 10, puis ajoute ce qui reste.' }]) },
      say: ['Il y a ' + n + ' chaises maintenant.', a + ' + ' + b + ' = ' + n + '.'], words: ['maintenant', 'en tout', 'une rangée de dix'],
      en: a + ' chairs, ' + b + ' more arrive: how many now? (' + n + '). Make ten first: ' + a + ' + ' + fill + ' = 10, then 10 + ' + rest + '. Ask: « Combien de places vides dans la rangée de 10 ? »'
    };
  };

  /* ---------------- Gr 2 · Le ruban (2.MD.B.5, 2.MD.B.6, 2.NBT.B.5) ---------------- */
  MA.ruban = function (rng, o) {
    const top = Math.min(90, Math.floor((o.numMax || 100) / 10) * 10);
    const N = rng.int(4, Math.max(4, top / 10)) * 10;
    let d = rng.int(12, Math.min(38, N - 2)); if (d % 10 === 0) d += 2;
    const h = N - d, up = Math.ceil(h / 10) * 10;
    const wrong = [
      { t: (N + h) + ' cm', hint: 'Tu as ajouté les deux longueurs. Lina a déjà ' + h + ' cm : il lui faut seulement ce qui manque pour aller jusqu’à ' + N + ' cm.' },
      { t: (d + 10) + ' cm', hint: 'Fais des bonds sur la règle : de ' + h + ' à ' + up + ', puis de ' + up + ' à ' + N + '. Combien en tout ?' },
      { t: (d - 10 > 0 ? d - 10 : d + 1) + ' cm', hint: 'Fais des bonds sur la règle : de ' + h + ' à ' + up + ', puis de ' + up + ' à ' + N + '. Combien en tout ?' }
    ];
    return {
      kind: 'ruban', lv: 2, std: '2.MD.B.5 · 2.MD.B.6 · 2.NBT.B.5',
      intro: 'Il faut ' + N + ' cm de ruban pour la décoration. Lina a un morceau de ' + h + ' cm.', q: 'Quelle longueur lui manque-t-il ?',
      pic: { type: 'ribbon', need: N, have: h }, manip: 'Touche les bonds pour aller de ' + h + ' à ' + N + '.',
      opts: mix(rng, [{ t: d + ' cm', ok: true }].concat(wrong)),
      cons: 'Lina coupe un morceau de ' + d + ' cm. Avec les deux morceaux, le ruban fait ' + N + ' cm : la décoration est prête !',
      explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
        { t: h + ' + ' + (up - h) + ' + ' + (N - up) + ' = ' + N, ok: true },
        { t: N + ' − ' + h + ' = ' + d, ok: true },
        { t: N + ' + ' + h + ' = ' + (N + h), hint: 'Ça, c’est la longueur des deux morceaux ensemble. Lina veut ' + N + ' cm en tout.' },
        { t: Math.floor(N / 10) + ' − ' + Math.floor(h / 10) + ' = ' + (Math.floor(N / 10) - Math.floor(h / 10)) + ', alors ' + (Math.floor(N / 10) - Math.floor(h / 10)) + '0 cm', hint: 'Regarde aussi les unités : ' + h + ', ce n’est pas ' + Math.floor(h / 10) + '0.' }]) },
      say: ['Il lui manque ' + d + ' cm.', h + ' + ' + (up - h) + ' + ' + (N - up) + ' = ' + N + '.'], words: ['une longueur', 'il manque', 'un centimètre'],
      en: 'Need ' + N + ' cm, has ' + h + ' cm: how much is missing? (' + d + ' cm). Accept any sound strategy: jumps on the ruler (' + h + ' + ' + (up - h) + ' + ' + (N - up) + '), or ' + N + ' − ' + h + '. Common slips: adding (' + (N + h) + ') or forgetting to regroup (' + (d + 10) + ').'
    };
  };

  /* ---------------- Gr 2 · Les tartes en parts égales (2.G.A.3) ---------------- */
  const FRAC = { 2: ['moitié', 'moitiés', 'f', 'en deux moitiés'], 3: ['tiers', 'tiers', 'm', 'en tiers'], 4: ['quart', 'quarts', 'm', 'en quarts'], 6: ['sixième', 'sixièmes', 'm', 'en sixièmes'], 8: ['huitième', 'huitièmes', 'm', 'en huitièmes'] };
  MA.parts = function (rng) {
    const n = rng.pick([2, 3, 4]), m = n === 4 ? 3 : 4;
    const opts = [
      { tart: { n: n, equal: true }, t: 'coupée ' + FRAC[n][3], ok: true },
      { tart: { n: n, equal: false }, t: 'coupée en ' + n + ' parts pas égales', hint: 'Il y a ' + n + ' parts, mais elles ne sont pas pareilles. Des ' + FRAC[n][1] + ', ce sont des parts égales.' },
      { tart: { n: m, equal: true }, t: 'coupée ' + FRAC[m][3], hint: 'Ces parts sont égales, mais compte-les : il en faut ' + n + '.' }
    ];
    return {
      kind: 'parts', lv: 2, std: '2.G.A.3',
      intro: 'Après le spectacle, on mange des tartes. Lina veut une tarte coupée ' + FRAC[n][3] + '.',
      q: 'Quelle tarte est coupée en ' + n + ' parts égales ?', pic: { type: 'tarts' }, opts: rng.shuffle(opts), pics: true,
      cons: 'Lina partage la tarte : chaque musicien a une part de la même taille.',
      explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
        { t: 'Il y a ' + n + ' parts, et elles sont pareilles.', ok: true },
        { t: 'Elle a le plus de parts.', hint: 'Compte les parts, puis regarde si elles ont toutes la même taille.' }]) },
      say: ['La tarte est coupée ' + FRAC[n][3] + '.', 'Il y a ' + n + ' parts égales.'], words: ['une part', 'des parts égales'],
      en: 'Equal shares: ' + n + ' equal parts (' + FRAC[n][1] + '). Ask: « Est-ce que les parts sont pareilles ? Combien de parts ? »'
    };
  };

  /* ---------------- Gr 3 · Les rangées de chaises (3.OA.A.3, 3.OA.D.8) ---------------- */
  MA.rangees = function (rng, o) {
    const big = (o.numMax || 100) >= 100;
    const c = rng.int(4, big ? 6 : 5), r = rng.int(3, big ? 5 : 4), k = rng.pick([1, 1, 2]), need = (r + k) * c, have = r * c, miss = need - have;
    const rows = (n) => n === 1 ? 'une rangée' : n + ' rangées';
    const wrong = [
      { t: rows(miss), hint: 'Oui, il manque ' + miss + ' places. Entoure une rangée de ' + c + ' chaises. Combien de rangées comme celle-là faut-il ajouter ?' },
      { t: rows(r + k), hint: (r + k) + ' rangées de ' + c + ', c’est ' + need + ' places en tout. Mais il y a déjà ' + r + ' rangées. Combien faut-il en ajouter ?' },
      k === 1 ? { t: rows(2), hint: 'Ajoute une seule rangée et compte : ' + (r + 1) + ' rangées de ' + c + ', ça fait ' + need + ' places. Est-ce que ça suffit ?' }
        : { t: rows(1), hint: 'Avec une rangée de plus, il y a ' + (r + 1) + ' rangées de ' + c + ' : ' + (r + 1) * c + ' places. Est-ce assez pour ' + need + ' ?' }
    ];
    return {
      kind: 'rangees', lv: 3, std: '3.OA.A.3 · 3.OA.D.8',
      intro: 'Il y a ' + r + ' rangées de ' + c + ' chaises.', q: 'Il faut ' + need + ' places. Combien de rangées de ' + c + ' faut-il ajouter ?',
      pic: { type: 'rows', rows: r, cols: c, add: k }, manip: 'Touche une rangée pour l’entourer. Touche « + » pour ajouter une rangée.',
      opts: mix(rng, [{ t: rows(k), ok: true }].concat(wrong)),
      cons: 'On ajoute ' + rows(k) + '. Maintenant, il y a ' + (r + k) + ' rangées de ' + c + ' : ' + need + ' places pour les spectateurs.',
      explain: { q: 'Explique : comment le sais-tu ?', opts: mix(rng, [
        { t: 'Il manque ' + miss + ' places, et une rangée a ' + c + ' chaises.', ok: true },
        { t: (r + k) + ' × ' + c + ' = ' + need + ', et il y a déjà ' + r + ' rangées.', ok: true },
        { t: need + ' − ' + have + ' = ' + miss + ', alors ' + miss + ' rangées.', hint: miss + ', ce sont des places, pas des rangées. Une rangée, c’est ' + c + ' places.' }]) },
      frame: 'Il faut ajouter ___ parce que ___.',
      say: ['Il faut ajouter ' + rows(k) + '.', 'Il manque ' + miss + ' places, et une rangée a ' + c + ' chaises.'], words: ['une rangée', 'une place', 'ajouter'],
      en: r + ' rows of ' + c + ' (' + have + ' seats); ' + need + ' are needed: how many rows of ' + c + ' to add? (' + k + '). The usual slip is answering in seats (' + miss + ') instead of rows. Then the child explains orally with the sentence frame.'
    };
  };

  /* ---------------- Gr 3 · Un quart ou un huitième ? (3.NF.A.3d) ---------------- */
  MA.tartes = function (rng) {
    const [a, b] = rng.pick([[3, 6], [4, 8], [3, 4], [4, 6], [6, 8], [3, 8], [2, 4]]);
    const un = (n) => (n === 2 ? 'une ' : 'un ') + FRAC[n][0];
    const qu = (n) => (n === 2 ? 'qu’une ' : 'qu’un ') + FRAC[n][0];
    const right = rng.int(0, 1) === 1;           // Lina is right half of the time
    const big = a, small = b;                     // 1/a > 1/b because a < b
    const claimBig = right ? big : small, claimSmall = right ? small : big;
    const grand = (n) => FRAC[n][2] === 'f' ? 'plus grande' : 'plus grand';
    const ok = right ? 'Oui, ' + un(big) + ' est ' + grand(big) + '.' : 'Non, ' + un(big) + ' est ' + grand(big) + '.';
    return {
      kind: 'tartes', lv: 3, std: '3.NF.A.3d',
      intro: 'Il y a deux tartes de la même taille. Une est coupée ' + FRAC[a][3] + ', l’autre ' + FRAC[b][3] + '.',
      q: 'Lina pense ' + 'qu’' + un(claimBig) + ' est ' + grand(claimBig) + ' ' + qu(claimSmall) + '. A-t-elle raison ?',
      pic: { type: 'tarts2', a: a, b: b }, manip: 'Touche une part de chaque tarte pour les comparer.',
      opts: mix(rng, [
        { t: ok, ok: true },
        { t: right ? 'Non, ' + un(small) + ' est ' + grand(small) + '.' : 'Oui, ' + un(small) + ' est ' + grand(small) + '.', hint: b + ' est plus grand que ' + a + ', mais regarde les parts : plus on coupe la tarte en parts égales, plus chaque part est petite.' },
        { t: 'Les deux parts sont pareilles.', hint: 'Pose une part de chaque tarte côte à côte. Laquelle est la plus grande ?' }]),
      cons: 'Lina donne ' + un(big) + ' de tarte au chanteur et ' + un(small) + ' au petit spectateur.',
      explain: { q: 'Pourquoi ?', opts: mix(rng, [
        { t: 'Plus il y a de parts égales, plus chaque part est petite.', ok: true },
        { t: 'Le plus grand nombre fait la plus grande part.', hint: 'Regarde les deux tartes : la tarte coupée en ' + b + ' a des parts plus petites.' }]) },
      say: [(un(big).charAt(0).toUpperCase() + un(big).slice(1)) + ' est ' + grand(big) + ' ' + qu(small) + '.', 'Plus il y a de parts égales, plus chaque part est petite.'],
      words: ['un quart', 'un huitième', 'des parts égales'],
      en: 'Compare unit fractions of the same whole: 1/' + a + ' > 1/' + b + '. Lina is ' + (right ? 'right' : 'wrong') + '. The usual reasoning error: « ' + b + ' > ' + a + ' so 1/' + b + ' is bigger ». Let the child tap one part of each tart to compare.'
    };
  };

  MA.kinds = { etoiles: MA.etoiles, formes: MA.formes, chaises: MA.chaises, ruban: MA.ruban, parts: MA.parts, rangees: MA.rangees, tartes: MA.tartes };
  /* One problem. spec: 'kind' or 'kind:lv'. o: { numMax } */
  MA.make = function (spec, rng, o) {
    const [kind, lv] = String(spec).split(':');
    const p = MA.kinds[kind](rng, Object.assign({}, o || {}, lv != null ? { lv: +lv } : {}));
    p.spec = spec;
    p.opts.forEach((x, i) => { x.i = i; });
    if (p.explain) p.explain.opts.forEach((x, i) => { x.i = i; });
    return p;
  };
  /* The problems of a step for a math level: step.problems = { k: [...], g1: [...], g2: [...], g3: [...] } */
  MA.forLevel = (problems, lv) => problems[['k', 'g1', 'g2', 'g3'][lv]] || problems.all || [];
})(typeof window !== 'undefined' ? window : globalThis);
