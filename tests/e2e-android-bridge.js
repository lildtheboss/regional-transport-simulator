// The Android app (android/) talks to the page through window.AndroidBridge. This simulates that bridge in Chromium:
// 🔊 on the tutor side goes to Android text-to-speech, backups go to the Android "save as" dialog,
// the Back button goes back one screen, and the children's screens never call speech.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-android-bridge.js   (APP_URL can point at dist/mon-petit-quartier.html)
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true });
  await ctx.addInitScript(() => {
    window.__bridge = [];
    window.AndroidBridge = { speak: (t, r) => window.__bridge.push(['speak', t, r]), saveFile: (n, t) => window.__bridge.push(['save', n, t.length]), hasVoice: () => true };
    try { if (window.speechSynthesis) window.speechSynthesis.speak = () => window.__bridge.push(['web-speech']); } catch (e) {}
  });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const calls = () => p.evaluate(() => window.__bridge.slice());
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();

  console.log('Android bridge');
  await p.evaluate(() => { ARA.store.add({ name: 'Zoé', grade: 'G1' }); ARA.store.setActive(ARA.store.list()[0].id); ARA.ui.startLesson('u7l1'); });
  await p.waitForTimeout(300);
  ok((await calls()).length === 0, 'children’s mission: no speech at all');
  await p.evaluate(() => ARA.ui.go('p_dire', { id: 'd1', tab: 'francais' }));
  await p.locator('.sayb').first().click();
  const c1 = await calls();
  ok(c1.length === 1 && c1[0][0] === 'speak' && c1[0][1].length > 3 && c1[0][2] > 0, '🔊 on the tutor side goes to Android text-to-speech (rate ' + (c1[0] && c1[0][2]) + ')');
  ok(!c1.some(x => x[0] === 'web-speech'), 'the browser speech API is not used inside the app');
  await p.evaluate(() => ARA.ui.go('tutor', { tab: 'backup' }));
  await p.locator('#bk-all').click();
  const c2 = await calls();
  ok(c2.some(x => x[0] === 'save' && /\.json$/.test(x[1]) && x[2] > 100), 'backup export opens the Android “save as” dialog');
  await p.evaluate(() => ARA.ui.go('p_dire', { id: 'd2', tab: 'essaie' }));
  ok(await p.evaluate(() => ARA.ui.androidBack()) === true, 'Back on a tutor lesson is handled by the game');
  ok(await p.locator('.dire-grid').count() === 1, '… and goes back to Mon parcours');
  await p.evaluate(() => ARA.ui.go('home'));
  await p.evaluate(() => ARA.ui.go('map'));
  ok(await p.evaluate(() => ARA.ui.androidBack()) === true && await p.locator('.home').count() === 1, 'Back on the map returns to the home screen');
  ok(await p.evaluate(() => ARA.ui.androidBack()) === false, 'Back on the home screen lets Android leave the app');
  await p.evaluate(() => ARA.ui.go('map'));
  await p.evaluate(() => ARA.ui.confirm('Test', 'Body', 'OK', () => {}));
  ok(await p.evaluate(() => ARA.ui.androidBack()) === true && await p.locator('#modal.hidden').count() === 1, 'Back closes an open pop-up first');
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
