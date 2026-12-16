// « Le grand quiz » / « La course » ask about what THIS child met in their own lessons, not random words:
//   A. a child plays a lesson activity (one miss) → the lesson records what was covered (key, lesson, miss)
//   B. the quiz that follows asks only about those things, the miss first, and two children who did different
//      lessons get different quizzes
//   C. Tutor › Levels shows what the next quiz will ask about, and the log says how many questions came from the lessons
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-quiz-tailored.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();

  async function playLesson(name, g, lesson, stepId) {
    await p.evaluate(([name, g, lesson, stepId]) => {
      const ST = ARA.store, s = ST.add({ name, grade: g, form: 'f' }); ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
      ARA.ui.startLesson(lesson, { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === stepId));
    }, [name, g, lesson, stepId]);
    await p.waitForTimeout(200);
    const st = () => p.evaluate((id) => JSON.parse(JSON.stringify(ARA.ui.context().holder.stepState[id])), stepId);
    let s0 = await st(); const n = s0.rounds.length, done = [];
    for (let i = 0; i < n; i++) {
      s0 = await st(); const r = s0.rounds[s0.i]; if (!r) break;
      done.push({ text: r.text, right: JSON.stringify(r.textOpts ? r.right : r.opts[r.ans]) });
      if (i === 0) { await p.click(`.pick .opt[data-i="${(r.ans + 1) % r.opts.length}"]`); await p.waitForTimeout(550); }   // one miss
      await p.click(`.pick .opt[data-i="${r.ans}"]`); await p.waitForTimeout(1000);
    }
    return Object.assign(await p.evaluate(() => { const s = ARA.store.active(); return { id: s.id, covered: JSON.parse(JSON.stringify(s.covered || {})) }; }), { rounds: done });
  }
  async function quiz(n) {
    await p.evaluate(() => { const s = ARA.store.active(); ARA.store.applySettings(s, { raceStyle: 'quiz' }, 'profile'); ARA.race.ensure(s).tickets = 1; ARA.store.save(); ARA.ui.go('course', { restart: true }); });
    await p.waitForTimeout(150); await p.click('#c-start'); await p.waitForTimeout(200);
    const asked = [];
    for (let i = 0; i < n; i++) {
      const q = await p.evaluate(() => { const q = ARA.ui.raceState().q; return q && { key: q.key || null, covered: !!q.covered, missed: !!q.missed, text: q.text, ans: q.ans, right: JSON.stringify(q.textOpts ? q.textOpts[q.ans] : q.opts[q.ans]) }; });
      if (!q) break; asked.push(q);
      await p.click(`#race-q .opt[data-i="${q.ans}"]`); await p.waitForTimeout(900);
    }
    // finish the quiz (the log is written at the end)
    for (let k = 0; k < 20 && await p.evaluate(() => ARA.ui.raceState().phase !== 'end'); k++) { const a = await p.evaluate(() => ARA.ui.raceState().q.ans); await p.click(`#race-q .opt[data-i="${a}"]`); await p.waitForTimeout(900); }
    return asked;
  }

  console.log('A. a lesson records what was covered');
  const A1 = await playLesson('Ana', 'G1', 'u1l1', 'lire');
  const ka = Object.keys(A1.covered);
  ok(ka.length >= 2 && ka.every(k => A1.covered[k].L === 'u1l1') && ka.some(k => A1.covered[k].miss > 0), 'u1l1 colour picking → covered: ' + ka.map(k => k + (A1.covered[k].miss ? '(missed)' : '')).join(' '));

  console.log('B. the quiz asks about those things, the miss first');
  const qa = await quiz(6);
  const quizzable = ka.filter(k => /^(c|n|pos|num|hab|meteo|acc):/.test(k)), va = await p.evaluate(() => ARA.race.lessonVocab('u1l1'));
  const rounds = qa.filter(q => /^mq:u1l1:round:lire:r\d$/.test(q.key));
  ok(qa.length === 6 && qa.every(q => q.covered && (/^mq:u1l1:round:lire:/.test(q.key) || quizzable.indexOf(q.key) >= 0)) && new Set(rounds.map(q => q.key)).size === A1.rounds.length && qa.slice(0, A1.rounds.length).every(q => /^mq:/.test(q.key)) && va.every(k => quizzable.indexOf(k) >= 0 || qa.every(q => q.key !== k)),
    'every quiz question is a round Ana did in the lesson, asked again as it was (then only what she answered there, never another word of the lesson): ' + qa.map(q => q.key + ' « ' + q.text + ' »').join(' · '));
  ok(A1.rounds.every(r => qa.some(q => q.text === r.text && q.right === r.right)), 'each round comes back with the same words and the same right answer');
  ok(qa[0].missed && qa[0].text === A1.rounds[0].text, 'the first question is the round Ana missed (« ' + qa[0].text + ' »)');
  const quizCovered = await p.evaluate(() => Object.keys(ARA.store.active().covered || {}).length);
  ok(quizCovered === ka.length, 'the quiz’s own answers are not added to « covered in lessons »');

  const B1 = await playLesson('Bilal', 'G3', 'u2l1', 'lire');
  const kb = Object.keys(B1.covered).filter(k => /^(c|n|pos|num|hab|meteo|acc):/.test(k));
  const qb = await quiz(6);
  const vb = await p.evaluate(() => ARA.race.lessonVocab('u2l1'));
  ok(qb.every(q => q.covered && (/^mq:u2l1:round:lire:/.test(q.key) || kb.indexOf(q.key) >= 0)) && B1.rounds.every(r => qb.some(q => q.text === r.text && q.right === r.right)) && !qb.some(q => vb.indexOf(q.key) >= 0 && kb.indexOf(q.key) < 0), 'Bilal (Grade 3, the refuge lesson): the rounds he did, as they were, then only what he answered there: ' + qb.map(q => q.key).join(' '));
  ok(qb.map(q => q.key).join() !== qa.map(q => q.key).join(), 'two children, two different quizzes');

  console.log('C. the tutor sees what the quiz asks about');
  await p.evaluate(() => { ARA.ui.go('home'); ARA.ui.go('tutor', { tab: 'levels' }); }); await p.waitForTimeout(200);
  const plan = await p.locator('#lv-quizplan').innerText();
  ok(/What the next race \/ quiz asks about/.test(plan) && B1.rounds.every(r => plan.indexOf('activity (picture choice): ' + r.text) >= 0), 'Tutor › Levels lists the rounds the child just did: ' + plan.slice(plan.indexOf('):') + 2, plan.indexOf('):') + 200).replace(/\n/g, ' '));
  ok(/\(missed\)/.test(plan) && /Last one: \d+\/\d+ questions from the lessons/.test(plan), 'it marks what was missed and how many questions of the last quiz came from the lessons');

  console.log('D. the quiz asks about what the child just did in the mission: its speaking prompt, their own story, the story questions');
  await p.evaluate(() => { const ST = ARA.store, s = ST.add({ name: 'Chloé', grade: 'G2', form: 'f' }); ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets.G2, 'profile'); ST.save();
    ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'parler')); });
  await p.waitForTimeout(250);
  const said = await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.parler, it = ARA.parler.byId.situation.byId[st.cur.id]; return { ans: it.choose.ans, say: it.say, id: it.id }; });
  await p.click(`.pl-opt[data-i="${said.ans}"]`); await p.waitForTimeout(400);
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'rigolo')); }); await p.waitForTimeout(250);
  for (let i = 0; i < 8 && await p.locator('.rg-tile').count(); i++) { await p.locator('.rg-tile').nth(1).click(); await p.waitForTimeout(150); }
  const mine = await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.rigolo; return st.picks; });
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'histoire')); }); await p.waitForTimeout(250);
  for (let i = 0; i < 4; i++) {
    const a = await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.histoire, q = st && st.t.qs[st.i]; return q ? (q.kind === 'vf' ? (q.ans ? 0 : 1) : q.ans) : null; });
    if (a == null) break; await p.click(`.questions .opt[data-i="${a}"]`); await p.waitForTimeout(1100);
  }
  const work = await p.evaluate(() => ARA.store.active().work.map(e => e.kind));
  ok(work.indexOf('parler') >= 0 && work.indexOf('rigolo') >= 0 && work.filter(k => k === 'q').length >= 2, 'the mission logs what the child did: ' + work.join(' '));
  const qd = await quiz(8);
  const mq = qd.filter(q => /^mq:/.test(q.key || ''));
  ok(qd.slice(0, mq.length).every(q => /^mq:/.test(q.key)) && mq.length >= 5, 'the quiz starts with what Chloé just did (' + mq.length + '): ' + qd.map(q => q.text.slice(0, 50)).join(' · '));
  ok(mq.some(q => q.text.indexOf(said.say) >= 0 && /Madame Lila/.test(q.text)), 'her speaking prompt comes back, with Madame Lila saying it (« ' + said.say + ' »)');
  ok(mq.some(q => /^Ton histoire : .*___/.test(q.text)) && mq.some(q => /^Ton histoire : .*___/.test(q.text) && q.text.indexOf('Madame Lila met') >= 0) && !qd.some(q => /…|\.\./.test(q.text)), 'her own silly story comes back (« Ton histoire : Madame Lila met ___ »), picks ' + JSON.stringify(mine));
  ok(qd.slice(mq.length).every(q => q.covered && /^(n|c|pos|num):/.test(q.key || '')), 'then only what she answered in that mission');

  console.log(fails ? fails + ' FAIL / ' + checks : 'all ' + checks + ' passed');
  if (errs.length) { console.log('page errors', errs); fails++; }
  await b.close(); process.exit(fails ? 1 : 0);
})();
