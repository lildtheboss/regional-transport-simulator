/* Food, everyday objects and landmarks. Objects use viewBox 0 0 60 60. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const S = (f) => A.st(f);
  const T = A.thingDefs = {};

  T.pomme = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M30,18 Q30,10 34,6" fill="none" stroke="${A.OL}" stroke-width="3"/><path d="M34,12 Q42,6 46,12 Q40,16 34,12 Z" ${S('#43a047')}/><path d="M30,18 Q16,10 10,24 Q6,42 20,52 Q26,55 30,52 Q34,55 40,52 Q54,42 50,24 Q44,10 30,18 Z" ${S(h)}/><ellipse cx="20" cy="26" rx="4" ry="6" fill="#fff" opacity=".35"/>`; };
  T.banane = () => `<path d="M8,20 Q14,50 46,48 Q54,46 54,42 Q30,44 20,18 Z" ${S('#ffd21a')}/><path d="M8,20 L6,14 L11,16 Z" ${S('#6d4c33')}/><path d="M22,26 Q30,40 46,44" stroke="#e0a800" stroke-width="2" fill="none"/>`;
  T.fraise = () => `<path d="M30,54 Q10,36 14,22 Q30,14 46,22 Q50,36 30,54 Z" ${S('#e53935')}/><path d="M16,20 L22,12 L28,18 L34,10 L38,18 L46,14 L44,22 Q30,26 16,20 Z" ${S('#43a047')}/>` + [[22, 30], [30, 28], [38, 30], [26, 38], [34, 38], [30, 46]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2" fill="#ffe57f"/>`).join('');
  T.poire = () => `<path d="M30,12 L30,6" stroke="${A.OL}" stroke-width="3"/><path d="M30,12 Q20,12 22,26 Q8,36 14,48 Q22,58 30,56 Q38,58 46,48 Q52,36 38,26 Q40,12 30,12 Z" ${S('#c6d93b')}/>`;
  T.citron = () => `<path d="M6,32 Q8,18 30,14 Q52,18 54,32 Q52,46 30,50 Q8,46 6,32 Z" ${S('#ffe94a')}/><path d="M6,32 L2,32 M54,32 L58,32" stroke="${A.OL}" stroke-width="3"/>`;
  T.orangeF = () => `<circle cx="30" cy="32" r="22" ${S('#ff8a00')}/><path d="M30,10 Q36,4 42,8 Q36,12 30,10 Z" ${S('#43a047')}/>` + [[22, 26], [36, 22], [40, 38], [24, 40], [30, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#e06f00"/>`).join('');
  T.carotte = () => `<g transform="translate(2.1 3.6) scale(.93)"><path d="M22,16 Q30,10 38,16 L32,56 Q30,58 28,56 Z" ${S('#ff8a00')}/><path d="M26,14 L20,2 M30,13 L30,0 M34,14 L40,2" stroke="#2e9e44" stroke-width="4" stroke-linecap="round"/><path d="M26,26 L31,26 M28,36 L32,36 M28,46 L31,46" stroke="#c96a00" stroke-width="2"/></g>`;
  T.tomate = () => `<path d="M30,16 Q8,16 8,36 Q10,54 30,54 Q50,54 52,36 Q52,16 30,16 Z" ${S('#e53935')}/><path d="M18,16 L26,18 L30,10 L34,18 L42,16 L36,22 L30,20 L24,22 Z" ${S('#2e9e44')}/>`;
  T.oeuf = () => `<path d="M30,6 Q14,6 12,32 Q12,54 30,54 Q48,54 48,32 Q46,6 30,6 Z" ${S('#fff6e6')}/><ellipse cx="23" cy="22" rx="3" ry="6" fill="#fff"/>`;
  T.baguette = () => `<path d="M6,46 Q4,38 12,34 L46,12 Q56,8 56,16 Q56,22 50,26 L16,50 Q8,54 6,46 Z" ${S('#e0a050')}/><path d="M18,38 L24,42 M28,31 L34,35 M38,24 L44,28" stroke="#b87a2c" stroke-width="3" stroke-linecap="round"/>`;
  T.fromage = () => `<path d="M6,44 L54,44 L54,26 L6,36 Z" ${S('#ffd54f')}/><path d="M6,36 L40,16 L54,26 Z" ${S('#ffe082')}/><circle cx="20" cy="40" r="3" fill="#e0b43a"/><circle cx="40" cy="36" r="2.5" fill="#e0b43a"/>`;
  T.gateau = () => `<rect x="10" y="28" width="40" height="24" rx="4" ${S('#ff9cc8')}/><path d="M10,34 Q16,40 22,34 Q28,40 34,34 Q40,40 46,34 L50,34 L50,28 L10,28 Z" fill="#fff"/><rect x="28" y="14" width="4" height="14" ${S('#8fc8ff')}/><path d="M30,6 Q34,11 30,14 Q26,11 30,6 Z" fill="#ffb300"/>`;
  T.biscuit = () => `<circle cx="30" cy="30" r="22" ${S('#d9a05b')}/>` + [[22, 22], [36, 20], [40, 34], [26, 38], [32, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#5d3a1a"/>`).join('');
  T.noisette = () => `<path d="M30,18 Q14,20 14,36 Q16,52 30,52 Q44,52 46,36 Q46,20 30,18 Z" ${S('#a0622d')}/><path d="M14,26 Q30,10 46,26 Q30,22 14,26 Z" ${S('#6d4c33')}/>`;
  T.os = () => `<path d="M14,22 Q6,16 10,10 Q16,6 20,14 L40,34 Q48,30 52,36 Q54,44 46,46 Q44,54 38,50 Q34,46 38,40 L18,20 Q12,24 10,18" ${S('#fffaf0')}/>`;
  T.graines = () => `<path d="M8,48 Q30,22 52,48 Z" ${S('#e8c27a')}/>` + [[20, 42], [28, 36], [36, 40], [30, 44], [40, 46], [24, 46], [32, 30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="1.4" fill="#8d6e63"/>`).join('');
  T.croquettes = () => `<path d="M8,32 L52,32 L46,50 L14,50 Z" ${S('#1f5fd6')}/>` + [[18, 30], [26, 27], [34, 29], [42, 30], [22, 24], [38, 25], [30, 23]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" ${S('#a0622d')}/>`).join('');
  T.crayon = (c) => { const h = A.hex(c || 'jaune'); return `<g transform="translate(2.4 -0.6) scale(.92)"><path d="M10,50 L42,18 L50,26 L18,58 Z" ${S(h)}/><path d="M18,58 L10,50 L6,62 Z" ${S('#f4d6a6')}/><path d="M8,58 L6,62 L10,60 Z" fill="${h}"/><path d="M42,18 L46,14 L54,22 L50,26 Z" ${S('#ff9cc8')}/></g>`; };
  T.livre = (c) => { const h = A.hex(c || 'bleu'); return `<rect x="12" y="8" width="36" height="46" rx="3" ${S(h)}/><rect x="16" y="12" width="28" height="12" rx="2" fill="#fff" opacity=".7"/><path d="M12,48 L48,48" stroke="#fff" stroke-width="3"/><path d="M14,8 L14,54" stroke="${A.shade(h, -0.3)}" stroke-width="3"/>`; };
  T.cahier = (c) => { const h = A.hex(c || 'rouge'); return `<rect x="12" y="8" width="36" height="46" rx="2" ${S(h)}/>` + [14, 22, 30, 38, 46].map(y => `<circle cx="12" cy="${y}" r="2.5" fill="#fff" stroke="${A.OL}" stroke-width="1.2"/>`).join('') + `<rect x="20" y="18" width="22" height="8" fill="#fff"/>`; };
  T.balle = (c) => { const h = A.hex(c || 'rouge'); return `<circle cx="30" cy="32" r="20" ${S(h)}/><path d="M12,26 Q30,36 48,26" stroke="#fff" stroke-width="3" fill="none"/><circle cx="22" cy="24" r="4" fill="#fff" opacity=".4"/>`; };
  T.ballon = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M30,44 Q26,52 32,58" stroke="${A.OL}" stroke-width="1.8" fill="none"/><ellipse cx="30" cy="22" rx="15" ry="19" ${S(h)}/><path d="M27,41 L33,41 L30,44 Z" ${S(h)}/><ellipse cx="24" cy="15" rx="3" ry="5" fill="#fff" opacity=".45"/>`; };
  T.bougie = (c) => { const h = A.hex(c || 'rouge'); return `<rect x="22" y="22" width="16" height="34" rx="3" ${S(h)}/><path d="M30,22 L30,16" stroke="${A.OL}" stroke-width="2"/><path d="M30,4 Q37,12 30,17 Q23,12 30,4 Z" ${S('#ffb300')}/>`; };
  T.drapeau = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M14,6 L14,58" stroke="${A.OL}" stroke-width="3.5"/><path d="M14,8 L50,16 L14,30 Z" ${S(h)}/>`; };
  T.cadeau = (c) => { const h = A.hex(c || 'rouge'); return `<rect x="10" y="22" width="40" height="32" rx="3" ${S(h)}/><rect x="8" y="16" width="44" height="10" rx="3" ${S(A.shade(h, 0.15))}/><rect x="27" y="16" width="6" height="38" fill="#ffd21a"/><path d="M30,16 Q20,4 16,12 Q18,18 30,16 Q40,4 44,12 Q42,18 30,16" ${S('#ffd21a')}/>`; };
  T.tasse = (c) => { const h = A.hex(c || 'bleu'); return `<path d="M12,18 L42,18 L40,50 Q27,54 14,50 Z" ${S(h)}/><path d="M42,24 Q54,24 52,34 Q50,42 40,40" fill="none" stroke="${A.OL}" stroke-width="5"/><path d="M42,24 Q54,24 52,34 Q50,42 40,40" fill="none" stroke="${h}" stroke-width="2.5"/>`; };
  T.assiette = (c) => { const h = A.hex(c || 'bleu'); return `<ellipse cx="30" cy="34" rx="26" ry="14" ${S(h)}/><ellipse cx="30" cy="33" rx="16" ry="8" fill="#fff" stroke="${A.OL}" stroke-width="1.5"/>`; };
  T.cuillere = () => `<ellipse cx="20" cy="18" rx="9" ry="12" transform="rotate(-35 20 18)" ${S('#cfd3d6')}/><path d="M26,26 L50,54" stroke="${A.OL}" stroke-width="7" stroke-linecap="round"/><path d="M26,26 L50,54" stroke="#cfd3d6" stroke-width="3.5" stroke-linecap="round"/>`;
  T.couverture = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M6,14 L54,14 L54,48 Q30,56 6,48 Z" ${S(h)}/><path d="M6,24 L54,24 M6,36 L54,36 M22,14 L22,52 M38,14 L38,52" stroke="#fff" stroke-width="2.5" opacity=".7"/>`; };
  T.bol = (c) => { const h = A.hex(c || 'bleu'); return `<path d="M6,28 L54,28 Q52,52 30,52 Q8,52 6,28 Z" ${S(h)}/><ellipse cx="30" cy="28" rx="24" ry="6" ${S('#8fd3ff')}/>`; };
  T.fleur = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M30,30 L30,58" stroke="#2e9e44" stroke-width="4"/><path d="M30,46 Q40,38 46,44 Q38,50 30,46 Z" ${S('#43a047')}/>` + [0, 72, 144, 216, 288].map(a => `<ellipse cx="30" cy="16" rx="7" ry="10" transform="rotate(${a} 30 26)" ${S(h)}/>`).join('') + `<circle cx="30" cy="26" r="6" ${S('#ffd21a')}/>`; };
  T.guirlande = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M2,12 Q30,30 58,12" fill="none" stroke="${A.OL}" stroke-width="2"/>` + [[10, 16], [22, 21], [36, 21], [50, 16]].map(([x, y]) => `<path d="M${x - 6},${y} L${x + 6},${y} L${x},${y + 16} Z" ${S(h)}/>`).join(''); };
  T.invitation = () => `<rect x="6" y="14" width="48" height="34" rx="3" ${S('#fffaf0')}/><path d="M6,14 L30,34 L54,14" fill="none" stroke="${A.OL}" stroke-width="2.5"/><circle cx="30" cy="34" r="5" ${S('#e53935')}/>`;
  // small landmark icons (for word banks)
  T.banc = (c) => { const h = A.hex(c || 'vert'); return `<rect x="6" y="16" width="48" height="8" rx="2" ${S(h)}/><rect x="6" y="28" width="48" height="8" rx="2" ${S(h)}/><path d="M12,36 L12,52 M48,36 L48,52" stroke="${A.OL}" stroke-width="4"/>`; };
  T.arbre = () => `<rect x="25" y="34" width="10" height="22" ${S('#7a4a24')}/><circle cx="30" cy="24" r="18" ${S('#2e9e44')}/>`;
  T.table = (c) => { const h = A.hex(c || 'marron'); return `<rect x="6" y="18" width="48" height="8" rx="2" ${S(h)}/><path d="M12,26 L12,54 M48,26 L48,54" stroke="${A.OL}" stroke-width="5"/>`; };
  T.chaise = (c) => { const h = A.hex(c || 'rouge'); return `<rect x="16" y="6" width="6" height="30" ${S(h)}/><rect x="16" y="30" width="30" height="7" ${S(h)}/><path d="M19,37 L19,56 M43,37 L43,56" stroke="${A.OL}" stroke-width="4"/>`; };
  T.fontaine = () => `<ellipse cx="30" cy="46" rx="26" ry="9" ${S('#9aa0a6')}/><rect x="26" y="20" width="8" height="26" ${S('#b0b6bb')}/><path d="M30,20 Q20,6 14,22 M30,20 Q40,6 46,22" fill="none" stroke="#5ab0ff" stroke-width="3"/>`;
  T.boite = (c) => { const h = A.hex(c || 'marron'); return `<g transform="translate(1 3) scale(.9)"><rect x="8" y="22" width="44" height="32" ${S(h)}/><path d="M8,22 L18,12 L62,12 L52,22" ${S(A.shade(h, 0.2))}/></g>`; };
  T.panier = () => `<path d="M8,26 L52,26 L46,54 L14,54 Z" ${S('#c8935a')}/><path d="M14,26 Q30,0 46,26" fill="none" stroke="${A.OL}" stroke-width="3"/><path d="M12,36 L48,36 M14,46 L46,46" stroke="#8d5a2b" stroke-width="2"/>`;
  T.buisson = () => `<path d="M6,52 Q2,36 14,32 Q14,18 28,20 Q36,10 46,22 Q58,26 54,40 Q60,52 50,52 Z" ${S('#3c9a4a')}/>`;
  T.toboggan = () => `<path d="M10,54 L10,14 M22,54 L22,14" stroke="${A.OL}" stroke-width="3"/><path d="M10,22 L22,22 M10,32 L22,32 M10,42 L22,42" stroke="${A.OL}" stroke-width="2.5"/><path d="M22,14 Q36,20 54,54 L46,54 Q34,26 22,22 Z" ${S('#ff8a00')}/>`;
  T.kiosque = () => `<path d="M6,22 L30,6 L54,22 Z" ${S('#e53935')}/><path d="M12,22 L12,52 M48,22 L48,52 M30,22 L30,52" stroke="${A.OL}" stroke-width="3"/><rect x="6" y="48" width="48" height="6" ${S('#cfd3d6')}/>`;
  T.mare = () => `<ellipse cx="30" cy="38" rx="27" ry="14" ${S('#5ab0ff')}/><ellipse cx="22" cy="36" rx="6" ry="2.5" fill="#43a047"/>`;
  T.niche = () => `<path d="M8,26 L30,8 L52,26 L52,54 L8,54 Z" ${S('#e53935')}/><path d="M22,54 L22,40 Q30,30 38,40 L38,54 Z" fill="${A.OL}"/>`;
  T.balancoire = () => `<path d="M8,56 L16,8 L44,8 L52,56" fill="none" stroke="${A.OL}" stroke-width="3.5"/><path d="M24,8 L24,40 M36,8 L36,40" stroke="${A.OL}" stroke-width="2"/><rect x="20" y="40" width="20" height="5" ${S('#1f5fd6')}/>`;
  T.jardin = () => `<rect x="4" y="40" width="52" height="14" rx="3" ${S('#8d5a2b')}/>` + [12, 24, 36, 48].map((x, i) => `<path d="M${x},40 L${x},26" stroke="#2e9e44" stroke-width="3"/><circle cx="${x}" cy="24" r="5" ${S(['#e53935', '#ffd21a', '#ff7eb9', '#8a3fd1'][i])}/>`).join('');
  T.ruban = (c) => { const h = A.hex(c || 'rouge'); return `<path d="M30,30 L10,18 L10,42 Z" ${S(h)}/><path d="M30,30 L50,18 L50,42 Z" ${S(h)}/><path d="M28,32 L20,54 M32,32 L40,54" stroke="${A.OL}" stroke-width="6" stroke-linecap="round"/><path d="M28,32 L20,54 M32,32 L40,54" stroke="${h}" stroke-width="3.5" stroke-linecap="round"/><circle cx="30" cy="30" r="5" ${S(A.shade(h, -0.2))}/>`; };
  T.collier = (c) => { const h = A.hex(c || 'rouge'); return `<ellipse cx="30" cy="28" rx="22" ry="14" fill="none" stroke="${A.OL}" stroke-width="9"/><ellipse cx="30" cy="28" rx="22" ry="14" fill="none" stroke="${h}" stroke-width="5.5"/><circle cx="30" cy="46" r="6" ${S('#ffc400')}/>`; };

  A.thingInner = function (spec) { spec = A.parse(spec); const f = T[spec.t]; return f ? f(spec.c) : `<text x="30" y="34" text-anchor="middle" font-size="10">${spec.t}</text>`; };
  A.thing = function (spec, opts) {
    spec = A.parse(spec); opts = opts || {};
    return A.svg('0 0 60 60', A.thingInner(spec), 'pic thing ' + (opts.cls || ''), opts.label);
  };
  // Any noun's picture as inner SVG at (x,y) with size w (used to compose groups and scenes)
  A.place = function (spec, x, y, w) {
    spec = A.parse(spec);
    const nn = ARA.lex.nouns[spec.t];
    if (nn && nn.cat === 'ani') return `<svg x="${x}" y="${y}" width="${w}" height="${w * 100 / 120}" viewBox="0 0 120 100">${A.animalInner(spec)}</svg>`;
    if (nn && nn.cat === 'vet') { const s = A.clothingIcon(spec); return s.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w}" `); }
    return `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 60 60">${A.thingInner(spec)}</svg>`;
  };

  /* A quantity as a readable group. 1–10: loose in rows of five.
     Above 10: bundles of ten ("paquets de dix", labelled 10) plus loose ones. */
  A.groupInner = function (spec, W) {
    spec = A.parse(spec);
    const n = spec.n || 0;
    const one = { t: spec.t, c: spec.c };
    const tens = n > 10 ? Math.floor(n / 10) : 0;
    const ones = n - tens * 10;
    let out = '', y = 0;
    const cell = 22;
    if (tens) {
      const bw = 5 * 11 + 8, bh = 2 * 11 + 22;
      for (let i = 0; i < tens; i++) {
        const bx = (i % 4) * (bw + 6), by = Math.floor(i / 4) * (bh + 6);
        out += `<g class="bundle"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="6" fill="#fff7e0" stroke="${A.OL}" stroke-width="2"/>`;
        for (let k = 0; k < 10; k++) out += A.place(one, bx + 4 + (k % 5) * 11, by + 4 + Math.floor(k / 5) * 11, 11);
        out += `<text x="${bx + bw / 2}" y="${by + bh - 5}" text-anchor="middle" font-size="13" font-weight="700" fill="${A.OL}">10</text></g>`;
      }
      y = Math.ceil(tens / 4) * (bh + 6) + 4;
    }
    for (let k = 0; k < ones; k++) out += A.place(one, (k % 5) * (cell + 2), y + Math.floor(k / 5) * (cell + 2), cell);
    const rows = Math.ceil(ones / 5);
    const h = y + rows * (cell + 2);
    // wide enough for BOTH the packs of ten and the row of singles (for 14–19 the singles row is wider than one pack)
    const w = Math.max(tens ? Math.min(tens, 4) * 69 : 0, Math.min(ones, 5) * (cell + 2));
    return { svg: out, w: Math.max(w, 24), h: Math.max(h, 24) };
  };
  A.group = function (spec, opts) {
    const g = A.groupInner(spec);
    return A.svg(`-2 -2 ${g.w + 4} ${g.h + 4}`, g.svg, 'pic group ' + ((opts && opts.cls) || ''), opts && opts.label);
  };
})(typeof window !== 'undefined' ? window : globalThis);
