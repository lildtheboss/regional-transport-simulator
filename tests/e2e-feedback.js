// Feedback follows the recorded result (2.10). A wrong answer never shows « Bravo ! », a green toast, a celebration or
// a star, not even for a moment: every toast, star burst and coin pop is recorded from the first frame by a
// MutationObserver, and the screen text is read after each tap. The scoring (first-try record, ladder, stars) is
// checked from the saved state of the same attempt.
//   A. reading ladder (warm-up and exit): every answer wrong, every phase (question, « which words told you? »)
//   B. correct on one question → wrong on the next (story questions)
//   C. wrong → retry → correct (credit once, no star, praise only after the right answer)
//   D. a wrong story order that contains all the right cards (and a rapid double tap on « Vérifie »)
//   E. shuffled choices: the right answer is recognised by its text wherever it lands
//   F. rapid double taps: a wrong answer tapped twice is ONE miss; a right answer tapped twice is credited once
//   G. a callback after a miss: the next question is easier/familiar, praise comes back for it, no stale feedback
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-feedback.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };
const WATCH = () => {
  window.__fx = [];
  const t0 = Date.now();
  const hook = () => {
    const t = document.getElementById('toast');
    if (!t) return setTimeout(hook, 50);
    new MutationObserver(() => { if (/show/.test(t.className)) window.__fx.push({ t: Date.now() - t0, ok: /\bok\b/.test(t.className), cls: t.className, msg: t.textContent }); }).observe(t, { attributes: true, childList: true, characterData: true, subtree: true });
    new MutationObserver((ms) => ms.forEach(m => m.addedNodes.forEach(n => { if (n.classList && (n.classList.contains('starburst') || n.classList.contains('coinpop'))) window.__fx.push({ t: Date.now() - t0, pop: n.className, msg: n.textContent }); }))).observe(document.body, { childList: true });
  };
  document.addEventListener('DOMContentLoaded', hook);
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.addInitScript(WATCH);
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const open = (g, lesson, stepId, rung) => p.evaluate(([g, lesson, stepId, rung]) => {
    const ST = ARA.store; const s = ST.add({ name: 'T' + g, grade: g, form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ARA.reading.setRung(s, rung == null ? 4 : rung, 'profile'); ST.save();
    ARA.ui.startLesson(lesson, { fresh: true, noReview: true });
    const c = ARA.ui.context(), i = c.steps.findIndex(x => x.id === stepId); ARA.ui.jump(i);
    window.__fx = []; return c.steps[i].type;
  }, [g, lesson, stepId, rung]);
  const fx = () => p.evaluate(() => window.__fx.splice(0));
  const state = () => p.evaluate(() => { const c = ARA.ui.context(); return JSON.parse(JSON.stringify(c.holder.stepState[c.steps[c.cur.idx].id])); });
  const stars = () => p.evaluate(() => ARA.store.active().stars.total);
  const click = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) throw new Error('no ' + sel); e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 })); }, sel);
  const good = (xs) => xs.filter(x => x.ok || x.pop);
  const stageHas = (re) => p.evaluate((src) => new RegExp(src).test(document.querySelector('#stage').innerText), re.source);
  // sample the toast and the screen right after a tap (0 → 700 ms): no praise, no green, no Bravo at any moment
  const sampleAfter = async (sel) => {
    await click(sel); const seen = [];
    for (const ms of [0, 60, 150, 300, 700]) { if (ms) await p.waitForTimeout(ms - (seen.length ? [0, 60, 150, 300, 700][seen.length - 1] : 0)); seen.push(await p.evaluate(() => { const t = document.getElementById('toast'); return { cls: t.className, msg: t.textContent, bravo: /Bravo/.test(document.querySelector('#stage').innerText) }; })); }
    return seen;
  };
  const anyPraise = (seen) => seen.some(x => (/\bok\b/.test(x.cls) && /show/.test(x.cls)) || x.bravo || (/show/.test(x.cls) && /Bravo|Oui|Super|Bien joué|Exact/.test(x.msg)));

  // ---------- A. the reading ladder: every phase of every question missed twice ----------
  const rq = () => p.evaluate(() => { const c = ARA.reading.current; return c && { id: c.ch.id, ans: c.ch.ans, n: (c.ch.opts || c.ch.pics || []).length, kind: c.ch.kind, evp: c.ch.evp ? c.ch.evOk.indexOf(false) : null, ev: c.ch.ev || null, phase: c.cs.phase || 'q' }; });
  async function missPhase() {
    let c = await rq(); if (!c || c.phase === 'done') return null;
    await p.waitForSelector('.rd-ch.ph-' + c.phase, { timeout: 3000 }).catch(() => {}); c = await rq(); if (!c || c.phase === 'done') return null;
    let sel;
    if (c.phase === 'ev') sel = c.evp != null ? `.ev-opts .opt[data-i="${c.evp}"]` : await p.evaluate((ev) => { const s = Array.from(document.querySelectorAll('.sent.ev-on')).find(x => ev.indexOf(+x.dataset.i) < 0); return s ? `.sent.ev-on[data-i="${s.dataset.i}"] .w` : null; }, c.ev);
    else if (c.kind === 'act') return 'act';
    else sel = `#rd-box .opt[data-i="${(c.ans + 1) % c.n}"]`;
    if (!sel) return null;
    await click(sel); await p.waitForTimeout(650); await click(sel); await p.waitForTimeout(1900);
    return c.phase;
  }
  console.log('A. reading ladder: every answer wrong');
  for (const g of ['G1', 'G2', 'G3']) for (const stepId of ['lis1', 'lis2']) {
    await open(g, 'u1l1', stepId); await p.waitForTimeout(300);
    const s0 = await stars(), seen = [];
    for (let k = 0; k < 8; k++) { const ph = await missPhase(); if (ph === 'act') { await p.evaluate(() => ARA.reading.current.accept()); await p.waitForTimeout(1000); continue; } if (!ph) { await p.waitForTimeout(1000); if (!(await rq())) break; continue; } seen.push(ph); }
    await p.waitForTimeout(1200);
    const f = await fx(), st = await state();
    ok(seen.length >= 2 && !good(f).length, g + ' ' + stepId + ' (' + seen.join(',') + '): only misses → no green toast, no Bravo, no pop' + (good(f).length ? ' ' + JSON.stringify(good(f)) : ''));
    ok(!(await stageHas(/Bravo/)), g + ' ' + stepId + ': the end panel does not say Bravo after misses');
    ok(st.hist.every(h => h.res !== 'indep') && (await stars()) === s0, g + ' ' + stepId + ': scoring: no independent result recorded, no star (' + st.hist.map(h => h.res).join(',') + ')');
  }

  // ---------- B. correct on one question → wrong on the next ----------
  console.log('B. correct → wrong on the next question');
  for (const [g, L, sid] of [['G2', 'u7l1', 'lecture'], ['G3', 'u2l3', 'histoire'], ['G1', 'neige', 'lecture']]) {
    await open(g, L, sid); await p.waitForTimeout(300);
    let st = await state(); const q0 = st.t.qs[0], right0 = q0.kind === 'vf' ? (q0.ans ? 0 : 1) : Array.isArray(q0.ans) ? q0.ans[0] : q0.ans;
    if (q0.kind === 'evidence') { ok(true, L + ': evidence first (skipped)'); continue; }
    await click('.qbox .opt[data-i="' + right0 + '"]'); await p.waitForTimeout(150);
    let f = await fx();
    ok(f.some(x => x.ok && /^Oui/.test(x.msg)), g + ' ' + L + ' q1 right: specific praise « ' + ((f.find(x => x.ok) || {}).msg || '') + ' »');
    await p.waitForTimeout(1000);
    ok((await p.evaluate(() => document.getElementById('toast').className)) === 'toast', g + ' ' + L + ': the praise is cleared when the next question opens');
    st = await state(); const q1 = st.t.qs[1];
    if (!q1 || q1.kind === 'evidence') { const sents = await p.$$eval('.sent.ev-on', xs => xs.length); if (!q1) { ok(true, L + ': one question only'); continue; }
      const ev = [].concat(q1.ev); const bad = [...Array(sents).keys()].find(i => ev.indexOf(i) < 0);
      const seen = await sampleAfter('.sent.ev-on[data-i="' + bad + '"] .w');
      ok(!anyPraise(seen) && seen.some(x => /\bno\b/.test(x.cls)), g + ' ' + L + ' q2 wrong (evidence): a red cue, never praise ' + JSON.stringify(seen.map(x => x.cls + ':' + x.msg)));
    } else {
      const right1 = q1.kind === 'vf' ? (q1.ans ? 0 : 1) : Array.isArray(q1.ans) ? q1.ans[0] : q1.ans;
      const n = await p.$$eval('.qbox .opt', xs => xs.length), w1 = [...Array(n).keys()].find(i => i !== right1 && !(Array.isArray(q1.ans) && q1.ans.includes(i)));
      const seen = await sampleAfter('.qbox .opt[data-i="' + w1 + '"]');
      ok(!anyPraise(seen) && seen.some(x => /\bno\b/.test(x.cls)), g + ' ' + L + ' q2 wrong: a red cue, never praise ' + JSON.stringify(seen.map(x => x.cls + ':' + x.msg)));
      ok(!(await p.$('.qbox .opt.right')), g + ' ' + L + ' q2 wrong: no tile turns green');
    }
    st = await state();
    ok(st.i === 1 && (st.res || [])[0] === true && st._trk && st._trk.q1 === 1, g + ' ' + L + ': scoring: q1 recorded right, q2 recorded once (first try), still on q2');
    await p.waitForTimeout(800); await fx();
  }

  // ---------- C. wrong → retry → correct ----------
  console.log('C. wrong → retry → correct');
  for (const [g, L, sid] of [['G2', 'u7l1', 'lecture'], ['K', 'u2l3', 'histoire']]) {
    await open(g, L, sid); await p.waitForTimeout(300);
    const s0 = await stars(); let st = await state(); const q = st.t.qs[0];
    const right = q.kind === 'vf' ? (q.ans ? 0 : 1) : Array.isArray(q.ans) ? q.ans[0] : q.ans;
    const n = await p.$$eval('.qbox .opt', xs => xs.length), w = [...Array(n).keys()].find(i => i !== right);
    const seen = await sampleAfter('.qbox .opt[data-i="' + w + '"]');
    ok(!anyPraise(seen), g + ' ' + L + ': the miss shows no praise');
    await p.waitForTimeout(200); await fx();
    await click('.qbox .opt[data-i="' + right + '"]'); await p.waitForTimeout(150);
    const f = await fx();
    ok(f.filter(x => x.ok).length === 1 && /^Oui/.test(f.find(x => x.ok).msg), g + ' ' + L + ': the retry right → one praise « ' + ((f.find(x => x.ok) || {}).msg || '') + ' »');
    st = await state();
    ok(st.i === 1 && (st.res || [])[0] === false, g + ' ' + L + ': scoring: the question is recorded as missed on the first try (credit once)');
    const items = await p.evaluate(() => ARA.store.active().progress.items ? Object.keys(ARA.store.active().progress.items).length : -1);
    ok((await stars()) === s0, g + ' ' + L + ': no star for a retried question');
    await p.waitForTimeout(900);
  }

  // ---------- D. a wrong order containing all the right cards ----------
  console.log('D. story recall: a wrong order with all the right cards');
  for (const [g, L, sid] of [['G1', 'u2l3', 'histoire'], ['G2', 'halloween', 'lecture'], ['K', 'neige', 'lecture'], ['G3', 'u8l1', 'quiz1']]) {
    await open(g, L, sid); await p.waitForTimeout(300);
    await p.evaluate(() => { const c = ARA.ui.context(), st = c.holder.stepState[c.steps[c.cur.idx].id]; st.i = st.t.qs.length; ARA.ui.renderLessonBody(); });
    const s0 = await stars(); let st = await state(); const n = st.R.cards.length;
    // place every card, in the reverse order (all the right cards, wrong places), by tapping the bank
    for (let k = n - 1; k >= 0; k--) { await click(`.rc-bank .rc-card[data-i="${k}"]`); await p.waitForTimeout(40); }
    ok((await p.$$eval('.rc-slot .rc-card', xs => xs.length)) === n, g + ' ' + L + ': all ' + n + ' cards placed');
    // a rapid double tap on « Vérifie »: one check
    const seen = await p.evaluate(() => { const b = document.querySelector('.rc-check'); b.click(); b.click(); return 1; });
    await p.waitForTimeout(80);
    let f = await fx(); st = await state();
    ok(!good(f).length && f.some(x => /^Pas encore\./.test(x.msg)), g + ' ' + L + ': the wrong order → « ' + ((f.find(x => /Pas encore/.test(x.msg)) || {}).msg || JSON.stringify(f)) + ' », no praise');
    ok(st.rc.tries === 1 && !st._done, g + ' ' + L + ': a double tap on « Vérifie » is one check; the step is not finished');
    ok(!(await p.$('.rc-slot.right')) && !(await stageHas(/Bravo/)), g + ' ' + L + ': no green place, no Bravo on screen');
    // second wrong order (still all the cards): the order is shown, neutral, the child can go on, no star
    st = await state();
    const freeK = st.rc.slots.map((x, k) => x == null ? k : -1).filter(k => k >= 0), bank = st.R.cards.map((_, i) => i).filter(i => st.rc.slots.indexOf(i) < 0);
    if (freeK.length >= 2) { for (const i of bank.reverse()) { await click(`.rc-bank .rc-card[data-i="${i}"]`); await p.waitForTimeout(40); } }
    else for (const i of bank) { await click(`.rc-bank .rc-card[data-i="${i}"]`); await p.waitForTimeout(40); }
    await p.waitForTimeout(500);
    st = await state();
    const stillWrong = !st.R.cards.every((_, k) => st.rc.slots[k] === k);
    if (stillWrong) {
      await click('.rc-check'); await p.waitForTimeout(300); f = await fx();
      ok(!good(f).length && f.some(x => /Voici l’ordre/.test(x.msg) && /info/.test(x.cls)), g + ' ' + L + ': second miss → the order is shown (neutral), no praise, no pop ' + JSON.stringify(f.map(x => x.msg)));
      await p.waitForTimeout(2600); f = await fx();
      ok(!good(f).length, g + ' ' + L + ': nothing green after the order is shown');
      st = await state();
      ok(st.rc.res === 'shown' && (st._done || st.phase === 'retell' || st.rc.phase === 'why') && (await stars()) === s0, g + ' ' + L + ': scoring: « shown », the story goes on, no star');
    } else ok(true, g + ' ' + L + ': only one card was left to place (second try right by elimination)');
  }

  // ---------- E. shuffled choices ----------
  console.log('E. shuffled choices');
  const places = [];
  for (let run = 0; run < 6; run++) {
    await open('G2', 'u7l1', 'lecture'); await p.waitForTimeout(150);
    const r = await p.evaluate((run) => { const c = ARA.ui.context(); c.holder.run = run + 2; c.holder.stepState = {}; ARA.ui.renderLessonBody();
      const st = c.holder.stepState.lecture, def = c.steps.find(x => x.id === 'lecture'); const v = ARA.store.band(ARA.store.effective(ARA.store.active()));
      const orig = [].concat(def.texts[v])[0].qs[0]; return { orig: orig.opts ? orig.opts[orig.ans] : null, now: st.t.qs[0].opts, ans: st.t.qs[0].ans }; }, run);
    if (!r.orig) continue;
    places.push(r.ans);
    const at = r.now.indexOf(r.orig);
    await p.waitForTimeout(50); await fx();
    await click('.qbox .opt[data-i="' + at + '"]'); await p.waitForTimeout(100);
    const f = await fx(), st = await state();
    ok(at === r.ans && st.i === 1 && f.some(x => x.ok), 'run ' + run + ': the right answer « ' + r.orig + ' » is at place ' + (at + 1) + ' and accepted');
    await p.waitForTimeout(900);
  }
  ok(new Set(places).size > 1, 'the right answer moves between runs (places ' + places.join(',') + ')');

  // ---------- F. rapid double taps ----------
  console.log('F. rapid double taps');
  await open('G2', 'u7l1', 'lecture'); await p.waitForTimeout(300);
  let st = await state(); let q = st.t.qs[0]; let right = q.ans;
  const n = await p.$$eval('.qbox .opt', xs => xs.length), w = [...Array(n).keys()].find(i => i !== right);
  await p.evaluate((w) => { const b = document.querySelector('.qbox .opt[data-i="' + w + '"]'); b.click(); b.click(); }, w);
  await p.waitForTimeout(200); st = await state();
  ok(st.i === 0 && (st._mt || {}).q0 === 1 && !(await p.$('.qbox .opt.shown')), 'a wrong answer tapped twice fast = one miss (the answer is not shown, a retry is left)');
  await p.waitForTimeout(500); await fx();
  await p.evaluate((r) => { const b = document.querySelector('.qbox .opt[data-i="' + r + '"]'); b.click(); b.click(); }, right);
  await p.waitForTimeout(1100); st = await state(); const f1 = await fx();
  ok(st.i === 1 && f1.filter(x => x.ok).length === 1, 'a right answer tapped twice fast = credited once, one praise, one question forward');
  // the same in the reading ladder (pictures/text choices)
  await open('G1', 'u1l1', 'lis2', 2); await p.waitForTimeout(300);
  const c0 = await rq();
  if (c0 && c0.kind !== 'act' && c0.phase === 'q') {
    await p.evaluate((i) => { const b = document.querySelector('#rd-box .opt[data-i="' + i + '"]'); b.click(); b.click(); }, (c0.ans + 1) % c0.n);
    await p.waitForTimeout(150);
    const cs = await p.evaluate(() => ARA.reading.current.cs);
    ok(cs.tries === 1 && cs.pt === 1 && !cs.gave, 'ladder: a wrong answer tapped twice fast = one miss, the second try is still open');
  } else ok(true, 'ladder: the first question is an action (skipped)');

  // ---------- G. a callback after a miss ----------
  console.log('G. a callback after a miss');
  for (const g of ['G1', 'G2', 'G3']) {
    await open(g, 'u1l1', 'lis2', 3); await p.waitForTimeout(300);
    let ph = null; for (let k = 0; k < 3; k++) { const c = await rq(); if (!c || c.id !== (await rq()).id) break; ph = await missPhase(); if (ph === 'act') { await p.evaluate(() => ARA.reading.current.accept()); break; } const c2 = await rq(); if (!c2 || c2.id !== c.id) break; }
    await p.waitForTimeout(1300); await fx();
    const nx = await p.evaluate(() => { const c = ARA.reading.current; return c && { bridge: !!c.ch.bridge, callback: !!c.ch.callback, review: !!c.ch.review, rung: c.ch.rung, kind: c.ch.kind, ans: c.ch.ans, n: (c.ch.opts || c.ch.pics || []).length, toast: document.getElementById('toast').className }; });
    if (!nx) { ok(false, g + ': a second question after the miss'); continue; }
    ok(nx.toast === 'toast', g + ': the next question opens with no feedback left on screen');
    ok(nx.bridge || nx.callback || nx.rung <= 2, g + ': after a miss the next question is supportive (' + (nx.bridge ? 'bridge' : nx.callback ? 'callback' : 'rung ' + nx.rung) + ')');
    if (nx.kind === 'act') { ok(true, g + ': (action question)'); continue; }
    await click(`#rd-box .opt[data-i="${nx.ans}"]`); await p.waitForTimeout(150);
    const f = await fx();
    ok(f.some(x => x.ok && /^Oui/.test(x.msg)), g + ': the callback answered right → praise is back « ' + ((f.find(x => x.ok) || {}).msg || '') + ' »');
    await p.waitForTimeout(3000); await fx();
    ok(!(await stageHas(/Bravo/)), g + ': the end panel after a miss + a callback does not say Bravo');
  }

  console.log(fails ? fails + ' FAIL / ' + checks : 'all ' + checks + ' passed');
  if (errs.length) { console.log('page errors', errs); fails++; }
  await b.close(); process.exit(fails ? 1 : 0);
})();
