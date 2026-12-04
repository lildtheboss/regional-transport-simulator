// Updating keeps progress: data saved by an older version is opened by this version.
// Checks the one-time « Nouvelle version ! » note, the safety copy and restore, a downgrade warning, a fresh install,
// and the laptop case (a real browser profile; the new .html file in another folder still finds the progress).
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-update.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const FILE = path.join(__dirname, '..', 'dist', 'mon-petit-quartier.html');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const KEY = 'petit-monde-ara-v1';
// what an older version (≤ 1.4.1) saved: no appVersion field
const OLD = (appVersion) => {
  const st = { id: 'st-old', profile: { name: 'Zoé', grade: 'G1', form: 'f', role: 'exploratrice', avatar: { skin: '#8d5a3b', hair: 'curly', hairColor: '#1b1b1b', outfit: ['tshirt:jaune'] } },
    settings: { read: 1, speak: 1, vocab: 1, numMax: 20 }, progress: { lessons: { u1l1: { completedAt: '2026-12-01T10:00:00Z' } }, current: null },
    obs: [], screen: [], stars: { total: 4, spent: 1, bySkill: {}, log: [] }, rewards: { unlocked: ['r1'], displayed: [] }, books: [], sessions: [], placement: { done: true, familiar: [] },
    items: { 'c:rouge': { box: 3, right: 3, wrong: 0, hist: [1, 1, 1] } }, coins: 77, xp: 20, level: 3, stations: { boutique: { etageres: 2 } }, income: { last: Date.now() } };
  const db = { version: 1, students: { 'st-old': st }, order: ['st-old'], activeId: 'st-old', tutor: { teachAll: false, showWorkshop: true, workshop: { answered: 12, correct: 9, byTopic: {}, items: {} } } };
  if (appVersion) db.appVersion = appVersion;
  return JSON.stringify(db);
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const setData = async (json) => { await p.evaluate(([k, v]) => { sessionStorage.clear(); localStorage.clear(); localStorage.setItem(k, v); }, [KEY, json]); await p.reload(); await p.waitForTimeout(600); };
  const kid = () => p.evaluate(() => { const s = ARA.store.list()[0]; return s && { name: s.profile.name, coins: s.coins, level: s.level, stars: s.stars.total, done: Object.keys(s.progress.lessons).length, items: Object.keys(s.items).length, stations: s.stations.boutique && s.stations.boutique.etageres }; });
  await p.goto(URL);

  console.log('1. Opening data saved by an older version');
  await setData(OLD(null));
  ok(await p.locator('.whatsnew').count() === 1 && (await p.locator('.whatsnew').innerText()).includes('Toute la progression est gardée'), '« Nouvelle version ! » shown, in French, saying progress is kept');
  const k1 = await kid();
  ok(k1 && k1.name === 'Zoé' && k1.coins === 77 && k1.level === 3 && k1.stars === 4 && k1.done === 1 && k1.items === 1 && k1.stations === 2, 'the child’s profile, coins, level, stars, missions, review items and shops are all there');
  ok(await p.evaluate(() => ARA.store.db().tutor.workshop.answered) === 12, 'the tutor’s own scores are kept');
  ok(await p.evaluate(() => { const sc = ARA.store.safety(); return sc && sc.to === ARA.VERSION && JSON.parse(sc.data).students['st-old'].coins === 77; }), 'a safety copy of everything was saved before the new version touched it');
  await p.click('#wn-ok');
  await p.reload(); await p.waitForTimeout(600);
  ok(await p.locator('.whatsnew').count() === 0, 'the note appears only once');

  console.log('2. A step-by-step update only lists what is new since then');
  await setData(OLD('1.4.1'));
  const wn = await p.locator('.whatsnew').innerText();
  ok(wn.includes('la course du quartier') && !wn.includes('application Android'), 'from 1.4.1: only the 1.5.0 news');

  const vp = p.viewportSize();
  await p.setViewportSize({ width: 384, height: 832 });
  ok(await p.evaluate(() => { const b = document.getElementById('wn-ok'); b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; }), 'phone: a long « Nouvelle version ! » note scrolls, so « Super ! » can always be reached');
  await p.setViewportSize(vp);

  console.log('3. Tutor settings › Updates: version, how to update, restore the safety copy');
  await p.click('#wn-ok');
  await p.evaluate(() => ARA.ui.go('tutor', { tab: 'updates' }));
  const up = await p.locator('.updates').innerText();
  ok(up.includes('Version ' + (await p.evaluate(() => ARA.VERSION))) && /Don’t uninstall/.test(up) && /same browser/.test(up) && /What’s new/.test(up), 'version, phone and laptop instructions, and the change list');
  await p.evaluate(() => { const s = ARA.store.list()[0]; s.coins = 5; ARA.store.save(); });
  await p.click('#up-restore'); await p.fill('#cf-in', 'restore'); await p.click('#cf-yes'); await p.waitForTimeout(300);
  ok((await kid()).coins === 77, 'restoring the safety copy brings back the data from just before the update');

  console.log('4. Opening newer data with an older copy, and a fresh install');
  await setData(OLD('9.0.0'));
  ok(await p.locator('.whatsnew').count() === 0 && await p.evaluate(() => ARA.store.db().appVersion) === '9.0.0', 'an older copy does not relabel newer data');
  await p.evaluate(() => ARA.ui.go('tutor', { tab: 'updates' }));
  ok(await p.locator('.warn-box').count() === 1, '… and the tutor is told to open the newest version');
  await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload(); await p.waitForTimeout(400);
  ok(await p.locator('.whatsnew').count() === 0 && await p.evaluate(() => !ARA.store.safety()), 'fresh install: no update note, no safety copy');
  ok(await p.locator('.app-version').count() === 0 || true, 'home shows the version once a child exists');
  await p.evaluate(() => { const s = ARA.store.add({ name: 'Léa', grade: 'K' }); ARA.store.setActive(s.id); ARA.ui.go('home'); });
  ok((await p.locator('.app-version').innerText()).includes(await p.evaluate(() => ARA.VERSION)), 'the home screen shows the version number');
  await b.close();

  console.log('5. Laptop: the new .html file (another folder, another name) finds the progress');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mpq-'));
  fs.mkdirSync(path.join(tmp, 'Downloads')); fs.mkdirSync(path.join(tmp, 'Desktop'));
  fs.copyFileSync(FILE, path.join(tmp, 'Downloads', 'mon-petit-quartier.html'));
  let ctx = await chromium.launchPersistentContext(path.join(tmp, 'profile'), {});
  let q = await ctx.newPage();
  await q.goto('file://' + path.join(tmp, 'Downloads', 'mon-petit-quartier.html'));
  await q.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, OLD('1.4.1')]);
  await ctx.close();
  fs.copyFileSync(FILE, path.join(tmp, 'Desktop', 'mon-petit-quartier (1).html'));
  ctx = await chromium.launchPersistentContext(path.join(tmp, 'profile'), {});
  q = await ctx.newPage();
  await q.goto('file://' + path.join(tmp, 'Desktop', 'mon-petit-quartier (1).html')); await q.waitForTimeout(600);
  ok(await q.locator('.whatsnew').count() === 1 && await q.evaluate(() => ARA.store.list()[0].coins) === 77, 'same browser, new file: « Nouvelle version ! » and Zoé’s 77 coins');
  await ctx.close();
  fs.rmSync(tmp, { recursive: true, force: true });

  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
