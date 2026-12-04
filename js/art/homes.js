/* MON COIN: each child's own place, drawn in one of eight styles the child chooses (not everyone wants a shop).
   Every reward has a set spot in every style: it appears there when the child unlocks it (the existing ⭐ rewards),
   and an empty dashed spot shows where the next one will go. viewBox 0 0 1000 560, floor at y = 420. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const S = (f) => A.st(f);
  const OL = () => A.OL;

  const sky = (id, c1, c2) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1000" height="560" fill="url(#${id})"/>`;
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="40" ry="22"/><ellipse cx="34" cy="-10" rx="32" ry="24"/><ellipse cx="66" cy="2" rx="34" ry="20"/></g>`;
  const floor = (c, line) => `<rect x="0" y="420" width="1000" height="140" fill="${c}"/><path d="M0,420 L1000,420" stroke="${OL()}" stroke-width="3"/>` + (line || '');

  // ---------- the eight styles ----------
  const H = A.homes = {
    chateau: { fr: 'Le château', icon: '🏰', frame: '#d4a72c',
      bg: () => `<rect width="1000" height="560" fill="#e6def4"/>` +
        Array.from({ length: 11 }, (_, r) => Array.from({ length: 9 }, (_, c) => `<rect x="${c * 120 - (r % 2) * 60}" y="${r * 40}" width="120" height="40" fill="none" stroke="#cbbfe2" stroke-width="2"/>`).join('')).join('') +
        `<path d="M410,400 L410,160 Q410,70 500,40 Q590,70 590,160 L590,400 Z" ${S('#5b8ea0')}/><path d="M500,46 L500,400 M410,220 L590,220" stroke="#2c4a55" stroke-width="6"/>` +
        `<path d="M430,120 L470,90 M440,170 L520,110" stroke="#fff" stroke-width="7" opacity=".5"/>` +
        [150, 850].map(x => `<path d="M${x - 40},40 L${x + 40},40 L${x + 40},250 L${x},220 L${x - 40},250 Z" ${S(x < 500 ? '#7b4bc4' : '#c0508a')}/><circle cx="${x}" cy="110" r="18" ${S('#ffd21a')}/>`).join('') +
        floor('#b9a6d6', Array.from({ length: 10 }, (_, i) => `<path d="M${i * 100},420 L${i * 100 - 60},560" stroke="#9f8ac2" stroke-width="2"/>`).join('') + `<path d="M420,420 L580,420 L700,560 L300,560 Z" ${S('#c62d3a')}/>`) },
    arbre: { fr: 'La cabane dans les arbres', icon: '🌳', frame: '#8d5a2b',
      bg: () => sky('hs-arbre', '#9fd8ff', '#e6f7ff') + cloud(160, 60, 0.9) + cloud(720, 40, 1) +
        `<rect x="60" y="0" width="90" height="560" ${S('#7a4a24')}/><rect x="850" y="0" width="90" height="560" ${S('#7a4a24')}/>` +
        [[60, 30, 120], [190, 0, 90], [900, 20, 120], [780, 0, 80], [500, -30, 110]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" ${S('#3c9a4a')}/><circle cx="${x - r / 3}" cy="${y + r / 4}" r="${r / 2}" fill="#4caf50"/>`).join('') +
        `<path d="M150,140 L850,140" stroke="${OL()}" stroke-width="4"/><path d="M150,140 L150,420 M850,140 L850,420" stroke="#5a3418" stroke-width="10"/>` +
        `<rect x="430" y="170" width="140" height="120" rx="8" ${S('#bfe6ff')}/><path d="M500,170 L500,290 M430,230 L570,230" stroke="${OL()}" stroke-width="5"/>` +
        floor('#c8935a', Array.from({ length: 14 }, (_, i) => `<path d="M${i * 75},420 L${i * 75},560" stroke="#a87442" stroke-width="3"/>`).join('') + `<path d="M0,470 L1000,470 M0,520 L1000,520" stroke="#a87442" stroke-width="2"/>`) },
    espace: { fr: 'La station spatiale', icon: '🚀', frame: '#9aa7b8',
      bg: () => sky('hs-esp', '#0b1640', '#26346e') +
        Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 197) % 1000}" cy="${(i * 113) % 400}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.5 + (i % 5) / 10}"/>`).join('') +
        `<circle cx="500" cy="210" r="150" ${S('#cfd8e3')}/><circle cx="500" cy="210" r="128" fill="#0d1b4c" stroke="${OL()}" stroke-width="4"/>` +
        `<circle cx="540" cy="250" r="70" ${S('#2f80ed')}/><path d="M500,220 q20,-30 50,-10 q20,30 -10,40 q-30,5 -40,-30 Z M560,270 q20,0 30,15 q-15,15 -30,0 Z" fill="#4caf50"/>` +
        `<g transform="translate(160 120)"><circle r="46" ${S('#ff8a00')}/><ellipse rx="80" ry="16" fill="none" stroke="#ffd21a" stroke-width="6" transform="rotate(-18)"/></g>` +
        floor('#8a97a8', Array.from({ length: 10 }, (_, i) => `<rect x="${i * 100 + 6}" y="430" width="88" height="56" rx="6" fill="#a3afbe" stroke="#6c7889" stroke-width="2"/>`).join('') + `<path d="M0,500 L1000,500" stroke="#ffd21a" stroke-width="6" stroke-dasharray="30 20"/>`) },
    ferme: { fr: 'La ferme', icon: '🐄', frame: '#a0522d',
      bg: () => sky('hs-ferme', '#a8dcff', '#eaf7ff') + cloud(120, 70, 1) + cloud(760, 50, 0.8) + `<circle cx="880" cy="80" r="40" ${S('#ffd21a')}/>` +
        `<path d="M0,300 Q250,250 500,290 Q750,330 1000,270 L1000,420 L0,420 Z" fill="#9ccc65"/>` +
        `<rect x="330" y="160" width="340" height="260" ${S('#d23b3b')}/><path d="M310,170 L500,70 L690,170 Z" ${S('#8e2424')}/>` +
        `<rect x="440" y="260" width="120" height="160" ${S('#f3e3c3')}/><path d="M440,260 L560,420 M560,260 L440,420" stroke="${OL()}" stroke-width="5"/><circle cx="500" cy="200" r="24" ${S('#fff3d0')}/>` +
        Array.from({ length: 12 }, (_, i) => `<rect x="${i * 90}" y="350" width="12" height="70" ${S('#fff')}/>`).join('') + `<path d="M0,370 L1000,370 M0,400 L1000,400" stroke="${OL()}" stroke-width="3"/><path d="M0,370 L1000,370 M0,400 L1000,400" stroke="#fff" stroke-width="1.5"/>` +
        floor('#8bc34a', `<ellipse cx="160" cy="470" rx="70" ry="30" ${S('#f2d16b')}/><ellipse cx="860" cy="480" rx="60" ry="26" ${S('#f2d16b')}/>`) },
    plage: { fr: 'La plage', icon: '🏖', frame: '#1f9bb5',
      bg: () => sky('hs-plage', '#7fd0ff', '#dff4ff') + cloud(180, 70, 1) + `<circle cx="820" cy="90" r="52" ${S('#ffd21a')}/>` +
        `<rect x="0" y="260" width="1000" height="160" fill="#2bb3d9"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${i * 130},${300 + (i % 3) * 30} q20,-12 40,0 q20,12 40,0" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>`).join('') +
        `<path d="M110,420 Q120,250 170,170" fill="none" stroke="#7a4a24" stroke-width="22"/>` + [-60, -20, 20, 60].map(a => `<path d="M170,170 q${a},-40 ${a * 2.2},10" fill="none" stroke="#2e9e44" stroke-width="18" stroke-linecap="round"/>`).join('') +
        `<path d="M760,420 L790,240" stroke="${OL()}" stroke-width="6"/><path d="M690,260 Q790,170 890,250 Z" ${S('#ff7eb9')}/><path d="M740,252 L790,180 L840,250" fill="none" stroke="#fff" stroke-width="4"/>` +
        floor('#f3d89a', Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 137) % 1000}" cy="${440 + (i * 29) % 110}" r="2" fill="#d8b56b"/>`).join('')) },
    boutique: { fr: 'La boutique', icon: '🛍', frame: '#ff7eb9', bg: () => A.backgrounds.boutique() },
    stade: { fr: 'Le stade', icon: '⚽', frame: '#2e9e44',
      bg: () => sky('hs-stade', '#9fd8ff', '#e6f7ff') +
        `<path d="M0,120 L1000,120 L1000,300 L0,300 Z" ${S('#7b8794')}/>` + Array.from({ length: 4 }, (_, r) => Array.from({ length: 40 }, (_, i) => `<circle cx="${12 + i * 25 + (r % 2) * 12}" cy="${140 + r * 40}" r="9" fill="${['#e53935', '#ffd21a', '#1f5fd6', '#fff', '#2e9e44', '#ff8a00'][(i * 7 + r * 3) % 6]}"/>`).join('')).join('') +
        [150, 850].map(x => `<rect x="${x - 6}" y="20" width="12" height="100" fill="#cfd8e3"/><rect x="${x - 40}" y="10" width="80" height="30" rx="6" ${S('#fffbe6')}/>`).join('') +
        `<rect x="0" y="300" width="1000" height="120" fill="#43a047"/>` + Array.from({ length: 10 }, (_, i) => `<rect x="${i * 100}" y="300" width="50" height="120" fill="#4caf50"/>`).join('') +
        `<path d="M420,410 L420,330 L580,330 L580,410" fill="none" stroke="#fff" stroke-width="8"/><path d="M420,330 L440,345 L560,345 L580,330 M440,345 L440,410 M560,345 L560,410" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>` +
        floor('#4caf50', `<path d="M0,490 L1000,490" stroke="#fff" stroke-width="6"/><circle cx="500" cy="490" r="60" fill="none" stroke="#fff" stroke-width="6"/>`) },
    atelier: { fr: 'L’atelier d’artiste', icon: '🎨', frame: '#e0701f',
      bg: () => `<rect width="1000" height="560" fill="#fff4e0"/>` +
        [[120, 80, '#e53935'], [300, 50, '#1f5fd6'], [720, 70, '#2e9e44'], [880, 120, '#8a3fd1'], [600, 30, '#ffd21a']].map(([x, y, c]) => `<path d="M${x},${y} q30,-20 50,5 q25,25 -5,45 q-35,15 -50,-15 q-10,-20 5,-35 Z" fill="${c}" opacity=".55"/>`).join('') +
        `<rect x="40" y="170" width="240" height="14" rx="4" ${S('#b07a4f')}/><rect x="40" y="270" width="240" height="14" rx="4" ${S('#b07a4f')}/>` +
        [0, 1].map(r => Array.from({ length: 6 }, (_, i) => `<rect x="${52 + i * 38}" y="${130 + r * 100}" width="28" height="40" rx="4" ${S(['#e53935', '#ffd21a', '#1f5fd6', '#2e9e44', '#8a3fd1', '#ff8a00'][(i + r * 2) % 6])}/>`).join('')).join('') +
        `<path d="M760,420 L820,160 L880,420 M820,160 L820,420" fill="none" stroke="#7a4a24" stroke-width="10"/><rect x="740" y="180" width="160" height="130" ${S('#fff')}/><circle cx="790" cy="240" r="20" fill="#ffd21a"/><path d="M750,300 L800,260 L840,290 L890,250 L890,300 Z" fill="#4caf50"/>` +
        floor('#d6a676', `<ellipse cx="500" cy="500" rx="200" ry="34" ${S('#ffe082')}/>` + [[420, 492, '#e53935'], [480, 505, '#1f5fd6'], [550, 494, '#2e9e44'], [600, 507, '#8a3fd1']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('')) }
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
        frames += `<rect x="${x}" y="${y}" width="64" height="64" rx="6" fill="${have ? '#fff' : '#ffffff55'}" stroke="${T.frame}" stroke-width="6"/>`;
        if (have) frames += `<g class="home-item" data-rid="${r.id}">${A.place(r.spec, x + 6, y + 6, 52)}</g>`;
        else if (o.interactive) frames += `<g class="home-spot" data-rid="${r.id}"><rect x="${x}" y="${y}" width="64" height="64" fill="transparent"/><text x="${x + 32}" y="${y + 43}" text-anchor="middle" font-size="28" font-weight="700" fill="${OL()}" opacity=".45">?</text></g>`;
      }
    });
    const hero = o.avatar ? `<svg x="${500 - 300 * 0.33}" y="${520 - 300}" width="${300 * 0.66}" height="300" viewBox="-6 -8 212 312">${A.person(Object.assign({}, o.avatar, { expr: 'joie' }), { raw: true })}</svg>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" class="home-scene" role="img" aria-label="${ARA.util.esc(T.fr)}">${back}${deco}${frames}${spots}${hero}${animals}</svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
