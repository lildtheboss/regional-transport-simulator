// Questions drive the reading (2.1).
//  A. Two children go through the whole lesson « Où est le manteau de Mamie Jo ? »: a confident speaker who reads at ★
//     and a fluent decoder at ★★★★. Both read in the warm-up, in the main activities and in the exit check; their
//     answers lead to different next questions; the ladder moves by its rules; supported reading keeps its credit.
//  B. On a phone and on a tablet, with real taps: open the story → the passage and its first question are there together
//     → tap a word for its English meaning → back to the same question → answer → find the evidence in the same passage.
//     The answer moves the activity on, progress is saved once, and nothing makes a sound.
//  C. Les voyelles (home tile and inside a lesson), the tutor's reading controls, the report, the chapter reader.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-reading.js
const { chromium, devices } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const MONITOR = () => {
  window.__media = [];
  const log = (n) => function () { window.__media.push(n); };
  try { if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = log('getUserMedia'); } catch (e) {}
  try { window.speechSynthesis && (window.speechSynthesis.speak = log('speechSynthesis.speak')); } catch (e) {}
  try { HTMLMediaElement.prototype.play = log('media.play'); } catch (e) {}
  try { window.AudioContext = function () { window.__media.push('AudioContext'); }; window.webkitAudioContext = window.AudioContext; } catch (e) {}
  try { window.SpeechRecognition = window.webkitSpeechRecognition = function () { window.__media.push('SpeechRecognition'); }; } catch (e) {}
};
const errs = [];
async function open(b, o) {
  const ctx = await b.newContext(o.device ? Object.assign({}, devices[o.device]) : { viewport: o.vp || { width: 1280, height: 800 }, hasTouch: !!o.touch });
  await ctx.addInitScript(MONITOR);
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error' && !/404|favicon/.test(m.text())) errs.push('console: ' + m.text()); });
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.evaluate((o) => {
    const s = ARA.store.add({ name: o.name || 'Test', grade: o.grade || 'G1', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true;
    ARA.store.applySettings(s, { read: o.read, speak: o.speak == null ? o.read : o.speak }, 'profile');
    ARA.reading.setRung(s, o.rung, 'profile'); ARA.store.save();
  }, o);
  return p;
}
const S = (p, fn, arg) => p.evaluate(fn, arg);
const cur = (p) => p.evaluate(() => {
  const c = ARA.reading.current; if (!c) return null; const ch = c.ch, cs = c.cs;
  return { id: ch.id, kind: ch.kind, q: ch.q, rung: ch.rung, phase: cs.phase || 'q', ans: ch.ans, hasOpts: !!ch.opts, n: (ch.opts || ch.pics || []).length, obj: ch.obj, goal: ch.goal, cgoal: ch.change ? ch.change.goal : null,
    evp: ch.evp || null, evOk: ch.evOk || null, ev: ch.ev || null, bridge: !!ch.bridge, review: !!ch.review, fresh: !!ch.fresh, pinned: !!ch.pinned, bank: ch.bank || null, g: ch.g, onText: !!ch.onText, text: ch.text || ch.note || '', note: ch.note || '', opts: ch.opts || null, tutorOnly: !!c.tutorOnly };
});
const stepInfo = (p) => p.evaluate(() => { const c = ARA.ui.context(), st = c.steps[c.idx], ss = c.holder.stepState[st.id] || {}; return { id: st.id, type: st.type, done: !!ss._done, next: !document.querySelector('#btn-next').disabled, idx: c.idx, n: c.steps.length }; });
const ladder = (p) => p.evaluate(() => { const s = ARA.store.active(), R = ARA.reading.ensure(s), S2 = ARA.reading.state(s); return { rung: S2.rung, saved: R.rung, streak: S2.streak, misses: S2.misses, n: R.log.length, owed: R.owed.length, coins: s.coins, xp: s.xp, level: s.level, last: R.log[R.log.length - 1] || null, known: R.known.slice() }; });
const click = (p, sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) throw new Error('no ' + sel); e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 })); }, sel);
// one phase of the reading question on screen: right (or one wrong try first)
async function phase(p, right) {
  const c = await cur(p); if (!c) return null;
  const optSel = (i) => c.phase === 'ev' ? `.ev-opts .opt[data-i="${i}"]` : `#rd-box .opt[data-i="${i}"]`;
  if (c.phase === 'ev') {
    if (c.evp) await click(p, optSel(right ? c.evOk.indexOf(true) : c.evOk.indexOf(false)));
    else { const n = await p.locator('.sent.ev-on').count(); const bad = Array.from({ length: n }, (_, i) => i).find(i => c.ev.indexOf(i) < 0); await click(p, `.sent.ev-on[data-i="${right ? c.ev[0] : bad}"] .w`); }
  } else if (c.kind === 'act') {
    if (c.phase === 'q') await click(p, `.tray-it[data-i="${c.obj}"]`);
    const goal = c.phase === 'change' ? c.cgoal : c.goal;
    const k = right ? goal : await p.evaluate((g) => +Array.from(document.querySelectorAll('.rd-zone')).find(z => +z.dataset.k !== g).dataset.k, goal);
    await click(p, `.rd-zone[data-k="${k}"]`);
  } else await click(p, optSel(right ? c.ans : (c.ans + 1) % c.n));
  return c;
}
// answer the whole question on screen (all its phases); returns what it was
async function answer(p, o) {
  o = o || {};
  const first = await cur(p); if (!first) return null;
  if (o.wrongFirst) { await phase(p, false); await p.waitForTimeout(700); }
  for (let k = 0; k < 6; k++) {
    const c = await cur(p);
    if (!c || c.id !== first.id || c.phase === 'done') break;
    await phase(p, true);
    await p.waitForTimeout(1050);
  }
  return first;
}
const goStep = (p, id) => p.evaluate((id) => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === id)); }, id);

(async () => {
  const b = await chromium.launch();

  console.log('A. Two children, one lesson (« Où est le manteau de Mamie Jo ? »)');
  const asked = {};
  for (const prof of [{ key: 'speaker', name: 'Parleuse', read: 0, speak: 3, rung: 0 }, { key: 'decoder', name: 'Lecteur', read: 3, speak: 1, rung: 3 }]) {
    const p = await open(b, prof);
    await S(p, () => ARA.ui.startLesson('u7l1', { fresh: true, noReview: true }));
    const ids = await S(p, () => ARA.ui.context().steps.map(x => x.id + ':' + x.type));
    ok(ids[0] === 'warm:speak' && ids[1] === 'lis1:lire' && ids[ids.length - 1] === 'lis2:lire' && !ids.some(x => /:voy$/.test(x)), prof.key + ': reading is in the warm-up and the exit check, with no sound stop in the mission (' + ids.map(x => x.split(':')[0]).join(' › ') + ')');
    const seen = asked[prof.key] = [];
    // warm-up
    await goStep(p, 'lis1');
    let l0 = await ladder(p);
    let q = await answer(p); seen.push(q);
    let l1 = await ladder(p);
    ok(q.review && q.kind === 'words' && /bonnet/.test(q.opts.join(' ')) && /manteau/.test(q.opts.join(' ')) && l1.rung === l0.rung && l1.streak === l0.streak && l1.n === l0.n + 1, prof.key + ': the lesson opens with a familiar review question (hat picture, « bonnet » / « manteau ») that does not move the ladder');
    q = await answer(p); seen.push(q);
    let l2 = await ladder(p);
    ok(q.rung === prof.rung && !q.review && l2.streak === 1 && l2.coins > l1.coins, prof.key + ': then a question at the saved rung (' + (prof.rung + 1) + '★: « ' + q.q + ' ») — a first-try answer counts and pays');
    let si = await stepInfo(p);
    ok(si.done && si.next, prof.key + ': answering finishes the warm-up reading (Suivant is open, no « J’ai lu »)');
    // the story: passage and question together
    await goStep(p, 'intro');
    const story = await S(p, () => ({ pass: !!document.querySelector('.story .caption .rd-pass .sent'), q: (document.querySelector('.story #rd-box .rq') || {}).textContent || '', next: !document.querySelector('#btn-next').disabled, btns: Array.from(document.querySelectorAll('#stage button')).map(x => x.textContent).join('|') }));
    ok(story.pass && story.q && !story.next && !/J[’']ai lu|Je lis/.test(story.btns), prof.key + ': the story shows its passage and first question together (« ' + story.q + ' »), nothing to press first');
    q = await cur(p); seen.push(q);
    const before = await ladder(p);
    if (prof.key === 'decoder') ok(q.rung === 3 && /Pourquoi/.test(q.q) && q.ev && q.ev.length, 'decoder: the story asks why, then for the sentence that says so (« ' + q.q + ' »)');
    else ok(q.rung === 0 && q.onText, 'speaker: the story asks a beginner question about the same text (« ' + q.q + ' »)');
    await phase(p, true); await p.waitForTimeout(900);
    const mid = await S(p, () => ({ phase: ARA.reading.current && ARA.reading.current.cs.phase, pass: !!document.querySelector('.story .caption .rd-pass .sent'), ev: document.querySelectorAll('.story .caption .sent.ev-on').length, q: (document.querySelector('#rd-box .rq') || {}).textContent }));
    ok(mid.phase === 'ev' && mid.pass && mid.ev >= 2, prof.key + ': after the answer the same passage stays for the follow-up (« ' + mid.q + ' »), each sentence can be tapped as the evidence');
    await answer(p);
    const after = await ladder(p);
    si = await stepInfo(p);
    ok(si.done && si.next && after.n === before.n + 1, prof.key + ': the answer moves the story on and is recorded once');
    if (prof.key === 'speaker') ok(after.rung === 1 && after.last.move === 1, 'speaker: two independent first-try answers in a row → up one rung (★ → ★★)');
    else ok(after.rung === 4 && after.last.move === 1, 'decoder: two independent first-try answers in a row → up one rung (★★★★ → ★★★★★)');
    // a reading round of an ordinary activity counts too (once)
    await goStep(p, 'ecoute');
    const pk0 = await ladder(p);
    const pa = await S(p, () => { const c = ARA.ui.context(), st = c.holder.stepState.ecoute; return st.rounds[st.i].ans; });
    await click(p, `#stage .opt[data-i="${pa}"]`); await p.waitForTimeout(300);
    const pk1 = await ladder(p);
    ok(pk1.n === pk0.n + 1 && pk1.last.kind === 'lesson' && pk1.last.res === 'indep', prof.key + ': reading a description and picking the right coat counts toward the reading ladder');
    // movement: a note to read and act on
    await goStep(p, 'photofilm');
    const mv = await S(p, () => ({ q: (document.querySelector('.move-note .rq') || {}).textContent, note: (document.querySelector('.move-note .note-card') || {}).textContent, tutorOnly: !!(ARA.reading.current && ARA.reading.current.tutorOnly) }));
    ok(mv.q && mv.note && mv.tutorOnly, prof.key + ': the movement break has a note to read and act on (« ' + mv.q + ' » — « ' + mv.note.trim() + ' »)');
    seen.push({ q: mv.q, text: mv.note.trim(), kind: 'move' });
    if (prof.key === 'decoder') {
      await S(p, () => ARA.ui.toggleDrawer());
      await p.click('[data-tb="swap"]');
      const sw = await S(p, () => document.querySelector('.move-note .note-card').textContent.trim());
      ok(sw !== mv.note.trim(), 'decoder: the tutor changes one part of the note (« ' + sw + ' »)');
      const m0 = await ladder(p);
      await p.click('[data-rh=""]');
      const m1 = await ladder(p);
      await p.click('[data-rh=""]');
      const m2 = await ladder(p);
      ok(m1.n === m0.n + 1 && m2.n === m1.n && m1.last.kind === 'move', 'decoder: the tutor marks the note « Read alone »: recorded once, even if tapped twice');
      await S(p, () => ARA.ui.closeDrawer());
    }
    // exit check
    await goStep(p, 'lis2');
    if (prof.key === 'speaker') {
      // a miss → the next question takes one demand away; then the ladder is not moved by the easier one
      const e0 = await ladder(p);
      q = await answer(p, { wrongFirst: true }); seen.push(q);
      const e1 = await ladder(p);
      ok(e1.last.res === 'miss' && e1.misses === e0.misses + 1 && e1.rung === e0.rung, 'speaker: a miss at ★★ is noted (1 of 2), the rung stays');
      const br = await cur(p);
      ok(br && br.bridge && br.rung < q.rung, 'speaker: after the miss the next question is easier in ONE way (« ' + br.q + ' », ' + (br.rung + 1) + '★)');
      seen.push(await answer(p));
      const e2 = await ladder(p);
      ok(e2.rung === e1.rung && e2.streak === e1.streak && e2.misses === e1.misses, 'speaker: the easier question is practice: it does not move the ladder');
    } else {
      q = await answer(p); seen.push(q);
      const g3 = await S(p, () => ARA.readingBank.vet.filter(x => x.g === 3).map(x => x.id));
      ok(q.rung === 4 && q.bank && g3.indexOf(q.bank) >= 0 && (q.evp || q.ev), 'decoder: ★★★★★ exit clue is a Grade 3 passage of its own (« ' + q.q + ' »), then the words that helped');
      const last = await cur(p);
      ok(last && !last.bridge && last.rung === 4 && last.bank !== q.bank && (g3.indexOf(last.bank) >= 0 || /^s:/.test(last.bank)), 'decoder: after a right answer the next clue is NOT an easier one: another ★★★★★ question, a passage or (in turn) a short story (« ' + (last && last.q) + ' »)');
      seen.push(await answer(p));
      }
    si = await stepInfo(p);
    ok(si.done && si.next && /Fin de la mission/.test(await p.locator('#btn-next').textContent()), prof.key + ': acting on the last clue completes the exit check');
    // saved once, and saved for good
    const end = await ladder(p);
    const dup = await S(p, () => { const L = ARA.store.active().reading.log, seen2 = {}; return L.filter(e => { const d = seen2[e.cid]; seen2[e.cid] = 1; return d; }).length; });
    await S(p, () => { ARA.ui.renderLessonBody(); ARA.ui.jump(1); ARA.ui.jump(ARA.ui.context().steps.length - 1); });
    const again = await ladder(p);
    ok(dup === 0 && again.n === end.n && again.coins === end.coins && again.xp === end.xp, prof.key + ': every reading answer is recorded once (' + end.n + ' entries), redrawing or coming back adds nothing');
    ok(end.coins > 0 && (end.xp > 0 || end.level > 1), prof.key + ': reading earned coins and XP toward the next level (🪙 ' + end.coins + ')');
    await p.reload(); await p.waitForTimeout(300);
    const re = await ladder(p);
    ok(re.rung === end.rung && re.n === end.n && re.streak === end.streak, prof.key + ': the rung is saved between sessions (' + (re.rung + 1) + '★ after reload)');
    // the next lesson: a familiar review question first, then the saved rung
    await S(p, () => { ARA.ui.startLesson('u7l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'lis1')); });
    const r1 = await cur(p);
    const kn = await S(p, (id) => { const c = ARA.reading.current.ch; return ARA.store.active().reading.known.indexOf((c.words || [])[0]) >= 0; });
    ok(r1.review && kn, prof.key + ': the next lesson opens with a review of a word already read alone (« ' + r1.q + ' » ' + (r1.note || (r1.opts || []).join(' / ')) + ')');
    await answer(p);
    const r2 = await cur(p);
    ok(r2 && !r2.review && r2.rung === re.rung, prof.key + ': then it resumes at the saved rung (' + (re.rung + 1) + '★)');
    const med = await S(p, () => window.__media);
    ok(med.length === 0, prof.key + ': the whole lesson made no sound and used no microphone' + (med.length ? ' (' + med.join(',') + ')' : ''));
    await p.close();
  }
  const kinds = (k) => asked[k].map(x => x.kind + (x.rung != null ? x.rung : '')).join(' ');
  ok(asked.speaker[1].q !== asked.decoder[1].q && asked.speaker[2].q !== asked.decoder[2].q && asked.speaker[3].text !== asked.decoder[3].text, 'the two children met different questions in the warm-up, the story and the movement break (' + kinds('speaker') + ' vs ' + kinds('decoder') + ')');
  console.log('     speaker: ' + asked.speaker.map(x => '« ' + x.q + ' »').join(' → '));
  console.log('     decoder: ' + asked.decoder.map(x => '« ' + x.q + ' »').join(' → '));

  console.log('B. Phone and tablet: story → question → word → answer → evidence');
  for (const dev of [{ label: 'phone', device: 'Pixel 7' }, { label: 'tablet', device: 'Galaxy Tab S4 landscape' }]) {
    const p = await open(b, { device: dev.device, name: 'Tactile', read: 1, rung: 1 });
    await S(p, () => { ARA.ui.startLesson('u7l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'intro')); });
    const vis = await S(p, () => { const r = (sel) => { const e = document.querySelector(sel); if (!e) return null; const b2 = e.getBoundingClientRect(); return { top: b2.top, bottom: b2.bottom, w: b2.width }; }; return { pass: r('.story .caption'), q: r('.story #rd-box .rq'), opt: r('.story #rd-box .opt'), h: innerHeight, w: innerWidth, sw: document.documentElement.scrollWidth }; });
    ok(vis.pass && vis.q && vis.pass.top >= 0 && vis.q.top < vis.h && vis.sw <= vis.w + 1, dev.label + ': the passage and its first question are on screen together (' + vis.w + '×' + vis.h + ', no sideways scroll)');
    const state = () => S(p, () => { const c = ARA.ui.context(), st = c.holder.stepState.intro; return { qi: st.qi, phase: st.cs.phase || 'q', tries: st.cs.tries || 0, done: !!st._done, q: document.querySelector('#rd-box .rq').textContent, marked: document.querySelectorAll('#stage .opt.right, #stage .opt.wrong, #stage .sent.right, #stage .sent.wrong').length, next: !document.querySelector('#btn-next').disabled, y: window.scrollY, log: ARA.store.active().reading.log.length, look: (st.cs.look || []).slice() }; });
    const s0 = await state();
    // a word of the passage
    const w = p.locator('.story .caption .w[data-w]', { hasText: /^manteau$/ }).first();
    await w.tap();
    const card = await S(p, () => { const c = document.querySelector('#wordcard'); return c && c.classList.contains('show') ? { en: c.querySelector('.wc-en').textContent, fr: c.querySelector('.wc-fr').textContent, say: !!c.querySelector('#wc-say'), r: c.getBoundingClientRect().toJSON(), w: innerWidth, h: innerHeight } : null; });
    ok(card && card.en === 'coat' && card.fr === 'manteau', dev.label + ': one tap on « manteau » shows its English meaning first (' + (card && card.en) + ')');
    ok(card && card.r.left >= 0 && card.r.right <= card.w && card.r.top >= 0 && card.r.bottom <= card.h && !card.say, dev.label + ': the card fits on the screen and has no sound button (voice is off)');
    const s1 = await state();
    ok(s1.qi === s0.qi && s1.phase === 'q' && s1.tries === 0 && s1.marked === 0 && !s1.next && s1.q === s0.q && s1.log === s0.log && await p.locator('.story .caption .sent').count() > 0, dev.label + ': the question and the passage are still there behind the card; nothing was answered');
    ok(s1.look.indexOf('manteau') >= 0, dev.label + ': the lookup is noted for the tutor (help, not a mistake)');
    await p.locator('#wordcard .wc-x').tap();
    const s2 = await state();
    ok(!(await S(p, () => document.querySelector('#wordcard').classList.contains('show'))) && s2.q === s0.q && Math.abs(s2.y - s1.y) < 2 && s2.phase === 'q', dev.label + ': closing the card returns to the same question at the same place');
    // a word inside an answer choice, and the choice itself beside the ✓ bar
    const optW = p.locator('#rd-box .opt.has-w .w[data-w]').first();
    if (await optW.count()) {
      ok(await p.locator('#rd-box .opt-go').count() === 0 && await p.locator('#rd-box .trad-btn').count() === 1, dev.label + ': no « Je choisis » bar; one « Traduire » control for the question');
      await p.locator('#rd-box .trad-btn').tap();
      await optW.tap();
      const s3 = await state();
      ok(await S(p, () => document.querySelector('#wordcard').classList.contains('show')) && s3.phase === 'q' && s3.tries === 0 && s3.marked === 0, dev.label + ': with « Traduire » on, a word inside an answer shows its meaning and does not choose it');
      // tapping outside closes the card and is swallowed
      await p.locator('#rd-box .rq').tap();
      const s4 = await state();
      ok(!(await S(p, () => document.querySelector('#wordcard').classList.contains('show'))) && s4.phase === 'q' && s4.tries === 0 && s4.marked === 0 && !(await S(p, () => ARA.ui.trad)), dev.label + ': the tap that closes the card never answers, and « Traduire » turns itself off');
    } else ok(true, dev.label + ': (picture choices on this question)');
    await S(p, () => ARA.ui.closeWordCard());
    // answer with the ✓ bar (or the picture)
    const c1 = await cur(p);
    await p.locator(`#rd-box .opt[data-i="${c1.ans}"]`).tap();
    await p.waitForTimeout(900);
    const s6 = await state();
    ok(s6.phase === 'ev' && s6.q !== s0.q && await p.locator('.story .caption .sent.ev-on').count() >= 2, dev.label + ': answering moves on to « ' + s6.q + ' » with the same passage');
    // a word looked up while looking for the evidence: still no answer
    await p.locator('#rd-box .trad-btn').tap();
    await p.locator('.story .caption .w[data-w]').first().tap();
    const s7 = await state();
    ok(await S(p, () => document.querySelector('#wordcard').classList.contains('show')) && s7.phase === 'ev' && s7.marked === 0 && !s7.done, dev.label + ': a word of the passage can still be looked up; it is not taken as the evidence');
    await S(p, () => ARA.ui.closeWordCard());
    const c2 = await cur(p);
    await p.locator(`.story .caption .sent.ev-on[data-i="${c2.ev[0]}"] .w`).first().tap();
    await p.waitForTimeout(1000);
    const s8 = await S(p, () => { const c = ARA.ui.context(), st = c.holder.stepState.intro, L = ARA.store.active().reading.log; return { done: !!st._done, next: !document.querySelector('#btn-next').disabled, log: L.length, last: L[L.length - 1], pass: !!document.querySelector('.story .caption .sent') }; });
    ok(s8.done && s8.next && s8.pass, dev.label + ': the evidence found in the same passage finishes the story (Suivant is open)');
    ok(s8.log === s0.log + 1 && s8.last.res === 'indep' && s8.last.look.indexOf('manteau') >= 0, dev.label + ': saved once, as read alone: the lookups cost nothing');
    await p.reload(); await p.waitForTimeout(300);
    const s9 = await S(p, () => { const c = ARA.ui.context(); const st = c.holder.stepState.intro; return { done: !!(st && st._done), log: ARA.store.active().reading.log.length }; });
    ok(s9.done && s9.log === s8.log, dev.label + ': still saved once after closing and reopening the app');
    // the exit clue with real taps: read, take the thing, put it in its place
    await S(p, () => { const s = ARA.store.active(); ARA.store.applySettings(s, { read: 0 }, 'today'); ARA.reading.setRung(s, 2, 'today'); const c = ARA.ui.context(); delete c.holder.stepState.lis2; ARA.ui.jump(c.steps.findIndex(x => x.id === 'lis2')); });   // Kindergarten: the lesson's last clue is read and acted on
    await answer(p);
    const ex = await cur(p);
    ok(ex && ex.kind === 'act' && ex.note === 'Le bonnet va dans le panier.', dev.label + ': exit check: « ' + (ex && ex.q) + ' » — « ' + (ex && ex.note) + ' »');
    await p.locator('.rd-note .w[data-w]', { hasText: /^panier$/ }).tap();
    ok((await S(p, () => { const c = document.querySelector('#wordcard'); return c.classList.contains('show') && c.querySelector('.wc-en').textContent; })) === 'basket', dev.label + ': a word of the clue can be looked up (panier → basket)');
    await S(p, () => ARA.ui.closeWordCard());
    await p.locator(`.tray-it[data-i="${ex.obj}"]`).tap();
    await p.locator(`.rd-zone[data-k="${ex.goal}"]`).tap({ force: true });
    await p.waitForTimeout(1100);
    const fin = await stepInfo(p);
    ok(fin.done && fin.next, dev.label + ': putting the hat in the basket (two taps) completes the exit check');
    const med = await S(p, () => window.__media);
    ok(med.length === 0, dev.label + ': the whole sequence worked with the voice off' + (med.length ? ' (' + med.join(',') + ')' : ''));
    await p.close();
  }

  console.log('C. Word meanings in their sentence, Les voyelles, tutor controls, chapters');
  let p = await open(b, { name: 'Zoé', read: 2, rung: 2, touch: true });
  const mean = await S(p, () => { const m = (s, w) => { const ws = ARA.gloss.tokens(s).filter(t => t.w).map(t => t.w); return (ARA.gloss.meaning(ws, ws.indexOf(w)) || {}).en; };
    return [m('Elle porte un manteau.', 'porte'), m('Ferme la porte.', 'porte'), m('Il y a un chat sous la table.', 'y'), m('Il y a un chat sous la table.', 'a'), m('Elle met ses gants.', 'ses'), m('Elle met ses gants.', 'gants')]; });
  ok(mean[0] === 'is wearing' && mean[1] === 'door' && /^there is/.test(mean[2]) && /^there is/.test(mean[3]) && mean[4] === 'her' && mean[5] === 'gloves', 'the meaning follows the sentence: porte → ' + mean[0] + ' / ' + mean[1] + '; il y a → ' + mean[2] + '; ses → ' + mean[4]);
  // in the page: the lesson's own end text has « ferme la porte »
  await S(p, () => { ARA.store.applySettings(ARA.store.active(), { read: 3 }, 'profile'); ARA.ui.startLesson('u7l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); c.cur.finished = true; ARA.ui.renderLessonBody(); });
  await p.locator('.finish .w[data-w]', { hasText: /^porte$/ }).first().click();
  ok((await p.locator('#wordcard .wc-en').textContent()) === 'door', 'on the page: « … ferme la porte de la cabane » → door');
  await p.keyboard.press('Escape');
  ok(!(await S(p, () => document.querySelector('#wordcard').classList.contains('show'))), 'Escape closes the card');
  // the magnifier beside a sentence opens the sentence view, with the meaning in the word workshop
  await p.locator('.finish .sent-zoom').first().click();
  ok(await p.locator('#focus:not(.hidden) .focus-line .fw').count() > 3, 'the magnifier beside a sentence opens the sentence view');
  await p.locator('#focus .t-syl, #focus #t-syl').first().click();
  await p.locator('#focus .fw').nth(1).click();
  ok(await p.locator('#focus .wk-en').count() === 1 && await p.locator('#focus .fw-syl').count() === 1, 'the word workshop shows the English meaning first, then syllables / sounds / silent letters');
  await p.locator('#focus #t-close').click();

  // Les sons from home: its own path, one sound at a time, in order
  await S(p, () => { const s = ARA.store.active(); s.voy = {}; s.voyDay = null; ARA.store.save(); ARA.ui.go('home'); });
  ok(/Les sons/.test(await p.locator('.home-tiles .tile-big:not(.season)').first().textContent()) && /« a » · 0\/17/.test(await p.locator('#h-voy').textContent()) && await p.locator('#h-voy.glow').count() === 1,
    'home: « Les sons » is the first tile (after a seasonal adventure), shows the next sound (« a ») and 0/17, and glows until a sound is done today');
  await p.click('#h-voy');
  const chips = await p.locator('#voy .voy-chip b').allTextContents();
  ok(chips.slice(0, 4).join() === 'a,i,o,u' && await p.locator('#voy .voy-chip.next[data-p="a"]').count() === 1 && /« a »/.test(await p.locator('#voy #v-go').textContent()), 'Les sons: the path starts a, i, o, u; « a » is marked « À toi ! » with a big ▶ button');
  await p.click('#voy #v-go');
  for (let k = 0; k < 6; k++) { const o = await p.$$('#voy .voy-q .opt, #voy .rq ~ .opts .opt, #voy .opt'); if (!o.length || await p.locator('#voy #v-next').count()) break;
    for (let i = 0; i < o.length; i++) { const el = (await p.$$('#voy .opt'))[i]; if (!el) break; await el.click(); await p.waitForTimeout(550); if (await p.locator('#voy .opt.right').count()) break; }
    await p.waitForTimeout(1000); }
  ok(/Le son suivant : « i »/.test((await p.locator('#voy #v-next').textContent().catch(() => '')).replace(/\s+/g, ' ')), 'finishing « a » offers « Le son suivant : « i » »');
  await p.click('#voy #v-close'); await p.waitForTimeout(200);
  ok(/« i » · 1\/17/.test(await p.locator('#h-voy').textContent()) && await p.locator('#h-voy.glow').count() === 0, 'back home: the tile now shows « i » and 1/17, and stops glowing for today');
  await p.click('#h-voy');
  ok(chips.length === 17 && ['a', 'é', 'è', 'ê', 'ou', 'oi', 'on', '-er', 'ai'].every(x => chips.indexOf(x) >= 0), 'Les voyelles opens from home: ' + chips.length + ' spellings (a e é è ê i y o u ou oi au/eau on an/en in/ain -er ai)');
  await p.click('#voy .voy-chip[data-p="u"]');
  await p.click('#voy #v-tutor');
  ok(/Start with eee, then round your lips/.test(await p.locator('#voy .voy-tutor').textContent()), 'the tutor cue for « u »: “Start with eee, then round your lips…” (tutor view only)');
  await p.click('#voy #v-tutor');
  let sawPair = false;
  for (let k = 0; k < 4; k++) {
    const st = await S(p, () => { const q = document.querySelector('#voy .rq'); const pic = document.querySelector('#voy .rd-pic svg'); return { q: q ? q.textContent : '', pic: !!pic, opts: Array.from(document.querySelectorAll('#voy .opt-text')).map(x => x.textContent) }; });
    if (!st.opts.length) break;
    if (st.pic && st.opts.indexOf('pull') >= 0 && st.opts.indexOf('poule') >= 0) sawPair = true;
    // the right one: try each ✓ until the question changes (the screen keeps no answer key in the page)
    for (let i = 0; i < st.opts.length; i++) { await click(p, `#voy .opt[data-i="${i}"]`); await p.waitForTimeout(550); if (await p.locator('#voy .opt.right').count()) break; }
    await p.waitForTimeout(1000);
  }
  ok(sawPair, '« pull » and « poule » are matched to the sweater or the hen picture');
  // every sound, many times: the picture is always the word WITH the sound (never the dog for « a »)
  const pairs = await S(p, () => { const bad = []; let n = 0;
    ARA.voyelles.list.forEach(v => { if (!v.pair) return; for (let r = 0; r < 12; r++) { const st = ARA.widgets.voyInit(v, ARA.util.rng(r * 7 + 1)); const q = st.qs.find(x => x.pic); n++;
      if (!q || q.pic !== v.pair[0] || q.opts[q.ans] !== ARA.lex.nouns[v.pair[0]].sg) bad.push(v.id + ':' + (q && q.pic)); } });
    return { n, bad }; });
  ok(pairs.n > 100 && pairs.bad.length === 0, '« Quel mot va avec l’image ? » always shows the word with the sound (a cat for « a », not a dog), ' + pairs.n + ' draws' + (pairs.bad.length ? ': ' + pairs.bad.slice(0, 5).join(' ') : ''));
  ok(/jupe et un pull/.test(await p.locator('#voy .voy-phrase').textContent()) && await p.locator('#voy #v-again').count() === 1, 'then a phrase to read together (« une jupe et un pull »), « Encore ! » or another sound');
  await p.locator('#voy .voy-phrase .w[data-w]').first().click();
  ok(await S(p, () => document.querySelector('#wordcard').classList.contains('show')), 'words can be looked up in Les voyelles too');
  await p.keyboard.press('Escape');
  await p.click('#voy #v-close');
  ok(await p.locator('#voy.hidden').count() === 1 && (await S(p, () => window.__media)).length === 0, 'closing returns to where the child was; no sound was played');

  // tutor controls
  await S(p, () => { const s = ARA.store.active(); ARA.store.applySettings(s, { read: 2 }, 'profile'); ARA.reading.setRung(s, 2, 'profile'); ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'lis2')); ARA.ui.toggleDrawer(); });
  ok(/Reading ladder/.test(await p.locator('#drawer .rd-sec h4').textContent()) && await p.locator('#drawer #d-rung button.on').textContent() === '3★', 'tutor view: the reading ladder with the saved rung (3★)');
  // read together: practice credit, no climb, a fresh example later
  const t0 = await ladder(p);
  await p.click('#drawer [data-rh="words"]');
  ok(await p.locator('#drawer [data-rh="words"].on').count() === 1, 'the tutor quietly marks this question « Read together · I read the words »');
  await answer(p);
  const t1 = await ladder(p);
  ok(t1.last.res === 'together' && t1.last.help === 'words' && t1.rung === t0.rung && t1.streak === t0.streak && t1.misses === t0.misses && t1.coins > t0.coins, 'read together: practice credit (coins), the ladder does not move');
  const fr = await cur(p);
  ok(fr && fr.fresh && fr.rung === t0.rung, 'the next question is a fresh example of the same skill to read alone');
  // … and the other kind of help, changed afterwards on the last answer
  await answer(p);
  const t2 = await ladder(p);
  ok(t2.last.res === 'indep', 'the fresh example read alone counts');
  await p.click('#drawer [data-ra="sense"]');
  const t3 = await ladder(p);
  ok(t3.last.res === 'together' && t3.last.help === 'sense' && t3.streak === t1.streak && t3.n === t2.n, 'the tutor can correct the last answer: « I explained the meaning » (undoes its effect, no second entry)');
  // set the rung: just for today, then for good
  await S(p, () => { const c = ARA.ui.context(); delete c.holder.stepState.lis2; ARA.ui.renderLessonBody(); });
  await p.click('#drawer #d-rung button[data-r="4"]');
  const t4 = await ladder(p);
  const q5 = await cur(p);
  ok(t4.rung === 4 && t4.saved === 2 && q5 && q5.rung === 4 && q5.kind === 'text', 'rung set to 5★ just for today: the question on screen is rebuilt (inference), the saved rung stays 3★');
  // accept a spoken answer / a clue the child pointed to
  const a0 = await ladder(p);
  await p.click('#drawer #d-accept');
  await p.waitForTimeout(300);
  const a1 = await ladder(p);
  ok(a1.n === a0.n + 1 && a1.last.by === 'tutor' && a1.last.res === 'indep', 'the tutor can accept a spoken explanation or a clue the child pointed to');
  await S(p, () => { const s = ARA.store.active(); s.reading.today.date = '2000-01-01'; ARA.store.save(); });
  ok((await ladder(p)).rung === 2, 'the next day the saved rung is back (3★)');
  await p.check('#drawer input[name="rscope"][value="profile"]');
  await p.click('#drawer #d-rung button[data-r="1"]');
  const t5 = await ladder(p);
  ok(t5.rung === 1 && t5.saved === 1, 'rung saved to the profile (2★)');
  // two misses ease back one rung
  await S(p, () => { ARA.ui.closeDrawer(); const c = ARA.ui.context(); delete c.holder.stepState.lis1; ARA.ui.jump(c.steps.findIndex(x => x.id === 'lis1')); });
  await answer(p);                       // the review question
  await answer(p, { wrongFirst: true }); // miss 1 at the rung
  await S(p, () => { const c = ARA.ui.context(); delete c.holder.stepState.lis1; ARA.ui.renderLessonBody(); });
  await answer(p);
  await answer(p, { wrongFirst: true }); // miss 2
  const t6 = await ladder(p);
  ok(t6.rung === 0 && t6.last.move === -1, 'two misses at the current rung ease back one rung (2★ → 1★)');
  // a looked-up answer word on a word-recognition question (Kindergarten ★): no miss, same reward, but not « read alone »
  await S(p, () => { ARA.store.applySettings(ARA.store.active(), { read: 0 }, 'today'); const c = ARA.ui.context(); delete c.holder.stepState.lis1; ARA.ui.renderLessonBody(); });
  await answer(p);
  const g0 = await ladder(p), gq = await cur(p);
  if (gq.hasOpts) {
    await p.locator(`#rd-box .trad-btn`).click(); await p.locator(`#rd-box .opt[data-i="${gq.ans}"] .w[data-w]`).first().click(); await p.keyboard.press('Escape');
    await answer(p);
    const g1 = await ladder(p);
    ok(g1.last.res === 'indep' && g1.last.gave && g1.streak === g0.streak && g1.misses === g0.misses && g1.coins - g0.coins >= 2, 'looking up the answer word at ★ costs nothing (same coins, no miss) but does not count toward moving up');
  } else ok(true, '(this ★ question had the word in the note)');
  await S(p, () => ARA.store.applySettings(ARA.store.active(), { read: 3 }, 'today'));
  // the report keeps the two kinds of help apart
  await S(p, () => ARA.ui.go('progress', { id: ARA.store.active().id }));
  const rep = await p.locator('.report').textContent();
  ok(/Reading ladder/.test(rep) && /Needed help reading the words/.test(rep) && /Read the words, needed help understanding/.test(rep) && /Read alone/.test(rep), 'progress report: read alone / needed help reading the words / read the words but needed help understanding');
  const blk = await S(p, () => Array.from(document.querySelectorAll('#rd-report ~ .cards3 .rcard')).map(c => c.querySelectorAll('li').length));
  ok(blk[1] >= 1 && blk[2] >= 1, 'both kinds of help have entries (' + blk.join(' / ') + ')');

  // the chapter reader: paragraph + question, no « J’ai lu »
  await S(p, () => { const s = ARA.store.active(); ARA.reading.setRung(s, 3, 'profile'); ARA.ui.startLesson('u8l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'lirechap')); });
  const chp = await S(p, () => ({ para: document.querySelectorAll('.lirechap .ch-para .sent').length, q: (document.querySelector('.lirechap #rd-box .rq') || {}).textContent, btns: Array.from(document.querySelectorAll('#stage button')).map(x => x.textContent).join('|'), next: !document.querySelector('#btn-next').disabled }));
  ok(chp.para >= 2 && chp.q && !chp.next && !/J[’']ai lu|Je lis/.test(chp.btns), 'chapter reading: the paragraph and its first question together (« ' + chp.q + ' »), no « J’ai lu »');
  await answer(p);
  const chd = await stepInfo(p);
  ok(chd.done && chd.next && await p.locator('.lirechap .ch-para .sent').count() >= 2, 'answering (and showing where the text says it) finishes the chapter reading; the paragraph stays');

  // a lesson saved before this update resumes on the same activity
  await S(p, () => { ARA.ui.startLesson('u1l2', { fresh: true, noReview: true }); const cur2 = ARA.store.active().progress.current; delete cur2.rv; cur2.idx = 2; ARA.store.save(); });
  const mapped = await S(p, () => { const L = ARA.curriculum.byId.u1l2, old = L.steps.filter(x => !x.woven); const c = ARA.ui.context(); return { want: old[2].id, got: c.steps[c.idx].id }; });
  ok(mapped.want === mapped.got, 'a lesson in progress from the previous version reopens on the same activity (' + mapped.got + ')');

  // nowhere in the lessons: « J’ai lu » or « Je lis »
  const scan = await S(p, () => { let n = 0; const bad = [];
    for (const l of ARA.curriculum.lessons) { ARA.ui.startLesson(l.id, { fresh: true, noReview: true }); const c = ARA.ui.context();
      for (let i = 0; i < c.steps.length; i++) { ARA.ui.jump(i); n++; document.querySelectorAll('#app button, #app .step-title').forEach(x => { if (/J[’']ai lu|Je lis/.test(x.textContent)) bad.push(l.id + '/' + c.steps[i].id + ': ' + x.textContent); }); } }
    return { n, bad }; });
  ok(scan.bad.length === 0, scan.n + ' lesson screens: no « J’ai lu », no « Je lis »' + (scan.bad.length ? ': ' + scan.bad.slice(0, 3).join(' | ') : ''));
  ok((await S(p, () => window.__media)).length === 0, 'no sound, no microphone anywhere in these checks');
  await p.close();

  ok(errs.length === 0, 'no page errors ' + errs.slice(0, 4).join(' | '));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
