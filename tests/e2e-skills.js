// Separate skill tracking (js/engine/skills.js), in a real browser:
//  · five strands: decoding, reading comprehension, listening, speaking & writing, math
//  · a math miss that is not a misreading keeps the reading credit; a misreading does not; math is counted apart
//  · « Read it to me » (tutor drawer) turns reading answers into listening, math stays math
//  · the reading ladder splits « I read the words » (decoding) from « I explained the meaning » (comprehension)
//  · speaking marks feed speaking & writing; older items are folded in once (no history lost)
//  · the child report and the class table show the strands
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-skills.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();

  // ---- the engine on its own ----
  const unit = await p.evaluate(() => {
    const SK = ARA.skills;
    return {
      map: ['phon:ou', 'q:lit', 'seq', 'route', 'm:read', 'build', 'create', 'm:animaux', 'm:explain', 'num:1-5', 'graph', 'c:rouge'].map(k => SK.strandOf(k)),
      aloud: ['q:inf', 'm:read', 'phon:on', 'm:mesure', 'build', 'n:chat'].map(k => SK.strandOf(k, true)),
      read: [{ hint: 'Ça, ce sont les bols qu’on a déjà.' }, { hint: 'Tu as compté tous les chats. Compte seulement…' }, { hint: 'Vérifie ton calcul : 7 + 5.' }, { hint: 'Un sac vaut 10 pommes, pas 1.' }, { hint: 'x', err: 'read' }, { hint: 'Ça, c’est…', err: 'math' }].map(SK.isReadError)
    };
  });
  ok(JSON.stringify(unit.map) === JSON.stringify(['decodage', 'comprehension', 'comprehension', 'comprehension', 'comprehension', 'expression', 'expression', 'maths', 'maths', 'maths', 'maths', null]), 'item keys map to the five strands (vocabulary stays apart): ' + unit.map.join(','));
  ok(JSON.stringify(unit.aloud) === JSON.stringify(['ecoute', 'ecoute', 'ecoute', 'maths', 'expression', 'ecoute']), 'read aloud: reading becomes listening, math and speaking stay: ' + unit.aloud.join(','));
  ok(JSON.stringify(unit.read) === JSON.stringify([true, true, false, false, true, false]), 'reading errors in math are told apart from calculation errors');

  // an existing profile with older items: folded in once
  const mig = await p.evaluate(() => {
    const ST = ARA.store; const s = ST.add({ name: 'Ancien', grade: 'G1', form: 'm' });
    s.items = { 'q:lit': { box: 3, right: 3, wrong: 1, hist: [1, 1, 0, 1] }, 'm:animaux': { box: 2, right: 1, wrong: 1, hist: [1, 0] }, 'c:rouge': { box: 1, right: 1, wrong: 0, hist: [1] } };
    delete s.skills; ST.save();
    const r = ARA.skills.report(s); const g = (k) => r.find(x => x.id === k);
    const once = ARA.skills.report(s); ARA.store.remove ? 0 : 0;
    return { comp: [g('comprehension').n, g('comprehension').right], math: [g('maths').n, g('maths').right], again: once.find(x => x.id === 'comprehension').n, id: s.id };
  });
  ok(mig.comp.join() === '4,3' && mig.math.join() === '2,1' && mig.again === 4, 'an existing profile keeps its history: comprehension 3/4, math 1/2 (counted once)');

  // ---- math in a lesson: a miss that is not a misreading ----
  const open = (g, lesson, step) => p.evaluate(([g, lesson, step]) => {
    const ST = ARA.store; const s = ST.add({ name: 'S' + g, grade: g, form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson(lesson, { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.id === step); ARA.ui.jump(i); return s.id;
  }, [g, lesson, step]);
  const cur = () => p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; const pr = st.ps[st.i]; return { opts: pr.opts.map(o => ({ ok: !!o.ok, re: ARA.skills.isReadError(o) })) }; });
  const fresh = () => p.evaluate(() => { const c = ARA.ui.context(); const step = c.steps[c.cur.idx]; const st = c.holder.stepState[step.id]; ARA.acts.math.tutorButtons(step, st).find(x => x.id === 'fresh').fn(st); ARA.store.save(); ARA.ui.renderLessonBody(); });
  const rep = () => p.evaluate(() => Object.fromEntries(ARA.skills.report(ARA.store.active(), { since: ARA.util.today() }).map(r => [r.id, [r.right, r.n]])));
  // find a problem with both a calculation miss and a misreading among its wrong tiles (K counting / G1 matching have both)
  const findMix = async () => { for (let k = 0; k < 25; k++) { const c = await cur(); if (c.opts.some(o => !o.ok && o.re) && c.opts.some(o => !o.ok && !o.re)) return c; await fresh(); await p.waitForTimeout(60); } return null; };

  await open('K', 'u8l3', 'salle');
  let c = await findMix();
  ok(!!c, 'K chairs problem with both a misreading and a calculation miss among its tiles');
  if (c) {
    const calc = c.opts.findIndex(o => !o.ok && !o.re);
    await p.click('.math .opt[data-i="' + calc + '"]'); await p.waitForTimeout(250);
    let r = await rep();
    ok(r.maths.join() === '0,1' && r.comprehension.join() === '1,1', 'a calculation miss: math 0/1, the problem was read right (comprehension 1/1) — ' + JSON.stringify(r));
    await p.click('.math .opt[data-i="' + c.opts.findIndex(o => o.ok) + '"]'); await p.waitForTimeout(600);
    r = await rep();
    ok(r.maths.join() === '0,1', 'the right answer after a miss does not count (first tries only)');
  }
  // a misreading
  await open('K', 'u8l3', 'salle'); c = await findMix();
  if (c) {
    await p.click('.math .opt[data-i="' + c.opts.findIndex(o => !o.ok && o.re) + '"]'); await p.waitForTimeout(250);
    const r = await rep();
    ok(r.maths.join() === '0,1' && r.comprehension.join() === '0,1', 'a misreading: math 0/1 and comprehension 0/1 — ' + JSON.stringify(r));
  }

  // ---- read it to me ----
  await open('G2', 'u2l2', 'maths');
  await p.evaluate(() => ARA.ui.toggleDrawer()); await p.waitForTimeout(150);
  ok(/Read it to me: off/.test(await p.textContent('#d-aloud')), 'drawer: « Read it to me » is off by default');
  await p.click('#d-aloud'); await p.waitForTimeout(150);
  ok(/ON/.test(await p.textContent('#d-aloud')) && await p.evaluate(() => ARA.skills.aloud(ARA.store.active())), 'drawer: « Read it to me » turns on (for today)');
  await p.evaluate(() => ARA.ui.closeDrawer());
  c = await cur();
  await p.click('.math .opt[data-i="' + c.opts.findIndex(o => o.ok) + '"]'); await p.waitForTimeout(500);
  let r = await rep();
  ok(r.maths.join() === '1,1' && r.ecoute.join() === '1,1' && r.comprehension[1] === 0, 'read aloud: the math counts as math, the problem counts as listening, not reading — ' + JSON.stringify(r));
  // the reading ladder while read aloud: recorded as « I read the words », credited to listening only
  const rl = await p.evaluate(() => {
    const s = ARA.store.active(), api = { s, aloud: () => ARA.skills.aloud(s), later: () => {} };
    ARA.widgets.readDone(api, { id: 'x' }, { id: 'tst-1', rung: 2, kind: 'text', q: 'Q', text: 'T' }, { tries: 0, look: [] }, true);
    const e = s.reading.log[s.reading.log.length - 1];
    return { help: e.help, aloud: e.aloud, rep: Object.fromEntries(ARA.skills.report(s, { since: ARA.util.today() }).map(r => [r.id, [r.right, r.n]])) };
  });
  ok(rl.help === 'words' && rl.aloud === 1 && rl.rep.ecoute.join() === '2,2' && rl.rep.decodage[1] === 0, 'read aloud on the reading ladder: « I read the words », counted as listening, never as decoding — ' + JSON.stringify(rl.rep));
  await p.evaluate(() => ARA.skills.setAloud(ARA.store.active(), false));

  // ---- the reading ladder: the two kinds of help ----
  const lad = await p.evaluate(() => {
    const s = ARA.store.active(), RD = ARA.reading;
    const mk = (id, rung) => ({ id, rung, kind: 'text', q: 'Q', text: 'T' });
    RD.record(s, { ch: mk('a', 2), ok: true, tries: 0 });                        // read alone
    RD.record(s, { ch: mk('b', 2), ok: true, tries: 0, help: 'words' });          // I read the words
    RD.record(s, { ch: mk('c', 2), ok: true, tries: 0, help: 'sense' });          // I explained the meaning
    return Object.fromEntries(ARA.skills.report(s, { since: ARA.util.today() }).map(r => [r.id, [r.right, r.n]]));
  });
  ok(lad.decodage.join() === '2,3' && lad.comprehension.join() === '1,2', 'reading ladder: read alone = decoding + comprehension; « I read the words » = decoding miss only; « I explained the meaning » = words read, comprehension miss — ' + JSON.stringify(lad));

  // ---- speaking marks ----
  await p.evaluate(() => ARA.ui.toggleDrawer()); await p.waitForTimeout(150);
  await p.click('[data-mark="indep"]'); await p.waitForTimeout(150); await p.click('[data-mark="help"]'); await p.waitForTimeout(150);
  r = await rep();
  ok(r.expression.join() === '1.5,2', 'speaking marks: independent = 1, with help = ½ → speaking & writing 1.5/2');
  ok(await p.$$eval('.sk-sec .sk-chip', e => e.length) === 5, 'drawer: five skill chips for today');
  await p.evaluate(() => ARA.ui.closeDrawer());

  // ---- reports ----
  const id = await p.evaluate(() => ARA.store.active().id);
  await p.evaluate((id) => ARA.ui.go('progress', { id }), id); await p.waitForTimeout(300);
  const rows = await p.$$eval('.skills-tbl tr[data-sk]', e => e.map(x => x.dataset.sk));
  ok(rows.join() === 'decodage,comprehension,ecoute,expression,maths', 'child report: the five skills, each with its own row');
  ok(/Decoding/.test(await p.textContent('#sk-report + p + table')) && await p.$('.skills-tbl .sk-dots i'), 'child report: status, accuracy and the last 10 first tries');
  await p.evaluate(() => ARA.ui.go('classProgress')); await p.waitForTimeout(300);
  const heads = await p.$$eval('table.grid th', e => e.map(x => x.textContent.trim()));
  ok(['Decoding', 'Reading comprehension', 'Listening', 'Speaking & writing', 'Math'].every(h => heads.indexOf(h) >= 0), 'class table: a column per skill');
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate((id) => ARA.ui.go('progress', { id }), id); await p.waitForTimeout(300);
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone: the report has no sideways scroll');

  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails}/${checks} checks passed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
