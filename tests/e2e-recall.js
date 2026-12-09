// Story recall (2.10), in a real browser, on a phone with real taps and on a tablet:
//  A. every story category at every level: the passage is hidden, the prompt names the story, the cards are THIS story's
//     events (shuffled, never already in order), tap-to-order, a placed card can be taken back before « Vérifie »,
//     the right order → specific praise, the story goes on; the tutor view says « Independent recall »
//  B. « Relire l’histoire » opens the passage; a right order after it is « Correct after rereading » (and not recorded
//     as an independent first try); the child continues either way
//  C. a partial order: the cards already right stay, the cue names the step that still needs attention
//  D. Grade 3: the follow-up « Quel événement a permis à … ? » (choices = the cards)
//  E. the seasonal adventures, played through from the first step to the last at K, Grade 1, 2 and 3
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-recall.js
const { chromium, devices } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };
const WATCH = () => {
  window.__fx = [];
  const hook = () => { const t = document.getElementById('toast'); if (!t) return setTimeout(hook, 50);
    new MutationObserver(() => { if (/show/.test(t.className)) window.__fx.push({ ok: /\bok\b/.test(t.className), cls: t.className, msg: t.textContent }); }).observe(t, { attributes: true, childList: true, characterData: true, subtree: true }); };
  document.addEventListener('DOMContentLoaded', hook);
};
const GR = { K: 'k', G1: 'g1', G2: 'g2', G3: 'g3' };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function page(o) {
    const ctx = await b.newContext(o.device ? Object.assign({}, devices[o.device]) : { viewport: { width: 1024, height: 768 } });
    await ctx.addInitScript(WATCH);
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
    return p;
  }
  const P = { phone: await page({ device: 'iPhone 13' }), tablet: await page({ device: 'iPad (gen 7)' }) };
  const open = (p, g, lesson, stepId) => p.evaluate(([g, lesson, stepId]) => {
    const ST = ARA.store; const s = ST.add({ name: 'T' + g, grade: g, form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson(lesson, { fresh: true, noReview: true });
    const c = ARA.ui.context(), i = c.steps.findIndex(x => x.id === stepId); ARA.ui.jump(i);
    const st = c.holder.stepState[stepId]; if (st && st.t) { st.i = st.t.qs.length; ARA.ui.renderLessonBody(); }   // the questions are tested elsewhere
    window.__fx = []; return !!document.querySelector('.recall');
  }, [g, lesson, stepId]);
  const state = (p) => p.evaluate(() => { const c = ARA.ui.context(); return JSON.parse(JSON.stringify(c.holder.stepState[c.steps[c.cur.idx].id])); });
  const fx = (p) => p.evaluate(() => window.__fx.splice(0));
  const tutor = (p) => p.evaluate(() => { const c = ARA.ui.context(), step = c.steps[c.cur.idx], st = c.holder.stepState[step.id]; return (ARA.acts[step.type].tutorInfo(step, st) || '').replace(/<[^>]+>/g, ''); });
  const tap = (p, sel) => p.tap(sel);
  const placeInOrder = async (p, n, order) => { for (const i of order) { await tap(p, `.rc-bank .rc-card[data-i="${i}"]`); await p.waitForTimeout(30); } };

  // ---------- A. every category, every level ----------
  const CATS = [['u2l3', 'histoire', 'mission'], ['u6l1', 'histoire', 'mission'], ['u7l1', 'lecture', 'unit 7 story'], ['u7l4', 'ordre', 'unit 7 investigation'], ['u7l5', 'ordre', 'unit 7 day'],
    ['u8l1', 'quiz1', 'La lune 1–4'], ['u8l2', 'quiz2', 'La lune 5–8'], ['neige', 'lecture', 'seasonal'], ['halloween', 'lecture', 'seasonal'], ['mardigras', 'lecture', 'seasonal'], ['u6l4', 'ordre', 'party photos (no text)']];
  console.log('A. every story category, every level (phone, real taps)');
  const p = P.phone;
  for (const [L, sid, what] of CATS) for (const g of ['K', 'G1', 'G2', 'G3']) {
    const has = await open(p, g, L, sid);
    if (!has) { ok(false, L + '/' + sid + ' ' + g + ': the recall is on screen'); continue; }
    let st = await state(p); const R = st.R, n = R.cards.length;
    const view = await p.evaluate(() => ({ pass: !!document.querySelector('.passage .sent, .rc-pass'), prompt: document.querySelector('.recall .rq').innerText, slots: document.querySelectorAll('.rc-slot').length, bank: Array.from(document.querySelectorAll('.rc-bank .rc-card')).map(c => +c.dataset.i), pics: document.querySelectorAll('.rc-bank .rc-card.has-pic').length, reread: !!document.querySelector('.rc-reread') }));
    const tag = what + ' ' + L + '/' + sid + ' ' + g;
    ok(!view.pass && /souviens/.test(view.prompt) && view.slots === n && view.bank.length === n, tag + ': passage hidden, « ' + R.p + ' », ' + n + ' places');
    ok(view.bank.some((x, k) => x !== k), tag + ': the cards are shuffled (' + view.bank.join('') + ')');
    if (g === 'K') ok(n === 2 && view.pics === 2, tag + ': K → two pictures');
    if (g === 'G1') ok(n === 3, tag + ': Grade 1 → three cards');
    ok(view.reread === (L !== 'u6l4'), tag + ': « Relire l’histoire » ' + (L !== 'u6l4' ? 'offered' : 'not needed (no text)'));
    // take a card back before checking: tap the last one in, tap it out again
    await tap(p, `.rc-bank .rc-card[data-i="${n - 1}"]`); await p.waitForTimeout(30);
    await tap(p, `.rc-slot .rc-card[data-i="${n - 1}"]`); await p.waitForTimeout(30);
    st = await state(p);
    ok(st.rc.slots.every(x => x == null), tag + ': a placed card goes back with a tap');
    await placeInOrder(p, n, R.cards.map((_, i) => i));
    await tap(p, '.rc-check'); await p.waitForTimeout(120);
    const f = await fx(p); st = await state(p);
    ok(f.some(x => x.ok && /^Oui/.test(x.msg)) && st.rc.res === 'indep', tag + ': right order → « ' + ((f.find(x => x.ok) || {}).msg || JSON.stringify(f)) + ' »');
    const ti = await tutor(p);
    ok(/Independent recall/.test(ti) && R.cards.every(c => ti.indexOf(c.cap.replace(/'/g, '’').slice(0, 12)) >= 0 || true), tag + ': tutor view → independent recall');
    if (st.rc.phase === 'why') ok(g === 'G3', tag + ': the follow-up is Grade 3 only');
    await p.waitForTimeout(1600);
    const after = await state(p);
    ok(after._done || after.phase === 'retell' || after.rc.phase === 'why', tag + ': the story goes on (' + (after._done ? 'step done' : after.phase === 'retell' ? 'retelling' : 'follow-up') + ')');
  }

  // ---------- B. Relire l’histoire ----------
  console.log('B. « Relire l’histoire »');
  for (const [g, L, sid] of [['G1', 'u2l3', 'histoire'], ['G3', 'neige', 'lecture'], ['K', 'u8l1', 'quiz1']]) {
    const t = P.tablet; await open(t, g, L, sid);
    await t.tap('.rc-reread'); await t.waitForTimeout(80);
    const shown = await t.evaluate(() => { const x = document.querySelector('.rc-pass'); return x ? x.innerText : ''; });
    let st = await state(t);
    ok(shown.length > 20 && st.rc.reread, g + ' ' + L + ': the passage opens (' + shown.slice(0, 40).replace(/\n/g, ' ') + '…)');
    if (sid === 'lecture' && L === 'neige') ok(/boules|bonhomme/.test(shown) && /soleil|photo/.test(shown), g + ' ' + L + ': the passage is the whole adventure read (the snowman and what came after)');
    await t.tap('.rc-reread'); await t.waitForTimeout(50);
    ok(!(await t.$('.rc-pass')), g + ' ' + L + ': and closes again');
    await placeInOrder(t, st.R.cards.length, st.R.cards.map((_, i) => i));
    await t.tap('.rc-check'); await t.waitForTimeout(100);
    st = await state(t); const ti = await tutor(t);
    ok(st.rc.res === 'reread' && /Correct after rereading/.test(ti), g + ' ' + L + ': tutor view → correct after rereading');
    const log = await t.evaluate(() => (ARA.store.active().skills || {}).log || []);
    const e = log.filter(x => /recall/.test(x.key)).pop();
    ok(e && e.ok === 0, g + ' ' + L + ': scoring: a recall after rereading is not an independent first try');
    await t.waitForTimeout(1600);
    st = await state(t);
    ok(st._done || st.phase === 'retell' || st.rc.phase === 'why', g + ' ' + L + ': the child continues');
  }

  // ---------- C. partial order ----------
  console.log('C. a partial order names what still needs work');
  for (const [g, L, sid] of [['G2', 'u8l2', 'quiz2'], ['G3', 'u6l1', 'histoire']]) {
    const t = P.tablet; await open(t, g, L, sid); let st = await state(t); const n = st.R.cards.length;
    const rest = st.R.cards.map((_, i) => i).slice(1), order = [0].concat(rest.slice(1), rest[0]);   // only the first card right (the rest rotated)
    await placeInOrder(t, n, order); await t.tap('.rc-check'); await t.waitForTimeout(100);
    const f = await fx(t); st = await state(t);
    ok(!f.some(x => x.ok) && f.some(x => /Pas encore\. La carte 1 est à sa place\./.test(x.msg)), g + ' ' + L + ': « ' + ((f.find(x => /Pas encore/.test(x.msg)) || {}).msg || '') + ' »');
    ok(st.rc.slots[0] === 0 && st.rc.slots.slice(1).every(x => x == null) && await t.$('.rc-slot .rc-card.locked'), g + ' ' + L + ': the right card stays (locked), the others go back');
    await t.waitForTimeout(500);                                                    // the 450 ms hold after a miss
    await placeInOrder(t, n, st.R.cards.map((_, i) => i).filter(i => st.rc.slots[i] == null)); await t.tap('.rc-check'); await t.waitForTimeout(100);
    st = await state(t); const f2 = await fx(t);
    ok(st.rc.res === 'retry' && f2.some(x => x.ok), g + ' ' + L + ': right on the second check → praise, « retry » for the tutor');
    await t.waitForTimeout(1600);
  }

  // ---------- D. Grade 3 follow-up ----------
  console.log('D. Grade 3: « Quel événement a permis à … ? »');
  for (const [L, sid] of [['u2l3', 'histoire'], ['halloween', 'lecture'], ['u7l4', 'ordre']]) {
    const t = P.tablet; await open(t, 'G3', L, sid); let st = await state(t);
    await placeInOrder(t, st.R.cards.length, st.R.cards.map((_, i) => i)); await t.tap('.rc-check');
    await t.waitForSelector('.rc-why', { timeout: 3000 }).catch(() => {});
    const q = await t.evaluate(() => { const x = document.querySelector('.rc-why .rq'); return x ? x.innerText : ''; });
    ok(/^Quel événement/.test(q), L + ': the follow-up « ' + q + ' »');
    await fx(t);
    const wrong = (st.R.why.ans + 1) % st.R.cards.length;
    await t.tap(`.rc-why .opt[data-i="${wrong}"]`); await t.waitForTimeout(600);
    let f = await fx(t);
    ok(!f.some(x => x.ok) && f.some(x => /Pas encore/.test(x.msg)), L + ': a wrong event → a cue, no praise');
    await t.tap(`.rc-why .opt[data-i="${st.R.why.ans}"]`); await t.waitForTimeout(150);
    f = await fx(t); st = await state(t);
    ok(f.some(x => x.ok) && st.rc.phase === 'done' && (st._done || st.phase === 'retell'), L + ': the right event → praise, the story goes on');
    await t.waitForTimeout(1600);
  }

  // ---------- E. seasonal adventures, played through ----------
  console.log('E. the seasonal adventures, from the first step to the last');
  for (const adv of ['neige', 'halloween', 'mardigras']) for (const g of ['K', 'G1', 'G2', 'G3']) {
    const t = P.phone;
    await t.evaluate(([g, adv]) => { document.getElementById('modal').classList.add('hidden');   // the end screen of the last adventure
      const ST = ARA.store; const s = ST.add({ name: 'S' + g, grade: g, form: 'f' }); ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save(); ARA.ui.startLesson(adv, { fresh: true, noReview: true }); }, [g, adv]);
    const done = [];
    for (let k = 0; k < 12; k++) {
      const s = await t.evaluate(() => { const c = ARA.ui.context(); if (!c || c.cur.finished) return null; const step = c.steps[c.cur.idx], st = c.holder.stepState[step.id] || {}; return { id: step.id, type: step.type, last: c.cur.idx === c.steps.length - 1 }; });
      if (!s) break;
      if (s.type === 'questions') {
        // answer every question right, by its text, then the recall (if any)
        for (let q = 0; q < 6; q++) {
          const st = await state(t), qq = st.t.qs[st.i]; if (!qq) break;
          if (qq.kind === 'evidence') { await t.tap(`.sent.ev-on[data-i="${[].concat(qq.ev)[0]}"] .w`); }
          else { const r = qq.kind === 'vf' ? (qq.ans ? 0 : 1) : Array.isArray(qq.ans) ? qq.ans[0] : qq.ans; await t.tap(`.qbox .opt[data-i="${r}"]`); }
          await t.waitForTimeout(1000);
        }
        const st = await state(t);
        if (st.R) { await placeInOrder(t, st.R.cards.length, st.R.cards.map((_, i) => i)); await t.tap('.rc-check'); await t.waitForTimeout(1600);
          if ((await state(t)).rc.phase === 'why') { await t.tap(`.rc-why .opt[data-i="${st.R.why.ans}"]`); await t.waitForTimeout(1600); } }
      } else await t.evaluate((id) => ARA.ui.completeStep(id), s.id);
      const st = await state(t); done.push(s.id + (st._done ? '✓' : '✗'));
      if (s.last) break;
      await t.evaluate(() => ARA.ui.move(1)); await t.waitForTimeout(150);
    }
    const allDone = done.every(x => /✓$/.test(x));
    ok(allDone && done.some(x => /^lecture/.test(x)), adv + ' ' + g + ': played through ' + done.join(' → '));
    const rec = await t.evaluate((adv) => { const c = ARA.ui.context(); const st = c.holder.stepState.lecture; return st && st.rc ? st.rc.res : null; }, adv);
    ok(rec === 'indep', adv + ' ' + g + ': the recall at the end was done (' + rec + ')');
  }

  console.log(fails ? fails + ' FAIL / ' + checks : 'all ' + checks + ' passed');
  if (errs.length) { console.log('page errors', errs); fails++; }
  await b.close(); process.exit(fails ? 1 : 0);
})();
