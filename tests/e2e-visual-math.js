// What a child SEES must add up: every quantity picture is drawn in Chromium and its visible objects are counted.
//  A. counting pictures (packs of ten + singles) for n = 1…100 and every countable noun
//  B. bar-graph scenes: objects of each kind visible and not hidden behind each other, per generated round
//  C. shopping baskets / “who has more?” baskets: each group fully visible, groups don't overlap
// An object counts as visible when at least 60% of it is inside the picture and it is not mostly covered by another.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-visual-math.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL);
  await p.evaluate(() => {
    // tag every drawn object so it can be measured
    const A = ARA.art, place = A.place;
    A.place = function (spec) { return `<g class="__it" data-t="${(ARA.art.parse(spec) || {}).t}">` + place.apply(this, arguments) + '</g>'; };
    window.__measure = function (svgEl) {
      const box = svgEl.getBoundingClientRect();
      const its = Array.from(svgEl.querySelectorAll('.__it')).filter(g => !g.parentElement.closest('.__it')).map(g => ({ t: g.dataset.t, r: g.getBoundingClientRect() }));
      const area = (r) => Math.max(0, r.width) * Math.max(0, r.height);
      const inter = (a, c) => { const w = Math.min(a.right, c.right) - Math.max(a.left, c.left), h = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top); return w > 0 && h > 0 ? w * h : 0; };
      return its.map((it, i) => {
        const a = area(it.r) || 1;
        const inside = inter(it.r, box) / a;
        // covered by objects drawn after it (later = on top)
        let covered = 0; its.forEach((o, j) => { if (j > i) covered = Math.max(covered, inter(it.r, o.r) / a); });
        return { t: it.t, visible: inside >= 0.6 && covered < 0.5, inside, covered };
      });
    };
  });

  console.log('A. Counting pictures 1–100 (packs of ten + singles)');
  const A = await p.evaluate(() => {
    // every noun that a lesson asks children to count (pack / graph / count steps) + the generators' defaults
    const used = new Set(['pomme', 'banane', 'carotte', 'fraise', 'tomate', 'poire', 'citron', 'orangeF', 'oeuf', 'baguette', 'biscuit', 'crayon', 'ballon', 'balle', 'fleur']);
    ARA.curriculum.lessons.forEach(l => l.steps.concat(l.extensions).forEach(st => { if ((st.type === 'pack' || st.type === 'graph') && st.opt && st.opt.items) st.opt.items.forEach(t => used.add(t)); if (st.lists) Object.values(st.lists).flat(2).forEach(x => { if (typeof x === 'string') used.add(ARA.art.parse(x).t); }); }));
    const nouns = Array.from(used).filter(t => ARA.lex.nouns[t]);
    window.__countNouns = nouns;
    const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;width:300px'; document.body.appendChild(host);
    const bad = []; let n = 0;
    nouns.forEach(t => { for (let k = 2; k <= 100; k++) {
      host.innerHTML = ARA.art.item({ t, n: k }); const svg = host.querySelector('svg');
      const m = window.__measure(svg);
      const singles = m.length; // bundles draw 10 small objects each: they are tagged too
      const seen = m.filter(x => x.visible).length;
      n++; if (seen !== k || singles !== k) bad.push(t + ' ' + k + ': drawn ' + singles + ', visible ' + seen);
    } });
    host.remove(); return { n, bad };
  });
  ok(A.bad.length === 0, A.n + ' counting pictures show exactly their number' + (A.bad.length ? ': ' + A.bad.slice(0, 8).join(' | ') : ''));

  console.log('B. Bar-graph scenes (count the objects, then colour the graph)');
  const B = await p.evaluate(() => {
    const W = ARA.widgets, U = ARA.util, A = ARA.art, G = ARA.gen;
    const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;width:1000px'; document.body.appendChild(host);
    const bad = []; let n = 0;
    const itemSets = [undefined];
    ARA.curriculum.lessons.forEach(l => l.steps.concat(l.extensions).forEach(st => { if (st.type === 'graph') itemSets.push(st.opt && st.opt.items); }));
    for (const items of itemSets) for (let b = 0; b < 4; b++) for (const nm of [5, 10, 20, 100]) for (let seed = 1; seed <= 10; seed++) {
      const d = G.graphRound({ rng: U.rng(seed * 13 + b * 7 + nm), set: { read: b }, band: ['k', 'g1', 'g2', 'g3'][b], b, tier: 1, numMax: nm, opt: items ? { items } : {} });
      // the same scene code as ACT.graph.render
      let pic = ''; const all = []; d.cats.forEach((t, k) => { for (let i = 0; i < d.counts[k]; i++) all.push(t); });
      all.forEach((t, i) => { const x = 20 + (i * 83) % 940, y = 20 + Math.floor((i * 83) / 940) * 70 + ((i * 29) % 20); pic += A.place({ t }, x, y, 58); });
      const ph = 40 + Math.ceil((all.length * 83) / 940) * 70 + 40;
      host.innerHTML = `<svg viewBox="0 0 1000 ${ph}" width="1000">${pic}</svg>`;
      const m = window.__measure(host.querySelector('svg'));
      n++;
      d.cats.forEach((t, k) => { const seen = m.filter(x => x.t === t && x.visible).length; if (seen !== d.counts[k]) bad.push(`${t}: ${d.counts[k]} expected, ${seen} clearly visible (b=${b}, seed ${seed})`); });
    }
    host.remove(); return { n, bad };
  });
  ok(B.bad.length === 0, B.n + ' bar-graph scenes: every object countable' + (B.bad.length ? ': ' + B.bad.slice(0, 6).join(' | ') : ''));

  console.log('C. Baskets (shopping list, what is missing, who has more)');
  const C = await p.evaluate(() => {
    const U = ARA.util, G = ARA.gen, ACTP = ARA.acts.pack;
    const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;width:600px'; document.body.appendChild(host);
    const bad = []; let n = 0;
    for (let b = 0; b < 4; b++) for (const nm of [5, 10, 20, 31, 50, 100]) for (let seed = 1; seed <= 25; seed++) {
      const ctx = { rng: U.rng(seed * 101 + b + nm), set: { read: b }, band: ['k', 'g1', 'g2', 'g3'][b], b, tier: 1, numMax: nm, opt: {} };
      const nouns = window.__countNouns, pick = (k) => nouns[(seed * 7 + b * 3 + k) % nouns.length];
      const mr = G.missingRound(Object.assign({}, ctx, { opt: { items: [pick(0), pick(1), pick(2), pick(3)] } })), cr = G.compareRound(Object.assign({}, ctx, { rng: U.rng(seed * 7 + nm) }));
      const sets = [mr.basket, mr.list.map(l => ({ t: l.t, n: l.n })), [{ t: cr.t, n: cr.a }], [{ t: cr.t, n: cr.b }]];
      sets.forEach(items => {
        host.innerHTML = ACTP.basketSvg(items);
        const m = window.__measure(host.querySelector('svg'));
        n++;
        items.filter(i => i.n > 0).forEach(i => { const seen = m.filter(x => x.t === i.t && x.visible).length; if (seen !== i.n) bad.push(`${i.t} ${i.n}: ${seen} clearly visible`); });
      });
    }
    host.remove(); return { n, bad };
  });
  ok(C.bad.length === 0, C.n + ' baskets: every object countable' + (C.bad.length ? ': ' + C.bad.slice(0, 6).join(' | ') : ''));

  console.log('D. Inside the real lessons: every step of every lesson, four reading levels, phone and tablet');
  for (const [label, vp] of [['phone', { width: 412, height: 915 }], ['tablet', { width: 1280, height: 800 }]]) {
    await p.setViewportSize(vp);
    const D = await p.evaluate(() => {
      // clip = the picture itself AND every parent that hides overflow (a card, a frame…)
      const clipOf = (el) => {
        let r = el.getBoundingClientRect(); let c = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          const cs = getComputedStyle(a);
          if (/hidden|clip/.test(cs.overflowX + cs.overflowY)) { const q = a.getBoundingClientRect(); c = { left: Math.max(c.left, q.left), top: Math.max(c.top, q.top), right: Math.min(c.right, q.right), bottom: Math.min(c.bottom, q.bottom) }; }
        }
        return c;
      };
      const out = { pics: 0, steps: 0, bad: [] };
      const S = ARA.store.list()[0] || ARA.store.add({ name: 'Audit', grade: 'K' }); ARA.store.setActive(S.id); S.placement.done = true; ARA.store.save();
      for (let read = 0; read < 4; read++) {
        ARA.store.applySettings(S, { read, speak: read, vocab: Math.min(2, read), numMax: [10, 20, 50, 100][read] }, 'profile');
        for (const l of ARA.curriculum.lessons) {
          const check = (where) => {
            out.steps++;
            document.querySelectorAll('#stage svg.group, #stage svg.basket-svg, #stage .graph-pic svg').forEach(svg => {
              if (svg.parentElement.closest('svg.group, svg.basket-svg')) return;
              const clip = clipOf(svg);
              const its = Array.from(svg.querySelectorAll('.__it')).filter(g => !g.parentElement.closest('.__it')).map(g => g.getBoundingClientRect());
              if (!its.length) return;
              out.pics++;
              const area = (r) => Math.max(1, r.width * r.height);
              const hidden = its.filter(r => { const w = Math.min(r.right, clip.right) - Math.max(r.left, clip.left), h = Math.min(r.bottom, clip.bottom) - Math.max(r.top, clip.top); return (w > 0 && h > 0 ? w * h : 0) / area(r) < 0.6; }).length;
              if (hidden) out.bad.push(`${where} read=${read}: ${hidden} of ${its.length} objects cut off`);
            });
          };
          ARA.ui.startLesson(l.id, { fresh: true, noReview: true });
          const c = ARA.ui.context();
          for (let i = 0; i < c.steps.length; i++) { ARA.ui.jump(i); check(l.id + '/' + c.steps[i].id); }
          for (const x of l.extensions) { ARA.ui.startLesson(l.id, { single: x.id }); check(l.id + '/' + x.id); ARA.store.active().progress.side = null; }
        }
      }
      return out;
    });
    ok(D.bad.length === 0, `${label}: ${D.steps} lesson screens, ${D.pics} quantity pictures, nothing cut off` + (D.bad.length ? ': ' + D.bad.slice(0, 6).join(' | ') : ''));
  }

  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
