/* RÉVISION (Rosetta Stone–style spaced review)
   - Immersion: French word or sentence ↔ picture, never a translation.
   - Minimal pairs: options differ in just the detail being practised (same garment in another colour, same landmark in another position…).
   - Spacing: items come back when their Leitner box is due (see js/engine/progress.js); misses come back first.
   - Small sets: at most 6 items per review, mixing new trouble spots with things that are almost mastered. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const FR = ARA.fr, L = ARA.lex, A = ARA.art, G = ARA.gen, PR = ARA.progress;
  const cap = FR.cap;
  const REVIEWABLE = ['c', 'n', 'pos', 'num', 'hab', 'meteo', 'acc'];
  const STARTERS = ['c:rouge', 'c:bleu', 'c:jaune', 'c:vert', 'n:chat', 'n:pull', 'n:pomme', 'pos:sous', 'num:1-5', 'n:chien'];

  function build(key, ctx) {
    const r = ctx.rng, b = ctx.b;
    const [kind, val] = key.split(':');
    if (kind === 'c') {
      const nouns = ['pull', 'robe', 'chapeau', 'ballon', 'crayon', 'tshirt', 'bonnet'].filter(t => !L.nouns[t].colors || L.nouns[t].colors.indexOf(val) >= 0);
      const t = r.pick(nouns);
      const pal = Object.keys(L.colors).filter(c => c !== val && (!L.nouns[t].colors || L.nouns[t].colors.indexOf(c) >= 0) && L.colors[c].tier <= Math.max(ctx.tier, L.colors[val].tier));
      const opts = r.shuffle([val].concat(r.sample(pal, b === 0 ? 2 : 3))).map(c => ({ t, c }));
      const target = { t, c: val };
      return { text: b === 0 ? FR.np(target, { det: 'un' }) : 'Montre-moi ' + FR.np(target, { det: 'le' }) + '.', opts, ans: opts.findIndex(o => o.c === val), keys: [key], say: cap(FR.np(target, { det: 'le' })) + '.' };
    }
    if (kind === 'n') {
      const nn = L.nouns[val]; if (!nn) return null;
      const pool = Object.keys(L.nouns).filter(k => L.nouns[k].cat === nn.cat && k !== val && !k.startsWith('_') && (L.nouns[k].tier || 0) <= Math.max(1, ctx.tier));
      const pickC = (t) => { const n2 = L.nouns[t]; return n2.colors ? n2.colors[0] : undefined; };
      const opts = r.shuffle([val].concat(r.sample(pool, b === 0 ? 2 : 3))).map(t => ({ t, c: pickC(t) }));
      return { text: cap(FR.np({ t: val }, { det: 'un' })), opts, ans: opts.findIndex(o => o.t === val), keys: [key], say: 'C’est ' + FR.np({ t: val }, { det: 'un' }) + '.' };
    }
    if (kind === 'pos') {
      const lmT = r.pick(['banc', 'table', 'boite', 'arbre'].filter(t => A.landmarks[t].pos[val]));
      if (!lmT) return null;
      const others = Object.keys(A.landmarks[lmT].pos).filter(p => p !== val);
      const animal = r.pick(['chat', 'chien', 'lapin']);
      const spec = { t: animal, c: L.nouns[animal].colors[0] };
      const lm = { id: 'L', t: lmT, c: L.nouns[lmT].colors ? L.nouns[lmT].colors[0] : undefined, x: 500 };
      const poss = r.shuffle([val].concat(r.sample(others, 2)));
      const opts = poss.map(p => ({ scene: { bg: 'parc', landmarks: [lm], objects: [{ id: 'o', spec, pos: p, land: 'L' }] } }));
      const text = cap(FR.np(spec, { det: 'le' })) + ' est ' + FR.pos(val, { t: lmT, c: lm.c }) + '.';
      return { text: b === 0 ? FR.pos(val, { t: lmT, c: lm.c }) : text, opts, ans: poss.indexOf(val), keys: [key], say: text };
    }
    if (kind === 'num') {
      const [lo, hi] = val.split('-').map(Number);
      const max = Math.min(hi, Math.max(ctx.numMax, 5));
      const n = r.int(lo, Math.max(lo, max));
      const t = r.pick(['pomme', 'carotte', 'fraise', 'crayon', 'balle']);
      const set = new Set([n]); let g = 0;
      while (set.size < 3 && g++ < 30) { const d = n + r.pick([-2, -1, 1, 2, 10, -10]); if (d >= 1 && d <= 100) set.add(d); }
      const nums = r.shuffle(Array.from(set));
      const nn = L.nouns[t];
      const c = nn.colors && nn.cat === 'obj' ? nn.colors[0] : undefined;
      return { text: b === 0 ? String(n) + ' — ' + FR.qty(n, t, c) : FR.qty(n, t, c), opts: nums.map(k => ({ t, c, n: k })), ans: nums.indexOf(n), keys: [key], say: 'Il y a ' + FR.qty(n, t, c) + '.' };
    }
    if (kind === 'hab') {
      const yes = Object.keys(L.nouns).filter(k => L.nouns[k].cat === 'ani' && L.nouns[k].hab.indexOf(val) >= 0 && L.nouns[k].tier <= Math.max(1, ctx.tier));
      const no = Object.keys(L.nouns).filter(k => L.nouns[k].cat === 'ani' && L.nouns[k].hab.indexOf(val) < 0 && L.nouns[k].tier <= Math.max(1, ctx.tier));
      if (!yes.length) return null;
      const t = r.pick(yes);
      const opts = r.shuffle([t].concat(r.sample(no, 2))).map(k => ({ t: k, c: L.nouns[k].colors ? L.nouns[k].colors[0] : undefined }));
      return { text: 'Qui habite ' + L.habitats[val].fr + ' ?', opts, ans: opts.findIndex(o => o.t === t), keys: [key], say: cap(FR.np({ t }, { det: 'le' })) + ' habite ' + L.habitats[val].fr + '.' };
    }
    if (kind === 'meteo') {
      // the right answer is what the weather lessons give for that weather (rain: umbrella, raincoat, boots; never the pants);
      // the two wrong ones are for the opposite weather and are not worn in this one at all
      const wear = (L.wear[val] || []).filter(k => L.nouns[k]), easy = wear.filter(k => L.nouns[k].tier <= Math.max(1, ctx.tier || 0));
      const fits = easy.length ? easy : wear;
      const opposite = { chaud: 'froid', froid: 'chaud', pluie: 'chaud', neige: 'chaud', soleil: 'neige', frais: 'chaud' }[val];
      const bad = (L.wear[opposite] || []).filter(k => L.nouns[k] && (L.nouns[k].weather || []).indexOf(val) < 0);
      if (!fits.length || bad.length < 2) return null;
      const t = r.pick(fits); const c = r.pick(['rouge', 'bleu', 'vert', 'jaune']);
      const opts = r.shuffle([t].concat(r.sample(bad, 2))).map(k => ({ t: k, c }));
      const verb = t === 'parapluie' ? 'Je prends ' : 'Je porte ';
      return { text: L.weather[val].fr + ' Qu’est-ce que tu prends ?', opts, ans: opts.findIndex(o => o.t === t), keys: [key], say: L.weather[val].fr + ' ' + verb + FR.np({ t, c }, { det: 'un' }) + '.' };
    }
    if (kind === 'acc') {
      const g = val[0], pl = val[1] === 'p';
      const nouns = ['robe', 'pull', 'jupe', 'chapeau', 'chemise', 'manteau', 'balle', 'ballon'].filter(t => L.nouns[t].g === g);
      const t = r.pick(nouns); const c = r.pick(['vert', 'noir', 'violet', 'bleu', 'gris', 'blanc']);
      const q = ARA.gen.agreeRound(r, t, c, pl ? 'many' : 'one');   // words, answer and picture from the same description
      return { text: q.text, textOpts: q.textOpts, right: q.right, pic: q.pic, keys: [key], clue: q.clue };
    }
    return null;
  }

  // Choose items for today's review (optionally limited to one area)
  ARA.review = {};
  ARA.review.pickKeys = function (s, area, max) {
    PR.ensure(s);
    const ok = (k) => REVIEWABLE.indexOf(k.split(':')[0]) >= 0 && (!area || PR.areaOf(k) === area);
    let keys = PR.due(s.items).filter(ok);
    if (keys.length < 4) {
      const weakest = Object.keys(s.items).filter(ok).filter(k => keys.indexOf(k) < 0).sort((a, b) => s.items[a].box - s.items[b].box);
      keys = keys.concat(weakest);
    }
    if (keys.length < 4) keys = keys.concat(STARTERS.filter(k => ok(k) && keys.indexOf(k) < 0));
    return keys.slice(0, max || 6);
  };
  G.pickReview = function (ctx) {
    const s = ARA.store.active();
    const keys = ARA.review.pickKeys(s, ctx.opt && ctx.opt.area, 6);
    const rounds = [];
    keys.forEach(k => { try { const rd = build(k, ctx); if (rd) { if (rd.textOpts) rd.ans = rd.textOpts.indexOf(rd.right); rounds.push(rd); } } catch (e) { console.warn('review', k, e); } });
    if (!rounds.length) rounds.push(build('c:rouge', ctx));
    return { rounds };
  };
  ARA.review.build = build;
  ARA.review.REVIEWABLE = REVIEWABLE;
})(typeof window !== 'undefined' ? window : globalThis);
