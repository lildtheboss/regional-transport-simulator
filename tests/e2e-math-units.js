// Math in every unit (js/engine/math-units.js + js/activities/math-draw.js), in a real browser:
//  · each place has its math step, and each grade gets its own problem (boutique: lengths · refuge: animals ·
//    marché: money · place: weather and the clock · parc: graphs · fête: sharing · Mamie Jo’s errand: money)
//  · the picture can be worked on (a tap changes it), a wrong tile shows its hint, the right tile changes the scene
//  · two misses show the answer; phone width has no sideways scrolling
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-math-units.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };
const GR = ['K', 'G1', 'G2', 'G3'];
const L = { mesure: 'u1l2', animaux: 'u2l2', monnaie: 'u3l4', meteo: 'u4l1', graphique: 'u5l3', partage: 'u6l3' };
const PIC = { mesure: ['bars', 'bars', 'bars', 'segs'], animaux: ['yard', 'match', 'pairs', 'share'], monnaie: ['coins1', 'tens', 'purse', 'change'],
  meteo: ['week', 'clock', 'clock', 'clock'], graphique: ['leaves', 'pgraph', 'bgraph', 'pgraph'], partage: ['plates', 'cake', 'grid', 'eaten'] };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const open = (g, lesson) => p.evaluate(([g, lesson]) => {
    const ST = ARA.store; const s = ST.add({ name: 'T' + g, grade: g, form: 'm' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson(lesson, { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.id === 'maths'); ARA.ui.jump(i); return i;
  }, [g, lesson]);
  const state = () => p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; return JSON.parse(JSON.stringify(st)); });

  for (const kind of Object.keys(L)) for (let gi = 0; gi < 4; gi++) {
    const g = GR[gi];
    const idx = await open(g, L[kind]); await p.waitForTimeout(250);
    let st = await state(), pr = st.ps[0];
    ok(idx >= 0 && pr.kind === kind && pr.lv === gi && pr.pic.type === PIC[kind][gi], `${L[kind]} ${g}: ${kind} level ${gi} with the ${PIC[kind][gi]} picture`);
    // the child is told what to do on the picture (it used to be written for nobody)
    const doIt = await p.$eval('.m-stage .m-do', e => e.innerText.replace(/\s+/g, ' ')).catch(() => '');
    ok(doIt.indexOf(pr.manip.slice(0, 14)) >= 0, `${g} ${kind}: under the picture « ${doIt.slice(0, 60)} »`);
    if (pr.pic.cubes) {          // the ribbon starts with no cubes: a dashed cube shows where the first one goes, each tap lays one
      const cubes = () => p.$$eval('.m-pic rect[fill="#ffd21a"], .m-pic rect[fill="#ffab91"]', r => r.length);
      ok(await p.$('.m-pic .m-ghost') && await cubes() === 0, `${g} ${kind}: an empty ribbon shows a dashed cube where the first cube goes`);
      for (let k = 0; k < 3; k++) { await p.click('.m-pic .m-hit', { force: true }); await p.waitForTimeout(60); }
      ok(await cubes() === 3 && await p.$('.m-pic .m-ghost'), `${g} ${kind}: three taps → three cubes laid end to end, and the next place is shown`);
      await p.click('.m-tools .m-reset'); await p.waitForTimeout(100);
    }
    // work on the picture: a tap or a tool changes the work state
    const before = JSON.stringify(st.m);
    const hit = await p.$('.m-pic .m-hit'), tool = await p.$('.m-tools .m-align, .m-tools .m-cj');
    if (tool) await tool.click(); else if (hit) await hit.click({ force: true });
    await p.waitForTimeout(150);
    if (hit || tool) ok(JSON.stringify((await state()).m) !== before, `${g} ${kind}: the picture can be worked on`);
    // a wrong tile: its hint
    const wi = pr.opts.findIndex(o => !o.ok);
    await p.click('.math .opt[data-i="' + wi + '"]'); await p.waitForTimeout(250);
    const hint = await p.$eval('.m-hint', e => e.innerText).catch(() => '');
    ok(hint.length > 10 && hint.replace(/\s+/g, ' ').indexOf(pr.opts[wi].hint.slice(0, 18)) >= 0, `${g} ${kind}: wrong « ${pr.opts[wi].t} » → ${hint.slice(0, 60)}`);
    // the right tile: the scene changes
    const ri = pr.opts.findIndex(o => o.ok);
    await p.click('.math .opt[data-i="' + ri + '"]'); await p.waitForTimeout(650);
    st = await state();
    ok(st.phase !== 'q' && await p.$('.math .m-cons') && await p.$('.m-pic .m-new'), `${g} ${kind}: right answer → the scene changes (« ${pr.opts[ri].t} »)`);
    ok(!gi || !!pr.explain === (st.phase === 'explain'), `${g} ${kind}: ${gi ? 'then « how do you know? »' : 'K: no explanation step'}`);
  }

  // Mamie Jo’s errand (unit 7) reuses the market money problems
  await open('G2', 'u7l3'); await p.waitForTimeout(250);
  ok((await state()).ps[0].kind === 'monnaie', 'u7l3: paying at the market (money, Grade 2)');

  // two misses: the answer is shown
  await open('G1', 'u2l2'); await p.waitForTimeout(250);
  let st = await state(); const pr = st.ps[0], wrong = pr.opts.map((o, i) => o.ok ? -1 : i).filter(i => i >= 0);
  await p.click('.math .opt[data-i="' + wrong[0] + '"]'); await p.waitForTimeout(200);
  await p.click('.math .opt[data-i="' + (wrong[1] != null ? wrong[1] : wrong[0]) + '"]'); await p.waitForTimeout(2200);
  st = await state();
  ok(st.phase !== 'q' && /La réponse/.test(await p.textContent('.m-shown').catch(() => '')), 'two misses: « La réponse : … » and the story goes on');

  // phone
  await p.setViewportSize({ width: 390, height: 844 });
  for (const kind of Object.keys(L)) {
    await open('G3', L[kind]); await p.waitForTimeout(250);
    ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone ' + kind + ': no sideways scroll');
  }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails}/${checks} checks passed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
