// List every French word in the tutor's "Mon parcours" content that has no English gloss.
// Usage: node tools/gloss-missing.js        (prints missing words; exit code 1 if any)
const ARA = require('../tests/load-node.js');
const GL = ARA.gloss;
function frenchTexts(l) {
  const out = [];
  out.push(l.title, l.mission.fr);
  l.chunks.forEach(c => { out.push(c.fr, c.ex[0]); });
  l.pattern.ex.forEach(e => e.parts.forEach(p => out.push(p[0])));
  l.stacks.forEach(s => { out.push(...s.tiles, ...(s.distract || [])); });
  l.dialogue.lines.forEach(x => { out.push(x.t); x.r.forEach(r => out.push(r[0])); });
  out.push(l.read.title, l.read.text);
  l.cloze.forEach(c => { out.push(c.fr.replace(/___/g, ' '), ...c.o); });
  l.speak.forEach(s => out.push(s[1]));
  return out;
}
const missing = {};
ARA.adult.levels.forEach(lv => out(lv.title));
function out(t) { GL.tokens(t).forEach(tk => { if (tk.w && !GL.lookup(tk.w)) { const k = tk.w.toLowerCase().replace(/’/g, '\''); missing[k] = (missing[k] || 0) + 1; } }); }
ARA.adult.lessons.forEach(l => frenchTexts(l).forEach(out));
// « Ce qu’on veut dire »: the tutor's six lessons + the session plans built from unit 7
function direTexts(l) {
  const o = [l.title];
  l.focus.forEach(f => { f.swaps.forEach(x => o.push(x[0])); o.push(...f.frames, f.child.fr); });
  l.practice.concat(l.recall).forEach(it => {
    (it.accept || []).forEach(a => o.push(a.fr)); (it.others || []).forEach(a => o.push(a[0]));
    if (it.quote && !it.quoteEn) o.push(it.quote); if (it.child) o.push(it.child);
    (it.ways || []).forEach(w => o.push(w[1])); (it.model || []).filter(m => !/^English/.test(m)).forEach(m => o.push(m));
    if (it.kind === 'choose') it.options.forEach(op => { if (!it.en && !op.en) o.push(op.t); });
  });
  const K = ARA.curriculum.byId[l.kids];
  o.push(K.title, ...K.speaking.frames); (K.wordBank || []).forEach(w => o.push(w.fr));
  K.steps.forEach(st => { const T = st.tutor || {}; o.push(st.title); if (T.fr) o.push(T.fr); if (T.follow) o.push(T.follow); (T.answers || []).forEach(a => o.push(a));
    if (st.type === 'questions' || st.type === 'histoire') Object.values(st.texts).forEach(v => (Array.isArray(v) ? v : [v]).forEach(t => { o.push(t.text); t.qs.forEach(q => { o.push(q.q); (q.opts || []).forEach(x => o.push(x)); }); })); });
  (ARA.tycoon.stations[l.place] || []).forEach(x => o.push(x.fr));
  return o;
}
if (ARA.dire) ARA.dire.lessons.forEach(l => direTexts(l).forEach(out));
const keys = Object.keys(missing).sort();
if (require.main === module) { console.log(keys.length + ' missing'); console.log(keys.join('\n')); }
module.exports = { frenchTexts, direTexts: typeof direTexts !== 'undefined' ? direTexts : null, missing: keys };
if (require.main === module && keys.length) process.exitCode = 1;
