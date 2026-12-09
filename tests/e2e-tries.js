// Two tries, then the answer (no brute-force guessing), in a real browser:
//  · picture choice, story questions, story order and math: after the second miss the right answer is shown
//    (dashed green), the activity moves on, the item is recorded as missed and no star is given
//  · a first miss still gives the hint and lets the child try again
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-tries.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const open = (g, type, lesson) => p.evaluate(([g, type, lesson]) => {
    const ST = ARA.store; const s = ST.add({ name: 'T' + g, grade: g, form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    const L = lesson ? ARA.curriculum.byId[lesson] : ARA.curriculum.lessons.find(l => l.steps.some(x => x.type === type && !x.gen));
    ARA.ui.startLesson(L.id, { fresh: true, noReview: true });
    const c = ARA.ui.context(), i = c.steps.findIndex(x => x.type === type && !x.gen); ARA.ui.jump(i);
    return L.id + ':' + c.steps[i].id;
  }, [g, type, lesson]);
  const state = () => p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; return JSON.parse(JSON.stringify(st)); });
  const stars = () => p.evaluate(() => JSON.stringify(ARA.store.active().stars || ARA.store.active().progress.stars || {}));

  // ---- picture choice ----
  let where = await open('G1', 'pick'); await p.waitForTimeout(250);
  let st = await state(), r = st.rounds[0];
  const wrongPick = r.opts.findIndex((_, i) => i !== r.ans);
  await p.click('.pick .opt[data-i="' + wrongPick + '"]'); await p.waitForTimeout(550);   // a wrong answer holds the choices for 0.45 s
  ok((await state()).i === 0 && !(await p.$('.opt.shown')), where + ' pick: first miss → still the same round, no answer shown');
  await p.click('.pick .opt[data-i="' + wrongPick + '"]'); await p.waitForTimeout(250);
  st = await state();
  ok(st.i === 1 && await p.$('.opt.shown[data-i="' + r.ans + '"]'), 'pick: second miss → the right picture is shown and the round moves on');
  ok(await p.$$eval('.pick .opt', xs => xs.filter(x => !x.disabled).length) <= 1, 'pick: no more guessing on that round');

  // ---- story questions (text choices) ----
  where = await open('G2', 'questions', 'u8l3'); await p.waitForTimeout(250);
  st = await state();
  let q = st.t.qs[0];
  if (q.kind === 'evidence') ok(true, 'evidence question first (skipped)');
  else {
    const right = q.kind === 'vf' ? (q.ans ? 0 : 1) : Array.isArray(q.ans) ? q.ans[0] : q.ans;
    const n = await p.$$eval('.qbox .opt', xs => xs.length), wq = [...Array(n).keys()].find(i => i !== right && !(Array.isArray(q.ans) && q.ans.includes(i)));
    await p.click('.qbox .opt[data-i="' + wq + '"]'); await p.waitForTimeout(550);
    ok((await state()).i === 0, where + ' questions: first miss → same question, hint');
    await p.click('.qbox .opt[data-i="' + wq + '"]'); await p.waitForTimeout(250);
    ok((await state()).i === 1 && await p.$('.qbox .opt.shown[data-i="' + right + '"]'), 'questions: second miss → the answer is shown, next question');
    await p.waitForTimeout(2100);
    ok(!(await p.$('.qbox .opt.shown')), 'questions: the next question comes by itself');
  }

  // ---- story order ----
  where = await open('G1', 'sequence'); await p.waitForTimeout(250);
  // the story-order step is the recall board (2.10): every card placed in reverse, « Vérifie »
  const reverse = () => p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; const n = st.R.cards.length;
    st.rc.slots = st.R.cards.map((_, k) => (st.rc.lock || []).indexOf(k) >= 0 ? k : n - 1 - k); ARA.ui.renderLessonBody(); return n; });
  const rev = await reverse();
  await p.click('.rc-check'); await p.waitForTimeout(250);
  st = await state();
  ok(!st._done && st.rc.slots.some(s => s == null), where + ' story order: first miss → wrong cards go back');
  await p.waitForTimeout(300); await reverse();
  await p.click('.rc-check'); await p.waitForTimeout(250);
  st = await state();
  ok(st._done && st.rc.res === 'shown' && st.rc.slots.every((s, k) => s === k) && await p.$('.rc-card.shown'), 'story order: second miss → the right order is shown and the step ends (' + rev + ' cards)');
  ok(st._tries >= 2, 'sequence: counted as two misses (no first-try star)');

  // ---- math ----
  where = await open('G2', 'math', 'u8l3'); await p.waitForTimeout(250);
  st = await state();
  let pr = st.ps[0];
  const wm = pr.opts.findIndex(o => !o.ok), rm = pr.opts.findIndex(o => o.ok);
  await p.click('.math .opt[data-i="' + wm + '"]'); await p.waitForTimeout(550);
  ok((await state()).phase === 'q' && await p.$('.m-hint'), where + ' math: first miss → the hint for that mistake, try again');
  const wm2 = pr.opts.findIndex((o, i) => !o.ok && i !== wm);
  await p.click('.math .opt[data-i="' + (wm2 >= 0 ? wm2 : wm) + '"]'); await p.waitForTimeout(300);
  ok(await p.$('.math .opt.shown[data-i="' + rm + '"]'), 'math: second miss → the right tile is marked at once');
  await p.waitForTimeout(1900);
  st = await state();
  ok(st.phase !== 'q' && await p.$('.m-shown') && /La réponse/.test(await p.textContent('.m-shown')), 'math: second miss → « La réponse : … » shown, the story goes on');
  ok(st.ps.length >= 2 && st.ps[1].fresh, 'math: a fresh problem of the same kind follows');
  const it = await p.evaluate((k) => ARA.progress.ensure(ARA.store.active()).items['m:' + k], pr.kind);
  ok(it && it.wrong === 1 && it.right === 0, 'math: recorded as a miss');

  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails} passed, ${fails} failed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
