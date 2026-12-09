// Grade 3 reading ladder (2.10): every rung takes turns between its generated question and a short-story question
//   ★ event · ★★ meaning · ★★★ cause · ★★★★ support · ★★★★★ decide (+ « Quels mots t’aident à comprendre ? »)
// In a real browser: the story is on screen, the right answer gets specific praise, the tutor sees which kind it is,
// the next question at the same rung is the other form, and a double miss shows the answer, no praise, then a direct
// question on the same story.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-g3-reading.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };
const WATCH = () => {
  window.__fx = [];
  const hook = () => { const t = document.getElementById('toast'); if (!t) return setTimeout(hook, 50);
    new MutationObserver(() => { if (/show/.test(t.className)) window.__fx.push({ ok: /\bok\b/.test(t.className), msg: t.textContent }); }).observe(t, { attributes: true, childList: true, characterData: true, subtree: true }); };
  document.addEventListener('DOMContentLoaded', hook);
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.addInitScript(WATCH);
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
  const open = (lesson, stepId, rung) => p.evaluate(([lesson, stepId, rung]) => {
    const ST = ARA.store; const s = ST.add({ name: 'T3', grade: 'G3', form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets.G3, 'profile'); ARA.reading.setRung(s, rung, 'profile'); ST.save();
    ARA.ui.startLesson(lesson, { fresh: true, noReview: true });
    const c = ARA.ui.context(), i = c.steps.findIndex(x => x.id === stepId); ARA.ui.jump(i); window.__fx = [];
  }, [lesson, stepId, rung]);
  const cur = () => p.evaluate(() => { const c = ARA.reading.current; return c && { id: c.ch.id, form: c.ch.form, rung: c.ch.rung, ans: c.ch.ans, say: c.ch.say, text: c.ch.text, q: c.ch.q, bridge: !!c.ch.bridge, evq: c.ch.evq || null, evOk: c.ch.evOk || null, ev: c.ch.ev || null, phase: c.cs.phase || 'q', story: c.ch.story || null }; });
  const fx = () => p.evaluate(() => window.__fx.splice(0));
  const click = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) throw new Error('no ' + sel); e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 })); }, sel);
  const screen = () => p.evaluate(() => document.querySelector('#rd-box').innerText);
  const tutor = () => p.evaluate(() => { const c = ARA.ui.context(), step = c.steps[c.cur.idx]; return (ARA.acts[step.type].tutorInfo(step, c.holder.stepState[step.id]) || '').replace(/<[^>]+>/g, ''); });
  const KIND = ['event', 'meaning', 'cause', 'support', 'decide'], LABEL = ['Recall an event', 'what a word means', 'Cause and effect', 'supports an idea', 'decision'];

  console.log('A. each Grade 3 rung opens with a short story, answered right');
  for (let r = 0; r < 5; r++) {
    await open('u1l1', 'lis2', r); await p.waitForTimeout(300);
    let c = await cur();
    ok(c && c.form === KIND[r] && c.story && c.rung === r, '★'.repeat(r + 1) + ': a short-story question « ' + (c && c.form) + ' »: ' + (c && c.q));
    if (!c || !c.story) continue;
    const sc = await screen();
    ok(sc.replace(/\s+/g, ' ').indexOf(c.text.slice(0, 30).replace(/'/g, '’')) >= 0 || sc.indexOf(c.text.split(' ').slice(0, 4).join(' ')) >= 0, '★'.repeat(r + 1) + ': the story is on screen');
    ok((await tutor()).indexOf(LABEL[r]) >= 0, '★'.repeat(r + 1) + ': the tutor sees the kind of question (' + LABEL[r] + ')');
    await click(`#rd-box .opt[data-i="${c.ans}"]`); await p.waitForTimeout(150);
    let f = await fx();
    ok(f.some(x => x.ok && x.msg.indexOf(c.say.replace(/\.$/, '').slice(0, 12)) >= 0), '★'.repeat(r + 1) + ': specific praise « ' + ((f.find(x => x.ok) || {}).msg || JSON.stringify(f)) + ' »');
    if (c.evOk || c.ev) {
      await p.waitForSelector('.rd-ch.ph-ev', { timeout: 3000 }).catch(() => {});
      c = await cur(); const q = await p.evaluate(() => document.querySelector('#rd-box .rq').innerText);
      ok(c.phase === 'ev' && (c.form !== 'decide' || /Quels mots t’aident à comprendre/.test(q)), '★'.repeat(r + 1) + ': step two « ' + q + ' »');
      await fx();
      if (c.evOk) await click(`.ev-opts .opt[data-i="${c.evOk.indexOf(true)}"]`); else await click(`.sent.ev-on[data-i="${c.ev[0]}"] .w`);
      await p.waitForTimeout(150); f = await fx();
      ok(f.some(x => x.ok && /^Oui/.test(x.msg)), '★'.repeat(r + 1) + ': the right words → « ' + ((f.find(x => x.ok) || {}).msg || '') + ' »');
    }
    await p.waitForTimeout(1800);
    const n = await cur();
    if (n && n.rung === r && !n.bridge) ok(n.form !== KIND[r], '★'.repeat(r + 1) + ': the next question at this rung is the other form (' + n.form + ')');
    else ok(true, '★'.repeat(r + 1) + ': (moved on: ' + (n ? n.form + ' ★' + (n.rung + 1) : 'step done') + ')');
  }

  console.log('B. a double miss on a story question');
  for (const r of [1, 3]) {
    await open('u1l1', 'lis2', r); await p.waitForTimeout(300);
    const c = await cur(); await fx();
    const wrong = (c.ans + 1) % 3;
    await click(`#rd-box .opt[data-i="${wrong}"]`); await p.waitForTimeout(600);
    await click(`#rd-box .opt[data-i="${(c.ans + 2) % 3}"]`); await p.waitForTimeout(250);
    const f = await fx(); const shown = await p.evaluate(() => !!document.querySelector('#rd-box .opt.shown'));
    ok(!f.some(x => x.ok) && shown, '★'.repeat(r + 1) + ' ' + c.form + ': two misses → the answer is shown, no praise');
    await p.waitForTimeout(2600);
    const n = await cur();
    ok(n && n.bridge && n.text === c.text && n.rung < r, '★'.repeat(r + 1) + ': then a direct question on the same story: « ' + (n && n.q) + ' »');
    const log = await p.evaluate(() => ARA.store.active().reading.log.slice(-1)[0]);
    ok(log && log.res === 'miss' && log.form === c.form, '★'.repeat(r + 1) + ': recorded as a miss of « ' + c.form + ' »');
  }

  console.log(fails ? fails + ' FAIL / ' + checks : 'all ' + checks + ' passed');
  if (errs.length) { console.log('page errors', errs); fails++; }
  await b.close(); process.exit(fails ? 1 : 0);
})();
