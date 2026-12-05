/* MATH IN EVERY UNIT: problem generators for the six places of the neighbourhood (used by ACT.math, like the show's
   problems in js/engine/math.js). One kind per place, four levels each (K, Grade 1, 2, 3; from the child's number
   range, or forced with 'kind:lv'):
     mesure     La boutique : compare two scarves (K) · measure a ribbon with cubes (1) · how much longer (2) · equal pieces (3)
     animaux    Le refuge   : dogs go inside (K) · how many bowls are missing (1) · walking in pairs, odd or even (2) · sharing kibble (3)
     monnaie    Le marché   : count out 1 ¢ coins (K) · bags of ten (1) · count coins (2) · the change (3)
     meteo      La place    : sunny days in the week (K) · the hour and half hour (1) · five minutes (2) · how long the walk takes (3)
     graphique  Le parc     : sort the leaves (K) · picture graph « de plus » (1) · bar graph « en tout » (2) · each picture = 2 (3)
     partage    La fête     : which plate has more (K) · halves and quarters (1) · a cake in rows and columns (2) · fraction eaten (3)
   Every wrong tile carries the hint for the mistake that leads to it; the right one changes the scene (cons). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const MA = ARA.math;

  const plf = (n, sg, plu) => n === 1 ? 'une ' + sg : n + ' ' + plu;
  const plm = (n, sg, plu) => n === 1 ? 'un ' + sg : n + ' ' + plu;
  const uniq = (opts) => { const seen = {}; return opts.filter(o => o && !seen[o.t] && (seen[o.t] = 1)); };
  const mix = (rng, opts) => rng.shuffle(uniq(opts));
  const lvOf = (o) => o.lv != null ? o.lv : MA.level(o.numMax || 10);
  // a level forced with 'kind:lv' needs at least that level's number range (a Grade 2 coin count cannot fit under 10)
  const atLeast = (o, lv) => Object.assign({}, o, { numMax: Math.max(o.numMax || 0, [10, 20, 50, 100][lv]) });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const c$ = (n) => n + '\u00a0¢';      // no line break between the number and ¢
  // a wrong number that is not the answer and not already used
  const other = (ans, cands, used) => { for (const c of cands) if (c !== ans && c > 0 && used.indexOf(c) < 0) { used.push(c); return c; } return null; };

  /* ======================= LA BOUTIQUE · mesure (K.MD.A.2 · 1.MD.A.2 · 2.MD.B.5 · 3.OA.A.3) ======================= */
  const FEM = { rouge: 'rouge', bleu: 'bleue', vert: 'verte', jaune: 'jaune', violet: 'violette', orange: 'orange' };
  MA.mesure = function (rng, o) {
    const lv = lvOf(o); o = atLeast(o, lv);
    if (lv === 0) {
      const [cL, cS] = rng.shuffle(['rouge', 'bleu', 'vert', 'jaune']).slice(0, 2);
      const L = rng.int(6, 9), S = rng.int(3, L - 2), off = L - S + 2;
      const eL = 'l’écharpe ' + FEM[cL], eS = 'l’écharpe ' + FEM[cS];
      return {
        kind: 'mesure', lv: 0, std: 'K.MD.A.2',
        intro: 'Madame Lila a deux écharpes : une ' + FEM[cL] + ' et une ' + FEM[cS] + '.', q: 'Quelle écharpe est la plus longue ?',
        pic: { type: 'bars', bars: [{ len: L, c: cL, off: 0 }, { len: S, c: cS, off: off }], max: L + 3, scarf: true, align: true },
        manip: 'Touche « Aligne » : les deux écharpes partent du même endroit.',
        opts: mix(rng, [{ t: cap(eL) + '.', ok: true },
          { t: cap(eS) + '.', hint: 'Le bout de ' + eS + ' va plus loin, mais elle commence plus loin aussi. Aligne les deux écharpes au même départ.' },
          { t: 'Elles sont pareilles.', hint: 'Aligne les deux écharpes au même départ. Est-ce qu’elles finissent au même endroit ?' }]),
        cons: 'Madame Lila met ' + eL + ' dans la vitrine : c’est la plus longue !',
        say: [cap(eL) + ' est la plus longue.'], words: ['la plus longue', 'aligner'],
        en: 'Compare two lengths (K.MD.A.2). The trap: the shorter scarf starts further right, so its end looks further. Tap « Aligne » to line up the starts, then compare the ends.'
      };
    }
    if (lv === 1) {
      const n = rng.int(5, Math.min(14, (o.numMax || 20) - 2)), c = rng.pick(['rouge', 'bleu', 'violet']);
      const used = [], h = 'Pose les cubes bout à bout, sans espace, du début à la fin du ruban. Puis compte-les.';
      return {
        kind: 'mesure', lv: 1, std: '1.MD.A.2',
        intro: 'Madame Lila mesure un ruban avec des cubes.', q: 'Le ruban mesure combien de cubes ?',
        pic: { type: 'bars', bars: [{ len: n, c: c, off: 0 }], max: n + 3, cubes: n }, manip: 'Touche le ruban : un cube se pose au bout.',
        opts: mix(rng, [{ t: String(n), ok: true }, { t: String(other(n, [n + 1], used)), hint: h }, { t: String(other(n, [n - 1], used)), hint: h },
          { t: String(other(n, [n + 3, n + 2], used)), hint: 'Le dernier cube ne doit pas dépasser. Arrête-toi au bout du ruban.' }]),
        cons: 'Le ruban mesure ' + n + ' cubes. Madame Lila fait un nœud sur un cadeau.',
        explain: { q: 'Comment as-tu mesuré ?', opts: mix(rng, [
          { t: 'J’ai posé les cubes bout à bout, sans espace.', ok: true },
          { t: 'J’ai compté les cubes du début à la fin.', ok: true },
          { t: 'J’ai laissé des espaces entre les cubes.', hint: 'Avec des espaces, la mesure est fausse. Les cubes doivent se toucher.' }]) },
        say: ['Le ruban mesure ' + n + ' cubes.'], words: ['mesurer', 'un cube', 'bout à bout'],
        en: 'Measure a length with same-size units laid end to end, no gaps or overlaps (1.MD.A.2). Ribbon = ' + n + ' cubes.'
      };
    }
    if (lv === 2) {
      const top = Math.min(95, (o.numMax || 100) - 2);
      const a = rng.int(28, Math.max(30, top)); let b = rng.int(11, a - 9); if ((a - b) % 10 === 0) b++;
      const d = a - b, up = Math.ceil(b / 10) * 10, used = [];
      const jumpH = 'Fais des bonds sur la règle : de ' + b + ' à ' + up + ', puis jusqu’à ' + a + '. Combien en tout ?';
      return {
        kind: 'mesure', lv: 2, std: '2.MD.B.5 · 2.NBT.B.5',
        intro: 'Madame Lila a un ruban rouge de ' + a + ' cm et un ruban bleu de ' + b + ' cm.', q: 'Le ruban rouge a combien de centimètres de plus que le bleu ?',
        pic: { type: 'bars', bars: [{ len: a, c: 'rouge', off: 0, lab: a + ' cm' }, { len: b, c: 'bleu', off: 0, lab: b + ' cm' }], max: Math.ceil(a / 10) * 10, ruler: true, diff: true },
        manip: 'Regarde le bout du ruban bleu sur la règle, puis le bout du ruban rouge.',
        opts: mix(rng, [{ t: d + ' cm', ok: true },
          { t: (a + b) + ' cm', hint: 'Tu as ajouté les deux rubans. On cherche ce qui dépasse : la différence entre ' + a + ' et ' + b + '.' },
          { t: other(d, [d + 10, d - 10], used) + ' cm', hint: jumpH }, { t: other(d, [d + 1, d - 1], used) + ' cm', hint: jumpH }]),
        cons: 'Madame Lila coupe ' + d + ' cm du ruban rouge. Maintenant, les deux rubans ont la même longueur !',
        explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
          { t: b + ' + ' + (up - b) + ' + ' + (a - up) + ' = ' + a, ok: true }, { t: a + ' − ' + b + ' = ' + d, ok: true },
          { t: a + ' + ' + b + ' = ' + (a + b), hint: 'Ça, c’est la longueur des deux rubans ensemble. On cherche ce qui dépasse.' }]) },
        say: ['Le ruban rouge a ' + d + ' cm de plus.', a + ' − ' + b + ' = ' + d + '.'], words: ['de plus', 'un centimètre', 'la différence'],
        en: 'How much longer: ' + a + ' cm vs ' + b + ' cm (' + d + ' cm), 2.MD.B.5. Accept jumps on the ruler (' + b + ' → ' + up + ' → ' + a + ') or subtraction. Slips: adding (' + (a + b) + '), regrouping errors (±10).'
      };
    }
    const n = rng.int(3, 6), L = rng.int(4, Math.min(9, Math.floor((o.numMax || 100) / n))), P = n * L, used = [P];
    return {
      kind: 'mesure', lv: 3, std: '3.OA.A.3 · 3.MD.A',
      intro: 'Madame Lila fait un nœud sur ' + n + ' cadeaux. Pour chaque nœud, il faut ' + L + ' cm de ruban.', q: 'Combien de centimètres de ruban faut-il en tout ?',
      pic: { type: 'segs', n: n, L: L }, manip: 'Touche un morceau du ruban pour le compter.',
      opts: mix(rng, [{ t: P + ' cm', ok: true },
        { t: (n + L) + ' cm', hint: 'Tu as ajouté ' + n + ' et ' + L + '. Il y a ' + n + ' morceaux de ' + L + ' cm : ' + n + ' fois ' + L + '.' },
        { t: other(P, [(n - 1) * L], used) + ' cm', hint: 'Compte les morceaux : il en faut ' + n + ', un pour chaque cadeau.' },
        { t: other(P, [(n + 1) * L], used) + ' cm', hint: 'Compte les morceaux : il en faut ' + n + ', un pour chaque cadeau.' }]),
      cons: 'Madame Lila coupe ' + n + ' morceaux de ' + L + ' cm. Chaque cadeau a son nœud !',
      explain: { q: 'Explique : comment le sais-tu ?', opts: mix(rng, [
        { t: n + ' × ' + L + ' = ' + P, ok: true }, { t: Array(n).fill(L).join(' + ') + ' = ' + P, ok: true },
        { t: n + ' + ' + L + ' = ' + (n + L), hint: 'On n’ajoute pas le nombre de cadeaux et la longueur. Chaque cadeau a ' + L + ' cm de ruban.' }]) },
      frame: 'Il faut ___ cm parce que ___.',
      say: ['Il faut ' + P + ' cm de ruban.', n + ' × ' + L + ' = ' + P + '.'], words: ['un morceau', 'en tout', 'fois'],
      en: n + ' equal pieces of ' + L + ' cm: total ' + P + ' cm (3.OA.A.3, equal groups of length). Slip: ' + n + ' + ' + L + '. Then the child explains orally.'
    };
  };

  /* ======================= LE REFUGE · animaux (K.OA.A.2 · 1.OA.A.1 · 2.OA.C.3 · 3.OA.A.2) ======================= */
  const ANI = { chien: ['chien', 'chiens'], chat: ['chat', 'chats'], lapin: ['lapin', 'lapins'] };
  MA.animaux = function (rng, o) {
    const lv = lvOf(o); o = atLeast(o, lv);
    if (lv === 0) {
      const t = rng.pick(['chien', 'chat', 'lapin']), [sg, pl] = ANI[t];
      const a = rng.int(4, Math.min(9, o.numMax || 9)), b = rng.int(1, a - 1), r = a - b, used = [];
      const go = b === 1 ? 'Puis, un ' + sg + ' rentre dans la maison.' : 'Puis, ' + b + ' ' + pl + ' rentrent dans la maison.';
      return {
        kind: 'animaux', lv: 0, std: 'K.OA.A.2',
        intro: 'Il y a ' + a + ' ' + pl + ' dans le jardin du refuge. ' + go, q: 'Combien de ' + pl + ' restent dans le jardin ?',
        pic: { type: 'yard', a: a, b: b, t: t }, manip: 'Touche un ' + sg + ' : il rentre dans la maison.',
        opts: mix(rng, [{ t: String(r), ok: true },
          { t: String(a + b), hint: 'Les ' + pl + ' rentrent : il en reste moins dans le jardin, pas plus.' },
          b !== r ? { t: String(b), hint: 'Ça, ce sont les ' + pl + ' qui rentrent. Combien restent dehors ?' } : null,
          { t: String(other(r, [a, r + 1], used.concat([b, a + b]))), hint: 'Fais rentrer les ' + pl + ' : touche-les. Puis compte ceux qui restent dans le jardin.' }]),
        cons: r === 1 ? 'Dans le jardin, un ' + sg + ' joue encore. Les autres dorment !' : 'Dans le jardin, ' + r + ' ' + pl + ' jouent encore. Les autres dorment !',
        say: ['Il reste ' + plm(r, sg, pl) + ' dans le jardin.'], words: ['rentrer', 'rester', 'le jardin'],
        en: a + ' ' + t + 's in the yard, ' + b + ' go inside: how many stay? (' + r + '), K.OA.A.2 take from. Let the child tap the animals inside, then count the rest.'
      };
    }
    if (lv === 1) {
      const c = rng.int(6, Math.min(12, o.numMax || 12)), k = rng.int(2, c - 2), m = c - k, used = [];
      return {
        kind: 'animaux', lv: 1, std: '1.OA.A.1 · 1.OA.D.8',
        intro: 'C’est l’heure du repas au refuge. Il y a ' + c + ' chats et ' + k + ' bols.', q: 'Combien de bols manque-t-il ?',
        pic: { type: 'match', top: c, bottom: k, lim: k, limMsg: 'Il n’y a plus de bols.' }, manip: 'Touche un chat : un bol se pose devant lui.',
        opts: mix(rng, [{ t: String(m), ok: true },
          { t: String(c + k), hint: 'Tu as ajouté les chats et les bols. Mets un bol devant chaque chat, puis compte les chats sans bol.' },
          k !== m ? { t: String(k), hint: 'Ça, ce sont les bols qu’on a déjà. Combien de chats n’ont pas de bol ?' } : null,
          { t: String(other(m, [c, m + 1], used.concat([k, c + k]))), hint: 'Tu as compté tous les chats. Compte seulement les chats sans bol.' }]),
        cons: 'Léo apporte ' + m + ' bols. Chaque chat mange dans son bol !',
        explain: { q: 'Comment as-tu trouvé ?', opts: mix(rng, [
          { t: c + ' − ' + k + ' = ' + m, ok: true }, { t: 'J’ai compté de ' + k + ' jusqu’à ' + c + '.', ok: true },
          { t: c + ' + ' + k + ' = ' + (c + k), hint: 'On ne met pas les chats et les bols ensemble. On cherche les chats sans bol.' }]) },
        say: ['Il manque ' + m + ' bols.', c + ' − ' + k + ' = ' + m + '.'], words: ['il manque', 'un bol', 'chaque'],
        en: c + ' cats, ' + k + ' bowls: how many bowls are missing? (' + m + '), 1.OA.A.1 compare. One bowl per cat, then count the cats with none.'
      };
    }
    if (lv === 2) {
      const n = rng.int(5, Math.min(20, o.numMax || 20)), even = n % 2 === 0, half = Math.floor(n / 2);
      return {
        kind: 'animaux', lv: 2, std: '2.OA.C.3',
        intro: 'Léo emmène ' + n + ' chiens en promenade. Les chiens marchent deux par deux.', q: 'Est-ce que chaque chien a un ami ?',
        pic: { type: 'pairs', n: n }, manip: 'Touche les chiens : ils se mettent deux par deux.',
        opts: mix(rng, even ? [{ t: 'Oui, ' + n + ' est un nombre pair.', ok: true },
          { t: 'Non, il reste un chien tout seul.', hint: 'Fais des paires : touche les chiens. Est-ce qu’il reste un chien tout seul ?' },
          { t: 'On ne peut pas savoir.', hint: 'On peut savoir : fais des paires, ou compte de 2 en 2.' }]
          : [{ t: 'Non, ' + n + ' est un nombre impair.', ok: true },
          { t: 'Oui, chaque chien a un ami.', hint: 'Fais des paires : touche les chiens. Regarde le dernier chien.' },
          { t: 'On ne peut pas savoir.', hint: 'On peut savoir : fais des paires, ou compte de 2 en 2.' }]),
        cons: even ? 'Les ' + n + ' chiens partent en promenade, deux par deux. Chaque chien a un ami !' : 'Il reste un chien tout seul. Léo marche avec lui : comme ça, personne n’est seul !',
        explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
          { t: 'J’ai fait des paires.', ok: true },
          even ? { t: half + ' + ' + half + ' = ' + n, ok: true } : { t: half + ' + ' + half + ' = ' + (n - 1) + ', et il en reste un.', ok: true },
          { t: n + ' est un grand nombre.', hint: 'Un grand nombre peut être pair ou impair. Fais des paires.' }]) },
        say: ['Le nombre ' + n + ' est ' + (even ? 'pair.' : 'impair.'), even ? half + ' + ' + half + ' = ' + n + '.' : 'Il reste un chien tout seul.'],
        words: ['deux par deux', 'un nombre pair', 'un nombre impair'],
        en: n + ' dogs walking in pairs: ' + (even ? 'even' : 'odd') + ' (2.OA.C.3). Pair them up, or write ' + n + ' as a sum of two equal addends' + (even ? ' (' + half + ' + ' + half + ').' : ' plus one.')
      };
    }
    const g = rng.int(3, 6), e = rng.int(3, Math.min(8, Math.floor((o.numMax || 100) / g))), T = g * e, used = [e];
    const dealH = 'On partage ' + T + ' croquettes entre ' + g + ' chiens : donne une croquette à chaque chien, puis encore une… jusqu’à la fin.';
    return {
      kind: 'animaux', lv: 3, std: '3.OA.A.2 · 3.OA.B.6',
      intro: 'Léo a ' + T + ' croquettes pour ' + g + ' chiens. Chaque chien reçoit la même quantité.', q: 'Combien de croquettes pour chaque chien ?',
      pic: { type: 'share', T: T, g: g }, manip: 'Touche le sac : chaque chien reçoit une croquette.',
      opts: mix(rng, [{ t: String(e), ok: true }, { t: String(T - g), hint: 'Tu as enlevé ' + g + '. ' + dealH },
        { t: String(other(e, [e + 1, e + 2], used)), hint: 'Vérifie : ' + g + ' chiens × ' + (e + 1) + ' croquettes, c’est plus que ' + T + '.' },
        { t: String(other(e, [e - 1, e - 2], used)), hint: 'Vérifie : ' + g + ' chiens × ' + (e - 1) + ' croquettes, ça ne fait pas ' + T + '. Il en reste dans le sac.' }]),
      cons: 'Léo pose ' + e + ' croquettes dans chaque bol. Les ' + g + ' chiens mangent ensemble !',
      explain: { q: 'Explique : comment le sais-tu ?', opts: mix(rng, [
        { t: g + ' × ' + e + ' = ' + T, ok: true }, { t: 'J’ai donné une croquette à chaque chien, ' + e + ' fois.', ok: true },
        { t: T + ' − ' + g + ' = ' + (T - g), hint: 'On ne cherche pas ce qui reste. On partage en ' + g + ' parts égales.' }]) },
      frame: 'Chaque chien reçoit ___ croquettes parce que ___.',
      say: ['Chaque chien reçoit ' + e + ' croquettes.', T + ' ÷ ' + g + ' = ' + e + '.'], words: ['partager', 'chaque', 'la même quantité'],
      en: T + ' kibbles shared among ' + g + ' dogs: ' + e + ' each (3.OA.A.2, division as equal sharing; ' + g + ' × ' + e + ' = ' + T + '). Slip: ' + T + ' − ' + g + '.'
    };
  };

  /* ======================= LE MARCHÉ · monnaie (K.CC.B.5 · 1.NBT.B.2 · 2.MD.C.8 · 3.OA.D.8) ======================= */
  const FRUIT = { pomme: ['pomme', 'pommes'], poire: ['poire', 'poires'], banane: ['banane', 'bananes'] };
  MA.monnaie = function (rng, o) {
    const lv = lvOf(o); o = atLeast(o, lv);
    if (lv === 0) {
      const f = rng.pick(['pomme', 'poire', 'banane']), p = rng.int(3, Math.min(9, o.numMax || 9)), used = [];
      const h = 'Touche les pièces une par une et compte : 1, 2, 3… Arrête-toi à ' + p + '.';
      return {
        kind: 'monnaie', lv: 0, std: 'K.CC.B.5',
        intro: 'Une ' + f + ' coûte ' + c$(p) + '. Tu as des pièces de 1\u00a0¢.', q: 'Combien de pièces donnes-tu à Monsieur Karim ?',
        pic: { type: 'coins1', p: p, f: f, purse: 10 }, manip: 'Touche une pièce : tu la donnes à Monsieur Karim.',
        opts: mix(rng, [{ t: String(p), ok: true }, { t: String(other(p, [p + 1], used)), hint: h }, { t: String(other(p, [p - 1], used)), hint: h },
          { t: '10', hint: 'Tu n’as pas besoin de toutes tes pièces. Il faut seulement ' + c$(p) + '.' }].filter(x => x.ok || x.t !== String(p))),
        cons: 'Tu donnes ' + p + ' pièces. Monsieur Karim te donne la ' + f + '. Merci !',
        say: ['Je donne ' + p + ' pièces.', 'La ' + f + ' coûte ' + c$(p) + '.'], words: ['une pièce', 'coûter', 'donner'],
        en: 'Count out ' + p + ' one-cent coins for a ' + f + ' (K.CC.B.5, count out a number of objects). Watch for one tap per coin and stopping at ' + p + '.'
      };
    }
    if (lv === 1) {
      const t = rng.int(1, Math.max(1, Math.min(9, Math.floor(((o.numMax || 20) - 1) / 10)))), u = rng.int(1, 9), N = 10 * t + u, used = [N];
      const bags = t === 1 ? 'un sac' : t + ' sacs', loose = plf(u, 'pomme', 'pommes');
      const rev = 10 * u + t;
      return {
        kind: 'monnaie', lv: 1, std: '1.NBT.B.2 · 1.NBT.C.4',
        intro: 'Monsieur Karim range les pommes dans des sacs de 10. Il a ' + bags + ' et ' + loose + '.', q: 'Combien de pommes a-t-il en tout ?',
        pic: { type: 'tens', t: t, u: u }, manip: 'Touche un sac pour compter : 10, 20…',
        opts: mix(rng, [{ t: String(N), ok: true },
          { t: String(t + u), hint: 'Un sac, ce n’est pas une pomme : chaque sac a 10 pommes. Compte de 10 en 10, puis ajoute les pommes seules.' },
          { t: String(other(N, [rev, N + 10], used)), hint: 'Regarde bien : ' + bags + ' de 10, c’est ' + (t === 1 ? 'une dizaine' : t + ' dizaines') + '. Et ' + loose + (u === 1 ? ' seule.' : ' seules.') },
          { t: String(other(N, [N - 1, N + 1], used)), hint: 'Compte encore : 10' + (t > 1 ? ', 20…' : '') + ' pour les sacs, puis une de plus pour chaque pomme seule.' }]),
        cons: 'Monsieur Karim écrit ' + N + ' sur l’étiquette : ' + N + ' pommes !',
        explain: { q: 'Comment as-tu trouvé ?', opts: mix(rng, [
          { t: (t === 1 ? '1 dizaine' : t + ' dizaines') + ' et ' + u + (u === 1 ? ' unité.' : ' unités.'), ok: true },
          { t: Array(t).fill(10).join(' + ') + ' + ' + u + ' = ' + N, ok: true },
          { t: t + ' + ' + u + ' = ' + (t + u), hint: 'Un sac vaut 10 pommes, pas 1.' }]) },
        say: ['Il a ' + N + ' pommes.', (t === 1 ? 'Une dizaine' : t + ' dizaines') + ' et ' + u + (u === 1 ? ' unité.' : ' unités.')], words: ['un sac de dix', 'une dizaine', 'une unité'],
        en: t + ' bags of ten and ' + u + ' loose apples = ' + N + ' (1.NBT.B.2, tens and ones). Slips: ' + (t + u) + ' (bags counted as ones), ' + rev + ' (digits reversed).'
      };
    }
    if (lv === 2) {
      let coins, T;
      do {
        coins = [].concat(Array(rng.int(0, 2)).fill(25), Array(rng.int(1, 3)).fill(10), Array(rng.int(0, 2)).fill(5), Array(rng.int(1, 4)).fill(1));
        T = coins.reduce((a, b) => a + b, 0);
      } while (T > Math.min(99, o.numMax || 99) || new Set(coins).size < 3 || T < 15);
      const n = coins.length, swap = coins.reduce((a, c) => a + (c === 10 ? 5 : c === 5 ? 10 : c), 0), used = [T, n];
      return {
        kind: 'monnaie', lv: 2, std: '2.MD.C.8',
        intro: 'Tu as ces pièces dans ta poche.', q: 'Combien d’argent as-tu ?',
        pic: { type: 'purse', coins: coins }, manip: 'Touche une pièce pour la compter. Commence par les plus grandes.',
        opts: mix(rng, [{ t: c$(T), ok: true },
          { t: c$(n), hint: 'Tu as compté les pièces. Mais chaque pièce a sa valeur : 25\u00a0¢, 10\u00a0¢, 5\u00a0¢ ou 1\u00a0¢.' },
          swap !== T ? { t: c$(swap), hint: 'Attention : la petite pièce vaut 10\u00a0¢, et la grosse pièce argentée vaut 5\u00a0¢.' } : null,
          { t: c$(other(T, [T + 10, T - 10, T + 5], used)), hint: 'Commence par les plus grandes pièces, puis compte de 10 en 10, de 5 en 5, puis de 1 en 1.' }]),
        cons: 'Tu as ' + c$(T) + '. Le panier de fraises coûte ' + c$(T) + ' : c’est juste assez !',
        explain: { q: 'Comment as-tu compté ?', opts: mix(rng, [
          { t: coins.slice().sort((a, b) => b - a).join(' + ') + ' = ' + T, ok: true },
          { t: 'J’ai commencé par les plus grandes pièces.', ok: true },
          { t: 'Il y a ' + n + ' pièces, alors ' + c$(n) + '.', hint: 'Le nombre de pièces n’est pas la somme d’argent. Regarde la valeur de chaque pièce.' }]) },
        say: ['J’ai ' + c$(T) + '.', coins.slice().sort((a, b) => b - a).join(' + ') + ' = ' + T + '.'], words: ['une pièce', 'la valeur', 'l’argent'],
        en: 'Count coins: ' + coins.slice().sort((a, b) => b - a).join(' + ') + ' = ' + T + ' ¢ (2.MD.C.8). Slips: counting coins (' + n + '), swapping the dime and the nickel (' + swap + ' ¢).'
      };
    }
    let k, c, pay;
    do { k = rng.int(2, 5); c = rng.pick([5, 10, 15, 20]); pay = k * c < 50 ? 50 : 100; } while (pay - k * c < 5 || pay > Math.max(50, o.numMax || 100));
    const P = k * c, R = pay - P, used = [R];
    return {
      kind: 'monnaie', lv: 3, std: '3.OA.D.8 · 3.OA.A.3',
      intro: 'Lina achète ' + k + ' pommes. Chaque pomme coûte ' + c$(c) + '. Elle donne ' + c$(pay) + ' à Monsieur Karim.', q: 'Combien d’argent Monsieur Karim lui rend-il ?',
      pic: { type: 'change', k: k, c: c, pay: pay }, manip: 'Touche une pomme pour ajouter son prix.',
      opts: mix(rng, [{ t: c$(R), ok: true },
        { t: c$(P), hint: 'Ça, c’est le prix des ' + k + ' pommes. Monsieur Karim rend ce qui reste de ' + c$(pay) + '.' },
        { t: c$(other(R, [pay - c], used)), hint: 'Lina achète ' + k + ' pommes, pas une seule. Calcule d’abord le prix des ' + k + ' pommes.' },
        { t: c$(other(R, [pay + P, R + 10], used)), hint: 'On rend la monnaie : c’est moins que ' + c$(pay) + '.' }]),
      cons: 'Monsieur Karim rend ' + c$(R) + ' à Lina. Elle met les ' + k + ' pommes dans son panier.',
      explain: { q: 'Explique : comment le sais-tu ?', opts: mix(rng, [
        { t: k + ' × ' + c + ' = ' + P + ', puis ' + pay + ' − ' + P + ' = ' + R + '.', ok: true },
        { t: 'Les pommes coûtent ' + c$(P) + '. Je compte de ' + P + ' jusqu’à ' + pay + '.', ok: true },
        { t: pay + ' − ' + c + ' = ' + (pay - c) + '.', hint: 'Il faut d’abord le prix de toutes les pommes : ' + k + ' × ' + c + '.' }]) },
      frame: 'Monsieur Karim rend ___ parce que ___.',
      say: ['Il rend ' + c$(R) + '.', k + ' × ' + c + ' = ' + P + ', puis ' + pay + ' − ' + P + ' = ' + R + '.'], words: ['rendre la monnaie', 'le prix', 'chaque'],
      en: 'Two steps (3.OA.D.8): ' + k + ' apples × ' + c + ' ¢ = ' + P + ' ¢, paid ' + pay + ' ¢, change ' + R + ' ¢. Slips: answering the cost (' + P + '), using one apple (' + (pay - c) + ').'
    };
  };

  /* ======================= LA PLACE · meteo (K.CC.B.5 · 1.MD.B.3 · 2.MD.C.7 · 3.MD.A.1) ======================= */
  const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
  const hm = (h, m) => h + ' h' + (m ? ' ' + (m < 10 ? '0' + m : m) : '');
  const hNorm = (h) => ((h - 1) % 12 + 12) % 12 + 1;
  MA.meteo = function (rng, o) {
    const lv = lvOf(o); o = atLeast(o, lv);
    if (lv === 0) {
      let days, s;
      do { days = DAYS.map(() => rng.pick(['soleil', 'pluie'])); s = days.filter(d => d === 'soleil').length; } while (s < 1 || s > 4);
      const r = 5 - s, used = [s];
      return {
        kind: 'meteo', lv: 0, std: 'K.CC.B.5 · K.MD.B.3',
        intro: 'Sami dessine le temps de la semaine : du soleil ou de la pluie.', q: 'Combien de jours de soleil ?',
        pic: { type: 'week', days: days }, manip: 'Touche chaque soleil pour le compter.',
        opts: mix(rng, [{ t: String(s), ok: true },
          { t: '5', hint: 'Tu as compté tous les jours. Compte seulement les jours avec un soleil.' },
          r !== s ? { t: String(r), hint: 'Ça, ce sont les jours de pluie. Compte les soleils.' } : null,
          { t: String(other(s, [s + 1, s - 1, s + 2], used.concat([5, r]))), hint: 'Touche chaque soleil une seule fois, en comptant.' }]),
        cons: s === 1 ? 'Il y a un jour de soleil. Ce jour-là, Sami va au parc !' : 'Il y a ' + s + ' jours de soleil. Ces jours-là, Sami va au parc !',
        say: ['Il y a ' + plm(s, 'jour', 'jours') + ' de soleil.'], words: ['un jour', 'la semaine', 'le soleil'],
        en: 'Count the sunny days in a 5-day weather chart (' + s + '), K.CC.B.5 / K.MD.B.3 classify and count. Point and count each sun once.'
      };
    }
    if (lv === 1 || lv === 2) {
      const h = rng.int(1, 11), m = lv === 1 ? rng.pick([0, 30]) : rng.pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]), used = [hm(h, m)];
      const opts = [{ t: hm(h, m), ok: true }];
      const add = (t, hint) => { if (used.indexOf(t) < 0) { used.push(t); opts.push({ t: t, hint: hint }); } };
      const readBig = 'La petite aiguille montre l’heure. La grande aiguille montre les minutes.';
      if (lv === 1) {
        if (m === 30) {
          add(hm(hNorm(h + 1), 30), 'La petite aiguille est entre le ' + h + ' et le ' + hNorm(h + 1) + ' : il est encore ' + h + ' h.');
          add(hm(h, 0), 'La grande aiguille est sur le 6 : c’est la demie. ' + h + ' h 30.');
          add(hm(6, (h * 5) % 60), readBig);
        } else {
          add(hm(h, 30), 'La grande aiguille est sur le 12 : c’est l’heure pile.');
          add(hm(12, (h * 5) % 60), readBig);
          add(hm(hNorm(h + 1), 0), 'Regarde bien la petite aiguille : elle est sur le ' + h + '.');
        }
      } else {
        const k = m / 5;
        add(hm(h, k), 'La grande aiguille est sur le ' + k + '. Compte de 5 en 5 jusqu’au ' + k + ' : 5, 10, 15…');
        if (m >= 30) add(hm(hNorm(h + 1), m), 'La petite aiguille n’a pas encore atteint le ' + hNorm(h + 1) + ' : il est encore ' + h + ' h.');
        add(hm(h, m === 55 ? 50 : m + 5), 'Compte encore de 5 en 5 : 5, 10, 15… jusqu’à la grande aiguille.');
        add(hm(hNorm(k), h * 5 % 60), readBig);
      }
      const said = (h, m) => h + (h === 1 ? ' heure' : ' heures') + (m === 30 ? ' et demie' : m === 15 ? ' et quart' : m ? ' ' + m : '');
      return {
        kind: 'meteo', lv: lv, std: lv === 1 ? '1.MD.B.3' : '2.MD.C.7',
        intro: 'Il fait beau ! Sami regarde l’horloge avant de partir au parc.', q: 'Quelle heure est-il ?',
        pic: { type: 'clock', h: h, m: m }, manip: 'La petite aiguille montre l’heure. La grande aiguille montre les minutes.',
        opts: mix(rng, opts.slice(0, 4)),
        cons: 'Il est ' + said(h, m) + '. Sami met sa casquette et part au parc !',
        explain: { q: 'Comment le sais-tu ?', opts: mix(rng, lv === 1 ? [
          { t: 'La petite aiguille montre ' + h + ', la grande montre ' + (m ? 'la demie.' : 'le 12.'), ok: true },
          { t: 'La grande aiguille montre l’heure.', hint: 'Non : la petite aiguille montre l’heure. La grande montre les minutes.' }] : [
          { t: 'J’ai compté de 5 en 5 jusqu’à la grande aiguille.', ok: true },
          { t: 'La grande aiguille est sur le ' + (m / 5) + ', alors ' + (m / 5) + (m === 5 ? ' minute.' : ' minutes.'), hint: 'Chaque nombre vaut 5 minutes : compte de 5 en 5.' }]) },
        say: ['Il est ' + said(h, m) + '.'], words: ['l’horloge', 'la petite aiguille', 'la grande aiguille'],
        en: 'Read the clock: ' + hm(h, m) + ' (' + (lv === 1 ? '1.MD.B.3, hours and half hours' : '2.MD.C.7, to the nearest five minutes') + '). Slips: reading the hands the other way round' + (lv === 2 ? ', reading the minute number as minutes (' + hm(h, m / 5) + ')' : '') + '.'
      };
    }
    const h = rng.int(1, 10), m = rng.pick([5, 10, 15, 20, 25, 30, 35, 40]), d = rng.pick([15, 20, 25, 30, 35, 40, 45]);
    const tot = m + d, eh = tot >= 60 ? h + 1 : h, em = tot % 60, used = [hm(eh, em)];
    const opts = [{ t: hm(eh, em), ok: true }];
    const add = (t, hint) => { if (used.indexOf(t) < 0 && opts.length < 4) { used.push(t); opts.push({ t: t, hint: hint }); } };
    add(hm(eh + 1, em), 'Sami marche ' + d + ' minutes, pas une heure de plus. Fais des bonds de minutes sur l’horloge.');
    if (tot >= 60) add(h + ' h ' + tot, tot === 60 ? '60 minutes, c’est une heure : on passe à l’heure suivante.' : 'Il n’y a pas ' + tot + ' minutes dans une heure ! Après 60 minutes, on passe à l’heure suivante.');
    add(hm(eh, (em + 10) % 60), 'Fais des bonds : de ' + hm(h, m) + ', ajoute ' + d + ' minutes, 5 ou 10 à la fois.');
    add(hm(h, (m + d - 10 + 60) % 60), 'Fais des bonds : de ' + hm(h, m) + ', ajoute ' + d + ' minutes, 5 ou 10 à la fois.');
    add(hm(h + 1, m), 'Sami marche ' + d + ' minutes, pas une heure.');
    return {
      kind: 'meteo', lv: 3, std: '3.MD.A.1',
      intro: 'Sami part de la maison à ' + hm(h, m) + '. Il marche ' + d + ' minutes jusqu’au parc.', q: 'À quelle heure arrive-t-il ?',
      pic: { type: 'clock', h: h, m: m, walk: d }, manip: 'Touche les bonds : la grande aiguille avance de 5 ou de 10 minutes.',
      opts: mix(rng, opts),
      cons: 'Sami arrive au parc à ' + hm(eh, em) + '. Monsieur Paul l’attend devant la fontaine !',
      explain: { q: 'Explique : comment le sais-tu ?', opts: mix(rng, [
        tot >= 60 ? { t: hm(h, m) + ' + ' + (60 - m) + ' min = ' + (h + 1) + ' h' + (tot > 60 ? ', puis + ' + (tot - 60) + ' min.' : '.'), ok: true } : { t: m + ' + ' + d + ' = ' + tot + ', alors ' + hm(h, tot) + '.', ok: true },
        { t: 'J’ai fait des bonds de 5 et de 10 minutes.', ok: true },
        { t: 'J’ai ajouté une heure.', hint: 'Sami marche ' + d + ' minutes : moins d’une heure.' }]) },
      frame: 'Il arrive à ___ parce que ___.',
      say: ['Il arrive à ' + hm(eh, em) + '.'], words: ['une minute', 'arriver', 'jusqu’au'],
      en: 'Elapsed time (3.MD.A.1): ' + hm(h, m) + ' + ' + d + ' min = ' + hm(eh, em) + '. Use the jump buttons on the clock or an open number line' + (tot >= 60 ? '; the key step is crossing the hour at ' + (h + 1) + ' h.' : '.')
    };
  };

  /* ======================= LE PARC · graphique (K.MD.B.3 · 1.MD.C.4 · 2.MD.D.10 · 3.MD.B.3) ======================= */
  const BIRDS = { oiseau: ['oiseau', 'oiseaux', 'd’oiseaux'], ecureuil: ['écureuil', 'écureuils', 'd’écureuils'], canard: ['canard', 'canards', 'de canards'], lapin: ['lapin', 'lapins', 'de lapins'] };
  MA.graphique = function (rng, o) {
    const lv = lvOf(o); o = atLeast(o, lv);
    if (lv === 0) {
      const r = rng.int(2, 6), y = rng.int(2, 6), used = [r];
      return {
        kind: 'graphique', lv: 0, std: 'K.MD.B.3',
        intro: 'Monsieur Paul ramasse des feuilles rouges et des feuilles jaunes.', q: 'Combien de feuilles rouges ?',
        pic: { type: 'leaves', r: r, y: y }, manip: 'Touche une feuille : elle va dans le panier de sa couleur.',
        opts: mix(rng, [{ t: String(r), ok: true },
          { t: String(r + y), hint: 'Tu as compté toutes les feuilles. Mets les feuilles rouges dans le panier rouge, puis compte-les.' },
          y !== r ? { t: String(y), hint: 'Ça, ce sont les feuilles jaunes. Compte les feuilles rouges.' } : null,
          { t: String(other(r, [r + 1, r - 1], used.concat([y, r + y]))), hint: 'Touche chaque feuille rouge une seule fois.' }]),
        cons: 'Monsieur Paul met les ' + r + ' feuilles rouges dans le panier rouge. Bravo !',
        say: ['Il y a ' + r + ' feuilles rouges.'], words: ['une feuille', 'trier', 'un panier'],
        en: 'Sort the leaves by colour, then count the red ones (' + r + '), K.MD.B.3.'
      };
    }
    const cats = rng.shuffle(Object.keys(BIRDS)).slice(0, lv === 2 ? 4 : 3);
    const k = lv === 3 ? rng.pick([2, 5]) : 1, lim = lv === 1 ? Math.min(8, o.numMax || 8) : lv === 2 ? 12 : (k === 2 ? 16 : 40);
    let counts;
    do { counts = cats.map(() => k * rng.int(1, Math.floor(lim / k))); } while (new Set(counts).size < cats.length);
    const order = counts.map((c, i) => i).sort((a, b) => counts[b] - counts[a]);
    const iA = order[0], iB = order[order.length - 1], A = counts[iA], B = counts[iB], dif = A - B;
    const nA = BIRDS[cats[iA]], nB = BIRDS[cats[iB]];
    const pic = { type: lv === 2 ? 'bgraph' : 'pgraph', cats: cats, counts: counts, k: k };
    if (lv === 1 || lv === 3) {
      const used = [dif];
      const opts = [{ t: String(dif), ok: true },
        { t: String(A + B), hint: 'Tu as fait une addition. Pour « de plus », compare les deux lignes : combien ' + nA[2] + ' n’ont rien en face ?' },
        { t: String(other(dif, [A], used)), hint: 'Ça, c’est le nombre ' + nA[2] + '. On cherche combien de plus que les ' + nB[1] + '.' }];
      if (lv === 3) opts.push({ t: String(other(dif, [dif / k, dif / k + 1], used)), hint: 'Chaque dessin vaut ' + k + ' animaux, pas 1. Compte de ' + k + ' en ' + k + '.' });
      else opts.push({ t: String(other(dif, [dif + 1, dif - 1], used)), hint: 'Mets les deux lignes l’une sous l’autre et compte ce qui dépasse.' });
      return {
        kind: 'graphique', lv: lv, std: lv === 1 ? '1.MD.C.4' : '3.MD.B.3',
        intro: 'Monsieur Paul compte les animaux du parc.' + (lv === 3 ? ' Dans son tableau, chaque dessin vaut ' + k + ' animaux.' : ''),
        q: 'Combien ' + nA[2] + ' de plus que ' + nB[2] + ' ?',
        pic: pic, manip: 'Touche une ligne pour la compter.',
        opts: mix(rng, opts),
        cons: 'Monsieur Paul écrit dans son cahier : « ' + dif + ' ' + (dif === 1 ? nA[0] : nA[1]) + ' de plus ! »',
        explain: { q: 'Comment as-tu trouvé ?', opts: mix(rng, lv === 3 ? [
          { t: A + ' − ' + B + ' = ' + dif, ok: true }, { t: 'J’ai compté de ' + k + ' en ' + k + ' les dessins en plus.', ok: true },
          { t: 'J’ai compté les dessins en plus.', hint: 'Chaque dessin vaut ' + k + '. Compte de ' + k + ' en ' + k + '.' }] : [
          { t: A + ' − ' + B + ' = ' + dif, ok: true }, { t: 'J’ai compté les ' + nA[1] + ' en plus.', ok: true },
          { t: A + ' + ' + B + ' = ' + (A + B), hint: 'On ne met pas ensemble. On compare : combien de plus ?' }]) },
        say: ['Il y a ' + plm(dif, nA[0], nA[1]) + ' de plus que ' + nB[2].replace(/^de |^d’/, '').replace(/^/, 'de ').replace(/^de ([aeéiou])/, 'd’$1') + '.'], words: ['de plus que', 'un tableau', lv === 3 ? 'chaque dessin vaut' : 'compter'],
        en: (lv === 3 ? 'Scaled picture graph, each picture = ' + k + ' (3.MD.B.3). ' : 'Picture graph (1.MD.C.4). ') + 'How many more ' + cats[iA] + ' than ' + cats[iB] + ': ' + A + ' − ' + B + ' = ' + dif + '. Slips: adding (' + (A + B) + ')' + (lv === 3 ? ', counting pictures as 1 (' + dif / k + ').' : '.')
      };
    }
    // Gr 2: bar graph, « en tout » for two categories
    const [i1, i2] = rng.shuffle([0, 1, 2, 3]).slice(0, 2), a = counts[i1], b = counts[i2], s = a + b, used = [s];
    const n1 = BIRDS[cats[i1]], n2 = BIRDS[cats[i2]];
    return {
      kind: 'graphique', lv: 2, std: '2.MD.D.10 · 2.OA.A.1',
      intro: 'Monsieur Paul fait un diagramme des animaux du parc.', q: 'Combien ' + n1[2] + ' et ' + n2[2] + ' en tout ?',
      pic: pic, manip: 'Suis le haut d’une barre jusqu’aux nombres.',
      opts: mix(rng, [{ t: String(s), ok: true },
        { t: String(other(s, [Math.abs(a - b)], used) || s + 2), hint: '« En tout », c’est ensemble : on ajoute les deux barres.' },
        { t: String(other(s, [s + 1, s - 1], used)), hint: 'Suis le haut de chaque barre jusqu’aux nombres, sans sauter de ligne.' },
        { t: String(other(s, [s + 10, s - 10, s + 2], used)), hint: 'Vérifie ton calcul : ' + a + ' + ' + b + '.' }]),
      cons: 'Monsieur Paul écrit ' + s + ' dans son cahier. Il prépare des graines pour tout le monde !',
      explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
        { t: a + ' + ' + b + ' = ' + s, ok: true }, { t: 'J’ai lu les deux barres, puis j’ai fait l’addition.', ok: true },
        { t: Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + Math.abs(a - b), hint: '« En tout », on ajoute.' }]) },
      say: ['En tout, il y a ' + s + ' animaux.', a + ' + ' + b + ' = ' + s + '.'], words: ['un diagramme', 'une barre', 'en tout'],
      en: 'Bar graph (2.MD.D.10): ' + cats[i1] + ' ' + a + ' + ' + cats[i2] + ' ' + b + ' = ' + s + '. Read each bar to the scale, then add.'
    };
  };

  /* ======================= LA FÊTE · partage (K.CC.C.6 · 1.G.A.3 · 2.G.A.2 · 3.NF.A.1) ======================= */
  MA.partage = function (rng, o) {
    const lv = lvOf(o); o = atLeast(o, lv);
    if (lv === 0) {
      const few = rng.int(3, 5), many = few + rng.int(1, 3), inesMore = rng.int(0, 1) === 1;
      const a = inesMore ? many : few, b = inesMore ? few : many;      // a = Inès, b = Sami; the fewer cookies are spread wide
      const more = inesMore ? 'l’assiette d’Inès' : 'l’assiette de Sami', less = inesMore ? 'l’assiette de Sami' : 'l’assiette d’Inès', lessWho = inesMore ? 'Sami' : 'Inès';
      return {
        kind: 'partage', lv: 0, std: 'K.CC.C.6',
        intro: 'Mamie Jo donne des biscuits à Inès et à Sami.', q: 'Quelle assiette a plus de biscuits ?',
        pic: { type: 'plates', a: a, b: b, align: true }, manip: 'Touche « Aligne » : les biscuits se mettent en face, deux par deux.',
        opts: mix(rng, [{ t: cap(more) + '.', ok: true },
          { t: cap(less) + '.', hint: (lessWho === 'Inès' ? 'Les biscuits d’Inès' : 'Les biscuits de Sami') + ' sont écartés : ils prennent plus de place, mais il y en a moins. Fais des paires.' },
          { t: 'C’est pareil.', hint: 'Mets les biscuits en face, deux par deux. Est-ce qu’il en reste ?' }]),
        cons: 'Mamie Jo donne ' + (many - few === 1 ? 'un biscuit' : (many - few) + ' biscuits') + ' à ' + lessWho + '. Maintenant, c’est pareil !',
        say: [cap(more) + ' a plus de biscuits.'], words: ['plus de', 'une assiette', 'pareil'],
        en: 'Which plate has more? (' + Math.max(a, b) + ' vs ' + Math.min(a, b) + ', K.CC.C.6). The plate with fewer cookies is spread out, so it looks like more. Match them one to one, then see what is left.'
      };
    }
    if (lv === 1) {
      const n = rng.pick([2, 4]);
      const ok = n === 2 ? 'une moitié' : 'un quart';
      return {
        kind: 'partage', lv: 1, std: '1.G.A.3',
        intro: 'Mamie Jo coupe le gâteau en ' + n + ' parts égales.', q: 'Comment s’appelle une part ?',
        pic: { type: 'cake', n: n }, manip: 'Touche une part pour la sortir du gâteau.',
        opts: mix(rng, [{ t: cap(ok) + '.', ok: true },
          n === 2 ? { t: 'Un quart.', hint: 'Un quart, c’est une part quand on coupe en 4 parts égales. Ici, il y a 2 parts.' } : { t: 'Une moitié.', hint: 'Une moitié, c’est une part quand on coupe en 2 parts égales. Ici, il y a 4 parts.' },
          { t: n === 2 ? 'Deux gâteaux.' : 'Quatre gâteaux.', hint: 'C’est toujours un seul gâteau, coupé en ' + n + ' parts.' }]),
        cons: 'Mamie Jo donne ' + ok + ' du gâteau à chaque ami. Ce sont ' + n + ' parts égales !',
        explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
          { t: 'Il y a ' + n + ' parts égales.', ok: true },
          { t: 'La part est petite.', hint: 'Le nom vient du nombre de parts égales, pas de la taille.' }]) },
        say: ['Une part, c’est ' + ok + '.', 'Il y a ' + n + ' parts égales.'], words: [ok, 'des parts égales', 'couper'],
        en: 'Name the equal share: ' + (n === 2 ? 'a half (une moitié)' : 'a fourth / quarter (un quart)') + ', 1.G.A.3.'
      };
    }
    if (lv === 2) {
      const r = rng.int(2, 4), c = rng.int(2, 5), N = r * c, used = [N];
      return {
        kind: 'partage', lv: 2, std: '2.G.A.2 · 2.OA.C.4',
        intro: 'Mamie Jo coupe le grand gâteau en ' + r + ' rangées et ' + c + ' colonnes.', q: 'Combien de morceaux y a-t-il ?',
        pic: { type: 'grid', r: r, c: c }, manip: 'Touche une rangée pour l’entourer.',
        opts: mix(rng, [{ t: String(N), ok: true },
          r + c !== N ? { t: String(r + c), hint: 'Tu as ajouté les rangées et les colonnes. Une rangée a ' + c + ' morceaux. Compte : ' + Array(r).fill(c).join(' + ') + '.' } : null,
          { t: String(other(N, [N - c, N + c], used.concat([r + c]))), hint: 'Compte toutes les rangées : il y en a ' + r + '.' },
          { t: String(other(N, [N + 1, N - 1], used.concat([r + c]))), hint: 'Entoure chaque rangée et compte ses morceaux, puis ajoute.' }]),
        cons: 'Il y a ' + N + ' morceaux. Tous les voisins ont un morceau de gâteau !',
        explain: { q: 'Comment le sais-tu ?', opts: mix(rng, [
          { t: Array(r).fill(c).join(' + ') + ' = ' + N, ok: true }, { t: r + ' rangées de ' + c + ' morceaux.', ok: true },
          { t: r + ' + ' + c + ' = ' + (r + c), hint: 'Les rangées et les colonnes ne sont pas des morceaux. Compte les morceaux de chaque rangée.' }]) },
        say: ['Il y a ' + N + ' morceaux.', Array(r).fill(c).join(' + ') + ' = ' + N + '.'], words: ['une rangée', 'une colonne', 'un morceau'],
        en: 'Rectangle partitioned into ' + r + ' rows and ' + c + ' columns = ' + N + ' pieces (2.G.A.2, repeated addition 2.OA.C.4). Slip: ' + r + ' + ' + c + '.'
      };
    }
    const b = rng.pick([4, 6, 8]), a = rng.pick(Array.from({ length: b - 1 }, (_, i) => i + 1).filter(x => x * 2 !== b));
    const used = [a + '/' + b];
    const opt = (t, hint) => { if (used.indexOf(t) < 0) { used.push(t); return { t: t, hint: hint }; } return null; };
    return {
      kind: 'partage', lv: 3, std: '3.NF.A.1',
      intro: 'Mamie Jo coupe une tarte en ' + b + ' parts égales. Les amis mangent ' + (a === 1 ? 'une part.' : a + ' parts.'), q: 'Quelle fraction de la tarte est mangée ?',
      pic: { type: 'eaten', b: b, a: a }, manip: 'Compte les parts mangées, puis toutes les parts.',
      opts: mix(rng, [{ t: a + '/' + b, ok: true },
        opt(a + '/' + (b - a), 'En bas, on écrit le nombre de parts en tout : ' + b + '. Pas les parts qui restent.'),
        opt((b - a) + '/' + b, 'Ça, c’est la partie qui reste. On cherche la partie mangée.'),
        opt(b + '/' + a, 'Le nombre de parts mangées va en haut. Le nombre de parts en tout va en bas.')]),
      cons: 'Il reste ' + (b - a) + '/' + b + ' de la tarte. Mamie Jo la garde pour le goûter !',
      explain: { q: 'Explique : comment le sais-tu ?', opts: mix(rng, [
        { t: a + (a === 1 ? ' part mangée' : ' parts mangées') + ' sur ' + b + ' parts égales.', ok: true },
        { t: a + (a === 1 ? ' part mangée' : ' parts mangées') + ' et ' + (b - a) + (b - a === 1 ? ' qui reste.' : ' qui restent.'), hint: 'En bas, il faut toutes les parts : ' + b + '.' }]) },
      frame: 'On a mangé ___ de la tarte parce que ___.',
      say: ['On a mangé ' + a + '/' + b + ' de la tarte.', 'Ce sont ' + a + (a === 1 ? ' part' : ' parts') + ' sur ' + b + '.'], words: ['une fraction', 'des parts égales', 'manger'],
      en: 'Fraction of a whole (3.NF.A.1): ' + a + ' of ' + b + ' equal parts eaten = ' + a + '/' + b + '. Slips: ' + a + '/' + (b - a) + ' (eaten over left), ' + (b - a) + '/' + b + ' (the part left).'
    };
  };

  Object.assign(MA.kinds, { mesure: MA.mesure, animaux: MA.animaux, monnaie: MA.monnaie, meteo: MA.meteo, graphique: MA.graphique, partage: MA.partage });
  MA.unitKinds = ['mesure', 'animaux', 'monnaie', 'meteo', 'graphique', 'partage'];
})(typeof window !== 'undefined' ? window : globalThis);
