/* Illustration core: colours, helpers and the item dispatcher.
   All pictures are generated SVG from structured specs, so a picture always
   shows exactly the colour, count, garment and position named in the data. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art = ARA.art || {};
  A.OL = '#2d2a32';
  A.SW = 3;
  A.hex = function (cid) {
    if (!cid) return null;
    if (cid[0] === '#') return cid;
    const c = ARA.lex.colors[cid];
    return c ? c.hex : '#cccccc';
  };
  A.shade = function (hex, amt) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(x => x + x).join('') : h, 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    r = f(r); g = f(g); b = f(b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };
  A.st = (fill, extra) => `fill="${fill}" stroke="${A.OL}" stroke-width="${A.SW}" stroke-linejoin="round" stroke-linecap="round"${extra ? ' ' + extra : ''}`;
  /* CARTOON INK. Every picture is wrapped in a « toon » filter that (1) wobbles the lines slightly, like a hand-inked
     drawing, and (2) adds a soft shade along the lower-right edge and a light rim on the upper-left (cel shading).
     The filters work in drawing units, so there is one per drawing size (A.toon(size) picks it); they live in one
     hidden <svg> added to the page at start-up. Counts, colours and shapes are untouched: it is only a finish. */
  const TOON = [40, 80, 160, 320, 640, 1100];
  A.toonId = (size) => { let k = 0; while (k < TOON.length - 1 && size > TOON[k] * 1.75) k++; return 'toon-' + k; };
  // « Simple pictures » (Tutor › Backup): a device-wide switch that turns the ink finish off on a slow tablet
  A.FLAT_KEY = 'mpq-simple-pictures';
  try { A.flat = typeof localStorage !== 'undefined' && localStorage.getItem(A.FLAT_KEY) === '1'; } catch (e) { A.flat = false; }
  A.setFlat = (on) => { A.flat = !!on; try { if (on) localStorage.setItem(A.FLAT_KEY, '1'); else localStorage.removeItem(A.FLAT_KEY); } catch (e) { /* private mode: the choice lasts until the page closes */ } };
  A.toon = (inner, size) => A.flat ? inner : `<g filter="url(#${A.toonId(size)})">${inner}</g>`;
  A.toonDefs = function () {
    const f = (n) => (Math.round(n * 1000) / 1000);
    return '<svg xmlns="http://www.w3.org/2000/svg" id="toon-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' + TOON.map((N, k) =>
      `<filter id="toon-${k}" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="${f(1.3 / N)}" numOctaves="1" seed="11" result="n"/>` +
      `<feDisplacementMap in="SourceGraphic" in2="n" scale="${f(N * 0.02)}" xChannelSelector="R" yChannelSelector="G" result="w"/>` +
      `<feOffset in="w" dx="${f(-N * 0.022)}" dy="${f(-N * 0.027)}" result="o1"/><feComposite in="w" in2="o1" operator="out" result="e1"/>` +
      `<feColorMatrix in="e1" type="matrix" values="0 0 0 0 0.17  0 0 0 0 0.11  0 0 0 0 0.3  0 0 0 0.2 0" result="shade"/>` +
      `<feOffset in="w" dx="${f(N * 0.014)}" dy="${f(N * 0.017)}" result="o2"/><feComposite in="w" in2="o2" operator="out" result="e2"/>` +
      `<feColorMatrix in="e2" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.16 0" result="rim"/>` +
      `<feMerge><feMergeNode in="w"/><feMergeNode in="shade"/><feMergeNode in="rim"/></feMerge></filter>`).join('') + '</defs></svg>';
  };
  if (typeof document !== 'undefined' && document.documentElement) {
    const put = () => { if (document.body && !document.getElementById('toon-defs')) document.body.insertAdjacentHTML('afterbegin', A.toonDefs()); };
    if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
    A.ensureToon = put;
  }
  const vbSize = (vb) => { const p = String(vb).trim().split(/[\s,]+/).map(Number); return Math.max(p[2] || 100, p[3] || 100); };
  A.svg = (vb, inner, cls, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="${cls || 'pic'}"${label ? ` role="img" aria-label="${ARA.util.esc(label)}"` : ' aria-hidden="true"'}>${A.toon(inner, vbSize(vb))}</svg>`;

  // Parse compact spec strings used in lesson files:
  //   'lapin:blanc+ruban:bleu@petit'  'carotte#3'  'pull:bleu_clair'  'chaussures:noir!1' (! = single)
  A.parse = function (s) {
    if (typeof s !== 'string') return s;
    const out = {};
    let rest = s;
    const at = rest.match(/@(\w+)/); if (at) { out.size = at[1]; rest = rest.replace(at[0], ''); }
    const hn = rest.match(/#(\d+)/); if (hn) { out.n = parseInt(hn[1], 10); rest = rest.replace(hn[0], ''); }
    if (/!1/.test(rest)) { out.single = true; rest = rest.replace('!1', ''); }
    const parts = rest.split('+');
    const [t, c] = parts[0].split(':');
    out.t = t; if (c) out.c = c;
    if (parts.length > 1) out.acc = parts.slice(1).map(p => { const [at2, ac] = p.split(':'); return ac ? { t: at2, c: ac } : { t: at2 }; });
    return out;
  };
  A.key = function (spec) {
    spec = A.parse(spec);
    let s = spec.t + (spec.c ? ':' + spec.c : '');
    (spec.acc || []).forEach(a => { s += '+' + a.t + (a.c ? ':' + a.c : ''); });
    if (spec.size) s += '@' + spec.size;
    if (spec.n != null) s += '#' + spec.n;
    return s;
  };
  // Does a picture spec satisfy a (partial) clue spec?
  A.matches = function (spec, clue) {
    spec = A.parse(spec); clue = A.parse(clue);
    if (clue.t && spec.t !== clue.t) return false;
    if (clue.c && spec.c !== clue.c) return false;
    if (clue.size && spec.size !== clue.size) return false;
    if (clue.n != null && spec.n !== clue.n) return false;
    if (clue.acc) {
      for (const a of clue.acc) {
        if (!(spec.acc || []).some(b => b.t === a.t && (!a.c || a.c === b.c))) return false;
      }
    }
    return true;
  };
  // Which individual details of a clue does a spec share? (used to verify distractors)
  A.sharedDetails = function (spec, clue) {
    spec = A.parse(spec); clue = A.parse(clue);
    const d = [];
    if (clue.t && spec.t === clue.t) d.push('t');
    if (clue.c && spec.c === clue.c) d.push('c');
    if (clue.size && spec.size === clue.size) d.push('size');
    (clue.acc || []).forEach(a => {
      if ((spec.acc || []).some(b => b.t === a.t)) d.push('acc:' + a.t);
      if (a.c && (spec.acc || []).some(b => b.c === a.c)) d.push('accColor:' + a.c);
      if (a.c && spec.c === a.c) d.push('accColorBody:' + a.c);
    });
    return d;
  };

  // Generic drawing of any noun spec as a stand-alone picture (cards, buttons, baskets)
  A.item = function (spec, opts) {
    spec = A.parse(spec);
    opts = opts || {};
    const nn = ARA.lex.nouns[spec.t];
    if (!nn) return A.svg('0 0 10 10', '', 'pic');
    const label = opts.label === false ? null : (opts.label || null);
    if (spec.n != null && spec.n !== 1) return A.group(spec, opts);
    if (nn.cat === 'ani') return A.animal(spec, opts);
    if (nn.cat === 'vet') return A.clothingIcon(spec, opts);
    return A.thing(spec, opts, label);
  };
})(typeof window !== 'undefined' ? window : globalThis);
