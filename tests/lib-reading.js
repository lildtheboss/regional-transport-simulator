// Shared helper for the browser tests: answer the reading question that is on the screen (the warm-up / exit reading
// moments, a story or chapter question, « Le son du jour ») the way a child would, until the step is finished.
// The right answer is read from the lesson state, as the tutor drawer does.
const click = (p, sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) throw new Error('no ' + sel); e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 })); }, sel);
const state = (p) => p.evaluate(() => {
  const c = ARA.ui.context(); if (!c) return null; const step = c.steps[c.idx], st = c.holder.stepState[step.id] || {}, r = ARA.reading.current;
  const o = { type: step.type, done: !!st._done };
  if (step.type === 'voy') o.voy = st.qs && st.i < st.qs.length ? st.qs[st.i].ans : -1;
  if (r && !r.tutorOnly) { const ch = r.ch, cs = r.cs; o.q = { id: ch.id, kind: ch.kind, phase: cs.phase || 'q', ans: ch.ans, hasOpts: !!ch.opts, obj: ch.obj, goal: ch.goal, cgoal: ch.change ? ch.change.goal : null, evp: !!ch.evp, evOk: ch.evOk || null, ev: ch.ev || null }; }
  return o;
});
async function solveReading(p, wait) {
  wait = wait || 1050;
  for (let k = 0; k < 14; k++) {
    const s = await state(p);
    if (!s || s.done || ['lire', 'story', 'lirechap', 'voy'].indexOf(s.type) < 0) return s;
    if (s.type === 'voy') { if (s.voy < 0) return s; await click(p, `.voy .opt[data-i="${s.voy}"] .opt-go`); await p.waitForTimeout(wait); continue; }
    const q = s.q; if (!q || q.phase === 'done') { await p.waitForTimeout(300); if (!q) return s; continue; }
    if (q.phase === 'ev') await click(p, q.evp ? `.ev-opts .opt[data-i="${q.evOk.indexOf(true)}"] .opt-go` : `.ev-go[data-i="${q.ev[0]}"]`);
    else if (q.kind === 'act') { if (q.phase === 'q') await click(p, `.tray-it[data-i="${q.obj}"]`); await click(p, `.rd-zone[data-k="${q.phase === 'change' ? q.cgoal : q.goal}"]`); }
    else await click(p, q.hasOpts ? `#rd-box .opt[data-i="${q.ans}"] .opt-go` : `#rd-box .opt[data-i="${q.ans}"]`);
    await p.waitForTimeout(wait);
  }
  return state(p);
}
module.exports = { solveReading, click };
