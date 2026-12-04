// « La course du quartier »: a child plays a whole race (tickets, garage, countdown, questions, boosts, pause, podium).
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-course.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const OUT = process.env.SHOTS || '/tmp/claude-0';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const MONITOR = () => {
  window.__media = [];
  const log = (n) => function () { window.__media.push(n); };
  try { if (window.speechSynthesis) window.speechSynthesis.speak = log('speak'); } catch (e) {}
  try { HTMLMediaElement.prototype.play = log('play'); } catch (e) {}
  try { window.AudioContext = function () { window.__media.push('AudioContext'); }; } catch (e) {}
};
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1100, height: 900 }, hasTouch: true });
  await ctx.addInitScript(MONITOR);
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  await p.evaluate(() => { const s = ARA.store.add({ name: 'Zoé', grade: 'G1', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); ARA.ui.go('home'); });
  const state = () => p.evaluate(() => { const R = ARA.ui.raceState(); return R && { phase: R.phase, right: R.right, need: R.need, asked: R.asked, elapsed: R.elapsed, place: R.place, pos: R.pos }; });

  console.log('1. From the home screen to the garage');
  ok((await p.locator('#h-race').textContent()).includes('🎟 1'), 'home screen: 🏁 La course, with one ticket to start');
  await p.click('#h-race');
  ok(await p.locator('.car-pick').count() === 6, 'garage: six cars, each named by its colour (« la voiture verte »…)');
  ok((await p.locator('.garage').innerText()).includes('la voiture verte'), 'colour words agree with « voiture » (feminine)');
  ok(await p.locator('.mode-pick').count() === 4 && await p.locator('.mode-pick.on').innerText().then(t => t.includes('Normal')), 'four difficulties (Tranquille, Normal, Rapide, Champion), Normal by default');
  await p.click('[data-mode="3"]');
  ok((await p.locator('.garage').innerText()).includes('phrases plus longues'), 'Champion: starts with longer sentences');
  await p.click('[data-mode="1"]');
  const coins0 = await p.evaluate(() => ARA.store.active().coins);
  await p.click('[data-car="vert"]');
  ok(await p.evaluate(() => ARA.store.active().race.tickets) === 0, 'choosing a car uses the ticket');
  ok(await p.locator('#c-count').count() === 1, 'countdown 3, 2, 1, Partez !');
  await p.waitForTimeout(3000);
  ok((await state()).phase === 'race', 'the race starts');
  ok(await p.evaluate(() => document.querySelector('#racer0 path').getAttribute('fill')) === '#2e9e44', 'the child’s car on the track is the green one they picked');
  await p.screenshot({ path: OUT + '/race.png' });

  console.log('2. Answering: a wrong answer gives no boost, right answers move the car');
  const answer = async (right) => {
    const i = await p.evaluate((right) => { const R = ARA.ui.raceState(); const q = R.q; const n = (q.textOpts || q.opts).length; return right ? q.ans : (q.ans + 1) % n; }, right);
    await p.locator(`.race-q .opt[data-i="${i}"]`).click({ force: true });
    await p.waitForTimeout(450);
  };
  await answer(false);
  let st = await state();
  ok(st.right === 0 && st.asked === 1 && st.pos[0] === 0, 'wrong answer: no boost (the question stays)');
  ok(await p.evaluate(() => Object.values(ARA.store.active().items).some(it => it.wrong)), 'the miss is recorded for spaced review (first try only)');
  await answer(true);
  st = await state();
  ok(st.right === 1 && st.pos[0] > 0, 'right answer: the car moves forward');
  const step0 = await p.evaluate(() => ARA.ui.raceState().step);
  await answer(true); await answer(true);
  ok(await p.evaluate(() => ARA.ui.raceState().step) === step0 + 1 && (await p.locator('#c-level').innerText()).split('★').length - 1 === step0 + 2, 'two right in a row: the questions get harder (one more ★ shown)');
  ok(await p.evaluate(() => { const r = ARA.ui.raceState().recent; return r.every((x, i) => !i || x.type !== r[i - 1].type); }), 'never the same kind of question twice in a row');

  console.log('3. Pause stops the race');
  await p.click('#c-pause');
  const e1 = (await state()).elapsed; await p.waitForTimeout(1200); const e2 = (await state()).elapsed;
  ok(Math.abs(e2 - e1) < 0.05 && await p.locator('.countdown.paused').count() === 1, 'while paused the neighbours don’t move');
  await p.click('#c-pause');
  await p.waitForTimeout(500);
  ok((await state()).elapsed > e2, '… and they start again after the pause');

  console.log('4. Finish and podium');
  for (let k = 0; k < 20 && (await state()).phase === 'race' && (await state()).right < (await state()).need; k++) await answer(true);
  await p.waitForTimeout(1500);
  st = await state();
  ok(st.phase === 'end' && st.place >= 1 && st.place <= 3, 'the race ends at the finish line (place ' + st.place + ')');
  ok(await p.locator('.podium .pod').count() === 3, 'podium with three drivers');
  ok((await p.locator('.race-prize').innerText()).includes('Normal') && (await p.locator('.race-screen').innerText()).includes('Niveau atteint'), 'the podium names the difficulty and the highest ★ level reached');
  ok(await p.evaluate(() => ARA.store.active().coins) > coins0 && await p.evaluate(() => ARA.store.active().race.races) === 1, 'prize coins given and the race recorded');
  const txt = await p.locator('.race-screen').innerText();
  ok(/1re|2e|3e/.test(txt) && !/\b(place|the|you|won|race)\b/i.test(txt.replace(/La course/g, '')), 'French only (feminine ordinal 1re for Zoé)');
  await p.screenshot({ path: OUT + '/race-podium.png' });

  console.log('5. No ticket → earn or exchange one');
  await p.click('#c-again');
  ok(await p.locator('.no-ticket').count() === 1 && await p.locator('.car-pick[disabled]').count() === 6, 'without a ticket the cars are locked and the child is told how to get one');
  await p.evaluate(() => { const s = ARA.store.active(); s.stars.total += 1; ARA.store.save(); });
  await p.click('#c-rew');
  await p.click('#r-ticket');
  ok(await p.evaluate(() => ARA.store.active().race.tickets) === 1, 'Récompenses: one star buys one ticket');
  await p.evaluate(() => { ARA.store.db().tutor.teachAll = true; ARA.store.save(); ARA.ui.go('course', { restart: true }); });
  ok((await p.locator('.race-screen .loc').innerText()).includes('libres'), 'teaching mode: free races');

  console.log('6. Phone size, silence');
  await p.setViewportSize({ width: 390, height: 844 });
  await p.click('[data-car="rouge"]'); await p.waitForTimeout(3000);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'no sideways scrolling on a phone during the race');
  await p.screenshot({ path: OUT + '/race-phone.png' });
  ok(await p.evaluate(() => window.__media.length) === 0, 'no sound at all');

  console.log('7. Tutor › Levels: « Just a quiz » for a child who doesn’t like cars');
  await p.setViewportSize({ width: 1100, height: 900 });
  await p.evaluate(() => { ARA.store.db().tutor.teachAll = false; const s = ARA.store.active(); s.race.tickets = 1; ARA.store.save(); ARA.ui.go('tutor', { tab: 'levels' }); });
  await p.waitForTimeout(150);
  ok(await p.locator('[data-racestyle] button').count() === 2, 'tutor Levels tab: car race / just a quiz');
  await p.click('[data-racestyle] button[data-v="quiz"]');
  ok(await p.evaluate(() => ARA.store.active().settings.raceStyle) === 'quiz', 'saved to this child’s profile');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(150);
  const tile = await p.locator('#h-race').innerText();
  ok(tile.includes('Le quiz') && tile.includes('🧠') && !tile.includes('course'), 'home tile becomes 🧠 Le quiz');
  await p.click('#h-race'); await p.waitForTimeout(150);
  ok(await p.locator('.car-pick').count() === 0 && await p.locator('#c-start').count() === 1 && await p.locator('.mode-pick').count() === 4, 'no cars: four difficulties and « Commencer le quiz »');
  const quizTxt = await p.locator('.race-screen').innerText();
  ok(!/voiture|course/i.test(quizTxt), 'no car or race words on the quiz screen');
  const coinsQ = await p.evaluate(() => ARA.store.active().coins);
  await p.click('#c-start'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => ARA.store.active().race.tickets) === 0, 'the quiz uses a ticket like a race');
  ok(await p.locator('.track, #c-count, #c-pause').count() === 0 && await p.locator('.quiz-bar').count() === 1 && await p.locator('#race-q .opt').count() > 1, 'straight to the first question: no track, no countdown, a progress bar');
  ok(await p.locator('#race-q .readtext.rt-off').count() === 1 && await p.evaluate(() => { const rt = document.querySelector('#race-q .readtext'); const ink = getComputedStyle(rt).color; return [...rt.querySelectorAll('.ph-c, .ph-mute')].every(e => getComputedStyle(e).color === ink && !getComputedStyle(e).textDecorationLine.includes('line-through')); }), 'sound colours are off by default in quiz questions');
  await p.evaluate(() => { ARA.ui.go('tutor', { tab: 'levels' }); });
  ok(await p.locator('#lv-quizsounds').count() === 1 && !(await p.locator('#lv-quizsounds').isChecked()), 'tutor Levels: « Sound colours in quizzes » toggle, unchecked by default');
  await p.check('#lv-quizsounds');
  ok(await p.evaluate(() => ARA.store.active().settings.quizSounds) === true, 'turning it on is saved for this child');
  await p.evaluate(() => ARA.ui.go('course')); await p.waitForTimeout(150);
  ok(await p.locator('#race-q .readtext.rt-sons').count() === 1, 'turned on: the quiz question is in sound colours');
  await p.evaluate(() => { ARA.ui.go('tutor', { tab: 'levels' }); }); await p.uncheck('#lv-quizsounds');
  await p.evaluate(() => ARA.ui.go('course')); await p.waitForTimeout(150);
  ok(await p.locator('#race-q .readtext.rt-off').count() === 1, 'turned off again: plain text');
  ok(await p.evaluate(() => { const s = ARA.store.active(); ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); const i = c.steps.findIndex(x => /story|pick|questions/.test(x.type) && document); ARA.ui.jump(i); return !!document.querySelector('#stage .readtext.rt-off') && !document.querySelector('#stage .readtext.rt-sons'); }), 'lesson texts are plain too: the colours are one tap away in the sentence view');
  await p.evaluate(() => ARA.ui.go('course')); await p.waitForTimeout(150);
  await answer(false);
  ok((await state()).asked === 1 && (await state()).right === 0, 'a wrong answer: the question stays');
  for (let k = 0; k < 20 && (await state()).phase === 'race' && (await state()).right < (await state()).need; k++) await answer(true);
  await p.waitForTimeout(700);
  st = await state();
  ok(st.phase === 'end' && await p.locator('#c-medal').count() === 1, 'quiz done: a medal (' + (await p.locator('#c-medal').innerText()) + ')');
  ok((await p.locator('.race-screen').innerText()).includes('Juste du premier coup') && (await p.locator('.race-screen').innerText()).includes('Niveau atteint'), 'results: first-try answers and the highest ★ level');
  ok(await p.evaluate(() => ARA.store.active().coins) > coinsQ && await p.evaluate(() => ARA.store.active().race.quizzes) === 1, 'prize coins given and the quiz recorded');
  ok(await p.evaluate(() => ARA.store.active().race.races) === 1, 'a quiz does not count as a race (rival speeds untouched)');
  await p.setViewportSize({ width: 390, height: 844 });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'phone: no sideways scroll on the quiz results');
  await p.evaluate(() => { const s = ARA.store.active(); ARA.store.applySettings(s, { raceStyle: 'course' }, 'profile'); ARA.ui.go('home'); });
  ok((await p.locator('#h-race').innerText()).includes('La course'), 'switching back: the car race returns');
  ok(await p.evaluate(() => window.__media.length) === 0, 'still no sound at all');
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
