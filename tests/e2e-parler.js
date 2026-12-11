// Speaking banks in a real browser (« Raconte la suite », js/engine/parler.js + js/activities/parler.js):
//  · the same mission step at K and at Grade 3: a different demand and different language
//  · ★ prompts are checked on screen: right first time = independent, right after a miss = with help, two misses = miss
//  · spoken prompts are marked by the tutor in the drawer (Independent / With help / Try again) and the mark decides
//    the next prompt: two independent successes on different prompts → next step; with help → same step, another
//    prompt, less support; a miss → one step lower with the frame, and the missed step comes back in another context
//  · the round ends (the step is done) and « Encore » starts a new one; progress survives a reload
//  · a tutor-selected Speaking level and « Start n★ » are honoured
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-parler.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const start = (g, les) => p.evaluate(([g, les]) => {
    const ST = ARA.store; const s = ST.add({ name: 'P' + g, grade: g, form: 'm' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson(les || 'u2l1', { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.type === 'parler'); ARA.ui.jump(i); return s.id;
  }, [g, les]);
  const scr = () => p.evaluate(() => { const e = document.querySelector('.parler'); return e ? { id: e.dataset.item, step: +e.dataset.step, support: e.dataset.support, text: e.innerText, prompt: (e.querySelector('.prompt') || {}).innerText, opts: e.querySelectorAll('.pl-opt').length, frame: !!e.querySelector('.frame') } : null; });
  const R = () => p.evaluate(() => { const s = ARA.store.active(), g = ARA.parler.gradeOf(s); return JSON.parse(JSON.stringify(ARA.parler.state(s, 'suite', g))); });
  const st = () => p.evaluate(() => JSON.parse(JSON.stringify(ARA.ui.context().holder.stepState.parler)));
  const answer = async (right) => { if (await p.evaluate(() => ARA.ui.drawerOpen())) { await p.evaluate(() => ARA.ui.closeDrawer()); await p.waitForTimeout(100); } const it = await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.parler; return ARA.parler.byId.suite.byId[st.cur.id].choose.ans; }); await p.click(`.pl-opt[data-i="${right ? it : 1 - it}"]`); };
  const drawerMark = async (m) => { if (!(await p.evaluate(() => ARA.ui.drawerOpen()))) await p.click('#btn-tutor'); await p.waitForTimeout(100); await p.click(`#drawer [data-mark="${m}"]`); await p.waitForTimeout(1100); };

  // ---- the same lesson at K and at Grade 3 ----
  const lens = await p.evaluate(() => ARA.curriculum.lessons.map(l => ({ id: l.id, n: l.steps.filter(s => s.type === 'parler').length, min: ARA.curriculum.minutes(l) })));
  ok(lens.every(l => l.n === 1 && l.min >= 45 && l.min <= 75), 'every mission has one speaking-bank step and stays 45–75 minutes');
  await start('G3'); await p.waitForTimeout(200);
  const g3 = await scr();
  await start('K'); await p.waitForTimeout(200);
  const k = await scr();
  ok(k && g3 && /^suite-k/.test(k.id) && /^suite-g3/.test(g3.id), 'K and Grade 3 get their own prompts (' + k.id + ' / ' + g3.id + ')');
  ok(k.opts === 2 && g3.opts === 2 && k.prompt !== g3.prompt, 'K « ' + k.prompt + ' » vs Grade 3 « ' + g3.prompt + ' »');
  const k3 = await p.evaluate(() => ARA.parler.items('suite', 0).find(x => x.step === 3).model), g33 = await p.evaluate(() => ARA.parler.items('suite', 3).find(x => x.step === 3).model);
  ok(/et puis/.test(k3) && /pendant que/i.test(g33) && g33.split(' ').length > 2 * k3.split(' ').length, 'different language: « ' + k3 + ' » vs « ' + g33.slice(0, 40) + '… »');
  ok(!/\b(the|and|you|tutor|touch)\b/i.test(k.text), 'the child\'s screen is French only');

  // ---- ★: independent, with help, then independent → the next step ----
  ok(k.id === 'suite-k1a' && k.step === 1, 'a new student starts at ★ with the first unseen prompt');
  await answer(true); await p.waitForTimeout(1100);
  let s1 = await scr();
  ok(s1.id === 'suite-k1b' && s1.step === 1, 'independent → another ★ prompt (' + s1.id + ')');
  await answer(false); await p.waitForTimeout(600); await answer(true); await p.waitForTimeout(1100);
  let s2 = await scr(), r = await R();
  ok(r.hist.map(x => x.res).join() === 'indep,help', 'right after a miss counts « with help »');
  ok(s2.step === 1 && s2.id !== 'suite-k1b' && s2.support === 'less', 'with help → the same step, a different prompt, less support (' + s2.id + ')');
  await answer(true); await p.waitForTimeout(1100);
  let s3 = await scr(); r = await R();
  ok(r.step === 2 && s3.step === 2 && s3.frame, 'two independent successes on different prompts → ★★ with a frame to complete (' + s3.id + ')');
  ok(/Parle avec ton tuteur ou ta tutrice/.test(s3.text) && !/Je saute et puis je tourne\./.test(s3.text.replace(/\s+/g, ' ')), 'a spoken prompt: the model answer is not on the child\'s screen');

  // ---- the drawer: the tutor marks the spoken prompt ----
  await p.click('#btn-tutor'); await p.waitForTimeout(150);
  const dr = await p.textContent('#drawer');
  ok(/Success:/.test(dr) && /Model:/.test(dr) && /Hint:/.test(dr) && /Try again/.test(dr) && /seen 3\/20/.test(dr), 'drawer: criterion, model, hint, the three marks and the coverage (3/20 seen)');
  ok(await p.locator('#drawer [data-mark="cont"], #drawer [data-mark="revisit"]').count() === 0 && await p.locator('#drawer .marks.own [data-mark]').count() === 3, 'the bank prompt replaces the general speaking marks');
  await drawerMark('miss');
  let st1 = await st(); r = await R();
  ok(st1.done === 'done' && st1._done, 'the round of four is over: the step is done');
  ok(r.revisit.length === 1 && r.revisit[0].step === 2, 'the missed ★★ is kept for a revisit');
  const obs = await p.evaluate(() => ARA.store.active().obs.slice(-1)[0]);
  ok(obs && obs.mark === 'revisit' && obs.parler && obs.parler.id === s3.id, 'the miss is logged as a spoken observation for the report');
  ok(await p.locator('.parler .done-panel #pl-again').count() === 1 && (await p.$eval('#btn-next', e => e.disabled)) === false, '« Encore » offered; Continue is open');
  await p.click('#pl-again'); await p.waitForTimeout(250);
  let s4 = await scr();
  const kindOf = (id) => p.evaluate((id) => ARA.parler.byId.suite.byId[id].kind, id);
  ok(s4.step === 2 && s4.id !== s3.id && (await kindOf(s4.id)) !== (await kindOf(s3.id)), 'next round: the missed step comes back in another context (' + s3.id + ' → ' + s4.id + ')');
  await drawerMark('miss');
  let s5 = await scr();
  ok(s5.step === 1 && s5.support === 'more', 'a miss → the scaffold: one step lower, with numbered cues');
  await answer(true); await p.waitForTimeout(1100);
  await drawerMark('help'); await p.waitForTimeout(100);
  // ---- reload: the step, the round and what was seen are kept ----
  const before = await R(), cur0 = (await st()).cur;
  await p.reload(); await p.waitForTimeout(400);
  const after = await R(), s6 = await scr();
  ok(JSON.stringify(after.seen) === JSON.stringify(before.seen) && after.step === before.step, 'reload: progress kept (' + Object.keys(after.seen).length + ' prompts seen, step ' + after.step + ')');
  ok(!cur0 || s6.id === cur0.id || (await st()).done, 'reload: the same prompt is still on screen');
  // ---- returning student: a fresh round brings unseen prompts first ----
  const seenIds = Object.keys(after.seen);
  await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.parler; st.round = null; st.cur = null; st.done = null; ARA.store.save(); ARA.ui.renderLessonBody(); });
  await p.waitForTimeout(200);
  const s7 = await scr();
  ok(seenIds.indexOf(s7.id) < 0 || (await st()).cur.why === 'revisit', 'replay: a new round opens on an unseen prompt (' + s7.id + ')');

  // ---- tutor controls: Start 3★, round length, the Speaking level ----
  if (!(await p.evaluate(() => ARA.ui.drawerOpen()))) await p.click('#btn-tutor');
  await p.click('#drawer [data-plstep="3"]'); await p.waitForTimeout(200);
  let s8 = await scr();
  ok(s8.step === 3 && (await R()).step === 3, 'Start 3★: the next prompt is a ★★★ one');
  await p.click('#drawer [data-tb="len"]'); await p.waitForTimeout(150);
  ok((await st()).round.n === 6, 'round length 4 → 6');
  await p.click('#drawer .seg[data-set="speak"] button[data-v="1"]'); await p.waitForTimeout(250);
  const s9 = await scr();
  ok(/^suite-g1/.test(s9.id) && /d’abord, puis, enfin/.test((await p.textContent('#drawer')).replace(/[«»]/g, '').replace(/\s+/g, ' ').replace(/ , /g, ', ')), 'Speaking level set to Grade 1: Grade 1 prompts and linking words (' + s9.id + ')');
  // Grade 1 ★: touch the clothes in the order heard (the doll gets dressed)
  await p.evaluate(() => { const c = ARA.ui.context(), st = c.holder.stepState.parler; ARA.parler.setStep(ARA.store.active(), 'suite', 1, 1); st.round = null; st.cur = null; ARA.store.save(); ARA.ui.renderLessonBody(); });
  await p.waitForTimeout(200);
  const o1 = await scr();
  ok(o1.step === 1 && await p.locator('.pl-ord').count() === 3, 'Grade 1 ★: three clothes to touch in order (' + o1.id + ')');
  await p.evaluate(() => ARA.ui.closeDrawer()); await p.waitForTimeout(100);
  for (let i = 0; i < 3; i++) { await p.click(`.pl-ord[data-o="${i}"]`); await p.waitForTimeout(120); }
  ok(await p.locator('.pl-ord.on').count() === 3 && await p.locator('.pl-doll .pic').count() === 1, 'the doll is dressed in that order');
  await p.waitForTimeout(1100);
  ok((await R()).hist.slice(-1)[0].res === 'indep', 'all three in order the first time = independent');

  // ---- the other two lessons, each in a mission whose story fits it, with the character's line ----
  for (const [les, bank, who] of [['u1l1', 'situation', 'lila'], ['u1l2', 'cherche', null], ['u3l2', 'cherche', null]]) {
    await start('K', les); await p.waitForTimeout(250);
    const sc = await scr(), m = await p.evaluate((les) => ARA.parler.MAP[les], les);
    const loc = await p.evaluate(() => ARA.ui.context().lesson.loc);
    ok(sc && sc.id.indexOf(bank + '-k') === 0, les + ': « ' + (await p.evaluate((b) => ARA.parler.byId[b].title, bank)) + ' » at K (' + (sc && sc.id) + ')');
    const br = await p.evaluate(() => { const e = document.querySelector('.pl-bridge'); return e ? { t: (e.querySelector('.pl-ctx') || e.querySelector('p')).innerText.trim(), pic: !!e.querySelector('.pl-who .pic, .pl-who svg') } : null; });
    ok(br && br.pic && br.t.replace(/\s+/g, '') === m.fr.replace(/\s+/g, '') && (!who || m.who === who), les + ': the story line from the mission\'s character « ' + (br && br.t) + ' »');
    const ctx = await p.evaluate((id) => { const it = ARA.parler.byId[id.split('-')[0]].byId[id]; return it.ctx || []; }, sc.id);
    const any = await p.evaluate(([b, loc]) => ARA.parler.items(b, 0).some(x => x.step === 1 && (x.ctx || []).indexOf(loc) >= 0), [bank, loc]);
    ok(!any || ctx.indexOf(loc) >= 0, les + ': the first prompt is set at the mission\'s place (' + loc + ' → ' + ctx.join('/') + ')');
    const dr = await p.evaluate(() => ARA.acts.parler.tutorInfo(ARA.ui.context().lesson.steps.find(x => x.type === 'parler'), ARA.ui.context().holder.stepState.parler));
    ok(/In the story/.test(dr), les + ': the drawer says how the prompt fits the story');
  }

  // ---- a ★ prompt never depends on a hidden line: its line is on screen, said by the mission's character ----
  const bub = async (g, les, id) => { await start(g, les); await p.waitForTimeout(200);
    await p.evaluate((id) => { const c = ARA.ui.context(), st = c.holder.stepState.parler, it = ARA.parler.byId[st.lesson].byId[id]; st.cur = { id, step: 1, support: 'cues', why: 'level', tries: 0, seq: [], worn: [], revealed: false }; ARA.ui.renderLessonBody(); }, id);
    await p.waitForTimeout(150);
    return p.evaluate(() => { const e = document.querySelector('.parler'); return { say: (e.querySelector('.pl-say') || {}).innerText, prompt: e.querySelector('.prompt').innerText, anon: !!e.querySelector('.pl-anon'), merged: !!e.querySelector('.pl-bridge.has-say') }; }); };
  let bb = await bub('G2', 'u1l1', 'situation-g2-1b');
  ok(/Je cherche un sac à dos vert/.test(bb.say) && bb.merged && /Touche ce que Madame Lila cherche/.test(bb.prompt), 'G2 ★: Madame Lila\'s line is on screen (« ' + bb.say + ' »), and the prompt names her');
  bb = await bub('K', 'u1l2', 'cherche-k1a');
  ok(/Où est le chat/.test(bb.say) && /^Écoute/.test(bb.prompt), 'K ★: the line is on screen for the tutor to read aloud');
  bb = await bub('G1', 'u1l1', 'situation-g1-1a');
  ok(/Je suis prête/.test(bb.say) && bb.anon && !bb.merged, '« Qui parle ? »: the speaker is hidden (a « ? »)');
  await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.parler; st.cur = { id: 'situation-g1-4a', step: 4, support: 'cues', why: 'level', tries: 0, seq: [], worn: [], revealed: true }; ARA.ui.renderLessonBody(); });
  await p.waitForTimeout(150);
  ok(/Inès n’a pas ses chaussures/.test(await p.textContent('.pl-reveal')), '★★★★: the new information is written in the « Nouveau ! » panel');

  ok(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${checks} checks, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
