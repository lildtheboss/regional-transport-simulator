// « La lune en papier » + reading colours, in a real browser:
// a whole chapter from first read to partner replay, the evidence and quiz steps, sound colours on every reading
// screen, the three colour modes, the focus reader's sound key and word workshop, and silence unless the tutor
// turns read-aloud on. Run: python3 tests/serve.py 8765 &  then  node tests/e2e-lune.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  await p.evaluate(() => {
    const s = ARA.store.add({ name: 'Test', grade: 'G2', form: 'f', avatar: { skin: '#8d5a3b', hair: 'puffs', hairColor: '#1b1b1b', outfit: ['robe:violet'] } });
    ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save();
    ARA.ui.startLesson('u8l1', { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.type === 'chapitre'); ARA.ui.jump(i);
  });
  await p.waitForTimeout(300);
  ok(await p.$('.chapitre .readtext.rt-sons .ph-c'), 'chapter paragraph is sound-coloured');
  ok(await p.$('.chapitre .ph-mute'), 'silent letters are marked');
  ok(await p.$('.ch-scene svg'), 'the stage scene is drawn');
  ok(!(await p.$('[data-say-fr]')), 'no 🔊 on the kids’ side unless the tutor turns read-aloud on');

  // play the whole chapter
  await p.click('#ch-go'); await p.waitForTimeout(150);
  for (let k = 0; k < 4; k++) {
    const did = await p.$('#ch-did');
    if (did) await did.click();
    else {
      // a wrong answer first, then the right one (option 0 is always the right one)
      const wrong = await p.$('.ch-opt:not([data-opt="0"])'); if (wrong) await wrong.click();
      await p.click('[data-opt="0"]');
    }
    await p.waitForTimeout(150);
    ok(await p.$('#ch-next'), 'sentence ' + (k + 1) + ': solved, next button shown');
    await p.click('#ch-next', { force: true }); await p.waitForTimeout(150);
  }
  ok(await p.$('#ch-done'), 'partner replay after four sentences');
  await p.click('#ch-done', { force: true }); await p.waitForTimeout(200);
  ok(await p.evaluate(() => { const b = document.querySelector('#btn-next, .next-btn, [data-act="next"]'); return !b || !b.disabled; }), 'chapter complete: Suivant is open');

  // focus reader: sound key + word workshop
  await p.evaluate(() => ARA.ui.openFocus('Sur la scène, un petit bateau en papier attend.'));
  await p.waitForTimeout(200);
  ok(await p.$('.focus-line .ph-c'), 'focus reader colours the sentence');
  const keys = await p.$$('.key-chip'); ok(keys.length >= 3, 'sound key lists the sounds in the sentence (' + keys.length + ')');
  if (keys.length) { await keys[0].click(); await p.waitForTimeout(100); ok(await p.$('.focus-line .ph-c.chosen'), 'tapping a sound picks out its letters'); }
  const w = await p.$('.focus-line [data-w]') || await p.$('.focus-line .fw');
  if (w) { await w.click(); await p.waitForTimeout(150); ok(await p.$('.focus-support .wk .wk-word .ph-c'), 'tapping a word opens the word workshop'); }
  ok(!(await p.$('#t-say, #t-sayw')), 'focus reader silent without read-aloud');
  await p.click('#t-close');

  // reading colour modes
  for (const mode of ['muettes', 'off', 'sons']) {
    await p.evaluate((m) => { ARA.store.applySettings(ARA.store.active(), { sounds: m }, 'profile'); ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'chapitre')); }, mode);
    await p.waitForTimeout(150);
    ok(await p.$('.chapitre .readtext.rt-' + mode), 'reading mode ' + mode + ' applied');
  }

  // read-aloud on → 🔊 buttons appear
  await p.evaluate(() => { ARA.store.applySettings(ARA.store.active(), { voice: true }, 'profile'); ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'chapitre')); });
  await p.waitForTimeout(150);
  const audioOn = await p.evaluate(() => ARA.audio && ARA.audio.available());
  if (audioOn) ok(await p.$('[data-say-fr]'), 'read-aloud on: 🔊 offered');

  // every step of both missions renders, the quiz and evidence steps included
  for (const id of ['u8l1', 'u8l2']) {
    await p.evaluate((id) => ARA.ui.startLesson(id, { fresh: true, noReview: true }), id);
    const n = await p.evaluate(() => ARA.ui.context().steps.length);
    for (let i = 0; i < n; i++) {
      await p.evaluate((i) => ARA.ui.jump(i), i); await p.waitForTimeout(60);
      const empty = await p.evaluate(() => { const m = document.querySelector('#stage, .stage, main'); return !m || m.textContent.trim().length < 10; });
      ok(!empty, id + ' step ' + i + ' renders');
    }
  }
  // phone: no sideways scroll on a chapter
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate(() => { ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'chapitre')); });
  await p.waitForTimeout(200);
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), 'phone: no sideways scroll');

  ok(errs.length === 0, 'no page errors: ' + errs.join(' | '));
  console.log(`${checks} checks, ${fails} failures`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
