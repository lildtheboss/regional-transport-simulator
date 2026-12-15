// Every speaking prompt (3 lessons × 4 grades × 20) on a phone (390 px wide): nothing wider than the screen.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-phone.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
  // every ★…★★★★★ item of every bank and grade, rendered at phone width: which ones are wider than the screen?
  const r = await p.evaluate(async () => {
    const sleep = (ms) => new Promise(r => setTimeout(r, ms)); const out = [];
    const S = ARA.store.add({ name: 'P', grade: 'G2' }); ARA.store.setActive(S.id); S.placement.done = true; ARA.store.save();
    for (const [bank, les] of [['suite', 'u2l1'], ['cherche', 'u1l2'], ['situation', 'u1l1']]) for (let g = 0; g < 4; g++) {
      ARA.store.applySettings(S, ARA.store.presets[['K', 'G1', 'G2', 'G3'][g]], 'profile');
      for (const it of ARA.parler.items(bank, g)) {
        ARA.ui.startLesson(les, { fresh: true, noReview: true }); const c = ARA.ui.context(); const i = c.steps.findIndex(x => x.id === 'parler');
        ARA.ui.jump(i); await sleep(5);
        const ps = c.holder.stepState.parler; ps.cur = { id: it.id, step: it.step, support: it.step >= 2 ? 'frame' : null, tries: 0, seq: [], worn: [], revealed: false };
        ARA.ui.jump(i); await sleep(10);
        if (document.querySelector('.parler') && document.querySelector('.parler').dataset.item !== it.id) { out.push('inject failed ' + it.id); continue; }
        const W = document.documentElement.clientWidth, sw = document.documentElement.scrollWidth;
        const wide = [...document.querySelectorAll('#stage .parler *')].filter(e => e.getBoundingClientRect().right > W + 4 && !e.closest('svg'));
        if (sw > W + 2 || wide.length) out.push(it.id + ' ★' + it.step + ' sw=' + sw + ' ' + wide.slice(0, 2).map(e => e.className + ':' + Math.round(e.getBoundingClientRect().right)).join(' '));
      }
    }
    return out;
  });
  const n = await p.evaluate(() => ['suite', 'cherche', 'situation'].reduce((a, bk) => a + [0, 1, 2, 3].reduce((x, g) => x + ARA.parler.items(bk, g).length, 0), 0));
  r.forEach(x => console.log('FAIL ' + x)); if (errs.length) console.log('page errors', errs.slice(0, 5));
  console.log((r.length || errs.length ? 'FAIL: ' + r.length + ' of ' : 'all ') + n + ' speaking prompts fit a phone screen');
  await b.close(); process.exit(r.length || errs.length ? 1 : 0);
})();
