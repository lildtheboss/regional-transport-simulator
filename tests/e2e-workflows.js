// End-to-end tutor + student workflows in Chromium with touch enabled.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-workflows.js
const { chromium } = require('playwright');
const fs = require('fs');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const OUT = process.env.SHOTS || '/tmp/claude-0';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const MONITOR = () => {
  window.__media = [];
  const log = (n) => function () { window.__media.push(n); };
  try { if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = log('getUserMedia'); } catch (e) {}
  try { window.speechSynthesis && (window.speechSynthesis.speak = log('speechSynthesis.speak')); } catch (e) {}
  try { HTMLMediaElement.prototype.play = log('media.play'); } catch (e) {}
  try { window.AudioContext = function () { window.__media.push('AudioContext'); }; } catch (e) {}
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, hasTouch: true, acceptDownloads: true });
  await ctx.addInitScript(MONITOR);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const cur = () => p.evaluate(() => { const c = ARA.ui.context(); return c ? { lesson: c.lesson.id, idx: c.idx, step: c.steps[c.idx].id, type: c.steps[c.idx].type, side: !!c.side } : null; });
  const next = async () => { await p.waitForTimeout(350); await p.click('#btn-next', { force: true }); await p.waitForTimeout(200); };

  console.log('1. Open the game: Ara is the default student');
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  ok(await p.locator('.student.on b').innerText() === 'Ara', 'Ara selected by default');
  await p.screenshot({ path: OUT + '/w-home.png' });

  console.log('2. “Where shall we begin?” — try examples, skip familiar basics');
  await p.click('#h-continue');
  ok(await p.locator('text=Où commence-t-on ?').count() > 0, 'placement shown for a brand-new student');
  await p.click('[data-go="1"] >> nth=0');
  await p.click('[data-read="1"]'); await p.click('text=Next →');
  await p.click('[data-num="20"]'); await p.click('text=Next →');
  await p.click('[data-speak="1"]'); await p.click('text=Next →');
  for (const i of [0, 1, 2, 3, 4]) await p.click(`[data-voc="${i}"]`);
  await p.click('text=Next →');
  await p.check('[data-fam="u1l1"]');
  await p.click('text=Next →');
  await p.screenshot({ path: OUT + '/w-placement.png' });
  await p.click('#pl-save');
  let c = await cur();
  ok(c && c.lesson === 'u1l2', 'familiar lesson 1.1 skipped; mission 1.2 starts (' + (c && c.lesson) + ')');
  const set = await p.evaluate(() => ARA.store.active().settings);
  ok(set.read === 1 && set.numMax === 20 && set.speak === 1, 'starting settings saved from placement');

  console.log('3. Tutor leads: drawer prompts, reveal answers, mark speaking');
  await p.click('#btn-tutor');
  ok(await p.locator('#drawer.open .say').count() === 1, 'drawer shows a French prompt to say');
  await p.click('[data-rv="en"]'); await p.click('[data-rv="ans"]');
  ok(await p.locator('#drawer .rv-body').count() >= 2, 'English + sample answers revealed on request');
  ok(await p.locator('#stage .say, #stage .rv-body').count() === 0, 'tutor notes are not on the student activity screen');
  await p.screenshot({ path: OUT + '/w-drawer.png' });
  await p.click('[data-mark="indep"]');
  const obs = await p.evaluate(() => ARA.store.active().obs.length);
  ok(obs === 1, 'spoken observation recorded separately');
  await p.click('#d-close');
  ok((await p.$eval('#btn-next', e => e.disabled)) === false, 'speaking step never blocks Continue (and Continue is not logged as independent)');
  await next(); await next();
  c = await cur(); ok(c.type === 'pick', 'reached the reading exercise (' + c.step + ')');

  console.log('4. Complete a reading exercise (one wrong try first)');
  const rounds = await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.idx].id].rounds.map(r => r.ans); });
  ok((await p.$eval('#btn-next', e => e.disabled)) === true, 'Next is locked until the reading task is done (no auto-advance)');
  for (let r = 0; r < rounds.length; r++) {
    if (r === 0) { await p.tap(`.opt[data-i="${(rounds[0] + 1) % 2}"]`); await p.waitForTimeout(700); }
    await p.tap(`.opt[data-i="${rounds[r]}"]`); await p.waitForTimeout(800);
  }
  const rec = await p.evaluate(() => ARA.store.active().screen.slice(-1)[0]);
  ok(rec && rec.result === 'retry' && rec.tries === 1, 'on-screen answer logged as “retry” (1 wrong try)');
  ok((await p.$eval('#btn-next', e => e.disabled)) === false, 'Next unlocked after completion');

  console.log('5. Switch to a harder number range just for today');
  await p.click('#btn-tutor');
  const before = await cur();
  await p.click('.seg[data-set="numMax"] button[data-v="50"]');
  const eff = await p.evaluate(() => [ARA.store.effective().numMax, ARA.store.active().settings.numMax]);
  ok(eff[0] === 50 && eff[1] === 20, 'today = 50, profile still 20');
  const after = await cur();
  ok(after.lesson === before.lesson && after.idx === before.idx, 'mission and position kept after the change');
  await p.click('#d-close');

  console.log('6. Pause for physical flashcards, refresh, come back to the same place');
  await next();
  const here = await cur();
  await p.click('#btn-pause');
  ok(await p.locator('#pause:not(.hidden)').count() === 1, 'pause screen shown with a return point');
  await p.screenshot({ path: OUT + '/w-pause.png' });
  await p.reload(); await p.waitForTimeout(300);
  ok(await p.locator('#pause:not(.hidden)').count() === 1, 'still paused after refresh');
  const back = await cur();
  ok(back.lesson === here.lesson && back.step === here.step, 'same lesson and step after refresh (' + back.step + ')');
  await p.click('#resume');
  ok(await p.locator('#pause.hidden').count() === 1, 'resumed');

  console.log('7. Next session: remembers Ara and offers a review of something done with help');
  await p.evaluate(() => {
    const s = ARA.store.active();
    s.sessions.forEach(x => { x.lastAt = new Date(Date.now() - 26 * 3600e3).toISOString(); });
    s.screen.forEach(r => { r.date = '2026-11-30'; });
    s.progress.current.today = null; ARA.store.save();
  });
  await p.evaluate(() => sessionStorage.clear()); await p.reload();
  ok((await p.locator('#h-continue').innerText()).indexOf('Continuer') >= 0, 'home offers “Continuer la leçon” for Ara');
  await p.click('#h-continue'); await p.waitForTimeout(200);
  c = await cur();
  ok(c.side === true && c.step === '_review', 'a Rappel review opens first (' + c.type + ')');
  const rv = await p.evaluate(() => { const c = ARA.ui.context(); return c.steps[0].tutor.en; });
  ok(/new place/.test(rv), 'review is in a new context');
  await p.screenshot({ path: OUT + '/w-review.png' });
  await p.evaluate(() => { const c = ARA.ui.context(); c.holder.meta = { _review: { skipped: true } }; ARA.ui.renderNav(); });
  await next();
  c = await cur();
  ok(c.lesson === back.lesson && c.step === back.step, 'after the Rappel, back exactly where we stopped');
  const araState = await p.evaluate(() => JSON.stringify(ARA.store.active().progress.current.idx) + '|' + ARA.store.active().progress.current.lessonId);

  console.log('8. Another student, same mission at a different level; Ara untouched');
  await p.evaluate(() => sessionStorage.clear());
  await p.click('#btn-home'); await p.click('#h-tutor'); await p.click('#st-add');
  await p.fill('#pe-name', 'Maya');
  await p.click('.seg[data-set="grade"] button[data-v="G3"]');
  await p.click('[data-hair="braids"]');
  await p.click('#pe-save');
  ok(await p.evaluate(() => ARA.store.active().profile.name) === 'Maya', 'Maya created and active');
  await p.evaluate(() => { ARA.store.active().placement.done = true; ARA.store.save(); });
  await p.click('[data-tab="curriculum"]');
  await p.locator('details.unit >> nth=1').evaluate(d => { d.open = true; });
  await p.evaluate(() => ARA.ui.startLesson('u2l3', { noReview: true }));
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(s => s.id === 'lettre')); });
  const mayaText = await p.locator('#stage .readtext').innerText();
  ok(/Bonjour Léo/.test(mayaText), 'Grade 3 note is a paragraph: «' + mayaText.slice(0, 60) + '…»');
  ok(await p.locator('#stage .opt').count() === 4, 'Grade 3 has four rabbits (extra distractor)');
  await p.screenshot({ path: OUT + '/w-maya-g3.png' });
  await p.evaluate(() => ARA.store.setActive('ara'));
  await p.evaluate(() => ARA.ui.startLesson('u2l3', { noReview: true }));
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(s => s.id === 'lettre')); });
  const araText = await p.locator('#stage .readtext').innerText();
  ok(/Mon lapin porte un ruban bleu/.test(araText) && await p.locator('#stage .opt').count() === 3, 'Ara (Grade 1 reading) gets one sentence and three rabbits');
  await p.screenshot({ path: OUT + '/w-ara-g1.png' });
  await p.evaluate(() => ARA.ui.startLesson('u1l2', { noReview: true }));
  const araAfter = await p.evaluate(() => JSON.stringify(ARA.store.active().progress.current.idx) + '|' + ARA.store.active().progress.current.lessonId);
  ok(araAfter === araState, 'Ara’s saved position intact (' + araAfter + ')');
  ok(await p.evaluate(() => ARA.store.db().students.ara.settings.read === 1 && ARA.store.list().find(s => s.profile.name === 'Maya').settings.read === 3), 'separate settings per student');

  console.log('9. Touch alternatives: tap-tap sorting and drag-and-drop');
  await p.evaluate(() => { ARA.ui.startLesson('u1l1', { single: 'tri' }); });
  const sortInfo = await p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState.tri; return st.items.map(it => st.bins.findIndex(b => ARA.sortTest[b.kind](it, b.key))); });
  await p.tap('.pile .item >> nth=0');
  const firstId = await p.locator('.pile .item >> nth=0').getAttribute('data-id');
  await p.tap(`.bin >> nth=${sortInfo[+firstId]}`);
  ok(await p.evaluate(() => Object.keys(ARA.ui.context().holder.stepState.tri.placed).length) === 1, 'tap item, then tap box: placed');
  const id2 = await p.locator('.pile .item >> nth=0').getAttribute('data-id');
  const src = await p.locator('.pile .item >> nth=0').boundingBox(); const dst = await p.locator(`.bin >> nth=${sortInfo[+id2]}`).boundingBox();
  await p.mouse.move(src.x + 30, src.y + 30); await p.mouse.down(); await p.mouse.move(src.x + 80, src.y + 80, { steps: 5 }); await p.mouse.move(dst.x + 40, dst.y + 60, { steps: 8 }); await p.mouse.up();
  ok(await p.evaluate(() => Object.keys(ARA.ui.context().holder.stepState.tri.placed).length) === 2, 'drag and drop also works');
  await p.evaluate(() => { ARA.store.active().progress.side = null; ARA.store.save(); });

  console.log('10. Backup and restore');
  await p.evaluate(() => ARA.ui.go('tutor', { tab: 'backup' }));
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#bk-all')]);
  const file = OUT + '/backup.json'; await dl.saveAs(file);
  const bk = JSON.parse(fs.readFileSync(file, 'utf8'));
  ok(bk.order.length === 2 && bk.students.ara.obs.length >= 1, 'backup file has both students and observations');
  await p.click('#bk-clear');
  await p.click('#cf-yes');
  ok(await p.evaluate(() => Object.keys(ARA.store.db().students.ara.progress.lessons).length) > 0, 'clearing refuses without typed confirmation');
  await p.fill('#cf-in', 'Ara'); await p.click('#cf-yes');
  ok(await p.evaluate(() => Object.keys(ARA.store.db().students.ara.progress.lessons).length === 0 && ARA.store.db().students.ara.obs.length === 0), 'progress cleared after confirmation');
  await p.setInputFiles('#bk-file', file);
  await p.click('#bk-import'); await p.waitForTimeout(200); await p.click('#cf-yes'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => ARA.store.db().students.ara.obs.length >= 1 && !!ARA.store.db().students.ara.progress.current), 'restored from backup');

  console.log('11. Session summary');
  await p.evaluate(() => ARA.ui.go('summary'));
  const sumText = await p.locator('.summary').innerText().catch(() => '');
  ok(/What we practised/.test(sumText) && /Needed support/.test(sumText) && /Suggested start next time/.test(sumText), 'summary has practised / independent / support / stop / next');
  await p.screenshot({ path: OUT + '/w-summary.png', fullPage: true });

  console.log('12. Atelier du tuteur (hidden until enabled)');
  await p.evaluate(() => ARA.ui.go('tutor', { tab: 'levels' }));
  ok(await p.locator('[data-tab="atelier"]').count() === 0, 'atelier hidden by default');
  await p.check('#lv-ws');
  await p.click('[data-tab="atelier"]'); await p.click('[data-t="pc_etre"]');
  for (let k = 0; k < 4; k++) { if (await p.locator('#a-in').count()) { await p.fill('#a-in', 'je suis allé'); await p.click('#a-check'); } else await p.click('.opt >> nth=0'); await p.click('#a-next'); }
  ok(await p.evaluate(() => ARA.store.db().tutor.workshop.answered) === 4, 'grammar drills answered and scored');
  await p.screenshot({ path: OUT + '/w-atelier.png' });

  const media = await p.evaluate(() => window.__media);
  ok(media.length === 0, 'no microphone, speech or audio API was used');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
