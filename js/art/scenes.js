/* Location backgrounds (viewBox 0 0 1000 560), the neighbourhood map,
   and positional scenes where objects sit sur / sous / dans / devant / derrière / à côté de / entre landmarks. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const S = (f) => A.st(f);

  // ---------- backgrounds ----------
  const BG = A.backgrounds = {};
  const sky = (c1, c2) => `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1000" height="560" fill="url(#sky)"/>`;
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="40" ry="22"/><ellipse cx="34" cy="-10" rx="32" ry="24"/><ellipse cx="66" cy="2" rx="34" ry="20"/></g>`;
  const treeBg = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="0" width="20" height="60" ${S('#7a4a24')}/><circle cx="0" cy="-20" r="46" ${S('#3c9a4a')}/><circle cx="-24" cy="-4" r="26" fill="#4caf50"/></g>`;
  BG.boutique = () => `<rect width="1000" height="560" fill="#fde7f0"/>` +
    `<path d="M0,0 L1000,0 L1000,60 L0,60 Z" fill="#f8bbd0"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 100},60 q50,40 100,0" fill="${i % 2 ? '#ff7eb9' : '#ffd21a'}" stroke="${A.OL}" stroke-width="2"/>`).join('') +
    `<rect x="40" y="150" width="260" height="14" rx="4" ${S('#b07a4f')}/><rect x="40" y="250" width="260" height="14" rx="4" ${S('#b07a4f')}/>` +
    `<rect x="700" y="130" width="230" height="8" rx="4" ${S('#9aa0a6')}/><path d="M715,138 L715,400 M915,138 L915,400" stroke="${A.OL}" stroke-width="5"/>` +
    `<rect x="380" y="120" width="160" height="240" rx="80" ${S('#cfe8ff')}/><path d="M420,170 L470,140 M430,210 L500,160" stroke="#fff" stroke-width="8" opacity=".7"/>` +
    `<rect x="0" y="420" width="1000" height="140" fill="#e8c9a8"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>` +
    `<rect x="560" y="330" width="120" height="90" rx="6" ${S('#8a3fd1')}/><text x="620" y="384" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">Mode</text>`;
  BG.refuge = () => `<rect width="1000" height="560" fill="#e3f4dc"/>` +
    `<rect x="300" y="30" width="400" height="60" rx="12" ${S('#ffd21a')}/><text x="500" y="72" text-anchor="middle" font-size="34" font-weight="700" fill="${A.OL}">Le refuge</text>` +
    [40, 250, 760].map(x => `<rect x="${x}" y="150" width="190" height="200" rx="10" ${S('#c8e6c9')}/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${x + 20 + i * 30},150 L${x + 20 + i * 30},350" stroke="${A.OL}" stroke-width="2" opacity=".5"/>`).join('')).join('') +
    `<rect x="0" y="420" width="1000" height="140" fill="#d7b98a"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>` +
    `<rect x="520" y="360" width="140" height="60" rx="8" ${S('#f2d16b')}/><path d="M530,380 L650,380 M530,400 L650,400" stroke="#c9a33b" stroke-width="3"/>`;
  BG.marche = () => sky('#bfe6ff', '#eaf7ff') + cloud(120, 70, 1) + cloud(700, 50, 0.8) +
    [60, 380, 700].map((x, k) => `<rect x="${x}" y="200" width="240" height="160" ${S('#f5deb3')}/>` +
      Array.from({ length: 6 }, (_, i) => `<path d="M${x + i * 40},150 L${x + i * 40 + 40},150 L${x + i * 40 + 40},200 Q${x + i * 40 + 20},220 ${x + i * 40},200 Z" fill="${i % 2 ? '#fff' : ['#e53935', '#2e9e44', '#1f5fd6'][k]}" stroke="${A.OL}" stroke-width="2"/>`).join('') +
      `<path d="M${x},150 L${x},360 M${x + 240},150 L${x + 240},360" stroke="${A.OL}" stroke-width="6"/>`).join('') +
    `<rect x="0" y="420" width="1000" height="140" fill="#cdbfa8"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>`;
  BG.place = () => sky('#a8dcff', '#e8f6ff') + cloud(200, 80, 1) + cloud(760, 60, 0.9) +
    `<rect x="40" y="170" width="200" height="250" ${S('#ffccbc')}/><rect x="760" y="150" width="210" height="270" ${S('#d1c4e9')}/>` +
    [70, 150, 790, 880].map(x => `<rect x="${x}" y="220" width="50" height="60" ${S('#bbdefb')}/>`).join('') +
    `<path d="M0,120 Q250,170 500,120 Q750,170 1000,120" fill="none" stroke="${A.OL}" stroke-width="2"/>` +
    Array.from({ length: 16 }, (_, i) => `<path d="M${30 + i * 62},${130 + (i % 8 < 4 ? i % 4 : 4 - i % 4) * 6} l12,26 l12,-26 Z" fill="${['#e53935', '#ffd21a', '#1f5fd6', '#2e9e44'][i % 4]}" stroke="${A.OL}" stroke-width="1.5"/>`).join('') +
    `<rect x="0" y="420" width="1000" height="140" fill="#d9d4cc"/>` + Array.from({ length: 20 }, (_, i) => `<path d="M${i * 50},420 L${i * 50 - 30},560" stroke="#bdb6ab" stroke-width="2"/>`).join('') +
    `<path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>`;
  BG.parc = () => sky('#9fd8ff', '#e6f7ff') + cloud(150, 70, 1) + cloud(620, 50, 1.1) +
    `<path d="M0,330 Q250,280 500,320 Q750,360 1000,300 L1000,560 L0,560 Z" fill="#9ccc65"/>` +
    `<rect x="0" y="420" width="1000" height="140" fill="#8bc34a"/><path d="M0,420 L1000,420" stroke="#6a9e35" stroke-width="3"/>` +
    `<path d="M300,560 Q420,470 520,420 L560,420 Q480,480 420,560 Z" fill="#e8d5a8" opacity=".8"/>`;
  BG.cabane = () => `<rect width="1000" height="560" fill="#ffe8c2"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M0,${i * 40} L1000,${i * 40}" stroke="#f2cf98" stroke-width="3"/>`).join('') +
    `<rect x="60" y="60" width="300" height="340" ${S('#a0622d')}/>` + [130, 220, 310].map(y => `<rect x="60" y="${y}" width="300" height="12" fill="#7a4a24"/>`).join('') +
    [0, 1, 2].map(r => Array.from({ length: 9 }, (_, i) => `<rect x="${72 + i * 31}" y="${82 + r * 90 + (i % 3) * 4}" width="24" height="${46 - (i % 3) * 4}" fill="${['#e53935', '#1f5fd6', '#ffd21a', '#2e9e44', '#8a3fd1', '#ff8a00'][(i + r) % 6]}" stroke="${A.OL}" stroke-width="1.5"/>`).join('')).join('') +
    `<rect x="640" y="70" width="240" height="180" rx="10" ${S('#bfe6ff')}/><path d="M760,70 L760,250 M640,160 L880,160" stroke="${A.OL}" stroke-width="5"/>` +
    `<rect x="0" y="420" width="1000" height="140" fill="#c98f52"/><ellipse cx="560" cy="490" rx="260" ry="50" ${S('#ff9cc8')}/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>`;
  BG.maison = () => `<rect width="1000" height="560" fill="#e0f2f1"/>` +
    `<rect x="80" y="80" width="220" height="200" rx="10" ${S('#bfe6ff')}/><path d="M190,80 L190,280 M80,180 L300,180" stroke="${A.OL}" stroke-width="5"/>` +
    `<rect x="620" y="90" width="300" height="330" ${S('#ffe0b2')}/><path d="M770,90 L770,420" stroke="${A.OL}" stroke-width="3"/><circle cx="755" cy="260" r="6" fill="${A.OL}"/><circle cx="785" cy="260" r="6" fill="${A.OL}"/>` +
    `<rect x="0" y="420" width="1000" height="140" fill="#b0bec5"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>`;
  // ----- Mon parcours (tutor's town) -----
  const floor = (c) => `<rect x="0" y="420" width="1000" height="140" fill="${c}"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>`;
  const sign = (x, y, w, txt, c) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="10" ${S(c || '#ffd21a')}/><text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" font-size="28" font-weight="700" fill="${A.OL}">${txt}</text>`;
  const shelf = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="3" ${S('#a0622d')}/>` + Array.from({ length: Math.floor(w / 28) }, (_, i) => `<rect x="${x + 6 + i * 28}" y="${y - 44 + (i % 3) * 4}" width="20" height="${44 - (i % 3) * 4}" fill="${['#e53935', '#1f5fd6', '#ffd21a', '#2e9e44', '#8a3fd1', '#ff8a00'][i % 6]}" stroke="${A.OL}" stroke-width="1.5"/>`).join('');
  BG.cafe = () => `<rect width="1000" height="560" fill="#fff3e0"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 100},0 L${i * 100 + 50},0 L${i * 100 + 50},70 L${i * 100},70 Z" fill="#e53935" opacity=".85"/>`).join('') + `<path d="M0,70 L1000,70" stroke="${A.OL}" stroke-width="3"/>` +
    sign(330, 95, 340, 'Café de la gare', '#ffe0b2') + `<rect x="60" y="180" width="260" height="190" rx="8" ${S('#bfe6ff')}/><path d="M190,180 L190,370 M60,275 L320,275" stroke="${A.OL}" stroke-width="5"/>` +
    `<rect x="600" y="300" width="360" height="120" ${S('#8d5a3b')}/><rect x="590" y="288" width="380" height="18" rx="4" ${S('#5d3a22')}/><rect x="640" y="200" width="70" height="88" rx="8" ${S('#9aa0a6')}/><circle cx="675" cy="230" r="14" fill="#333"/>` +
    `<circle cx="880" cy="160" r="46" ${S('#fff')}/><path d="M880,160 L880,128 M880,160 L902,170" stroke="${A.OL}" stroke-width="5"/>` + floor('#c8a27a');
  BG.appart = () => `<rect width="1000" height="560" fill="#e8f0fe"/>` + Array.from({ length: 25 }, (_, i) => `<path d="M${i * 40},0 L${i * 40},420" stroke="#d6e2fb" stroke-width="10"/>`).join('') +
    `<rect x="380" y="70" width="240" height="200" rx="8" ${S('#bfe6ff')}/><path d="M500,70 L500,270 M380,170 L620,170" stroke="${A.OL}" stroke-width="5"/><path d="M360,62 Q500,40 640,62" stroke="#c2185b" stroke-width="10" fill="none"/>` +
    `<rect x="60" y="270" width="250" height="110" rx="20" ${S('#7e57c2')}/><rect x="60" y="230" width="250" height="60" rx="20" ${S('#9575cd')}/><rect x="40" y="250" width="40" height="130" rx="14" ${S('#7e57c2')}/><rect x="290" y="250" width="40" height="130" rx="14" ${S('#7e57c2')}/>` +
    `<rect x="730" y="120" width="40" height="300" ${S('#a0622d')}/>${shelf(690, 200, 140)}${shelf(690, 300, 140)}` + floor('#d7b98a');
  BG.bureau = () => `<rect width="1000" height="560" fill="#eceff1"/>` + sign(360, 30, 280, 'Le bureau', '#b3e5fc') +
    [60, 380, 700].map(x => `<rect x="${x}" y="150" width="240" height="140" rx="6" ${S('#cfd8dc')}/><rect x="${x + 20}" y="170" width="200" height="100" rx="4" fill="#e3f2fd" stroke="${A.OL}" stroke-width="2"/>` + `<rect x="${x}" y="320" width="240" height="16" ${S('#90a4ae')}/><rect x="${x + 80}" y="250" width="80" height="60" rx="4" ${S('#37474f')}/><rect x="${x + 70}" y="306" width="100" height="10" ${S('#263238')}/>`).join('') + floor('#b0bec5');
  BG.mediatheque = () => `<rect width="1000" height="560" fill="#fff8e1"/>` + sign(320, 24, 360, 'La médiathèque', '#c5e1a5') +
    `<rect x="40" y="100" width="300" height="320" ${S('#a0622d')}/>${shelf(40, 180, 300)}${shelf(40, 270, 300)}${shelf(40, 360, 300)}` +
    `<rect x="660" y="100" width="300" height="320" ${S('#a0622d')}/>${shelf(660, 180, 300)}${shelf(660, 270, 300)}${shelf(660, 360, 300)}` +
    `<rect x="420" y="120" width="160" height="200" rx="80" ${S('#bfe6ff')}/>` + floor('#a5d6a7');
  BG.theatre = () => `<rect width="1000" height="560" fill="#3e1a2e"/><rect x="100" y="60" width="800" height="360" fill="#5d2a42"/>` +
    `<path d="M100,60 Q170,250 120,420 L100,420 Z M100,60 L260,60 Q220,250 250,420 L100,420 Z" fill="#c62828" stroke="${A.OL}" stroke-width="3"/><path d="M900,60 L740,60 Q780,250 750,420 L900,420 Z" fill="#c62828" stroke="${A.OL}" stroke-width="3"/>` +
    `<path d="M80,40 Q500,110 920,40 L920,70 Q500,140 80,70 Z" fill="#b71c1c" stroke="${A.OL}" stroke-width="3"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${160 + i * 85}" cy="410" r="8" fill="#ffd21a"/>`).join('') +
    `<ellipse cx="500" cy="300" rx="200" ry="40" fill="#ffd21a" opacity=".18"/>` + `<rect x="0" y="420" width="1000" height="140" fill="#6d4c41"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>`;
  BG.edition = () => `<rect width="1000" height="560" fill="#f3e5f5"/>` + sign(290, 24, 420, 'La maison d’édition', '#e1bee7') +
    `<rect x="60" y="110" width="200" height="300" ${S('#795548')}/>${shelf(60, 190, 200)}${shelf(60, 280, 200)}${shelf(60, 370, 200)}` +
    `<rect x="340" y="250" width="380" height="20" ${S('#5d4037')}/><path d="M370,270 L370,420 M690,270 L690,420" stroke="${A.OL}" stroke-width="8"/>` +
    [0, 1, 2].map(i => `<rect x="${400 + i * 90}" y="${200 - i * 6}" width="70" height="50" fill="#fff" stroke="${A.OL}" stroke-width="2" transform="rotate(${-6 + i * 6} ${435 + i * 90} 225)"/>`).join('') +
    `<rect x="780" y="110" width="170" height="220" rx="8" ${S('#bfe6ff')}/><path d="M865,110 L865,330 M780,220 L950,220" stroke="${A.OL}" stroke-width="5"/>` + floor('#bcaaa4');
  // ----- « La lune en papier »: a school stage seen from the wings -----
  BG.spectacle = () => `<rect width="1000" height="560" fill="#1f2c45"/>` +
    `<rect x="0" y="0" width="1000" height="70" fill="#162036"/>` + Array.from({ length: 6 }, (_, i) => `<circle cx="${120 + i * 150}" cy="32" r="10" fill="#3a4a6b"/>`).join('') +
    `<path d="M0,0 L170,0 Q140,200 165,420 L0,420 Z" fill="#b03a3a" stroke="${A.OL}" stroke-width="3"/><path d="M40,0 L40,420 M90,0 Q80,210 95,420 M130,0 Q115,210 132,420" stroke="#8e2c2c" stroke-width="5" fill="none"/>` +
    `<path d="M1000,0 L830,0 Q860,200 835,420 L1000,420 Z" fill="#b03a3a" stroke="${A.OL}" stroke-width="3"/><path d="M960,0 L960,420 M910,0 Q920,210 905,420 M870,0 Q885,210 868,420" stroke="#8e2c2c" stroke-width="5" fill="none"/>` +
    `<path d="M0,60 Q500,120 1000,60 L1000,90 Q500,150 0,90 Z" fill="#9b2f2f" stroke="${A.OL}" stroke-width="3"/>` +
    `<rect x="0" y="420" width="1000" height="40" fill="#a0693b"/><path d="M0,420 L1000,420" stroke="${A.OL}" stroke-width="3"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${i * 100},420 L${i * 100},460" stroke="#7d4f2b" stroke-width="3"/>`).join('') +
    `<rect x="0" y="460" width="1000" height="100" fill="#141b2c"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${40 + i * 110},560 L${40 + i * 110},500 Q${90 + i * 110},478 ${140 + i * 110},500 L${140 + i * 110},560 Z" fill="#2a3552" stroke="#0e1320" stroke-width="3"/>`).join('');
  // story props (raw SVG, placed by scene.svg)
  A.story = {
    boat: (x, y, lit, s) => { s = s || 1; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70,0 L70,0 L45,36 L-45,36 Z" fill="#f4e3bd" stroke="${A.OL}" stroke-width="3"/><path d="M-70,0 L-40,-6 L40,-6 L70,0" fill="#e9d3a2" stroke="${A.OL}" stroke-width="2"/><path d="M0,-6 L0,-120" stroke="${A.OL}" stroke-width="4"/><path d="M4,-118 L4,-12 L70,-12 Z" fill="${lit ? '#fff7c2' : '#7d8597'}" stroke="${A.OL}" stroke-width="3"/>${lit ? '<circle cx="32" cy="-44" r="30" fill="#ffe680" opacity=".75"/>' : ''}<path d="M-4,-110 L-4,-20 L-48,-20 Z" fill="${lit ? '#fdf5da' : '#6b7385'}" stroke="${A.OL}" stroke-width="3"/></g>`; },
    box: (x, y, crushed, tilt) => `<g transform="translate(${x} ${y}) rotate(${tilt || 0})"><path d="M-46,0 L46,0 L46,-56 ${crushed ? 'L30,-70 L-46,-62' : 'L-46,-56'} Z" fill="#c99a5b" stroke="${A.OL}" stroke-width="3"/><path d="M-46,-28 L46,-28" stroke="#a67c43" stroke-width="3"/>${crushed ? '<path d="M30,-70 L46,-56 L36,-50 Z" fill="#a67c43" stroke="' + A.OL + '" stroke-width="2"/>' : ''}</g>`,
    lamp: (x, y, ang) => `<g transform="translate(${x} ${y}) rotate(${ang || 0})"><rect x="-18" y="-30" width="50" height="30" rx="8" fill="#3f4a5c" stroke="${A.OL}" stroke-width="3"/><path d="M32,-34 L50,-40 L50,4 L32,-2 Z" fill="#5a677d" stroke="${A.OL}" stroke-width="3"/><circle cx="-4" cy="-15" r="5" fill="#e53935"/></g>`,
    beam: (x1, y1, x2, y2, w) => `<path d="M${x1},${y1 - 10} L${x2},${y2 - (w || 50)} L${x2},${y2 + (w || 50)} L${x1},${y1 + 10} Z" fill="#ffe680" opacity=".38"/>`,
    moon: (x, y) => `<g><circle cx="${x}" cy="${y}" r="46" fill="#ffe680" opacity=".35"/><circle cx="${x}" cy="${y}" r="30" fill="#fff1a8" opacity=".9"/></g>`,
    stool: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-62" width="80" height="14" rx="4" fill="#a0622d" stroke="${A.OL}" stroke-width="3"/><path d="M-30,-48 L-38,0 M30,-48 L38,0 M-10,-48 L-12,0 M10,-48 L12,0" stroke="${A.OL}" stroke-width="7"/><path d="M-34,-24 L34,-24" stroke="${A.OL}" stroke-width="4"/></g>`
  };
  A.background = (loc) => (BG[loc] || BG.place)();

  // Weather overlay for unit 4
  A.weather = function (w) {
    if (w === 'pluie') return Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 97) % 1000},${(i * 53) % 400} l-8,22" stroke="#4a90e2" stroke-width="3" stroke-linecap="round"/>`).join('') + `<g opacity=".95"><ellipse cx="300" cy="40" rx="140" ry="40" fill="#9aa5b1"/><ellipse cx="720" cy="40" rx="160" ry="44" fill="#9aa5b1"/></g>`;
    if (w === 'neige') return Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 89) % 1000}" cy="${(i * 61) % 420}" r="${4 + i % 3}" fill="#fff" stroke="#b0c4de"/>`).join('');
    if (w === 'soleil' || w === 'chaud') return `<circle cx="880" cy="80" r="50" ${S('#ffd21a')}/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${880 + Math.cos(a) * 62},${80 + Math.sin(a) * 62} L${880 + Math.cos(a) * 82},${80 + Math.sin(a) * 82}" stroke="#ffb300" stroke-width="6" stroke-linecap="round"/>`; }).join('');
    if (w === 'froid') return `<g fill="#e3f2fd" opacity=".55"><rect width="1000" height="560"/></g><path d="M100,60 l20,20 M120,60 l-20,20 M110,56 l0,28 M96,70 l28,0" stroke="#90caf9" stroke-width="4"/><path d="M860,90 l20,20 M880,90 l-20,20 M870,86 l0,28 M856,100 l28,0" stroke="#90caf9" stroke-width="4"/>`;
    if (w === 'frais') return `<path d="M80,80 q40,-30 80,0 q40,30 80,0" stroke="#90a4ae" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M700,120 q40,-30 80,0 q40,30 80,0" stroke="#90a4ae" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    return '';
  };

  // ---------- landmarks for positional scenes (local coords 200 wide, ground at y=150) ----------
  const LM = A.landmarks = {};
  LM.banc = { pos: { sur: [62, 84], sous: [100, 150], devant: [100, 205], derriere: [150, 112], cote: [250, 150] },
    draw: (c) => { const h = A.hex(c || 'vert'); return `<path d="M30,94 L30,150 M170,94 L170,150 M40,40 L40,84 M160,40 L160,84" stroke="${A.OL}" stroke-width="7"/>` +
      `<rect x="18" y="40" width="164" height="14" rx="4" ${S(h)}/><rect x="18" y="60" width="164" height="14" rx="4" ${S(h)}/><rect x="10" y="82" width="180" height="14" rx="4" ${S(A.shade(h, -0.1))}/>`; } };
  LM.table = { pos: { sur: [100, 72], sous: [100, 150], devant: [100, 205], derriere: [150, 112], cote: [250, 150] },
    draw: (c) => { const h = A.hex(c || 'marron'); return `<path d="M20,82 L20,150 M180,82 L180,150" stroke="${A.OL}" stroke-width="9"/><path d="M20,82 L20,150 M180,82 L180,150" stroke="${h}" stroke-width="5"/><rect x="0" y="70" width="200" height="14" rx="4" ${S(h)}/>`; } };
  LM.chaise = { pos: { sur: [100, 96], sous: [100, 150], devant: [100, 205], cote: [250, 150] },
    draw: (c) => { const h = A.hex(c || 'rouge'); return `<rect x="50" y="10" width="100" height="74" rx="8" ${S(h)}/><path d="M56,106 L56,150 M144,106 L144,150" stroke="${A.OL}" stroke-width="8"/><rect x="40" y="94" width="120" height="14" rx="4" ${S(A.shade(h, -0.12))}/>`; } };
  LM.arbre = { pos: { dans: [118, 36], devant: [100, 205], derriere: [128, 128], cote: [255, 150] },
    draw: () => `<path d="M84,150 L88,60 L112,60 L116,150 Z" ${S('#7a4a24')}/><circle cx="100" cy="40" r="66" ${S('#3c9a4a')}/><circle cx="70" cy="30" r="26" fill="#4caf50"/><circle cx="130" cy="58" r="22" fill="#4caf50"/>`,
    front: () => `<path d="M60,40 Q100,70 140,44" stroke="#2e7d32" stroke-width="8" fill="none" opacity=".7"/>` };
  LM.boite = { pos: { dans: [100, 118], devant: [100, 205], derriere: [150, 96], cote: [250, 150] },
    back: (c) => { const h = A.hex(c || 'marron'); return `<path d="M30,70 L170,70 L170,150 L30,150 Z" fill="${A.shade(h, -0.3)}" stroke="${A.OL}" stroke-width="2.5"/>`; },
    draw: (c) => { const h = A.hex(c || 'marron'); return `<rect x="24" y="86" width="152" height="64" ${S(h)}/><path d="M24,86 L4,64 L30,70 Z M176,86 L196,64 L170,70 Z" ${S(A.shade(h, 0.15))}/>`; } };
  LM.panier = { pos: { dans: [100, 116], devant: [100, 205], cote: [250, 150] },
    back: () => `<path d="M40,96 Q100,-10 160,96" fill="none" stroke="${A.OL}" stroke-width="7"/><path d="M40,96 Q100,-10 160,96" fill="none" stroke="#c8935a" stroke-width="4"/>`,
    draw: () => `<path d="M24,92 L176,92 L160,150 L40,150 Z" ${S('#c8935a')}/><path d="M30,112 L170,112 M36,132 L164,132" stroke="#8d5a2b" stroke-width="3"/>` };
  LM.fontaine = { pos: { dans: [100, 128], devant: [100, 205], derriere: [150, 100], cote: [262, 150] },
    back: () => `<ellipse cx="100" cy="112" rx="96" ry="22" ${S('#9aa0a6')}/><ellipse cx="100" cy="112" rx="84" ry="16" fill="#8fd3ff"/><rect x="90" y="30" width="20" height="84" ${S('#b0b6bb')}/><path d="M100,30 Q60,-4 40,60 M100,30 Q140,-4 160,60" fill="none" stroke="#5ab0ff" stroke-width="5"/>`,
    draw: () => `<path d="M4,112 L4,140 Q100,168 196,140 L196,112 Q100,140 4,112 Z" ${S('#b0b6bb')}/>` };
  LM.buisson = { pos: { derriere: [150, 120], devant: [100, 205], cote: [250, 150] },
    draw: () => `<path d="M10,150 Q0,100 36,92 Q36,52 80,58 Q104,30 136,60 Q180,60 176,100 Q200,120 186,150 Z" ${S('#3c9a4a')}/><circle cx="60" cy="100" r="5" fill="#e53935"/><circle cx="130" cy="110" r="5" fill="#e53935"/>` };
  LM.niche = { pos: { dans: [100, 150], sur: [100, 30], devant: [100, 205], cote: [250, 150] },
    back: () => `<rect x="40" y="70" width="120" height="80" fill="#5d3a1a"/>`,
    draw: () => `<path d="M30,70 L100,20 L170,70 L170,150 L130,150 L130,100 Q100,74 70,100 L70,150 L30,150 Z" ${S('#e53935')}/><path d="M20,74 L100,14 L180,74" fill="none" stroke="${A.OL}" stroke-width="10" stroke-linecap="round"/>` };
  LM.toboggan = { pos: { sur: [130, 84], sous: [96, 150], devant: [100, 205], cote: [262, 150] },
    draw: () => `<path d="M30,150 L30,20 M60,150 L60,20" stroke="${A.OL}" stroke-width="6"/><path d="M30,50 L60,50 M30,80 L60,80 M30,110 L60,110" stroke="${A.OL}" stroke-width="4"/><path d="M60,20 Q120,40 196,150 L170,150 Q110,60 60,44 Z" ${S('#ff8a00')}/>` };

  A.landmarkIcon = (spec) => A.thing(spec);

  /* Render a positional scene.
     cfg: {bg, landmarks:[{id, t, c, x}], objects:[{id, spec, pos, land, land2, size}], zones: bool, selected}
     Returns {svg, anchors:[{pos, land, land2, x, y}]} */
  A.sceneLayout = function (cfg) {
    const ground = 480, sc = cfg.scale || ((cfg.landmarks || []).length >= 3 ? 1.35 : 1.6);
    const L = {};
    (cfg.landmarks || []).forEach(l => { L[l.id] = Object.assign({}, l, { ox: l.x - 100 * sc, oy: ground - 150 * sc }); });
    const anchor = (pos, landId, land2Id) => {
      const l = L[landId]; if (!l) return null;
      if (pos === 'entre') { const m = L[land2Id]; return m ? [(l.x + m.x) / 2, ground + 18] : null; }
      const def = LM[l.t]; const p = def && def.pos[pos]; if (!p) return null;
      let px = p[0];
      if (pos === 'cote' && l.side === 'left') px = 200 - p[0];
      return [l.ox + px * sc, l.oy + p[1] * sc];
    };
    const anchors = [];
    Object.values(L).forEach(l => { const def = LM[l.t]; Object.keys(def.pos).forEach(pos => { const a = anchor(pos, l.id); if (a) anchors.push({ pos, land: l.id, x: a[0], y: a[1] }); }); });
    (cfg.pairs || []).forEach(([a, b]) => { const p = anchor('entre', a, b); if (p) anchors.push({ pos: 'entre', land: a, land2: b, x: p[0], y: p[1] }); });
    return { L, anchor, anchors, ground, sc };
  };
  A.scene = function (cfg) {
    const lay = A.sceneLayout(cfg);
    const objSize = (o) => {
      const nn = ARA.lex.nouns[A.parse(o.spec).t];
      const base = o.size || (nn && nn.cat === 'ani' ? 140 : 84);
      const lt = (lay.L[o.land] || {}).t;
      if (o.pos === 'sous' && lt === 'chaise') return base * 0.5;
      return (o.pos === 'sous' || o.pos === 'dans') ? base * 0.62 : o.pos === 'derriere' ? base * 0.8 : base;
    };
    const drawObj = (o) => {
      const a = lay.anchor(o.pos, o.land, o.land2); if (!a) return '';
      const w = objSize(o); const spec = A.parse(o.spec);
      const nn = ARA.lex.nouns[spec.t];
      const h = nn && nn.cat === 'ani' ? w * 100 / 120 : w;
      return `<g class="sobj" data-obj="${o.id}">${A.place(spec, a[0] - w / 2, a[1] - h + (nn && nn.cat === 'ani' ? h * 0.04 : 0), w)}</g>`;
    };
    let out = cfg.bgSvg != null ? cfg.bgSvg : A.background(cfg.bg || 'parc');
    if (cfg.weather) out += A.weather(cfg.weather);
    const objs = cfg.objects || [];
    Object.values(lay.L).forEach(l => {
      const def = LM[l.t];
      objs.filter(o => o.land === l.id && o.pos === 'derriere').forEach(o => { out += drawObj(o); });
      out += `<g transform="translate(${l.ox} ${lay.L[l.id].oy}) scale(${lay.sc})" class="lmk" data-land="${l.id}">`;
      if (def.back) out += def.back(l.c);
      out += `</g>`;
      objs.filter(o => o.land === l.id && o.pos === 'dans').forEach(o => { out += drawObj(o); });
      out += `<g transform="translate(${l.ox} ${l.oy}) scale(${lay.sc})" class="lmk" data-land="${l.id}">${def.draw(l.c)}${def.front ? def.front() : ''}</g>`;
    });
    objs.filter(o => o.pos !== 'derriere' && o.pos !== 'dans' && o.pos).forEach(o => { out += drawObj(o); });
    if (cfg.zones) lay.anchors.forEach(a => { out += `<circle class="zone" cx="${a.x}" cy="${a.y - 20}" r="30" data-pos="${a.pos}" data-land="${a.land}" data-land2="${a.land2 || ''}"/>`; });
    return { svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" class="scene" preserveAspectRatio="xMidYMid meet">${out}</svg>`, layout: lay };
  };

  // ---------- neighbourhood map ----------
  A.mapLocations = {
    boutique: { x: 190, y: 190, color: '#ff7eb9', roof: '#8a3fd1' },
    refuge: { x: 500, y: 150, color: '#c8e6c9', roof: '#2e9e44' },
    marche: { x: 810, y: 200, color: '#ffe082', roof: '#e53935' },
    place: { x: 500, y: 380, color: '#d1c4e9', roof: '#1f5fd6' },
    parc: { x: 190, y: 470, color: '#9ccc65', roof: '#2e7d32' },
    cabane: { x: 810, y: 480, color: '#ffccbc', roof: '#a0622d' }
  };
  A.map = function (opts) {
    opts = opts || {};
    const imp = opts.improvements || [];
    let s = `<rect width="1000" height="640" fill="#bfe8a6"/>`;
    s += `<path d="M190,190 L500,150 L810,200 M500,150 L500,380 M190,190 L500,380 L810,200 M500,380 L190,470 M500,380 L810,480" stroke="#f3e3c3" stroke-width="44" stroke-linecap="round" fill="none"/>`;
    s += `<path d="M190,190 L500,150 L810,200 M500,150 L500,380 M190,190 L500,380 L810,200 M500,380 L190,470 M500,380 L810,480" stroke="#e6d0a4" stroke-width="4" stroke-dasharray="14 12" fill="none"/>`;
    [[60, 80], [930, 70], [60, 600], [940, 600], [360, 560], [640, 560], [330, 60], [680, 60]].forEach(([x, y]) => { s += `<g transform="translate(${x} ${y}) scale(.6)"><rect x="-8" y="0" width="16" height="30" ${S('#7a4a24')}/><circle cx="0" cy="-12" r="30" ${S('#43a047')}/></g>`; });
    Object.keys(A.mapLocations).forEach(k => {
      const L = A.mapLocations[k];
      const locked = opts.locked && opts.locked.indexOf(k) >= 0;
      s += `<g class="maploc${locked ? ' locked' : ''}" data-loc="${k}" transform="translate(${L.x} ${L.y})">`;
      if (k === 'parc') s += `<ellipse cx="0" cy="10" rx="90" ry="60" ${S(L.color)}/><g transform="translate(-40 -10) scale(.7)"><rect x="-8" y="0" width="16" height="40" ${S('#7a4a24')}/><circle cx="0" cy="-16" r="36" ${S('#2e7d32')}/></g><g transform="translate(30 30) scale(.5)">${LM.banc.draw('vert').replace(/<path/g, '<path')}</g>`;
      else if (k === 'place') s += `<ellipse cx="0" cy="10" rx="90" ry="55" ${S('#e0dbd3')}/><g transform="translate(-50 -40) scale(.5)">${LM.fontaine.back()}${LM.fontaine.draw()}</g>`;
      else s += `<rect x="-70" y="-40" width="140" height="100" rx="6" ${S(L.color)}/><path d="M-84,-36 L0,-96 L84,-36 Z" ${S(L.roof)}/><rect x="-16" y="16" width="32" height="44" ${S('#7a4a24')}/><rect x="-56" y="-20" width="30" height="26" ${S('#bfe6ff')}/><rect x="26" y="-20" width="30" height="26" ${S('#bfe6ff')}/>`;
      if (locked) s += `<g><circle cx="0" cy="0" r="30" fill="#fff" stroke="${A.OL}" stroke-width="3"/><rect x="-12" y="-4" width="24" height="18" rx="3" fill="${A.OL}"/><path d="M-7,-4 L-7,-12 Q0,-22 7,-12 L7,-4" fill="none" stroke="${A.OL}" stroke-width="4"/></g>`;
      s += `</g>`;
    });
    // neighbourhood improvements chosen by the student
    if (imp.indexOf('fleurs') >= 0) s += [[430, 330], [570, 330], [440, 440], [560, 440]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.45)">${A.thingDefs.fleur(['rouge', 'jaune', 'rose', 'violet'][(x + y) % 4])}</g>`).join('');
    if (imp.indexOf('lampions') >= 0) s += `<path d="M400,300 Q500,340 600,300" fill="none" stroke="${A.OL}" stroke-width="2"/>` + [420, 460, 500, 540, 580].map((x, i) => `<ellipse cx="${x}" cy="${312 + (i === 2 ? 8 : i % 2 ? 6 : 2)}" rx="9" ry="12" ${S(['#e53935', '#ffd21a', '#1f5fd6', '#2e9e44', '#ff7eb9'][i])}/>`).join('');
    if (imp.indexOf('arcenciel') >= 0) s += ['#e53935', '#ff8a00', '#ffd21a', '#2e9e44', '#1f5fd6', '#8a3fd1'].map((c, i) => `<path d="M${640 + i * 8},430 A${120 - i * 8},${110 - i * 8} 0 0 1 ${880 - i * 8},430" fill="none" stroke="${c}" stroke-width="8" opacity=".85"/>`).join('');
    if (imp.indexOf('cabanearbre') >= 0) s += `<g transform="translate(90 400)"><rect x="-6" y="0" width="12" height="60" ${S('#7a4a24')}/><circle cx="0" cy="-10" r="34" ${S('#2e7d32')}/><rect x="-22" y="-16" width="44" height="26" ${S('#c8935a')}/><path d="M-28,-16 L0,-36 L28,-16 Z" ${S('#e53935')}/></g>`;
    if (imp.indexOf('bancbleu') >= 0) s += `<g transform="translate(230 540) scale(.45)">${LM.banc.draw('bleu')}</g>`;
    if (imp.indexOf('mural') >= 0) s += `<rect x="700" y="120" width="60" height="26" rx="4" ${S('#fff')}/>` + ['#e53935', '#ffd21a', '#2e9e44', '#1f5fd6'].map((c, i) => `<circle cx="${712 + i * 12}" cy="133" r="5" fill="${c}"/>`).join('');
    (opts.animals || []).forEach((a, i) => { s += `<g transform="translate(${300 + i * 70} ${560 - (i % 2) * 20})">${A.place(a, -30, -50, 60)}</g>`; });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640" class="map">${s}</svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
