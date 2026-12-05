// Mon personnage: the child's own place in a style they choose, every reward in its set spot, unlock from a ? spot,
// clothes ready to wear, show / put away, the simplified home screen. Run: python3 tests/serve.py 8765 &  then  node tests/e2e-moncoin.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓', m); };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate(() => { const s = ARA.store.add({ name: 'Maya', grade: 'G2', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; s.stars.total = 30; ['u1l1', 'u2l1', 'u3l1', 'u4l1', 'u5l1', 'u6l1'].forEach(id => s.progress.lessons[id] = { completedAt: new Date().toISOString() }); ARA.store.save(); ARA.ui.go('home'); });
  await p.waitForTimeout(200);
  console.log('1. Home screen');
  ok(await p.$('#h-continue') && (await p.$$('.home-tiles .tile-big:not(.season)')).length === 6, 'home: one big Jouer button and six picture tiles (plus a seasonal adventure when one is in season)');
  ok(!(await p.$('#h-rew')), 'no separate Récompenses button: rewards live in Mon personnage');
  ok(await p.$('#h-hero .home-scene'), 'home shows the child in their own place');
  console.log('2. Choose a place');
  await p.click('#h-me'); await p.waitForTimeout(200);
  ok((await p.$$('.theme-card')).length === 8, 'first visit: eight places to choose from');
  await p.click('[data-theme="ferme"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => ARA.store.active().home.theme) === 'ferme' && (await p.textContent('.topbar .loc')).includes('ferme'), 'the place is saved for this child');
  console.log('3. Every reward has a set spot');
  const spots = await p.$$eval('.my-place .home-spot', els => els.map(e => e.dataset.rid));
  const nonOutfit = await p.evaluate(() => ARA.rewards.list.filter(r => r.kind !== 'outfit').map(r => r.id));
  ok(nonOutfit.every(id => spots.includes(id)), 'every animal, decoration and picture has a ? spot before it is unlocked (' + spots.length + ')');
  await p.click('.my-place .home-spot[data-rid="a-lapin"]', { force: true }); await p.waitForTimeout(150);
  ok(await p.$('#u-buy'), 'tapping a ? spot shows the reward and its price');
  await p.click('#u-buy'); await p.waitForTimeout(200);
  ok(await p.$('.my-place .home-item[data-rid="a-lapin"]') && !(await p.$('.my-place .home-spot[data-rid="a-lapin"]')), 'unlocked: the rabbit appears in its spot');
  ok(await p.evaluate(() => ARA.store.active().stars.spent) === 4, 'paid with the existing ⭐ system');
  console.log('4. Clothes ready to wear');
  await p.click('.ward[data-rid="o-bottes-rose"]'); await p.waitForTimeout(150); await p.click('#u-buy'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => ARA.store.active().profile.avatar.outfit.includes('bottes:rose')), 'a bought garment is put on straight away');
  ok(await p.$('.ward.prize.on'), 'and it is in the wardrobe, worn');
  console.log('5. Unlock tab: show / put away, race tickets');
  await p.click('[data-tab="unlock"]'); await p.waitForTimeout(150);
  await p.click('[data-show="a-lapin"]'); await p.waitForTimeout(150);
  ok(!(await p.$('.my-place .home-item[data-rid="a-lapin"]')), 'put away: the rabbit leaves the place');
  await p.click('[data-show="a-lapin"]'); await p.waitForTimeout(150);
  ok(await p.$('.my-place .home-item[data-rid="a-lapin"]'), 'shown again');
  ok(await p.$('#r-ticket'), 'race tickets are bought here too');
  ok(await p.evaluate(() => { ARA.ui.go('rewards'); return !!document.querySelector('[data-tab="unlock"].on'); }), 'the old Récompenses screen opens this tab');
  console.log('6. The home shows the place; every style has the same spots');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(150);
  ok(await p.$('#h-hero .home-item[data-rid="a-lapin"]'), 'home picture shows the rabbit in the child’s place');
  for (const t of ['chateau', 'arbre', 'espace', 'plage', 'boutique', 'stade', 'atelier']) {
    await p.evaluate((t) => { ARA.store.active().home.theme = t; ARA.store.save(); ARA.ui.go('avatar', { tab: 'dress' }); }, t);
    ok(await p.$('.my-place .home-item[data-rid="a-lapin"]'), t + ': the rabbit has its spot here too');
  }
  await p.setViewportSize({ width: 390, height: 844 });
  for (const [scr, code] of [['home', "ARA.ui.go('home')"], ['avatar', "ARA.ui.go('avatar', { tab: 'unlock' })"], ['theme', "ARA.ui.go('avatar', { tab: 'theme' })"]]) {
    await p.evaluate(code); await p.waitForTimeout(150);
    ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone: no sideways scroll on ' + scr);
  }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails} passed, ${fails} failed`); await b.close(); process.exit(fails ? 1 : 0);
})();
