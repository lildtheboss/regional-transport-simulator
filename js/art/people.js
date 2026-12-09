/* People: one front-facing figure (viewBox 0 0 200 320) with layered clothing.
   Clothing is drawn in body coordinates, so the same garment shape is used for
   the dressed character and for stand-alone clothing pictures (cropped viewBox). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const OL = () => A.OL;
  const limb = (x1, y1, x2, y2, w, col) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A.OL}" stroke-width="${w + 5}" stroke-linecap="round"/>` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const CREAM = '#f3eee2';

  // ---------- garments ----------
  // Each returns SVG drawn in body coordinates. bbox = crop for the stand-alone icon.
  const G = A.garments = {};
  function sleeves(col, long, wide) {
    const w = wide ? 22 : 19;
    if (long) return limb(72, 120, 55, 192, w, col) + limb(128, 120, 145, 192, w, col);
    return limb(72, 120, 66, 146, 22, col) + limb(128, 120, 134, 146, 22, col);
  }
  G.tshirt = { bbox: '40 96 120 112', draw: (c) => sleeves(c, false) +
    `<path d="M64,112 Q100,102 136,112 L134,200 L66,200 Z" ${A.st(c)}/>` +
    `<path d="M88,108 Q100,122 112,108" fill="none" stroke="${A.OL}" stroke-width="2.5"/>` };
  G.pull = { bbox: '36 96 128 114', draw: (c) => sleeves(c, true) +
    `<path d="M64,112 Q100,102 136,112 L134,200 L66,200 Z" ${A.st(c)}/>` +
    `<path d="M67,190 L133,190" stroke="${A.shade(c, -0.25)}" stroke-width="3"/>` +
    `<path d="M70,195 L130,195" stroke="${A.shade(c, -0.25)}" stroke-width="2"/>` +
    `<path d="M86,108 Q100,124 114,108" fill="none" stroke="${A.shade(c, -0.3)}" stroke-width="5"/>` +
    // ribbed cuffs, the width of the sleeve (no round balls over the hands)
    [[57.1, 182, 55, 192, 1], [142.9, 182, 145, 192, -1]].map(([x1, y1, x2, y2, k]) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A.shade(c, -0.2)}" stroke-width="19" stroke-linecap="butt"/>` +
      `<path d="M${x1 - 0.5 * k - 7.8},${y1 + 3 - 1.9 * k} l15.6,${3.8 * k}" stroke="${A.OL}" stroke-width="2"/>`).join('') };   // the rib line across the sleeve
  G.chemise = { bbox: '36 96 128 114', draw: (c) => sleeves(c, true) +
    `<path d="M64,112 Q100,102 136,112 L134,200 L66,200 Z" ${A.st(c)}/>` +
    `<path d="M100,112 L100,200" stroke="${A.OL}" stroke-width="2"/>` +
    [128, 148, 168, 186].map(y => `<circle cx="104" cy="${y}" r="2.6" fill="${A.OL}"/>`).join('') +
    `<path d="M86,106 L100,124 L92,128 L82,110 Z" ${A.st(A.shade(c, 0.35))}/><path d="M114,106 L100,124 L108,128 L118,110 Z" ${A.st(A.shade(c, 0.35))}/>` };
  G.robe = { bbox: '40 96 120 166', draw: (c) => sleeves(c, false) +
    `<path d="M66,158 L134,158 L152,246 Q100,258 48,246 Z" ${A.st(c)}/>` +
    `<path d="M64,112 Q100,102 136,112 L132,162 L68,162 Z" ${A.st(c)}/>` +
    `<path d="M68,160 L132,160" stroke="${A.shade(c, -0.3)}" stroke-width="4"/>` +
    `<path d="M88,108 Q100,122 112,108" fill="none" stroke="${A.OL}" stroke-width="2.5"/>` +
    `<path d="M84,200 L80,244 M116,200 L120,244" stroke="${A.shade(c, -0.18)}" stroke-width="2.5" fill="none"/>` };
  G.jupe = { bbox: '48 170 104 80', draw: (c) =>
    `<path d="M68,174 L132,174 L148,238 Q100,248 52,238 Z" ${A.st(c)}/>` +
    `<path d="M68,180 L132,180" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>` +
    `<path d="M88,186 L82,238 M112,186 L118,238" stroke="${A.shade(c, -0.18)}" stroke-width="2.5" fill="none"/>` };
  G.pantalon = { bbox: '62 170 76 120', draw: (c) =>
    `<path d="M68,176 L132,176 L132,192 L127,286 L103,286 L100,198 L97,286 L73,286 L68,192 Z" ${A.st(c)}/>` +
    `<path d="M68,184 L132,184" stroke="${A.shade(c, -0.3)}" stroke-width="2.5"/>` };
  G.short = { bbox: '62 170 76 52', draw: (c) =>
    `<path d="M68,176 L132,176 L134,216 L103,216 L100,200 L97,216 L66,216 Z" ${A.st(c)}/>` +
    `<path d="M68,184 L132,184" stroke="${A.shade(c, -0.3)}" stroke-width="2.5"/>` };
  G.maillot = { bbox: '60 100 80 112', draw: (c) =>
    `<path d="M74,110 L81,110 L86,128 Q100,134 114,128 L119,110 L126,110 L133,196 Q118,206 108,208 L100,200 L92,208 Q82,206 67,196 Z" ${A.st(c)}/>` +
    `<path d="M70,160 Q100,170 130,160" stroke="${A.shade(c, 0.4)}" stroke-width="5" fill="none"/>` };
  G.manteau = { bbox: '34 92 132 166', draw: (c) => sleeves(c, true, true) +
    `<path d="M60,110 Q100,98 140,110 L148,252 L52,252 Z" ${A.st(c)}/>` +
    `<path d="M100,118 L100,252" stroke="${A.OL}" stroke-width="2.5"/>` +
    [140, 172, 204, 232].map(y => `<circle cx="108" cy="${y}" r="3.5" ${A.st(A.shade(c, -0.35))}/>`).join('') +
    `<path d="M84,104 L100,128 L88,136 L74,110 Z" ${A.st(A.shade(c, -0.15))}/><path d="M116,104 L100,128 L112,136 L126,110 Z" ${A.st(A.shade(c, -0.15))}/>` +
    `<path d="M66,190 L86,190 M114,190 L134,190" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>` };
  G.impermeable = { bbox: '34 22 132 228', hood: true, back: (c) =>
    `<path d="M58,92 Q52,24 100,22 Q148,24 142,92 Z" ${A.st(A.shade(c, -0.1))}/>`,
    draw: (c) => sleeves(c, true, true) +
    `<path d="M60,110 Q100,98 140,110 L146,244 L54,244 Z" ${A.st(c)}/>` +
    `<path d="M100,116 L100,244" stroke="${A.OL}" stroke-width="2.5"/>` +
    [138, 166, 194, 222].map(y => `<rect x="103" y="${y - 2}" width="12" height="5" rx="2" ${A.st('#f7f3ea')}/>`).join('') +
    `<path d="M58,180 L142,180" stroke="${A.shade(c, -0.25)}" stroke-width="5"/>` };
  const shoe = (x, c, flip) => { const f = flip ? -1 : 1, X = (v) => x + f * v; return `<path d="M${X(0)},296 L${X(0)},284 Q${X(2)},278 ${X(10)},278 L${X(16)},278 Q${X(20)},283 ${X(26)},285 Q${X(36)},287 ${X(36)},293 L${X(36)},296 Z" ${A.st(c)}/>` +
    `<path d="M${X(0)},294 L${X(36)},294" stroke="${A.shade(c, -0.45)}" stroke-width="4"/><path d="M${X(12)},282 L${X(18)},286 M${X(16)},280 L${X(22)},284" stroke="${A.shade(c, 0.6)}" stroke-width="2"/>`; };
  G.chaussures = { bbox: '62 272 76 28', draw: (c, single) => shoe(64, c, false) + (single ? '' : shoe(136, c, true)) };
  // Boot and sock shafts are wider than the legs (legs span 71–99 and 101–129 with their outline) so no skin shows at the edges.
  G.bottes = { bbox: '60 240 80 58', draw: (c, single) =>
    `<path d="M70,246 L99,246 L99,294 L62,294 Q62,281 70,279 Z" ${A.st(c)}/><path d="M70,254 L99,254" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>` +
    (single ? '' : `<path d="M101,246 L130,246 L130,279 Q138,281 138,294 L101,294 Z" ${A.st(c)}/><path d="M101,254 L130,254" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>`) };
  G.sandales = { bbox: '62 276 76 22', draw: (c, single) =>
    `<path d="M66,294 L98,294 L98,290 L66,290 Z" ${A.st(A.shade(c, -0.2))}/><path d="M72,288 Q82,278 94,288" fill="none" stroke="${c}" stroke-width="5"/>` +
    (single ? '' : `<path d="M102,294 L134,294 L134,290 L102,290 Z" ${A.st(A.shade(c, -0.2))}/><path d="M106,288 Q118,278 128,288" fill="none" stroke="${c}" stroke-width="5"/>`) };
  G.chaussettes = { bbox: '62 236 76 62', draw: (c, single) =>
    `<path d="M71,240 L99,240 L99,286 Q99,295 89,295 L70,295 Q62,295 62,288 Q62,281 71,279 Z" ${A.st(c)}/><path d="M71,248 L99,248" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>` +
    (single ? '' : `<path d="M101,240 L129,240 L129,279 Q138,281 138,288 Q138,295 130,295 L111,295 Q101,295 101,286 Z" ${A.st(c)}/><path d="M101,248 L129,248" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>`) };
  G.chapeau = { bbox: '40 4 120 56', draw: (c) =>
    `<ellipse cx="100" cy="44" rx="58" ry="12" ${A.st(c)}/>` +
    `<path d="M70,44 Q70,8 100,8 Q130,8 130,44 Z" ${A.st(c)}/>` +
    `<path d="M71,36 Q100,42 129,36 L130,44 Q100,50 70,44 Z" fill="${A.shade(c, -0.35)}"/>` };
  G.bonnet = { bbox: '60 -2 80 64', draw: (c) =>
    `<circle cx="100" cy="10" r="10" ${A.st(A.shade(c, 0.45))}/>` +
    `<path d="M66,54 Q64,16 100,16 Q136,16 134,54 Z" ${A.st(c)}/>` +
    `<rect x="64" y="44" width="72" height="14" rx="6" ${A.st(A.shade(c, -0.2))}/>` +
    [74, 84, 94, 104, 114, 124].map(x => `<path d="M${x},46 L${x},56" stroke="${A.shade(c, -0.45)}" stroke-width="2"/>`).join('') };
  G.casquette = { bbox: '60 3 80 54', draw: (c) => '<g transform="translate(0 -11)">' +
    `<path d="M68,52 Q66,18 100,18 Q134,18 132,52 Z" ${A.st(c)}/>` +
    `<path d="M66,52 Q100,62 134,52 L138,60 Q100,72 62,60 Z" ${A.st(A.shade(c, -0.25))}/>` +
    `<circle cx="100" cy="20" r="4" ${A.st(A.shade(c, -0.3))}/></g>` };
  G.echarpe = { bbox: '76 94 50 66', draw: (c) =>
    `<rect x="80" y="98" width="42" height="16" rx="8" ${A.st(c)}/>` +
    `<path d="M104,108 L118,108 L120,152 L106,152 Z" ${A.st(c)}/>` +
    `<path d="M107,152 L107,158 M111,152 L111,158 M115,152 L115,158 M119,152 L119,158" stroke="${c}" stroke-width="2.5"/>` +
    `<path d="M106,124 L119,124 M106,138 L120,138" stroke="${A.shade(c, -0.3)}" stroke-width="3"/>` };
  G.gants = { bbox: '36 186 128 34', draw: (c, single) =>
    `<rect x="44" y="190" width="16" height="10" rx="3" ${A.st(A.shade(c, -0.25))}/><circle cx="52" cy="206" r="11" ${A.st(c)}/>` +
    (single ? '' : `<rect x="140" y="190" width="16" height="10" rx="3" ${A.st(A.shade(c, -0.25))}/><circle cx="148" cy="206" r="11" ${A.st(c)}/>`) };
  G.lunettes = { bbox: '70 54 60 24', draw: (c) =>
    `<rect x="74" y="58" width="22" height="16" rx="6" fill="#1d1d2b" stroke="${c}" stroke-width="4"/>` +
    `<rect x="104" y="58" width="22" height="16" rx="6" fill="#1d1d2b" stroke="${c}" stroke-width="4"/>` +
    `<path d="M96,64 L104,64" stroke="${c}" stroke-width="4"/><path d="M78,62 L84,62" stroke="#fff" stroke-width="2" opacity=".6"/>` };
  G.sacados = { bbox: '52 104 96 90', back: (c) =>
    `<rect x="54" y="118" width="92" height="74" rx="16" ${A.st(A.shade(c, -0.15))}/>`,
    draw: (c) => `<path d="M76,110 L80,176" stroke="${A.OL}" stroke-width="11" stroke-linecap="round"/><path d="M76,110 L80,176" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M124,110 L120,176" stroke="${A.OL}" stroke-width="11" stroke-linecap="round"/><path d="M124,110 L120,176" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` };
  G.parapluie = { bbox: '100 0 100 222', draw: (c) =>
    `<path d="M150,36 L150,212 Q150,220 142,220 Q136,220 136,212" fill="none" stroke="${A.OL}" stroke-width="4"/>` +
    `<path d="M104,44 Q150,-6 196,44 Q184,36 173,44 Q161,36 150,44 Q139,36 127,44 Q116,36 104,44 Z" ${A.st(c)}/>` +
    `<path d="M150,6 L150,44 M127,44 Q134,16 150,6 M173,44 Q166,16 150,6" fill="none" stroke="${A.shade(c, -0.3)}" stroke-width="2"/>` };

  // ---------- more clothes (the shop) — drawn on the same body, so they fit every character ----------
  // dungarees: the bib and straps go OVER the top (over: true), the legs like trousers, with turned-up hems
  G.salopette = { bbox: '62 104 76 186', over: true, draw: (c) =>
    `<path d="M68,176 L132,176 L132,192 L127,286 L103,286 L100,198 L97,286 L73,286 L68,192 Z" ${A.st(c)}/>` +
    `<path d="M74,276 L98,276 M102,276 L126,276" stroke="${A.shade(c, -0.3)}" stroke-width="4"/>` +
    `<path d="M76,130 L124,130 L128,182 L72,182 Z" ${A.st(c)}/>` +
    `<rect x="89" y="140" width="22" height="16" rx="3" ${A.st(A.shade(c, -0.12))}/>` +
    `<path d="M78,132 L72,110 M122,132 L128,110" stroke="${A.OL}" stroke-width="10" stroke-linecap="round"/><path d="M78,132 L72,110 M122,132 L128,110" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="79" cy="136" r="3.5" ${A.st('#ffd21a')}/><circle cx="121" cy="136" r="3.5" ${A.st('#ffd21a')}/>` };
  // a hoodie: the hood lies behind the shoulders, a front pocket, two drawstrings
  G.capuche = { bbox: '36 86 128 124', back: (c) => `<path d="M62,120 Q56,88 100,86 Q144,88 138,120 Z" ${A.st(A.shade(c, -0.18))}/>`,
    draw: (c) => sleeves(c, true) +
    `<path d="M64,112 Q100,102 136,112 L134,200 L66,200 Z" ${A.st(c)}/>` +
    `<path d="M67,190 L133,190" stroke="${A.shade(c, -0.25)}" stroke-width="3"/>` +
    `<path d="M80,160 L120,160 L126,188 L74,188 Z" ${A.st(A.shade(c, -0.1))}/>` +
    `<path d="M86,108 Q100,122 114,108" fill="none" stroke="${A.shade(c, -0.3)}" stroke-width="5"/>` +
    `<path d="M94,114 L92,138 M106,114 L108,138" stroke="${A.shade(c, 0.55)}" stroke-width="3" stroke-linecap="round"/>` +
    [[57.1, 182, 55, 192, 1], [142.9, 182, 145, 192, -1]].map(([x1, y1, x2, y2]) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A.shade(c, -0.2)}" stroke-width="19" stroke-linecap="butt"/>`).join('') };
  // a cardigan, open on the front: the top shows between the two sides
  G.gilet = { bbox: '36 96 128 114', draw: (c) => sleeves(c, true) +
    `<path d="M62,112 Q78,104 92,106 L90,202 L64,202 Z" ${A.st(c)}/><path d="M138,112 Q122,104 108,106 L110,202 L136,202 Z" ${A.st(c)}/>` +
    `<path d="M66,194 L89,194 M111,194 L134,194" stroke="${A.shade(c, -0.25)}" stroke-width="3"/>` +
    [130, 152, 174].map(y => `<circle cx="86" cy="${y}" r="3" ${A.st(A.shade(c, 0.5))}/>`).join('') +
    `<rect x="70" y="160" width="14" height="12" rx="2" fill="none" stroke="${A.shade(c, -0.3)}" stroke-width="2.5"/>` };
  // head things are drawn in head coordinates (the head is 100,66 and its top about y 30)
  G.couronne = { bbox: '64 2 72 44', draw: (c) =>
    `<path d="M70,42 L70,18 L82,28 L91,8 L100,24 L109,8 L118,28 L130,18 L130,42 Z" ${A.st(c)}/>` +
    `<rect x="70" y="33" width="60" height="9" ${A.st(A.shade(c, -0.2))}/>` +
    `<circle cx="100" cy="37.5" r="3.5" fill="#e53935" stroke="${A.OL}" stroke-width="1.5"/><circle cx="84" cy="37.5" r="3" fill="#1f5fd6" stroke="${A.OL}" stroke-width="1.5"/><circle cx="116" cy="37.5" r="3" fill="#2e9e44" stroke="${A.OL}" stroke-width="1.5"/>` +
    `<circle cx="91" cy="9" r="2.5" ${A.st('#fff')}/><circle cx="109" cy="9" r="2.5" ${A.st('#fff')}/>` };
  G.noeud = { bbox: '98 14 50 40', draw: (c) =>
    `<path d="M123,34 Q110,14 102,24 Q96,40 123,34 Z" ${A.st(c)}/><path d="M123,34 Q136,14 144,24 Q150,40 123,34 Z" ${A.st(c)}/>` +
    `<path d="M112,26 Q116,30 118,32 M134,26 Q130,30 128,32" stroke="${A.shade(c, -0.3)}" stroke-width="2" fill="none"/>` +
    `<circle cx="123" cy="33" r="5.5" ${A.st(A.shade(c, -0.15))}/>` };
  // sneakers: a high white sole, a stripe and laces
  const sneaker = (x, c, flip) => { const f = flip ? -1 : 1, X = (v) => x + f * v;
    const light = /^#[0-9a-f]{6}$/i.test(c) && [1, 3, 5].reduce((t, i) => t + parseInt(c.substr(i, 2), 16), 0) > 600, stripe = light ? '#1f5fd6' : '#fbfbf7';
    return `<path d="M${X(-1)},291 L${X(-1)},278 Q${X(1)},269 ${X(10)},269 L${X(17)},269 Q${X(21)},276 ${X(27)},279 Q${X(37)},281 ${X(37)},289 L${X(37)},291 Z" ${A.st(c)}/>` +
      `<path d="M${X(-1)},290 L${X(38)},290 L${X(38)},297 L${X(-1)},297 Z" ${A.st('#fbfbf7')}/>` +
      `<path d="M${X(4)},284 Q${X(16)},280 ${X(26)},286" stroke="${stripe}" stroke-width="3.5" fill="none"/>` +
      `<path d="M${X(12)},272 L${X(19)},276 M${X(10)},276 L${X(17)},280" stroke="${light ? A.OL : A.shade(c, 0.6)}" stroke-width="2"/>`; };
  G.baskets = { bbox: '60 266 80 34', draw: (c, single) => sneaker(64, c, false) + (single ? '' : sneaker(136, c, true)) };
  // a cape: behind the whole body, tied at the neck
  G.cape = { bbox: '40 98 120 184', back: (c) =>
    `<path d="M68,108 Q100,100 132,108 L160,268 Q100,282 40,268 Z" ${A.st(c)}/><path d="M76,116 L60,262 M124,116 L140,262" stroke="${A.shade(c, -0.2)}" stroke-width="3" fill="none"/>`,
    draw: (c) => `<path d="M80,106 Q100,118 120,106" stroke="${A.OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M80,106 Q100,118 120,106" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    `<circle cx="100" cy="113" r="5" ${A.st('#ffd21a')}/>` };

  // Default colours when a garment has no colour in the data (never used for colour tasks)
  A.defaultColor = { couronne: 'jaune', impermeable: 'jaune', parapluie: 'rouge', sacados: 'bleu', lunettes: 'noir', maillot: 'bleu', chaussettes: 'blanc' };

  // ---------- hair ----------
  function hair(style, col, layer) {
    const h = col || '#1b1b1b', d = A.shade(h, 0.25);
    const S = A.st(h);
    if (style === 'puffs') return layer === 'back'
      ? `<circle cx="62" cy="36" r="24" ${S}/><circle cx="138" cy="36" r="24" ${S}/>` +
        `<path d="M52,30 q4,-6 8,0 M66,22 q4,-6 8,0 M130,22 q4,-6 8,0 M144,30 q4,-6 8,0" stroke="${d}" stroke-width="2.5" fill="none"/>`
      : `<path d="M66,64 Q64,30 100,30 Q136,30 134,64 Q126,44 100,42 Q74,44 66,64 Z" ${S}/>` +
        `<rect x="74" y="40" width="10" height="7" rx="3" transform="rotate(-35 79 43)" fill="#ff7eb9" stroke="${A.OL}" stroke-width="2"/>` +
        `<rect x="116" y="40" width="10" height="7" rx="3" transform="rotate(35 121 43)" fill="#ff7eb9" stroke="${A.OL}" stroke-width="2"/>`;
    if (style === 'curly') return layer === 'back'
      ? `<path d="M60,78 Q50,56 60,40 Q62,22 80,24 Q90,12 104,18 Q120,10 130,24 Q148,26 142,44 Q152,60 140,78 Z" ${S}/>`
      : `<path d="M66,60 Q64,34 100,32 Q136,34 134,60 Q128,48 116,50 Q108,42 98,48 Q86,42 78,50 Q70,48 66,60 Z" ${S}/>`;
    if (style === 'braids') return layer === 'back'
      ? `<path d="M66,70 L62,150" stroke="${A.OL}" stroke-width="14" stroke-linecap="round"/><path d="M66,70 L62,150" stroke="${h}" stroke-width="9" stroke-linecap="round" stroke-dasharray="7 3"/>` +
        `<path d="M134,70 L138,150" stroke="${A.OL}" stroke-width="14" stroke-linecap="round"/><path d="M134,70 L138,150" stroke="${h}" stroke-width="9" stroke-linecap="round" stroke-dasharray="7 3"/>` +
        `<circle cx="62" cy="152" r="5" fill="#ffd21a" stroke="${A.OL}" stroke-width="2"/><circle cx="138" cy="152" r="5" fill="#ffd21a" stroke="${A.OL}" stroke-width="2"/>`
      : `<path d="M66,66 Q64,30 100,30 Q136,30 134,66 Q126,44 100,40 Q74,44 66,66 Z" ${S}/><path d="M100,31 L100,42" stroke="${d}" stroke-width="2"/>`;
    if (style === 'bun') return layer === 'back'
      ? `<circle cx="100" cy="24" r="15" ${S}/>`
      : `<path d="M66,66 Q64,30 100,30 Q136,30 134,66 Q132,46 100,42 Q68,46 66,66 Z" ${S}/>`;
    if (style === 'short') return layer === 'back' ? ''
      : `<path d="M65,62 Q62,28 100,28 Q138,28 135,62 L130,50 L122,54 L116,46 L106,52 L98,44 L90,52 L82,46 L76,54 L70,50 Z" ${S}/>`;
    if (style === 'bob') return layer === 'back'
      ? `<path d="M60,96 Q52,30 100,28 Q148,30 140,96 Q100,104 60,96 Z" ${S}/>`
      : `<path d="M66,64 Q64,30 100,30 Q136,30 134,64 L132,52 Q100,56 68,52 Z" ${S}/>`;
    if (style === 'ponytail') return layer === 'back'
      ? `<path d="M128,40 Q164,44 158,96 Q150,74 134,62 Z" ${S}/>`
      : `<path d="M66,64 Q64,30 100,30 Q136,30 134,64 Q124,44 100,42 Q76,44 66,64 Z" ${S}/>`;
    if (style === 'long') return layer === 'back'
      ? `<path d="M62,74 Q50,30 100,28 Q150,30 138,74 L144,150 Q100,160 56,150 Z" ${S}/>`
      : `<path d="M66,66 Q64,30 100,30 Q136,30 134,66 Q120,40 100,40 Q90,48 66,66 Z" ${S}/>`;
    if (style === 'locs') return layer === 'back'
      ? [64, 74, 126, 136].map(x => `<path d="M${x},60 L${x < 100 ? x - 6 : x + 6},140" stroke="${A.OL}" stroke-width="11" stroke-linecap="round"/><path d="M${x},60 L${x < 100 ? x - 6 : x + 6},140" stroke="${h}" stroke-width="7" stroke-linecap="round"/>`).join('')
      : `<path d="M66,64 Q64,30 100,30 Q136,30 134,64 Q124,46 100,42 Q76,46 66,64 Z" ${S}/>`;
    if (style === 'bald') return layer === 'back' ? ''
      : `<path d="M66,70 Q64,52 70,46 L72,62 Z M134,70 Q136,52 130,46 L128,62 Z" ${S}/>`;
    if (style === 'hijab') return layer === 'back'
      ? `<path d="M56,74 Q52,22 100,22 Q148,22 144,74 L152,124 Q100,138 48,124 Z" ${S}/>`
      : `<ellipse cx="100" cy="68" rx="33" ry="37" fill="none" stroke="${h}" stroke-width="8"/><ellipse cx="100" cy="68" rx="37" ry="41" fill="none" stroke="${A.OL}" stroke-width="2.5"/>`;
    return '';
  }

  /* Cartoon face (head centre 100,66): big oval eyes with two highlights, closed « ^ ^ » eyes for joy, round cheeks,
     thick eyebrows that carry the feeling, and a mouth with a tongue when it opens. */
  function face(expr, skin) {
    const OLc = A.OL, dark = A.shade(skin, -0.38);
    const blush = `<ellipse cx="75" cy="81" rx="7.5" ry="5" fill="#ff5d8f" opacity=".34"/><ellipse cx="125" cy="81" rx="7.5" ry="5" fill="#ff5d8f" opacity=".34"/>`;
    const eye = (cx, rx, ry, cy) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${OLc}" stroke-width="2"/>` +
      `<ellipse cx="${cx + (cx < 100 ? 0.8 : -0.8)}" cy="${cy + 0.6}" rx="${rx - 1.9}" ry="${ry - 1.7}" fill="#3b2a20"/>` +
      `<circle cx="${cx + 1.4}" cy="${cy - 2.4}" r="2.3" fill="#fff"/><circle cx="${cx - 1.8}" cy="${cy + 2.6}" r="1.1" fill="#fff" opacity=".85"/>`;
    let eyes = eye(86, 6.4, 8, 67) + eye(114, 6.4, 8, 67);
    if (expr === 'surpris') eyes = eye(86, 7.2, 9.4, 66) + eye(114, 7.2, 9.4, 66);
    if (expr === 'joie') eyes = `<path d="M79,69 Q86,59 93,69 M107,69 Q114,59 121,69" stroke="${OLc}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (expr === 'triste') eyes = eye(86, 6, 7, 69) + eye(114, 6, 7, 69) + `<path d="M79,62 L93,65 M121,62 L107,65" stroke="${skin}" stroke-width="4.5" stroke-linecap="round"/>`;
    let brows = `<path d="M78,54 Q86,49 94,53 M106,53 Q114,49 122,54" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    if (expr === 'inquiet') brows = `<path d="M78,51 L94,56 M106,56 L122,51" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    if (expr === 'triste') brows = `<path d="M78,56 L93,51 M107,51 L122,56" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    if (expr === 'surpris') brows = `<path d="M78,49 Q86,43 94,48 M106,48 Q114,43 122,49" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    if (expr === 'joie') brows = `<path d="M78,53 Q86,47 94,51 M106,51 Q114,47 122,53" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    let mouth = `<path d="M88,83 Q100,95 112,83" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M86,82 q-2,-1 -2,-3 M114,82 q2,-1 2,-3" stroke="${dark}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (expr === 'joie') mouth = `<path d="M85,81 Q100,104 115,81 Q100,86 85,81 Z" fill="#7a1f2b" stroke="${OLc}" stroke-width="2.6" stroke-linejoin="round"/><path d="M92,92 Q100,98 108,92 Q100,89 92,92 Z" fill="#ff7f8a"/>`;
    if (expr === 'surpris') mouth = `<ellipse cx="100" cy="88" rx="5.5" ry="7" fill="#7a1f2b" stroke="${OLc}" stroke-width="2.6"/>`;
    if (expr === 'inquiet') mouth = `<path d="M90,90 Q95,84 100,88 Q105,92 110,86" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    if (expr === 'triste') mouth = `<path d="M90,91 Q100,82 110,91" stroke="${OLc}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    const nose = `<path d="M97,76 Q100,79.5 103,76" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    return blush + eyes + brows + nose + mouth;
  }
  // a soft shine on the hair (not on a hijab or a bald head)
  const hairShine = (style, col) => (style === 'hijab' || style === 'bald' || !style) ? '' :
    `<path d="M80,40 Q92,33 106,35" stroke="${A.shade(col || '#1b1b1b', 0.42)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
  A.PORTRAIT = '20 0 160 134';
  const HEAD = 1.28, FIG = 0.92;   // chibi proportions: the head grows from the neck, then the whole figure is fitted back into its box
  const headG = (inner) => inner ? `<g transform="translate(100 108) scale(${HEAD}) translate(-100 -108)">${inner}</g>` : '';

  // Normalise an outfit list into slots
  A.outfitSlots = function (outfit) {
    const slots = {};
    (outfit || []).forEach(s => {
      s = A.parse(s);
      const nn = ARA.lex.nouns[s.t]; if (!nn || !nn.slot) return;
      if (nn.slot === 'full') { delete slots.top; delete slots.bottom; }
      if ((nn.slot === 'top' || nn.slot === 'bottom') && slots.full) delete slots.full;
      slots[nn.slot] = s;
    });
    return slots;
  };

  /* person(p, opts)
     p: {skin, hair, hairColor, glasses, beard, mustache, expr, pose:'stand'|'seated', outfit:[specs]} */
  A.person = function (p, opts) {
    opts = opts || {};
    const skin = p.skin || '#8d5a3b';
    const slots = A.outfitSlots(p.outfit);
    const col = (s) => A.hex(s.c || A.defaultColor[s.t] || 'gris');
    const seated = p.pose === 'seated';
    let back = '', body = '', clothes = '', top = '';
    // back layers
    if (seated) {
      back += `<circle cx="42" cy="236" r="44" fill="none" stroke="${A.OL}" stroke-width="9"/><circle cx="42" cy="236" r="44" fill="none" stroke="#9aa0a6" stroke-width="5"/>` +
        `<circle cx="158" cy="236" r="44" fill="none" stroke="${A.OL}" stroke-width="9"/><circle cx="158" cy="236" r="44" fill="none" stroke="#9aa0a6" stroke-width="5"/>` +
        `<rect x="56" y="100" width="88" height="110" rx="10" ${A.st('#4c6ef5')}/>`;
    }
    ['back', 'top', 'outer'].forEach(sl => { const s2 = slots[sl], g = s2 && G[s2.t]; if (g && g.back && !g.hood) back += g.back(col(s2)); });
    let backHead = '';
    if (slots.outer && slots.outer.t === 'impermeable') backHead += G.impermeable.back(col(slots.outer));   // the hood
    backHead += hair(p.hair, p.hairColor, 'back');
    back += headG(backHead);
    // body
    if (seated) {
      body += limb(86, 200, 84, 214, 22, skin) + limb(114, 200, 116, 214, 22, skin);
      body += `<rect x="66" y="196" width="68" height="24" rx="10" ${A.st(skin)}/>` + limb(84, 220, 84, 272, 20, skin) + limb(116, 220, 116, 272, 20, skin);
      body += `<ellipse cx="82" cy="280" rx="13" ry="7" ${A.st(skin)}/><ellipse cx="118" cy="280" rx="13" ry="7" ${A.st(skin)}/>`;
    } else {
      const shod = slots.socks || (slots.feet && slots.feet.t !== 'sandales');
      body += limb(85, 196, 85, shod ? 274 : 282, 22, skin) + limb(115, 196, 115, shod ? 274 : 282, 22, skin);
      // bare feet only when nothing covers them (shoes, boots and socks hide them completely)
      if (!shod) body += slots.feet ? `<ellipse cx="82" cy="288" rx="13" ry="6" ${A.st(skin)}/><ellipse cx="118" cy="288" rx="13" ry="6" ${A.st(skin)}/>`  // on a sandal sole
        : `<ellipse cx="82" cy="290" rx="13" ry="7" ${A.st(skin)}/><ellipse cx="118" cy="290" rx="13" ry="7" ${A.st(skin)}/>`;
    }
    body += limb(72, 120, 54, 198, 15, skin) + limb(128, 120, 146, 198, 15, skin);
    body += `<path d="M66,112 Q100,104 134,112 L132,196 L68,196 Z" ${A.st(skin)}/>`;
    body += `<circle cx="52" cy="204" r="11" ${A.st(skin)}/><circle cx="148" cy="204" r="11" ${A.st(skin)}/>`;
    // base clothes (simple cream top and shorts) when nothing covers the body
    if (!slots.full && !slots.top) clothes += `<path d="M68,112 Q100,104 132,112 L132,198 L68,198 Z" ${A.st(CREAM)}/>` + `<path d="M88,108 Q100,120 112,108" fill="none" stroke="${A.OL}" stroke-width="2"/>`;
    if (!slots.full && !slots.bottom && !seated) clothes += `<path d="M68,184 L132,184 L132,212 L102,212 L100,204 L98,212 L68,212 Z" ${A.st(CREAM)}/>`;
    const draw = (slot) => { const s = slots[slot]; if (!s) return ''; const g = G[s.t]; if (!g) return ''; return g.draw(col(s), false); };
    if (seated) {
      // seated figures: show tops; legs covered by a blanket-coloured lap
      clothes += draw('full') || draw('top');
      if (slots.bottom || slots.full) clothes += `<rect x="64" y="194" width="72" height="28" rx="10" ${A.st(col(slots.bottom || slots.full))}/>`;
      const fs = slots.feet || slots.socks;
      if (fs) clothes += `<ellipse cx="82" cy="282" rx="15" ry="9" ${A.st(col(fs))}/><ellipse cx="118" cy="282" rx="15" ry="9" ${A.st(col(fs))}/>`;
    } else {
      // Layers, bottom to top: socks, then shoes/boots, then skirts and dresses (a hem falls over the boots);
      // trousers and shorts go under the boots (tucked in) and shoes.
      const skirt = (slots.full && slots.full.t !== 'maillot') || (slots.bottom && slots.bottom.t === 'jupe');
      clothes += draw('socks');
      if (skirt) clothes += draw('feet');
      const over = slots.bottom && G[slots.bottom.t] && G[slots.bottom.t].over;
      if (!over) clothes += draw('bottom');
      if (slots.full) clothes += draw('full'); else clothes += draw('top');
      if (over) clothes += draw('bottom');
      if (!skirt) clothes += draw('feet');
    }
    clothes += draw('outer');
    clothes += draw('back');
    // neck & head
    let head = '';
    if (p.hair !== 'hijab') head += `<path d="M91,92 L91,108 Q100,116 109,108 L109,92 Z" ${A.st(skin)}/>`;
    let hd = '';
    if (p.hair !== 'hijab') hd += `<ellipse cx="65" cy="71" rx="6.5" ry="8" ${A.st(skin)}/><ellipse cx="135" cy="71" rx="6.5" ry="8" ${A.st(skin)}/><path d="M63,69 q3,2 1,5 M137,69 q-3,2 -1,5" stroke="${A.shade(skin, -0.35)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    hd += `<ellipse cx="100" cy="66.5" rx="35.5" ry="34" ${A.st(skin)}/>`;
    hd += face(p.expr || opts.expr || 'sourire', skin);
    if (p.beard) hd += `<path d="M68,70 Q70,110 100,112 Q130,110 132,70 Q124,92 100,94 Q76,92 68,70 Z" ${A.st(p.beard)}/><path d="M89,82 Q100,90 111,82" stroke="#fff" stroke-width="2.5" fill="none"/>`;
    if (p.mustache) hd += `<path d="M86,80 Q93,74 100,79 Q107,74 114,80 Q107,84 100,81 Q93,84 86,80 Z" fill="${p.mustache}" stroke="${A.OL}" stroke-width="1.5"/>`;
    hd += hair(p.hair, p.hairColor, 'front') + hairShine(p.hair, p.hairColor);
    if (p.glasses) hd += `<circle cx="88" cy="67" r="10" fill="none" stroke="${p.glasses}" stroke-width="3"/><circle cx="112" cy="67" r="10" fill="none" stroke="${p.glasses}" stroke-width="3"/><path d="M98,67 L102,67" stroke="${p.glasses}" stroke-width="3"/>`;
    // accessories on top
    let acc = '';
    acc += draw('neck');
    if (slots.hands) acc += draw('hands');
    if (slots.face) hd += draw('face');
    if (slots.head) hd += draw('head');
    if (slots.hand) acc += draw('hand');
    const inner = `<g transform="translate(100 300) scale(${FIG}) translate(-100 -300)">${back}${body}${clothes}${head}${headG(hd)}${acc}</g>`;
    if (opts.raw) return inner;
    // head-and-shoulders crops asked for by the screens (« 40 0 120 110 »…) all become one portrait frame that fits the bigger head
    let vb = opts.vb || '-6 -8 212 312';
    if (opts.vb && +String(opts.vb).split(/\s+/)[3] <= 140) vb = A.PORTRAIT;
    return A.svg(vb, inner, 'pic person ' + (opts.cls || ''), opts.label);
  };

  // Stand-alone clothing picture (cropped from the body coordinates)
  A.clothingIcon = function (spec, opts) {
    spec = A.parse(spec);
    opts = opts || {};
    const g = G[spec.t]; if (!g) return '';
    const c = A.hex(spec.c || A.defaultColor[spec.t] || 'gris');
    const [x, y, w, h] = g.bbox.split(' ').map(Number);
    const pad = 8;
    const m = Math.max(w, h) + pad * 2;
    const vb = `${x + w / 2 - m / 2} ${y + h / 2 - m / 2} ${m} ${m}`;
    const inner = (g.back ? g.back(c) : '') + g.draw(c, !!spec.single);
    return A.svg(vb, inner, 'pic cloth ' + (opts.cls || ''), opts.label);
  };
})(typeof window !== 'undefined' ? window : globalThis);
