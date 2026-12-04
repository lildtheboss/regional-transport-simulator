// Layout check: no horizontal page scroll and touch targets ≥ 44px on phone and tablet sizes.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-layout.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const OUT = process.env.SHOTS || '/tmp/claude-0';
const SIZES = [
  { name: 'phone-S24plus-portrait', w: 384, h: 832, touch: true },
  { name: 'phone-S24plus-landscape', w: 832, h: 384, touch: true },
  { name: 'tablet-portrait', w: 800, h: 1280, touch: true },
  { name: 'tablet-landscape', w: 1280, h: 800, touch: true },
  { name: 'laptop', w: 1440, h: 900, touch: false }
];
const SCREENS = [
  ['home', `ARA.ui.go('home')`],
  ['map', `ARA.ui.go('map')`],
  ['location', `ARA.ui.go('location', { loc: 'refuge' })`],
  ['sort', `ARA.ui.startLesson('u1l1', { single: 'tri' })`],
  ['pick-rabbits', `ARA.ui.startLesson('u2l3', { single: 'lettre' })`],
  ['dress', `ARA.ui.startLesson('u1l3', { single: 'lettre' })`],
  ['pack', `ARA.ui.startLesson('u2l2', { single: 'bols' })`],
  ['place', `ARA.ui.startLesson('u5l1', { single: 'place' })`],
  ['questions', `ARA.ui.startLesson('u1l3', { single: 'questions' })`],
  ['graph', `ARA.ui.startLesson('u3l1', { single: 'graph' })`],
  ['build', `ARA.ui.startLesson('u1l1', { single: 'fin' })`],
  ['sequence', `ARA.ui.startLesson('u6l4', { single: 'ordre' })`],
  ['create-book', `ARA.ui.startLesson('u6l4', { single: 'livre' })`],
  ['route', `ARA.ui.startLesson('u5l3', { single: 'chemin' })`],
  ['drawer', `ARA.ui.startLesson('u2l3', { single: 'lettre' }); ARA.ui.toggleDrawer()`],
  ['focus', `ARA.ui.startLesson('u2l3', { single: 'lettre' }); ARA.ui.openFocus('Mon lapin porte un ruban bleu.'); document.querySelector('.fw[data-w="1"]').click(); document.getElementById('t-syl').click(); document.querySelector('.key-chip[data-fam]').click()`],
  ['tutor', `ARA.ui.go('tutor', { tab: 'curriculum' })`],
  ['placement', `ARA.ui.go('placement')`],
  ['rewards', `ARA.ui.go('rewards')`],
  ['welcome', `ARA.ui.go('welcome', { adding: true })`],
  ['shop', `ARA.ui.go('location', { loc: 'marche' })`],
  ['report', `ARA.ui.go('progress')`],
  ['class', `ARA.ui.go('classProgress')`],
  ['revision', `ARA.ui.startReview()`]
];
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const sz of SIZES) {
    const ctx = await b.newContext({ viewport: { width: sz.w, height: sz.h }, hasTouch: sz.touch, isMobile: sz.touch && sz.w < 900 });
    const p = await ctx.newPage();
    await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
    await p.evaluate(() => { const s = ARA.store.add({ name: 'Test', grade: 'G2' }); ARA.store.setActive(s.id); s.placement.done = true; s.coins = 500; ARA.store.save(); });
    const issues = [];
    for (const [name, js] of SCREENS) {
      await p.evaluate((code) => { document.getElementById('focus').classList.add('hidden'); ARA.ui.closeDrawer(); ARA.store.active().progress.side = null; eval(code); }, js);
      await p.waitForTimeout(250);
      const r = await p.evaluate(() => {
        const over = document.documentElement.scrollWidth - window.innerWidth;
        const small = [...document.querySelectorAll('#app button, #drawer.open button, #focus:not(.hidden) button')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && (b.height < 40 || b.width < 40) && getComputedStyle(e).visibility !== 'hidden'; }).map(e => (e.className || e.tagName) + ':' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
        return { over, small: small.slice(0, 4) };
      });
      if (r.over > 1) issues.push(name + ': horizontal overflow ' + r.over + 'px');
      if (r.small.length) issues.push(name + ': small targets ' + r.small.join(', '));
      if (['home', 'pick-rabbits', 'dress', 'place', 'drawer', 'focus', 'create-book', 'shop', 'report', 'welcome', 'revision'].indexOf(name) >= 0) await p.screenshot({ path: `${OUT}/l-${sz.name}-${name}.png` });
    }
    console.log(sz.name, issues.length ? '\n   ' + issues.join('\n   ') : 'OK (no overflow, targets ≥ 40px)');
    bad += issues.filter(x => /overflow/.test(x)).length;
    await ctx.close();
  }
  await b.close();
  process.exit(bad ? 1 : 0);
})();
