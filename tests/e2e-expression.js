// Speaking and writing (content/expression.js + js/activities/expression.js), in a real browser:
//  · « J’écris »: blocks sized by grade (K 2 · G1 3 · G2 4 · G3 5), any combination is a sentence; it goes into
//    « Mon carnet de reporter » on the bookshelf and in the tutor report, and counts for Speaking & writing
//  · « On joue la scène »: the tutor plays the character; a fitting reply moves on, two misses show one;
//    replies count as Listening
//  · « La fin de l’histoire » ends with « Raconte l’histoire » (three picture cues, frames by speaking level);
//    the tutor records it (Speaking & writing); the step is done after « J’ai raconté ! »
//  · placement: inside the mission when the minutes allow (45–75), otherwise in Extra challenges
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-expression.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const start = (g, lesson, step, single) => p.evaluate(([g, lesson, step, single]) => {
    const ST = ARA.store; const s = ST.add({ name: 'E' + g, grade: g, form: 'm' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    if (single) { ARA.ui.startLesson(lesson, { single: step, from: 'extension' }); return s.id; }
    ARA.ui.startLesson(lesson, { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.id === step); ARA.ui.jump(i); return s.id;
  }, [g, lesson, step, single]);
  const st = (id) => p.evaluate((id) => JSON.parse(JSON.stringify(ARA.ui.context().holder.stepState[id || ARA.ui.context().steps[ARA.ui.context().idx].id])), id);
  const today = (k) => p.evaluate((k) => { const r = ARA.skills.report(ARA.store.active(), { since: ARA.util.today() }).find(x => x.id === k); return [r.right, r.n]; }, k);

  // placement
  const pl = await p.evaluate(() => { const C = ARA.curriculum; return C.lessons.map(l => ({ id: l.id, min: C.minutes(l), ecris: !!C.step(l, 'ecris'), scene: !!C.step(l, 'scene'), inSteps: l.steps.some(s => s.id === 'ecris') })); });
  ok(pl.every(x => x.min >= 45 && x.min <= 75), 'every mission stays 45–75 minutes');
  ok(pl.filter(x => /^u[1-6]/.test(x.id)).every(x => x.ecris) && pl.filter(x => x.inSteps).length >= 20, '« J’écris » in every mission of units 1–6 (' + pl.filter(x => x.inSteps).length + ' inside the mission, the rest in Extra challenges)');
  ok(['u1l2', 'u3l2', 'u6l1', 'u7l1', 'u7l2', 'u7l3', 'u7l4', 'u7l5', 'u7l6'].every(id => pl.find(x => x.id === id).scene), 'nine scenes to play (shop, market, invitation and all of unit 7)');

  // « J’écris » by grade
  for (const [g, n] of [['K', 2], ['G1', 3], ['G2', 4], ['G3', 5]]) {
    await start(g, 'u3l3', 'ecris'); await p.waitForTimeout(150);
    ok(await p.$$eval('.wr-slot', e => e.length) === n, `${g}: ${n} blocks to fill`);
  }
  // write a G3 sentence: fill every slot from the bank
  for (let k = 0; k < 5; k++) { await p.click('.wr-tile >> nth=0'); await p.waitForTimeout(80); }
  const sent = await p.textContent('.wr-sent');
  ok(/^[A-ZÉ].+ (pour|parce).+\.$/.test(sent.trim()), 'Grade 3 sentence: « ' + sent.trim() + ' »');
  await p.click('.wr-slot >> nth=1'); await p.waitForTimeout(100);
  ok(!(await p.$('.wr-sent')) && await p.$('.wr-slot.cur'), 'tapping a block takes it back out');
  await p.click('.wr-tile >> nth=1'); await p.waitForTimeout(100);
  const sent2 = (await p.textContent('.wr-sent')).trim();
  await p.click('#wr-save'); await p.waitForTimeout(300);
  const nb = await p.evaluate(() => (ARA.store.active().books.find(b => b.carnet) || { pages: [] }).pages.map(x => x.text));
  ok(nb.length === 1 && nb[0] === sent2, 'saved in « Mon carnet de reporter »: ' + nb[0]);
  ok((await st('ecris'))._done && (await today('expression')).join() === '1,1', 'the step is done and the sentence counts for Speaking & writing');
  await p.click('.wr-tile >> nth=0'); await p.click('.wr-tile >> nth=0'); await p.click('.wr-tile >> nth=0'); await p.click('.wr-tile >> nth=0'); await p.click('.wr-tile >> nth=0');
  await p.click('#wr-save'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => ARA.store.active().books.find(b => b.carnet).pages.length) === 2, 'a second sentence: two pages in the notebook');
  // the bookshelf and the tutor report
  const sid = await p.evaluate(() => ARA.store.active().id);
  await p.evaluate(() => ARA.ui.go('books')); await p.waitForTimeout(200);
  ok(/Mon carnet de reporter/.test(await p.textContent('.book.carnet')) && /2/.test(await p.textContent('.carnet-tag')), 'the notebook is first on the bookshelf, with its page count');
  await p.click('.book.carnet'); await p.waitForTimeout(200);
  ok((await p.textContent('.page-text')).replace(/\s+/g, ' ').indexOf(sent2.replace(/\s+/g, ' ').slice(0, 12)) >= 0, 'the notebook opens on the first sentence');
  await p.evaluate((id) => ARA.ui.go('progress', { id }), sid); await p.waitForTimeout(200);
  ok(await p.$$eval('.nb-list li', e => e.length) === 2, 'the tutor report lists what the child wrote');

  // « On joue la scène » (an extra challenge in unit 7)
  await start('G1', 'u7l1', 'scene', true); await p.waitForTimeout(200);
  ok(/Je ne trouve pas mon manteau/.test(await p.textContent('.dl-log')), 'the scene opens on Mamie Jo’s line (the tutor reads it aloud)');
  let s0 = await st();
  const turn = await p.evaluate(() => { const c = ARA.ui.context(), step = c.steps[c.idx]; return step.dlg.lines[ARA.acts.dialogue.next(step, c.holder.stepState[step.id])].kid.map(o => o.ok); });
  await p.click('.dl-opt[data-i="' + turn.indexOf(true) + '"]'); await p.waitForTimeout(1100);
  ok(/Est-ce qu’il est sur la chaise/.test(await p.textContent('.dl-log')) && (await p.$$eval('.dl-line.kid', e => e.length)) === 1, 'a fitting reply appears as the child’s line; Mamie Jo goes on');
  ok((await today('ecoute')).join() === '1,1', 'the reply counts for Listening');
  // two misses on the next turn → the reply is shown and the scene goes on
  const t2 = await p.evaluate(() => { const c = ARA.ui.context(), step = c.steps[c.idx]; return step.dlg.lines[ARA.acts.dialogue.next(step, c.holder.stepState[step.id])].kid.map(o => o.ok); });
  const bad = t2.indexOf(false);
  await p.click('.dl-opt[data-i="' + bad + '"]'); await p.waitForTimeout(300);
  ok(/demande où est son manteau/.test(await p.textContent('.dialogue .hint')), 'a reply that does not fit: a hint about the question');
  await p.click('.dl-opt[data-i="' + bad + '"]'); await p.waitForTimeout(2200);
  ok(/Merci\s*!\s*Il neige/.test(await p.textContent('.dl-log')), 'two misses: a fitting reply is shown and the scene goes on');
  const t3 = await p.evaluate(() => { const c = ARA.ui.context(), step = c.steps[c.idx]; return step.dlg.lines[ARA.acts.dialogue.next(step, c.holder.stepState[step.id])].kid.map(o => o.ok); });
  await p.click('.dl-opt[data-i="' + t3.indexOf(true) + '"]'); await p.waitForTimeout(1100);
  ok(/Vous avez joué la scène/.test(await p.textContent('.dialogue')) && (await st())._done, 'the end of the scene: the step is done');

  // « La fin de l’histoire » → « Raconte l’histoire »
  await start('G2', 'u2l1', 'histoire'); await p.waitForTimeout(200);
  // the story questions, then the story recall (2.10), then « Raconte l’histoire »
  const recallInOrder = async () => { const R = (await st('histoire')).R; for (let i = 0; i < R.cards.length; i++) { await p.click('.rc-bank .rc-card[data-i="' + i + '"]'); await p.waitForTimeout(50); } await p.click('.rc-check'); await p.waitForTimeout(1700); };
  for (let k = 0; k < 2; k++) { const t = (await st('histoire')).t; await p.click('.questions .opt[data-i="' + t.qs[k].ans + '"]'); await p.waitForTimeout(1300); }
  ok(await p.$('.recall') && !(await st('histoire'))._done, 'after the story questions: the story recall');
  await recallInOrder();
  ok(await p.$('.retell') && !(await st('histoire'))._done, 'after the recall: « Raconte l’histoire » (the step is not done yet)');
  ok(await p.$$eval('.rt-card', e => e.length) === 3 && /Le problème, c’est que/.test(await p.textContent('.retell')), 'three picture cues with Grade 2 frames (Au début · Le problème, c’est que · À la fin)');
  await p.evaluate(() => ARA.ui.toggleDrawer()); await p.waitForTimeout(150);
  ok(/Retelling with picture cues/.test(await p.textContent('#drawer')), 'the tutor drawer explains the retelling');
  await p.click('[data-tb="rt-alone"]'); await p.waitForTimeout(200);
  ok((await today('expression')).join() === '1,1', 'the tutor records « Retold it alone »: Speaking & writing 1/1');
  await p.evaluate(() => ARA.ui.closeDrawer());
  for (let i = 0; i < 3; i++) { await p.click('.rt-card[data-i="' + i + '"]'); await p.waitForTimeout(80); }
  await p.click('#rt-done'); await p.waitForTimeout(300);
  ok((await st('histoire'))._done, '« J’ai raconté ! » finishes the story step');
  // Kindergarten (even with a higher speaking level): no retelling screen, no « D’abord, ___ » frames; the two-picture recall ends the step
  for (const speak of [0, 2]) {
    await start('K', 'u2l1', 'histoire'); await p.waitForTimeout(100);
    await p.evaluate((sp) => { const s = ARA.store.active(); s.settings.speak = sp; ARA.store.save(); ARA.ui.renderLessonBody(); }, speak); await p.waitForTimeout(100);
    for (let k = 0; k < (await st('histoire')).t.qs.length; k++) { const t = (await st('histoire')).t; await p.click('.questions .opt[data-i="' + (t.qs[k].kind === 'vf' ? (t.qs[k].ans ? 0 : 1) : t.qs[k].ans) + '"]'); await p.waitForTimeout(1300); }
    ok(await p.$$eval('.rc-bank .rc-card.has-pic', e => e.length) === 2, 'K (speaking level ' + speak + '): the two-picture recall');
    await recallInOrder();
    ok((await st('histoire'))._done && !(await p.$('.retell')) && !(await p.$('.rt-frame')), 'K (speaking level ' + speak + '): the step is done, no « Raconte l’histoire » screen, no written frames');
  }

  // phone
  await p.setViewportSize({ width: 390, height: 844 });
  for (const [g, l, s, single] of [['G3', 'u5l2', 'ecris'], ['G1', 'u7l3', 'scene', true], ['G2', 'u4l2', 'histoire']]) {
    await start(g, l, s, single); await p.waitForTimeout(200);
    if (s === 'histoire') await p.evaluate(() => { const c = ARA.ui.context(); c.holder.stepState.histoire.phase = 'retell'; ARA.ui.renderLessonBody(); });
    ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), `phone ${l} ${s}: no sideways scroll`);
  }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails}/${checks} checks passed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
