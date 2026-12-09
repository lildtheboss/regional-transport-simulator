/* MON COIN: each child's own place, drawn in one of eight styles the child chooses (not everyone wants a shop).
   Every reward has a set spot in every style: it appears there when the child unlocks it (the existing ⭐ rewards),
   and an empty dashed spot shows where the next one will go. viewBox 0 0 1000 560, floor at y = 420. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const S = (f) => A.st(f);
  const OL = () => A.OL;

  // every style is drawn with the shared cartoon kit (thick outlines, a base that is wider than the picture)
  const mk = (f) => () => f(A.bgKit);
  const sun = (B, x, y) => `<g transform="translate(${x} ${y})">` + B.rep(10, i => { const a = i * Math.PI / 5; return `<path d="M${(Math.cos(a) * 58).toFixed(1)},${(Math.sin(a) * 58).toFixed(1)} L${(Math.cos(a) * 76).toFixed(1)},${(Math.sin(a) * 76).toFixed(1)}" ${B.Ln('#f5a700', 7)}/>`; }) + `<circle r="46" ${B.K('#ffd43b')}/><path d="M-24,-18 Q-10,-32 8,-30" ${B.Ln('#fff3bf', 6)}/></g>`;

  // ---------- the eight styles ----------
  const H = A.homes = {
    chateau: { fr: 'Le château', icon: '🏰', frame: '#d4a72c',
      bg: mk(({ K, Ln, X0, XW, floor }) => {
        let bricks = '';
        for (let r = 0; r < 11; r++) { bricks += `M${X0},${r * 40 - 20} h${XW} `; for (let c = 0; c < 19; c++) bricks += `M${X0 + c * 120 + (r % 2) * 60 + 20},${r * 40 - 20} v40 `; }
        return `<rect x="${X0}" y="-200" width="${XW}" height="640" fill="#e9e1f6"/><path d="${bricks}" stroke="#d3c7e9" stroke-width="3" fill="none"/>` + floor('#bfaedb', 'tiles') + `<path d="M396,424 V236 Q396,156 500,144 Q604,156 604,236 V424 Z" ${K('#8d7bb5')}/><path d="M414,420 V240 Q414,174 500,162 Q586,174 586,240 V420 Z" ${K('#74b9cf', 3)}/><path d="M500,164 V420 M414,290 H586" ${Ln(OL(), 5)}/><path d="M430,238 L462,204 M436,270 L486,214" ${Ln('#fff', 8)} opacity=".6"/>` +
          [150, 850].map(x => `<rect x="${x - 52}" y="26" width="104" height="14" rx="7" ${K('#d4a72c')}/><path d="M${x - 42},40 H${x + 42} V250 L${x},218 L${x - 42},250 Z" ${K(x < 500 ? '#7b4bc4' : '#c0508a')}/><circle cx="${x}" cy="116" r="22" ${K('#ffd21a')}/><path d="M${x},102 l4,9 l10,1 l-8,7 l3,10 l-9,-6 l-9,6 l3,-10 l-8,-7 l10,-1 Z" fill="#fff"/>`).join('') +
          `<path d="M420,422 H580 L724,600 H276 Z" ${K('#d6336c')}/><path d="M440,424 L322,600 M560,424 L678,600" ${Ln('#ffd21a', 5)}/>`;
      }) },
    arbre: { fr: 'La cabane dans les arbres', icon: '🌳', frame: '#8d5a2b',
      bg: mk(({ K, Ln, rep, X0, XW, sky, cloud, bush, floor }) => sky('#9fd8ff', '#e6f7ff') +
        `<path d="M${X0},390 Q-200,330 100,372 Q360,300 620,360 Q860,410 1100,340 Q1350,300 1600,380 V430 H${X0} Z" fill="#b5e48c" stroke="${OL()}" stroke-width="4"/>` + floor('#c8935a', 'planks') + cloud(300, 230, 0.9) + cloud(700, 214, 1) +
          `<path d="M56,-40 Q72,200 48,424 H164 Q142,200 156,-40 Z" ${K('#8a5524')}/><path d="M92,60 q8,60 -4,120 M124,180 q-8,70 4,150 M82,270 q6,50 -2,100" ${Ln('#6b3f18', 4)}/>` +
          `<path d="M944,-40 Q928,200 952,424 H836 Q858,200 844,-40 Z" ${K('#8a5524')}/><path d="M908,60 q-8,60 4,120 M876,180 q8,70 -4,150 M918,270 q-6,50 2,100" ${Ln('#6b3f18', 4)}/>` +
          bush(500, 2, 3.4, '#2f9e44') + bush(290, -4, 2.7, '#51cf66') + bush(712, -4, 2.7, '#51cf66') + bush(96, 44, 3.2, '#37b24d') + bush(906, 44, 3.2, '#37b24d') +
          rep(7, i => `<rect x="${163 + i * 110}" y="332" width="14" height="92" rx="5" ${K('#b9793f')}/>`) +
          `<path d="M150,348 Q500,372 850,348 M150,384 Q500,408 850,384" ${Ln(OL(), 9)}/><path d="M150,348 Q500,372 850,348 M150,384 Q500,408 850,384" ${Ln('#e9c46a', 4)}/>`) },
    espace: { fr: 'La station spatiale', icon: '🚀', frame: '#9aa7b8',
      bg: mk(({ K, Ln, rep, X0, XW, sky, sparkle }) => sky('#0b1640', '#2a3a78') +
        rep(90, i => `<circle cx="${X0 + (i * 397) % XW}" cy="${(i * 113) % 410}" r="${1.5 + (i % 3)}" fill="#fff" opacity="${0.5 + (i % 5) / 10}"/>`) +
        `<rect x="${X0}" y="420" width="${XW}" height="340" fill="#8a97a8"/>` + rep(22, i => `<rect x="${X0 + i * 100 + 6}" y="432" width="88" height="56" rx="8" fill="#a3afbe" stroke="#6c7889" stroke-width="3"/>`) +
        `<path d="M${X0},510 h${XW}" stroke="#ffd21a" stroke-width="7" stroke-dasharray="30 20"/><path d="M${X0},420 h${XW}" stroke="${OL()}" stroke-width="4"/>` + `<circle cx="500" cy="232" r="152" ${K('#cfd8e3')}/>` + rep(12, i => { const a = i * Math.PI / 6; return `<circle cx="${(500 + Math.cos(a) * 139).toFixed(0)}" cy="${(232 + Math.sin(a) * 139).toFixed(0)}" r="5" fill="#8a97a8" stroke="${OL()}" stroke-width="2"/>`; }) +
          `<circle cx="500" cy="232" r="124" ${K('#0d1b4c')}/><circle cx="536" cy="270" r="72" ${K('#3b8cf0', 3)}/><path d="M498,240 q20,-30 50,-10 q20,30 -10,40 q-30,5 -40,-30 Z M556,290 q20,0 30,15 q-15,15 -30,0 Z" fill="#51cf66" stroke="${OL()}" stroke-width="2.5" stroke-linejoin="round"/><path d="M486,238 Q500,212 526,206" ${Ln('#a5d8ff', 6)}/>` +
          `<path d="M416,170 L450,140 M424,206 L470,160" ${Ln('#fff', 8)} opacity=".35"/>` +
          `<g transform="translate(160 118)"><ellipse rx="82" ry="17" ${Ln(OL(), 11)} transform="rotate(-18)"/><ellipse rx="82" ry="17" ${Ln('#ffd21a', 6)} transform="rotate(-18)"/><circle r="46" ${K('#ff922b')}/><path d="M-30,-10 Q0,-22 34,-12 M-36,12 Q0,2 38,10" ${Ln('#ffc078', 6)}/><path d="M-80,24 Q0,40 80,-26" ${Ln(OL(), 11)}/><path d="M-80,24 Q0,40 80,-26" ${Ln('#ffd21a', 6)}/></g>` +
          `<g transform="translate(838 104) rotate(34)"><path d="M0,-52 Q26,-20 20,34 H-20 Q-26,-20 0,-52 Z" ${K('#f1f3f5')}/><path d="M-20,10 L-40,44 L-20,34 Z M20,10 L40,44 L20,34 Z" ${K('#e5383b')}/><circle cx="0" cy="-10" r="10" ${K('#74c0fc', 3)}/><path d="M-10,36 Q0,66 10,36 Z" ${K('#ffd21a', 3)}/></g>` +
          sparkle(300, 60, 0.8) + sparkle(730, 250, 0.7)) },
    ferme: { fr: 'La ferme', icon: '🐄', frame: '#a0522d',
      bg: mk((B) => { const { K, Ln, rep, X0, sky, cloud, floor } = B; return sky('#a8dcff', '#eaf7ff') +
        `<path d="M${X0},330 Q-200,280 0,300 Q250,250 500,290 Q750,330 1000,270 Q1300,240 1600,300 V430 H${X0} Z" fill="#a9e07d" stroke="${OL()}" stroke-width="4"/>` + floor('#8fd168', 'plain') + cloud(150, 80, 1) + cloud(640, 56, 0.8) + sun(B, 880, 84) +
          `<rect x="330" y="172" width="340" height="252" rx="6" ${K('#e03131')}/><path d="M304,182 L500,66 L696,182 Z" ${K('#a51111')}/><path d="M330,182 H670" ${Ln('#fff', 6)}/>` +
          `<rect x="436" y="262" width="128" height="162" rx="4" ${K('#fff3d0')}/><path d="M436,262 L564,424 M564,262 L436,424" ${Ln(OL(), 5)}/><circle cx="500" cy="204" r="26" ${K('#fff3d0')}/><path d="M500,178 V230 M474,204 H526" ${Ln(OL(), 4)}/>` +
          rep(12, i => `<rect x="${i * 90 - 4}" y="346" width="16" height="78" rx="5" ${K('#fff')}/>`) + `<path d="M-40,368 H1040 M-40,398 H1040" ${Ln(OL(), 10)}/><path d="M-40,368 H1040 M-40,398 H1040" ${Ln('#fff', 4)}/>` +
          [[160, 470, 70], [860, 482, 60]].map(([x, y, w]) => `<rect x="${x - w}" y="${y - 34}" width="${w * 2}" height="68" rx="16" ${K('#f2d16b')}/><path d="M${x - w + 16},${y - 12} h${w * 2 - 32} M${x - w + 16},${y + 12} h${w * 2 - 32}" ${Ln('#d9b03f', 4)}/>`).join(''); }) },
    plage: { fr: 'La plage', icon: '🏖', frame: '#1f9bb5',
      bg: mk((B) => { const { K, Ln, rep, X0, XW, sky, cloud, floor } = B; return sky('#7fd0ff', '#dff4ff') +
        `<rect x="${X0}" y="260" width="${XW}" height="170" fill="#2bb3d9"/><rect x="${X0}" y="260" width="${XW}" height="34" fill="#5cc8e6"/><path d="M${X0},260 h${XW}" stroke="${OL()}" stroke-width="4"/>` + floor('#f6dfa4', 'plain') +
        rep(40, i => `<circle cx="${(i * 137) % 1000}" cy="${440 + (i * 29) % 110}" r="3" fill="#dfbf74"/>`) + cloud(300, 80, 1) + sun(B, 840, 96) + rep(8, i => `<path d="M${i * 130},${306 + (i % 3) * 32} q20,-12 40,0 q20,12 40,0" ${Ln('#fff', 5)} opacity=".85"/>`) +
          `<path d="M560,256 h70 l-12,22 h-46 Z" ${K('#e5383b', 3)}/><path d="M594,256 V196 L632,246 Z" ${K('#fff', 3)}/>` +
          `<path d="M96,426 Q104,262 158,170 L188,186 Q140,272 138,426 Z" ${K('#a9713d')}/><path d="M112,360 q14,4 26,0 M114,300 q14,4 28,0 M126,244 q14,6 28,2" ${Ln('#7d4f24', 4)}/>` +
          [[-150, -10, -70, -70], [-110, 60, -40, -20], [150, -6, 70, -70], [124, 70, 50, -14], [10, -110, 20, -90]].map(([ex, ey, cx, cy]) => `<path d="M172,176 Q${172 + cx},${176 + cy} ${172 + ex},${176 + ey} Q${172 + cx * 0.7},${176 + cy * 0.3 + 14} 172,176 Z" ${K('#37b24d')}/>`).join('') + `<circle cx="162" cy="188" r="12" ${K('#8a5524', 3)}/><circle cx="184" cy="192" r="12" ${K('#8a5524', 3)}/>` +
          `<path d="M762,424 L790,246" ${Ln(OL(), 11)}/><path d="M762,422 L790,248" ${Ln('#ced4da', 5)}/><path d="M684,264 Q790,150 896,264 Q860,246 826,264 Q790,246 754,264 Q720,246 684,264 Z" ${K('#ff7eb9')}/><path d="M754,264 Q768,196 790,170 Q812,196 826,264" ${Ln('#fff', 5)}/>` +
          `<path d="M560,518 l6,13 l14,2 l-10,10 l3,14 l-13,-7 l-13,7 l3,-14 l-10,-10 l14,-2 Z" ${K('#ff922b', 3)}/><path d="M70,530 q14,-26 34,-6 q-4,14 -34,6 Z" ${K('#ffc9de', 3)}/>`; }) },
    boutique: { fr: 'La boutique', icon: '🛍', frame: '#ff7eb9', bg: () => A.backgrounds.boutique({ wall: '#e3fafc', dot: '#c5f6fa', aw1: '#ffd43b', aw2: '#ff922b', floor: '#e9d3b0', frame: '#ff7eb9', desk: '#0ca678', top: '#63e6be', rug: '#ffd43b' }) },
    stade: { fr: 'Le stade', icon: '⚽', frame: '#2e9e44',
      bg: mk(({ K, Ln, rep, X0, XW, sky, cloud }) => sky('#9fd8ff', '#e6f7ff') +
        `<rect x="${X0}" y="120" width="${XW}" height="182" fill="#7b8794" stroke="${OL()}" stroke-width="4"/>` + rep(4, r => rep(40, i => `<circle cx="${12 + i * 25 + (r % 2) * 12}" cy="${144 + r * 40}" r="10" fill="${['#e5383b', '#ffd21a', '#4c8df6', '#fff', '#37b24d', '#ff9f1c'][(i * 7 + r * 3) % 6]}" stroke="${OL()}" stroke-width="2"/>`)) +
        `<rect x="${X0}" y="300" width="${XW}" height="460" fill="#43a047"/>` + rep(22, i => `<rect x="${X0 + i * 100}" y="300" width="50" height="460" fill="#4caf50"/>`) +
        `<path d="M${X0},300 h${XW}" stroke="${OL()}" stroke-width="4"/><path d="M${X0},490 h${XW}" stroke="#fff" stroke-width="7"/><circle cx="500" cy="490" r="62" fill="none" stroke="#fff" stroke-width="7"/>` + cloud(300, 60, 0.9) + cloud(720, 50, 0.8) +
          [150, 850].map(x => `<rect x="${x - 7}" y="34" width="14" height="88" rx="4" ${K('#ced4da')}/><rect x="${x - 44}" y="6" width="88" height="36" rx="8" ${K('#fff9db')}/>` + rep(3, i => `<circle cx="${x - 24 + i * 24}" cy="24" r="8" ${K('#ffd43b', 2.5)}/>`)).join('') +
          `<path d="M440,346 V412 M560,346 V412 M440,346 H560 M470,334 V346 M500,332 V346 M530,334 V346 M424,372 H576 M430,394 H570" ${Ln('#fff', 3)} opacity=".8"/>` +
          `<path d="M420,412 V330 H580 V412" ${Ln(OL(), 14)}/><path d="M420,412 V330 H580 V412" ${Ln('#fff', 7)}/>`) },
    atelier: { fr: 'L’atelier d’artiste', icon: '🎨', frame: '#e0701f',
      bg: mk(({ K, Ln, rep, CL, wall, floor, rug, plant }) => wall('#fff4e0', 'dots', '#ffe9c7') +
        [[120, 90, '#e5383b'], [330, 190, '#4c8df6'], [690, 60, '#37b24d'], [900, 130, '#8b3dd9'], [600, 190, '#ffd21a']].map(([x, y, c]) => `<path d="M${x},${y} q30,-20 50,5 q25,25 -5,45 q-35,15 -50,-15 q-10,-20 5,-35 Z" fill="${c}" opacity=".5"/><circle cx="${x + 66}" cy="${y + 50}" r="7" fill="${c}" opacity=".5"/>`).join('') +
        floor('#d6a676', 'planks') + [184, 284].map((y, r) => rep(6, i => `<rect x="${52 + i * 38}" y="${y - 40}" width="28" height="40" rx="5" ${K(CL[(i + r * 2) % 6], 3)}/><rect x="${49 + i * 38}" y="${y - 46}" width="34" height="10" rx="4" ${K('#dee2e6', 3)}/>`) + `<rect x="34" y="${y}" width="252" height="14" rx="5" ${K('#b9793f')}/>`).join('') +
          `<path d="M756,424 L820,150 L884,424 M820,150 V424" ${Ln(OL(), 14)}/><path d="M756,422 L820,152 L884,422 M820,152 V422" ${Ln('#b9793f', 7)}/><rect x="734" y="170" width="172" height="140" rx="6" ${K('#fff')}/><circle cx="786" cy="218" r="20" fill="#ffd43b" stroke="${OL()}" stroke-width="3"/><path d="M744,300 L800,254 L840,286 L896,238 V300 Z" ${K('#51cf66', 3)}/><rect x="722" y="310" width="196" height="14" rx="5" ${K('#8a5524')}/>` +
          rug(500, 500, 200, 34, '#ffe066') + [[404, 494, '#e5383b'], [470, 510, '#4c8df6'], [556, 492, '#37b24d'], [606, 510, '#8b3dd9']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke="${OL()}" stroke-width="2.5"/>`).join('') + plant(962, 426, 0.9)) }
  };
  A.homeOrder = ['chateau', 'arbre', 'espace', 'ferme', 'plage', 'boutique', 'stade', 'atelier'];

  // ---------- set spots: every reward has its place (same spot in every style) ----------
  // animals on the floor, decorations around the room, stickers as framed pictures along the top
  A.homeSpots = {
    'a-lapin': [200, 470, 140], 'a-chat': [335, 490, 130], 'a-herisson': [640, 500, 115], 'a-tortue': [770, 495, 125],
    'a-perroquet': [880, 250, 100], 'a-canard': [890, 520, 115],
    'i-fleurs': [[20, 330], [905, 330]], 'i-lampions': [0, 0], 'i-banc': [215, 330], 'i-cabane': [30, 200],
    'i-arc': [590, 120], 'i-mural': [690, 250],
    's-gateau': [290, 76], 's-ballon': [364, 76], 's-fleur': [438, 76], 's-cadeau': [512, 76], 's-livre': [586, 76], 's-drapeau': [660, 76]
  };
  const flowerPot = (x, y) => `<g transform="translate(${x} ${y})"><path d="M10,60 L70,60 L62,100 L18,100 Z" ${S('#c8673a')}/>` +
    ['rouge', 'jaune', 'rose', 'violet'].map((c, i) => `<g transform="translate(${4 + i * 14} ${-6 - (i % 2) * 14}) scale(.55)">${A.thingDefs.fleur(c)}</g>`).join('') + `</g>`;
  const DECO = {
    'i-fleurs': (p) => p.map(([x, y]) => flowerPot(x, y)).join(''),
    'i-lampions': () => `<path d="M0,10 Q250,60 500,22 Q750,60 1000,10" fill="none" stroke="${OL()}" stroke-width="2"/>` +
      Array.from({ length: 11 }, (_, i) => { const x = 40 + i * 92, y = 30 + Math.abs(Math.sin(i * 0.9)) * 16; return `<ellipse cx="${x}" cy="${y}" rx="13" ry="17" ${S(['#e53935', '#ffd21a', '#1f5fd6', '#2e9e44', '#ff7eb9'][i % 5])}/>`; }).join(''),
    'i-banc': ([x, y]) => `<g transform="translate(${x} ${y}) scale(.42)">${A.landmarks.banc.draw('bleu')}</g>`,
    'i-cabane': ([x, y]) => `<g transform="translate(${x + 60} ${y + 120}) scale(1.4)"><rect x="-6" y="0" width="12" height="60" ${S('#7a4a24')}/><circle cx="0" cy="-10" r="34" ${S('#2e7d32')}/><rect x="-22" y="-16" width="44" height="26" ${S('#c8935a')}/><path d="M-26,-16 L0,-34 L26,-16 Z" ${S('#e53935')}/></g>`,
    'i-arc': ([x, y]) => ['#e53935', '#ff8a00', '#ffd21a', '#2e9e44', '#1f5fd6', '#8a3fd1'].map((c, i) => `<path d="M${x + i * 9},${y + 120} A${130 - i * 9},${110 - i * 9} 0 0 1 ${x + 260 - i * 9},${y + 120}" fill="none" stroke="${c}" stroke-width="9"/>`).join(''),
    'i-mural': ([x, y], name) => `<g transform="translate(${x} ${y})"><path d="M60,70 L60,180 M150,70 L150,180" stroke="${OL()}" stroke-width="6"/><rect x="0" y="0" width="210" height="76" rx="12" ${S('#fffbe6')}/>` +
      `<text x="105" y="50" text-anchor="middle" font-size="${name && name.length > 8 ? 24 : 32}" font-weight="700" fill="#7b4bc4">${ARA.util.esc(name || '')}</text></g>`
  };

  /* A.home(theme, { owned:[ids], avatar, name, interactive })
     owned: unlocked + shown rewards. Locked rewards draw a dashed spot (data-rid) where they will appear. */
  A.home = function (theme, o) {
    o = o || {};
    const T = H[theme] || H.chateau, R = (ARA.rewards || { list: [] }).list, owned = o.owned || [];
    let back = T.bg(), deco = '', frames = '', animals = '', spots = '';
    const spot = (id, x, y, w, h) => { if (!o.interactive) return ''; const cx = x + w / 2, cy = y + h / 2; return `<g class="home-spot" data-rid="${id}"><circle cx="${cx}" cy="${cy}" r="30" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="22" fill="#fff" fill-opacity=".55" stroke="${OL()}" stroke-width="2" stroke-dasharray="5 5" opacity=".7"/><text x="${cx}" y="${cy + 8}" text-anchor="middle" font-size="22" font-weight="700" fill="${OL()}" opacity=".5">?</text></g>`; };
    R.forEach(r => {
      const P = A.homeSpots[r.id]; if (!P || r.kind === 'outfit') return;
      const have = owned.indexOf(r.id) >= 0;
      if (r.kind === 'improvement') {
        if (have) deco += `<g class="home-item" data-rid="${r.id}">${DECO[r.id] ? DECO[r.id](P, o.name) : ''}</g>`;
        else {
          const box = { 'i-fleurs': [P[0][0] + 5, P[0][1] + 40, 70, 60], 'i-lampions': [440, 0, 120, 50], 'i-banc': [P[0], P[1] + 20, 130, 70], 'i-cabane': [P[0] + 10, P[1] + 50, 110, 120], 'i-arc': [P[0] + 70, P[1] + 30, 120, 80], 'i-mural': [P[0] + 40, P[1], 130, 70] }[r.id];
          if (box) spots += spot(r.id, box[0], box[1], box[2], box[3]);
        }
      } else if (r.kind === 'animal') {
        const [x, y, w] = P;
        if (have) animals += `<g class="home-item" data-rid="${r.id}">${A.place(r.spec, x - w / 2, y - w * 0.8, w)}</g>`;
        else spots += spot(r.id, x - w / 2 + 10, y - w * 0.7, w - 20, w * 0.6);
      } else if (r.kind === 'sticker') {
        const [x, y] = P;
        frames += `<rect x="${x - 2}" y="${y - 2}" width="68" height="68" rx="10" fill="${have ? '#fff' : '#ffffff66'}" stroke="${OL()}" stroke-width="10"/><rect x="${x - 2}" y="${y - 2}" width="68" height="68" rx="10" fill="none" stroke="${T.frame}" stroke-width="5"/>`;
        if (have) frames += `<g class="home-item" data-rid="${r.id}">${A.place(r.spec, x + 6, y + 6, 52)}</g>`;
        else if (o.interactive) frames += `<g class="home-spot" data-rid="${r.id}"><rect x="${x}" y="${y}" width="64" height="64" fill="transparent"/><text x="${x + 32}" y="${y + 43}" text-anchor="middle" font-size="28" font-weight="700" fill="${OL()}" opacity=".45">?</text></g>`;
      }
    });
    const hero = o.avatar ? `<svg x="${500 - 300 * 0.33}" y="${520 - 300}" width="${300 * 0.66}" height="300" viewBox="-6 -8 212 312">${A.person(Object.assign({}, o.avatar, { expr: 'joie' }), { raw: true })}</svg>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" class="home-scene" role="img" aria-label="${ARA.util.esc(T.fr)}">${back}${deco}${frames}${spots}${hero}${animals}</svg>`;
  };

  /* ---------- A PLACE THAT GROWS BETTER (the 🪙 upgrades of a location) ----------
     Each of the four stations has its own display at the front of the scene, and each level makes it visibly nicer:
     1–3 a plain table (outdoors: a patch of grass) with one more thing on it per level · 4–6 a cloth in the station's
     colour and a riser with a second row · 7–9 a striped awning · 10 gold trim and a star.
     The whole place also brightens with its total level: bunting, glowing lights, a carpet, sparkles, a gold banner. */
  const UPC = ['#e53935', '#1f5fd6', '#2e9e44', '#8a3fd1'];
  const OUT = { place: 1, parc: 1, jardin: 1 };   // the market keeps tables: it is a market
  const ZONES = [115, 305, 695, 885];
  A.upgradeTier = (lv) => lv >= 10 ? 4 : lv >= 7 ? 3 : lv >= 4 ? 2 : lv >= 1 ? 1 : 0;
  function upItem(sp, cx, bottom, w) {
    const p = A.parse(sp);
    if (p.n != null && p.n > 1) { const g = A.groupInner(p), sc = w * 1.3 / g.w; return `<g transform="translate(${cx - w * 0.65} ${bottom - g.h * sc}) scale(${sc})">${g.svg}</g>`; }
    return A.place(p, cx - w / 2, bottom - w, w);
  }
  function upDisplay(stn, lv, i, outdoor) {
    const t = A.upgradeTier(lv); if (!t) return '';
    const cx = ZONES[i], c = UPC[i % 4], gold = '#ffd21a', W2 = 90, top = 470, OLc = A.OL;
    const items = Array.from({ length: Math.min(lv, t >= 2 ? 6 : 3) }, (_, k) => stn.deco[k % stn.deco.length]);
    const front = items.slice(0, 3), backRow = items.slice(3);
    let g = `<g class="up-display" data-st="${stn.id}" data-tier="${t}">`;
    if (t >= 3) {   // the awning on two poles
      g += `<path d="M${cx - W2 + 6},${top} L${cx - W2 + 6},${top - 130} M${cx + W2 - 6},${top} L${cx + W2 - 6},${top - 130}" stroke="${OLc}" stroke-width="9"/><path d="M${cx - W2 + 6},${top} L${cx - W2 + 6},${top - 130} M${cx + W2 - 6},${top} L${cx + W2 - 6},${top - 130}" stroke="${t >= 4 ? gold : '#8d5a3b'}" stroke-width="5"/>`;
      g += `<path d="M${cx - W2 - 8},${top - 160} L${cx + W2 + 8},${top - 160} L${cx + W2 + 8},${top - 132} L${cx - W2 - 8},${top - 132} Z" ${A.st(c)}/>`;
      for (let k = 0; k < 6; k++) { const x0 = cx - W2 - 8 + k * (W2 * 2 + 16) / 6; if (k % 2) g += `<rect x="${x0}" y="${top - 160}" width="${(W2 * 2 + 16) / 6}" height="28" fill="#fff" opacity=".85"/>`; }
      g += Array.from({ length: 6 }, (_, k) => { const x0 = cx - W2 - 8 + k * (W2 * 2 + 16) / 6, w = (W2 * 2 + 16) / 6; return `<path d="M${x0},${top - 132} Q${x0 + w / 2},${top - 114} ${x0 + w},${top - 132}" ${A.st(k % 2 ? '#fff' : c)}/>`; }).join('');
      if (t >= 4) g += `<path d="M${cx},${top - 196} l8,16 18,2 -13,12 4,18 -17,-9 -17,9 4,-18 -13,-12 18,-2 Z" ${A.st(gold)}/>`;
    }
    if (outdoor) {   // a patch of grass, then a border of stones, then flowers
      g += `<ellipse cx="${cx}" cy="${top + 18}" rx="${W2 + 6}" ry="22" ${A.st(t >= 2 ? '#7bd36b' : '#a8d68e')}/>`;
      if (t >= 2) g += Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (0.1 + 0.8 * k / 8); return `<ellipse cx="${cx - Math.cos(a) * (W2 + 2)}" cy="${top + 18 + Math.sin(a) * 20}" rx="9" ry="6" ${A.st(t >= 4 ? gold : '#c9c4b8')}/>`; }).join('');
      if (t >= 3) g += [-1, 1].map(k => `<circle cx="${cx + k * (W2 - 14)}" cy="${top + 8}" r="7" ${A.st(['#ff7eb9', '#ffd21a'][k > 0 ? 1 : 0])}/><circle cx="${cx + k * (W2 - 14)}" cy="${top + 8}" r="2.5" fill="#fff"/>`).join('');
      backRow.forEach((sp, k) => { g += upItem(sp, cx - 54 + k * 54, top + 2, 52); });
      front.forEach((sp, k) => { g += upItem(sp, cx - 56 + k * 56, top + 26, 58); });
    } else {
      if (t >= 2) g += `<rect x="${cx - W2 + 14}" y="${top - 44}" width="${W2 * 2 - 28}" height="44" rx="4" ${A.st(t >= 4 ? gold : '#c98b52')}/>`;   // the riser
      backRow.forEach((sp, k) => { g += upItem(sp, cx - 54 + k * 54, top - 44, 50); });
      g += `<path d="M${cx - W2 + 12},${top} L${cx - W2 + 16},${top + 70} M${cx + W2 - 12},${top} L${cx + W2 - 16},${top + 70}" stroke="${OLc}" stroke-width="10" stroke-linecap="round"/><path d="M${cx - W2 + 12},${top} L${cx - W2 + 16},${top + 70} M${cx + W2 - 12},${top} L${cx + W2 - 16},${top + 70}" stroke="#a86b3c" stroke-width="6" stroke-linecap="round"/>`;
      g += `<rect x="${cx - W2}" y="${top}" width="${W2 * 2}" height="14" rx="4" ${A.st('#c98b52')}/>`;
      if (t >= 2) {   // a cloth in the station's colour, scalloped
        g += `<path d="M${cx - W2 - 4},${top - 2} L${cx + W2 + 4},${top - 2} L${cx + W2 + 4},${top + 30} ` + Array.from({ length: 6 }, (_, k) => { const x1 = cx + W2 + 4 - (k + 1) * (W2 * 2 + 8) / 6; return `Q${x1 + (W2 * 2 + 8) / 12},${top + 44} ${x1},${top + 30}`; }).join(' ') + ` Z" ${A.st(c)}/>`;
        g += `<path d="M${cx - W2},${top + 22} L${cx + W2},${top + 22}" stroke="${t >= 4 ? gold : '#fff'}" stroke-width="4" stroke-dasharray="8 6"/>`;
      }
      front.forEach((sp, k) => { g += upItem(sp, cx - 56 + k * 56, top + 2, 56); });
    }
    return g + '</g>';
  }
  A.upgrades = function (loc, stations, lvls) {
    lvls = lvls || {};
    const outdoor = !!OUT[loc], total = (stations || []).reduce((a, st) => a + Math.min(10, lvls[st.id] || 0), 0);
    let back = '', front = '';
    const garland = (y, sag) => `M-40,${y} Q500,${y + sag} 1040,${y}`;
    if (total >= 2) {   // bunting
      back += `<path d="${garland(18, 60)}" fill="none" stroke="${A.OL}" stroke-width="3"/>` +
        Array.from({ length: 13 }, (_, k) => { const x = 20 + k * 80, tt = (x + 40) / 1080, y = (1 - tt) * (1 - tt) * 18 + 2 * (1 - tt) * tt * 78 + tt * tt * 18; return `<path d="M${x - 16},${y - 2} L${x + 16},${y - 2} L${x},${y + 30} Z" ${A.st(UPC[k % 4])}/>`; }).join('');
    }
    if (total >= 10) {   // lights that glow
      back += `<path d="${garland(60, 50)}" fill="none" stroke="${A.OL}" stroke-width="2.5"/>` +
        Array.from({ length: 16 }, (_, k) => { const x = 15 + k * 64, tt = (x + 40) / 1080, y = (1 - tt) * (1 - tt) * 60 + 2 * (1 - tt) * tt * 110 + tt * tt * 60 + 8; return `<circle cx="${x}" cy="${y}" r="14" fill="#fff3a0" opacity=".45"/><ellipse cx="${x}" cy="${y}" rx="6" ry="8" ${A.st(['#ffd21a', '#ff7eb9', '#8fc8ff', '#9fe07a'][k % 4])}/>`; }).join('');
    }
    if (total >= 18) back += `<path d="M440,560 L470,452 L530,452 L560,560 Z" fill="#d63a3a" stroke="${A.OL}" stroke-width="3"/><path d="M452,560 L478,458 M548,560 L522,458" stroke="#ffd21a" stroke-width="4"/>`;   // a red carpet to the host
    if (total >= 26) back += [[90, 120], [250, 210], [760, 190], [930, 110], [610, 120], [380, 150]].map(([x, y]) => `<path d="M${x},${y - 14} Q${x + 2},${y - 2} ${x + 14},${y} Q${x + 2},${y + 2} ${x},${y + 14} Q${x - 2},${y + 2} ${x - 14},${y} Q${x - 2},${y - 2} ${x},${y - 14} Z" fill="#ffd21a" stroke="${A.OL}" stroke-width="2"/>`).join('');
    if (total >= 34) back += `<g class="up-banner"><path d="M380,96 L620,96 L606,118 L620,140 L380,140 L394,118 Z" ${A.st('#ffd21a')}/>` + [460, 500, 540].map(x => `<path d="M${x},${104} l5,10 11,1 -8,8 2,11 -10,-6 -10,6 2,-11 -8,-8 11,-1 Z" ${A.st('#fff')}/>`).join('') + '</g>';
    if (total >= 40) front += Array.from({ length: 18 }, (_, k) => `<rect x="${(k * 137) % 1000}" y="${(k * 71) % 300 + 20}" width="9" height="5" rx="1" transform="rotate(${(k * 47) % 180} ${(k * 137) % 1000} ${(k * 71) % 300 + 20})" fill="${UPC[k % 4]}"/>`).join('');
    (stations || []).forEach((st, i) => { front += upDisplay(st, Math.min(10, lvls[st.id] || 0), i, outdoor); });
    return { back: back, front: front, total: total };
  };
})(typeof window !== 'undefined' ? window : globalThis);
