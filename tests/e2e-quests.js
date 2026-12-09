// Stories with a destination (content/quests.js), in a real browser:
//  · every mission has a goal in view (K: a short one), and pieces that light up as activities are done
//  · finishing an activity shows its piece; the closing step « La fin de l’histoire » sits just before the exit check,
//    in both routes, with the band's own recap and questions (K pictures, Grade 3 evidence)
//  · authored answers are shuffled: the right tile is not always in the same place
//  · « Mission accomplie ! » closes the story with every piece; phone width has no sideways scroll
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-quests.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const start = (g, lesson, step, o) => p.evaluate(([g, lesson, step, o]) => {
    const ST = ARA.store; const s = ST.add({ name: 'Q' + g, grade: g, form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson(lesson, Object.assign({ fresh: true, noReview: true }, o || {}));
    if (step) { const i = ARA.ui.context().steps.findIndex(x => x.id === step); ARA.ui.jump(i); }
    return ARA.ui.context().steps.map(x => x.id);
  }, [g, lesson, step, o]);

  // the content: every mission of units 1–8 has a goal; units 1–7 close with their story
  const info = await p.evaluate(() => ARA.curriculum.lessons.map(l => ({ id: l.id, goal: !!(l.quest && l.quest.goal), story: l.steps.some(s => s.id === 'histoire'),
    order: l.steps.map(s => s.id).slice(-2).join(','), short: (l.short || []).slice(-2).join(','), pieces: l.quest ? Object.keys(l.quest.pieces).every(id => l.steps.some(s => s.id === id)) : false })));
  ok(info.every(x => x.goal && x.pieces), 'every mission has a goal and pieces tied to its own activities (' + info.length + ')');
  const u17 = info.filter(x => /^u[1-7]/.test(x.id));
  ok(u17.every(x => x.story && x.order === 'histoire,lis2' && x.short === 'histoire,lis2'), 'units 1–7: « La fin de l’histoire » just before the exit check, in both routes');

  // the quest bar: K short goal, G2 full goal
  await start('K', 'u2l1', 'tri'); await p.waitForTimeout(200);
  const kGoal = await p.textContent('.quest .q-goal');
  ok(/Chaque animal a sa place/.test(kGoal), 'K: the short goal in view « ' + kGoal.trim() + ' »');
  ok(await p.$$eval('.quest .q-pc', e => e.length) === 3 && await p.$$eval('.quest .q-pc.on', e => e.length) === 0, 'K: three pieces to earn, none yet');
  await start('G2', 'u2l1', 'tri'); await p.waitForTimeout(200);
  ok(/chaque nouvel animal/.test(await p.textContent('.quest .q-goal')), 'Grade 2: the full goal');
  // a step done → its piece lights up and pops (the same completion path the activities use)
  const popped = await p.evaluate(() => new Promise(res => {
    const c = ARA.ui.context(), step = c.steps[c.cur.idx];
    const ob = new MutationObserver(() => { const el = document.querySelector('.piece-pop'); if (el) { ob.disconnect(); res(el.textContent); } });
    ob.observe(document.body, { childList: true });
    ARA.ui.completeStep(step.id);
    setTimeout(() => res(null), 1500);
  })).catch(e => 'ERR ' + e.message);
  ok(popped && /1 \/ 3/.test(popped) && /rangés/.test(popped), 'finishing « Où habitent-ils ? » pops its piece: ' + popped);
  ok(await p.$$eval('.quest .q-pc.on', e => e.length) === 1, 'the quest bar shows 1 piece of 3');

  // the closing story: K pictures, shuffled answers
  const pos = new Set();
  for (let k = 0; k < 6; k++) {
    await start('K', 'u2l1', 'histoire'); await p.waitForTimeout(150);
    const st = await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState.histoire.t; });
    if (k === 0) {
      ok(/Un renard arrive au refuge/.test(st.text) && st.qs.length === 2 && st.qs.every(q => q.pics), 'K: the recap « ' + st.text + ' » with two picture questions');
      ok(await p.$('.questions .q-pic svg'), 'the story ends on its own picture (the mission’s ending scene)');
    }
    pos.add(st.qs[0].ans + ',' + st.qs[1].ans);
  }
  ok(pos.size > 1, 'authored answers are shuffled (answer places seen: ' + [...pos].join(' | ') + ')');
  // answer it: right on the first try → comprehension credit, step done
  let st = await p.evaluate(() => ARA.ui.context().holder.stepState.histoire.t);
  await p.click('.questions .opt[data-i="' + st.qs[0].ans + '"]'); await p.waitForTimeout(1300);
  st = await p.evaluate(() => ARA.ui.context().holder.stepState.histoire.t);
  await p.click('.questions .opt[data-i="' + st.qs[1].ans + '"]'); await p.waitForTimeout(1300);
  ok(await p.$('.recall') && await p.$$eval('.rc-bank .rc-card.has-pic', e => e.length) === 2 && !(await p.evaluate(() => !!ARA.ui.context().holder.stepState.histoire._done)), 'K: both story questions answered → the two-picture story recall');
  for (let i = 0; i < 2; i++) { await p.click('.rc-bank .rc-card[data-i="' + i + '"]'); await p.waitForTimeout(60); }
  await p.click('.rc-check'); await p.waitForTimeout(1700);
  ok(await p.evaluate(() => !!ARA.ui.context().holder.stepState.histoire._done) && !(await p.$('.retell')) && !(await p.$('.rt-frame')),
    'K: the recall in order → the story step is done; no « Raconte l’histoire » screen, no « D’abord, ___ » frames for Kindergarten');

  // Grade 3: inference and evidence (the proving sentence)
  await start('G3', 'u7l4', 'histoire'); await p.waitForTimeout(150);
  const g3 = await p.evaluate(() => ARA.ui.context().holder.stepState.histoire.t);
  const evq = g3.qs.find(q => q.kind === 'evidence');
  ok(g3.qs.length === 3 && g3.qs.some(q => q.kind === 'inference') && evq && evq.ev >= 0, 'Grade 3: literal, inference and evidence questions');
  const sent = await p.evaluate((i) => ARA.phonics.sentences(ARA.ui.context().holder.stepState.histoire.t.text)[i], evq.ev);
  ok(/Les traces sont trop petites/.test(sent), 'the evidence points to the right sentence: « ' + sent + ' »');

  // the finish screen closes the story
  await start('G1', 'u3l1');
  await p.evaluate(() => { const c = ARA.ui.context(); ['tri', 'compte'].forEach(id => { c.holder.stepState[id] = { _done: true }; }); c.cur.idx = c.steps.length - 1; c.holder.meta = c.holder.meta || {}; c.holder.meta.lis2 = { skipped: true }; ARA.ui.renderLessonBody(); });
  await p.click('#btn-next'); await p.waitForTimeout(400);
  ok(/Le marché est prêt/.test(await p.textContent('.finish .q-endline')), '« Mission accomplie ! » closes the story: ' + (await p.textContent('.finish .q-endline')).trim());
  ok(await p.$$eval('.finish .q-list li', e => e.length) === 3 && await p.$$eval('.finish .q-list li.on', e => e.length) === 2, 'the pieces earned are listed (2 of 3 here)');

  // phone
  await p.setViewportSize({ width: 390, height: 844 });
  for (const [g, l] of [['K', 'u1l1'], ['G3', 'u6l3'], ['G3', 'u5l3']]) {
    await start(g, l, 'histoire'); await p.waitForTimeout(200);
    ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && await p.$('.quest'), `phone ${g} ${l}: quest bar, no sideways scroll`);
  }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails}/${checks} checks passed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
