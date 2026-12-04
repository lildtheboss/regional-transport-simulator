// The shopping basket is drag-first: drag a picture into the basket, drag it back out to take one away,
// a box of ten for big numbers, and a plain tap still works. Run: python3 tests/serve.py 8765 &  then  node tests/e2e-basket.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓', m); };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
  const open = (lesson, grade, id) => p.evaluate(([lesson, grade, id]) => { const s = ARA.store.add({ name: 'Test', grade, form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); ARA.ui.startLesson(lesson, { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => id ? x.id === id : x.type === 'pack' && (x.mode || 'list') === 'list')); }, [lesson, grade, id]);
  const basket = () => p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id].basket; });
  const drag = async (from, to) => { const a = await (await p.$(from)).boundingBox(), z = await (await p.$(to)).boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + 30, a.y + 30, { steps: 3 }); await p.mouse.move(z.x + z.width / 2, z.y + z.height / 2, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(150); };
  await open('u2l2', 'G1'); await p.waitForTimeout(200);
  ok(!(await p.$('.plus')) && !(await p.$('.rem')), 'no +1 / − buttons: pictures to drag');
  const t = await p.getAttribute('.add', 'data-t');
  await drag(`.add[data-t="${t}"]`, '.basket');
  ok((await basket())[t] === 1, 'drag a picture into the basket: one more');
  await drag(`.add[data-t="${t}"]`, '.shoplist');
  ok((await basket())[t] === 1, 'dropped outside the basket: nothing changes');
  await p.click(`.add[data-t="${t}"]`); await p.waitForTimeout(120);
  ok((await basket())[t] === 2, 'tap still adds one');
  await drag(`.bk-take[data-t="${t}"]`, '.shelf');
  ok((await basket())[t] === 1, 'drag out of the basket: one less');
  await p.click(`.bk-take[data-t="${t}"]`); await p.waitForTimeout(120);
  ok(!(await basket())[t], 'tap in the basket takes one out');
  // fill the list by dragging and check
  const list = await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id].d.list.map(l => [l.k || l.t, l.n]); });
  for (const [k, n] of list) for (let i = 0; i < n; i++) await drag(`.add[data-t="${k}"]`, '.basket');
  await p.click('.check'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => { const c = ARA.ui.context(); return !!c.holder.stepState[c.steps[c.cur.idx].id]._done; }), 'the whole list dragged in: mission step done');
  // boxes of ten for big numbers
  await open('u2l2', 'G3', 'grand'); await p.waitForTimeout(200);
  const big = await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id].d.bundles; });
  if (big) {
    const k10 = await p.getAttribute('.add10', 'data-t');
    await drag(`.add10[data-t="${k10}"]`, '.basket');
    ok((await basket())[k10] === 10, 'a box of ten dragged in: ten more');
    await drag(`.bk-take10[data-t="${k10}"]`, '.shelf');
    ok(!(await basket())[k10], 'a box of ten dragged out');
  }
  await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(150);
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone: no sideways scroll');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails} passed, ${fails} failed`); await b.close(); process.exit(fails ? 1 : 0);
})();
