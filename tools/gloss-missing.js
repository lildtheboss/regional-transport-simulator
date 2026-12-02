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
const keys = Object.keys(missing).sort();
if (require.main === module) { console.log(keys.length + ' missing'); console.log(keys.join('\n')); }
module.exports = { frenchTexts, missing: keys };
if (require.main === module && keys.length) process.exitCode = 1;
