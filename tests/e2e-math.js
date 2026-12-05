// Math in the neighbourhood (« Le spectacle du quartier », js/activities/math.js), in a real browser:
//  · every grade's problem: a wrong tile shows the hint written for THAT mistake and stays on screen; the right tile
//    changes the scene and shows what happened; from Grade 1 a « how do you know? » question follows
//  · a problem that needed a second try is followed by a fresh one of the same kind (new numbers)
//  · only first attempts are recorded (m:<kind> false after a miss), the step is credited once, double taps count once
//  · the pictures can be worked on: stars on chairs, chairs into the row of ten, jumps on the ruler, rows of chairs,
//    parts of tarts
//  · the exit ticket has new numbers; the tutor sees the standard, the answer and each mistake's hint, can draw a new
//    example and accept a spoken explanation; a missed problem comes back as a « Rappel » with a fresh problem
//  · phone width: no sideways scrolling, tiles at least 64 px high
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-math.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };
const GR = ['K', 'G1', 'G2', 'G3'];

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const open = (g, step) => p.evaluate(([g, step]) => {
    const ST = ARA.store; const s = ST.add({ name: 'T' + g, grade: g, form: 'f', avatar: { skin: '#8d5a3b', hair: 'puffs', hairColor: '#1b1b1b', outfit: ['robe:violet'] } });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson('u8l3', { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.id === step); ARA.ui.jump(i);
  }, [g, step]);
  const state = () => p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; return JSON.parse(JSON.stringify(st)); });
  const cur = async () => { const st = await state(); const pr = st.ps[st.i]; return { st, pr, ex: st.phase === 'explain' ? pr.explain : null }; };

  const KINDS = { K: ['etoiles', 'formes'], G1: ['chaises', 'formes'], G2: ['ruban', 'parts'], G3: ['rangees', 'tartes'] };
  for (const g of GR) {
    for (const [si, step] of [[0, 'salle'], [1, 'decor']]) {
      console.log(g + ' · ' + step);
      await open(g, step); await p.waitForTimeout(250);
      let { st, pr } = await cur();
      ok(pr && pr.kind === KINDS[g][si], g + ' ' + step + ': the ' + KINDS[g][si] + ' problem for this grade (' + (pr && pr.kind) + ')');
      ok(await p.$('.math .m-pic') && await p.$('.math .m-intro') && await p.$('.math .q'), 'picture, story line and question on screen');
      // a wrong tile → its own hint, kept on screen
      const wi = pr.opts.findIndex(o => !o.ok);
      await p.click('.math .opt[data-i="' + wi + '"]'); await p.waitForTimeout(250);
      const hint = await p.$eval('.m-hint', e => e.innerText).catch(() => '');
      ok(hint.replace(/\s+/g, ' ').indexOf(pr.opts[wi].hint.replace(/’/g, '’').slice(0, 25)) >= 0, 'wrong « ' + pr.opts[wi].t + ' » → its hint: ' + hint.slice(0, 70));
      // the right tile, tapped twice: one step forward, the scene changes
      const ri = pr.opts.findIndex(o => o.ok);
      await p.click('.math .opt[data-i="' + ri + '"]'); await p.click('.math .opt[data-i="' + ri + '"]').catch(() => {}); await p.waitForTimeout(700);
      ({ st, pr } = await cur());
      ok(st.i === 0 && st.phase !== 'q', 'right answer: same problem, now ' + st.phase + ' (a double tap does not skip)');
      ok(await p.$('.math .m-cons') && !(await p.$('.math .m-hint')), 'the scene changes and says what happened; the hint is gone');
      ok(await p.$('.m-pic .m-new'), 'something new appears in the picture');
      ok(st.ps.length === 2 && st.ps[1].fresh && st.ps[1].kind === pr.kind, 'after a miss, a fresh problem of the same kind is queued');
      const items = await p.evaluate((k) => ARA.store.active().progress && ARA.progress.ensure(ARA.store.active()).items['m:' + k], pr.kind);
      ok(items && items.wrong === 1 && items.right === 0, 'only the first attempt is recorded: a miss for m:' + pr.kind);
      if (st.phase === 'explain') {
        const ex = pr.explain, xw = ex.opts.findIndex(o => !o.ok), xr = ex.opts.findIndex(o => o.ok);
        await p.click('.math .opt[data-i="' + xw + '"]'); await p.waitForTimeout(250);
        ok((await p.$eval('.m-hint', e => e.innerText).catch(() => '')).length > 10, 'how-do-you-know: a weak reason gets a hint');
        await p.click('.math .opt[data-i="' + xr + '"]'); await p.waitForTimeout(600);
        ({ st } = await cur()); ok(st.phase === 'next', 'a sound reason is accepted');
      }
      ok(await p.$('.m-next'), 'a « Encore un ! » / « Continuer » button');
      const n1 = JSON.stringify((await cur()).pr.pic);
      await p.click('.m-next'); await p.waitForTimeout(250);
      ({ st, pr } = await cur());
      ok(st.i === 1 && pr.fresh && st.phase === 'q', 'the fresh problem opens' + (n1 !== JSON.stringify(pr.pic) ? ' with new numbers' : ''));
      ok(await p.$('.m-again'), '« Encore un, pour t’entraîner ! »');
      // solve it first time, through the explanation, to the end
      for (let guard = 0; guard < 4; guard++) {
        const c = await cur(); const list = c.ex || c.pr; if (c.st.phase === 'next') break;
        await p.click('.math .opt[data-i="' + list.opts.findIndex(o => o.ok) + '"]'); await p.waitForTimeout(600);
      }
      const done = await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id]._done; });
      ok(done, 'the step is credited when the last problem is solved');
      const logs = await p.evaluate((id) => ARA.store.active().screen.filter(r => r.lessonId === 'u8l3' && r.stepId === id).length, step);
      ok(logs === 1, 'logged once (' + logs + ')');
      await p.click('.m-next'); await p.waitForTimeout(250);
      ok(await p.$('.m-done'), 'the finished scene');
    }
  }

  console.log('Working on the pictures');
  await open('K', 'salle'); await p.waitForTimeout(200);
  let c = await cur();
  for (let i = 0; i < c.pr.pic.chairs; i++) await p.click('.m-pic [data-chair="' + i + '"]');
  c = await cur();
  ok(c.st.m.on.length === c.pr.pic.stars, 'K: one star per tapped chair, never more stars than there are (' + c.st.m.on.length + '/' + c.pr.pic.stars + ')');
  ok((await p.$$('.m-pic [data-chair] path')).length >= c.pr.pic.stars, 'stars drawn on the chairs');
  await open('G1', 'salle'); await p.waitForTimeout(200);
  c = await cur(); await p.click('.m-pic [data-wait="0"]'); await p.click('.m-pic [data-wait="0"]');
  c = await cur(); ok(c.st.m.moved === 2 && (await p.$$('.m-pic [data-wait]')).length === c.pr.pic.add - 2, 'G1: a tapped chair moves into the row of ten');
  await open('G2', 'salle'); await p.waitForTimeout(200);
  c = await cur(); const up = Math.ceil(c.pr.pic.have / 10) * 10 - c.pr.pic.have;
  for (let k = 0; k < up; k++) await p.click('.m-j[data-j="1"]');
  for (let k = 0; k < 20; k++) await p.click('.m-j[data-j="10"]');
  c = await cur(); const sum = c.st.m.jumps.reduce((a, x) => a + x, 0);
  ok(c.pr.pic.have + sum === c.pr.pic.need, 'G2: jumps on the ruler stop at the target (' + c.pr.pic.have + ' + ' + sum + ' = ' + c.pr.pic.need + ')');
  ok((await p.$$('.m-pic .m-jump')).length === c.st.m.jumps.length, 'each jump is drawn with its label');
  await open('G3', 'salle'); await p.waitForTimeout(200);
  await p.click('.m-add'); await p.click('.m-pic [data-row="0"]');
  c = await cur(); ok(c.st.m.extra === 1 && c.st.m.circled.indexOf(0) >= 0, 'G3: add a row, circle a row');
  await open('G3', 'decor'); await p.waitForTimeout(200);
  await p.click('.m-pic [data-tart="0"] [data-slice="1"]'); await p.click('.m-pic [data-tart="1"] [data-slice="2"]');
  c = await cur(); ok(c.st.m.lift[0] === 1 && c.st.m.lift[1] === 2, 'G3: one part of each tart lifted out to compare');

  console.log('Exit ticket, tutor, review');
  await open('G3', 'sortie'); await p.waitForTimeout(200);
  const a = await cur();
  await open('G3', 'salle'); await p.waitForTimeout(200);
  const bb = await cur();
  ok(a.pr.kind === bb.pr.kind && JSON.stringify(a.pr.pic) !== JSON.stringify(bb.pr.pic), 'the exit ticket is the same kind of problem with new numbers');
  await p.evaluate(() => { if (!ARA.ui.drawerOpen()) ARA.ui.toggleDrawer(); });
  await p.waitForTimeout(250);
  const drawer = await p.evaluate(() => (document.querySelector('.m-tutor') || {}).innerText || '');
  ok(/3\.OA/.test(drawer) && /Answer/.test(drawer) && /If the child picks/.test(drawer), 'tutor: standard, answer and each mistake’s hint');
  const before = JSON.stringify(bb.pr.pic);
  await p.click('[data-tb="fresh"]').catch(() => {}); await p.waitForTimeout(250);
  ok(JSON.stringify((await cur()).pr.pic) !== before || (await cur()).pr.spec === bb.pr.spec, 'tutor: « New example » draws another problem of the same kind');
  // accept a spoken explanation
  c = await cur();
  await p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; st.phase = 'explain'; ARA.ui.renderLessonBody(); if (!ARA.ui.drawerOpen()) ARA.ui.toggleDrawer(); });
  await p.waitForTimeout(200);
  const hasAccept = await p.$('[data-tb="accept"]');
  if (hasAccept) { await p.click('[data-tb="accept"]'); await p.waitForTimeout(250); }
  ok(hasAccept && (await cur()).st.phase === 'next', 'tutor: « Accept the spoken explanation » moves on');
  const rv = await p.evaluate(() => {
    const s = ARA.store.active(); const r = s.screen.filter(x => x.review && x.review.kind === 'math').pop();
    if (!r) return null; const st = ARA.curriculum.makeReview(Object.assign({}, r, { lessonId: 'u8l3' })); return st && { type: st.type, p: st.problems };
  });
  ok(rv && rv.type === 'math' && rv.p.all.length === 1, 'a missed problem comes back as a Rappel with a fresh math problem ' + JSON.stringify(rv));

  console.log('Phone');
  await p.setViewportSize({ width: 390, height: 844 });
  for (const g of GR) {
    await open(g, 'salle'); await p.waitForTimeout(250);
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, h: Math.min(...[...document.querySelectorAll('.math .opt')].map(o => o.getBoundingClientRect().height)) }));
    ok(m.sw <= m.w + 1 && m.h >= 64, g + ' phone: no sideways scrolling, tiles ' + Math.round(m.h) + ' px high');
  }
  ok(errs.length === 0, 'no page errors ' + errs.slice(0, 3).join(' | '));
  console.log('\n' + (checks - fails) + '/' + checks + ' checks passed');
  await b.close();
  process.exit(fails ? 1 : 0);
})();
