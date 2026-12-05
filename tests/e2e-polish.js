// Polish (Phase 7), in a real browser:
//  · seasonal mini-adventures: a home tile in season only (snow day in December, Halloween around 31 Oct), played like a
//    mission (quest bar, story, order, reading with two tries, « J’écris » with its own words), outside the mission path
//  · the pause: cards, a movement break (« Touche ta tête ! », « Encore ! »), a calm break; the time it lasted
//  · larger tiles on phones; the tutor lists the adventures (Missions)
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-polish.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const open = async (when, vp) => {
    const p = await b.newPage({ viewport: vp || { width: 1280, height: 800 } });
    p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
    await p.clock.setFixedTime(new Date(when));
    await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
    await p.evaluate(() => { const ST = ARA.store; const s = ST.add({ name: 'Pol', grade: 'G2', form: 'm' }); ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets.G2, 'profile'); ST.save(); ARA.ui.go('home'); });
    await p.waitForTimeout(200); return p;
  };

  // December: the snow day only
  let p = await open('2026-12-05T10:00:00');
  const tiles = await p.$$eval('[data-adv]', e => e.map(x => x.dataset.adv));
  ok(tiles.join() === 'neige', 'December: the « Jour de neige » tile on the home screen, nothing else (' + tiles.join() + ')');
  await p.click('[data-adv="neige"]'); await p.waitForTimeout(300);
  const L = await p.evaluate(() => { const c = ARA.ui.context(); return { id: c.lesson.id, steps: c.steps.map(s => s.id), place: document.querySelector('.topbar .title .loc').textContent }; });
  ok(L.id === 'neige' && L.steps.join() === 'intro,habille,bonhomme,lecture,ecris' && /petite aventure/.test(L.place), 'the adventure plays like a mission: ' + L.steps.join(' → '));
  ok(/bonhomme de neige/.test(await p.textContent('.quest .q-goal')) && await p.$$eval('.quest .q-pc', e => e.length) === 4, 'its own goal and four pieces in the quest bar');
  ok(await p.$('.story svg, .act svg'), 'the story opens on its snowy picture');
  // story order: the new pictures are drawn
  await p.evaluate(() => ARA.ui.jump(2)); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector('#stage').innerHTML.indexOf('#ff8a00') >= 0 || document.querySelectorAll('#stage svg').length >= 4), 'story order: the snowflake, snowman, carrot and scarf are drawn');
  // reading: two tries, then the answer
  await p.evaluate(() => ARA.ui.jump(3)); await p.waitForTimeout(300);
  const t = await p.evaluate(() => ARA.ui.context().holder.stepState.lecture.t);
  const q0 = t.qs[0], wrong = [0, 1, 2].find(i => i !== q0.ans);
  await p.click('.questions .opt[data-i="' + wrong + '"]'); await p.waitForTimeout(250);
  const other = [0, 1, 2].find(i => i !== q0.ans && i !== wrong);
  await p.click('.questions .opt[data-i="' + other + '"]'); await p.waitForTimeout(300);
  ok(await p.$('.questions .opt.shown'), 'two misses: the right answer is shown (no third guess)');
  // « J’écris » with the snow-day words
  await p.evaluate(() => ARA.ui.jump(4)); await p.waitForTimeout(300);
  const who = await p.$$eval('.wr-tile', e => e.map(x => x.textContent.trim()));
  ok(who.length === 3 && who.every(w => ['Sami', 'Mamie Jo', 'Inès'].indexOf(w) >= 0), 'J’écris: the snow-day word bank (' + who.join(', ') + ')');
  for (let k = 0; k < 4; k++) { await p.click('.wr-tile >> nth=0'); await p.waitForTimeout(80); }
  const sent = (await p.textContent('.wr-sent')).trim();
  ok(/neige|luge|flocons|bonhomme/.test(sent) || /(place|parc|cabane)/.test(sent), 'a snow-day sentence: « ' + sent + ' »');
  // finish: the mission path is untouched
  await p.evaluate(() => { const c = ARA.ui.context(); c.steps.forEach(s => { c.holder.stepState[s.id] = Object.assign(c.holder.stepState[s.id] || {}, { _done: true }); }); ARA.ui.jump(c.steps.length - 1); });
  await p.evaluate(() => document.querySelector('#btn-next').click()); await p.waitForTimeout(400);
  ok(/Quelle belle journée de neige/.test(await p.textContent('#stage')), '« Mission accomplie ! » with the adventure’s ending');
  const after = await p.evaluate(() => { const s = ARA.store.active(); return { done: !!s.progress.lessons.neige.completedAt, next: ARA.curriculum.nextLesson(s), inPath: ARA.curriculum.lessons.some(l => l.id === 'neige') }; });
  ok(after.done && after.next === 'u1l1' && !after.inPath, '▶ Jouer still goes to the next mission (« Le grand tri »); the adventure is not in the mission path');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(200);
  ok(/✓/.test(await p.textContent('[data-adv="neige"]')), 'the tile shows ✓ once played (it can be played again)');

  // the tutor: Missions lists the adventures
  await p.evaluate(() => ARA.ui.go('tutor', { tab: 'curriculum' })); await p.waitForTimeout(300);
  ok(/Seasonal mini-adventures/.test(await p.textContent('#app')) && await p.$('[data-teach="halloween"]') && await p.$('[data-teach="mardigras"]'), 'Tutor › Missions: the three adventures, ready to teach any time');

  // the pause
  await p.evaluate(() => ARA.ui.startLesson('u1l1', { fresh: true, noReview: true })); await p.waitForTimeout(300);
  await p.click('#btn-pause'); await p.waitForTimeout(200);
  ok(/On travaille avec les cartes/.test(await p.textContent('#pause')) && /min/.test(await p.textContent('.pause-clock')), '⏸ Pause: the cards pause, with the time it has lasted');
  await p.click('.pm[data-pk="bouge"]'); await p.waitForTimeout(200);
  const m1 = (await p.textContent('.move-cmd')).trim();
  const MOVES = await p.evaluate(() => ARA.continuity.moves.map(x => ARA.fr.typo(x)));
  ok(MOVES.some(x => x.replace(/\s/g, '') === m1.replace(/\s/g, '')), 'movement break: one French action « ' + m1 + ' »');
  await p.click('#p-more'); await p.waitForTimeout(200);
  ok((await p.textContent('.move-cmd')).trim() !== m1, '« Encore ! » gives another action');
  await p.click('.pm[data-pk="souffle"]'); await p.waitForTimeout(200);
  ok(await p.$('.breathe i') && /Inspire/.test(await p.textContent('#pause')), 'calm break: breathe with the circle');
  await p.click('#resume'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.querySelector('#pause').classList.contains('hidden') && !ARA.ui.context().cur.paused), 'Reprendre: back to the activity');
  await p.evaluate(() => ARA.ui.toggleDrawer()); await p.waitForTimeout(200);
  ok(await p.$('#d-pause-move') && await p.$('#d-pause-calm'), 'the tutor drawer opens a movement or a calm break');
  ok(p.errs.length === 0, 'no page errors ' + p.errs.join(' | '));
  await p.close();

  // around Halloween / Mardi gras
  p = await open('2026-10-31T10:00:00');
  ok((await p.$$eval('[data-adv]', e => e.map(x => x.dataset.adv))).join() === 'halloween', '31 October: the Halloween tile');
  await p.close();
  p = await open('2027-02-09T10:00:00');
  ok((await p.$$eval('[data-adv]', e => e.map(x => x.dataset.adv))).sort().join() === 'mardigras,neige', 'Mardi gras day (9 February): Mardi gras and the snow day');
  await p.close();
  p = await open('2026-07-01T10:00:00');
  ok(!(await p.$('[data-adv]')), 'July: no seasonal tile');
  await p.close();

  // phones: bigger tiles, no sideways scroll in the adventures
  p = await open('2026-12-05T10:00:00', { width: 390, height: 844 });
  await p.evaluate(() => { const ST = ARA.store; ST.applySettings(ST.active(), ST.presets.K, 'profile'); ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); ARA.ui.jump(ARA.ui.context().steps.findIndex(x => x.id === 'tri')); });
  await p.waitForTimeout(300);
  const cardW = await p.$$eval('.pile .card', e => Math.min(...e.map(x => x.getBoundingClientRect().width)));
  ok(cardW >= 100, 'phone: sorting cards are at least 100 px (' + Math.round(cardW) + ')');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(200);
  const tileH = await p.$$eval('.tile-big', e => Math.min(...e.map(x => x.getBoundingClientRect().height)));
  ok(tileH >= 112, 'phone: home tiles are at least 112 px tall (' + Math.round(tileH) + ')');
  for (const id of ['neige', 'halloween', 'mardigras']) for (let i = 0; i < 5; i++) {
    await p.evaluate(([id, i]) => { ARA.ui.startLesson(id, { fresh: true, noReview: true }); ARA.ui.jump(i); }, [id, i]); await p.waitForTimeout(120);
    if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) ok(false, 'phone ' + id + ' step ' + i + ': sideways scroll');
  }
  ok(true, 'phone: every step of the three adventures fits without sideways scroll');
  ok(p.errs.length === 0, 'no page errors ' + p.errs.join(' | '));
  console.log(`\n${checks - fails}/${checks} checks passed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
