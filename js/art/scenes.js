/* Location backgrounds (viewBox 0 0 1000 560), the neighbourhood map,
   and positional scenes where objects sit sur / sous / dans / devant / derrière / à côté de / entre landmarks. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const S = (f) => A.st(f);

  // ---------- backgrounds ----------
  const BG = A.backgrounds = {};
  /* Cartoon backgrounds. Each one has two layers:
     - a flat base (sky or wall, floor) that is drawn far wider than the picture, so a frame that is wider than the picture
       shows more wall and floor instead of white bars;
     - the furniture and scenery, drawn with thick outlines on top. */
  const OL = A.OL, X0 = -600, XW = 2200;
  const K = (f, w) => `fill="${f}" stroke="${OL}" stroke-width="${w || 4}" stroke-linejoin="round" stroke-linecap="round"`;
  const Ln = (c, w) => `fill="none" stroke="${c || OL}" stroke-width="${w || 4}" stroke-linecap="round" stroke-linejoin="round"`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const CL = ['#e5383b', '#4c8df6', '#ffd21a', '#37b24d', '#8b3dd9', '#ff9f1c', '#ff7eb9'];
  const CLOUD = 'M-36,16 Q-58,14 -54,-4 Q-50,-22 -28,-18 Q-20,-42 8,-36 Q26,-50 46,-32 Q74,-34 78,-10 Q96,-2 84,14 Q78,20 66,16 Z';
  const sky = (c1, c2) => { const id = 'sky' + (c1 + c2).replace(/#/g, ''); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect x="${X0}" y="-200" width="${XW}" height="960" fill="url(#${id})"/>`; };
  const farTown = (c1, c2) => rep(16, i => `<path d="M${X0 + i * 140},424 v-${96 + (i % 3) * 34} l70,-46 l70,46 V424 Z" fill="${i % 2 ? c1 : c2}"/>`);
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${CLOUD}" fill="#fff" stroke="#a9cfee" stroke-width="4" stroke-linejoin="round"/><path d="M-30,6 Q4,14 44,7" ${Ln('#dcecf8', 5)}/></g>`;
  const treeBg = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12,62 Q-8,30 -10,0 H10 Q8,30 12,62 Z" ${K('#8a5524')}/><path d="M-1,18 q4,12 0,26" ${Ln('#6b3f18', 3)}/><circle cx="-30" cy="-6" r="30" ${K('#2f9e44')}/><circle cx="30" cy="-6" r="30" ${K('#2f9e44')}/><circle cx="0" cy="-34" r="40" ${K('#37b24d')}/><path d="M-18,-54 Q-6,-66 10,-64" ${Ln('#8ce99a', 6)}/></g>`;
  const bush = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-44,14 Q-56,-12 -28,-16 Q-20,-40 6,-30 Q30,-42 38,-16 Q60,-8 44,14 Z" ${K(c || '#51cf66')}/><path d="M-20,-12 q8,-8 18,-4" ${Ln('#b2f2bb', 5)}/></g>`;
  const flower = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0,0 V28" ${Ln('#2f9e44', 4)}/><path d="M0,18 q10,-9 15,2 q-9,4 -15,-2" fill="#51cf66"/>` + [0, 72, 144, 216, 288].map(a => `<circle cx="${(9 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(9 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="6.5" fill="${c}" stroke="${OL}" stroke-width="2"/>`).join('') + `<circle r="5" fill="#ffd21a" stroke="${OL}" stroke-width="2"/></g>`;
  const wall = (c, pat, pc) => {
    let s = `<rect x="${X0}" y="-200" width="${XW}" height="640" fill="${c}"/>`;
    if (pat === 'dots') s += rep(135, i => `<circle cx="${X0 + 18 + (i % 27) * 84 + (Math.floor(i / 27) % 2) * 42}" cy="${36 + Math.floor(i / 27) * 80}" r="7" fill="${pc}"/>`);
    if (pat === 'stripes') s += rep(37, i => `<rect x="${X0 + i * 60}" y="-200" width="30" height="620" fill="${pc}"/>`);
    if (pat === 'planks') s += rep(11, i => `<path d="M${X0},${i * 42 - 6} h${XW}" stroke="${pc}" stroke-width="4"/>`) + rep(34, i => `<path d="M${X0 + 30 + i * 63 + (i % 3) * 22},${((i * 5) % 10) * 42 - 6} v42" stroke="${pc}" stroke-width="3"/>`);
    if (pat === 'stars') s += rep(135, i => { const x = X0 + 18 + (i % 27) * 84 + (Math.floor(i / 27) % 2) * 42, y = 36 + Math.floor(i / 27) * 80; return `<path d="M${x},${y - 9} L${x + 2.5},${y - 2.5} L${x + 9},${y} L${x + 2.5},${y + 2.5} L${x},${y + 9} L${x - 2.5},${y + 2.5} L${x - 9},${y} L${x - 2.5},${y - 2.5} Z" fill="${pc}"/>`; });
    if (pat === 'paws') s += rep(48, i => { const x = X0 + 60 + (i % 12) * 186 + (Math.floor(i / 12) % 2) * 93, y = 50 + Math.floor(i / 12) * 96; return `<g fill="${pc}"><ellipse cx="${x}" cy="${y + 6}" rx="11" ry="9"/><circle cx="${x - 13}" cy="${y - 6}" r="5"/><circle cx="${x - 4.5}" cy="${y - 13}" r="5"/><circle cx="${x + 4.5}" cy="${y - 13}" r="5"/><circle cx="${x + 13}" cy="${y - 6}" r="5"/></g>`; });
    return s + `<rect x="${X0}" y="398" width="${XW}" height="24" fill="${A.shade(c, -0.16)}" stroke="${OL}" stroke-width="4"/>`;
  };
  const floor = (c, kind) => {
    const d = A.shade(c, -0.13);
    let s = `<rect x="${X0}" y="420" width="${XW}" height="340" fill="${c}"/>`;
    if (kind === 'tiles') s += rep(31, i => `<path d="M${500 + (i - 15) * 70},420 L${500 + (i - 15) * 130},760" stroke="${d}" stroke-width="3"/>`) + `<path d="M${X0},448 h${XW} M${X0},492 h${XW} M${X0},556 h${XW}" stroke="${d}" stroke-width="3"/>`;
    else if (kind === 'cobble') s += rep(4, r => rep(31, i => `<ellipse cx="${X0 + i * 74 + (r % 2) * 37}" cy="${442 + r * 34 + r * r * 3}" rx="30" ry="${10 + r * 2}" fill="${A.shade(c, (i + r) % 3 ? 0.1 : -0.05)}" stroke="${d}" stroke-width="3"/>`));
    else if (kind === 'checker') { const fx = (i, y) => (500 + (i - 15) * (70 + 60 * (y - 420) / 340)).toFixed(0), ys = [420, 448, 492, 556, 640, 760], dk = A.shade(c, -0.24); s += rep(5, r => rep(31, i => (i + r) % 2 ? '' : `<path d="M${fx(i, ys[r])},${ys[r]} L${fx(i + 1, ys[r])},${ys[r]} L${fx(i + 1, ys[r + 1])},${ys[r + 1]} L${fx(i, ys[r + 1])},${ys[r + 1]} Z" fill="${dk}"/>`)); }
    else if (kind === 'boards') s += `<path d="M${X0},448 h${XW} M${X0},484 h${XW} M${X0},532 h${XW} M${X0},600 h${XW}" stroke="${d}" stroke-width="4"/>` + rep(30, i => { const r = i % 4, y = [420, 448, 484, 532, 600][r]; return `<path d="M${X0 + 40 + i * 71 + r * 23},${y} V${[448, 484, 532, 600][r]}" stroke="${d}" stroke-width="3"/>`; });
    else if (kind === 'carpet') s += rep(80, i => `<path d="M${(i * 137) % 1000},${434 + (i * 53) % 120} l8,3" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`);
    else if (kind !== 'plain') s += rep(31, i => `<path d="M${500 + (i - 15) * 80},420 L${500 + (i - 15) * 150},760" stroke="${d}" stroke-width="4"/>`) + rep(12, i => `<path d="M${40 + i * 86},${452 + (i * 37) % 80} h40" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`);
    return s + `<rect x="${X0}" y="420" width="${XW}" height="12" fill="#000" opacity=".07"/><path d="M${X0},420 h${XW}" stroke="${OL}" stroke-width="4"/>`;
  };
  const awning = (c1, c2, y) => `<rect x="${X0}" y="-200" width="${XW}" height="${200 + y}" fill="${c1}"/>` + rep(22, i => `<path d="M${X0 + i * 100},${y - 2} h100 v8 q-50,44 -100,0 Z" ${K(i % 2 ? '#fff' : c2)}/>`) + `<path d="M${X0},${y - 2} h${XW}" ${Ln(OL, 4)}/>`;
  const sign = (x, y, w, txt, c) => `<path d="M${x + 40},${y - 34} V${y} M${x + w - 40},${y - 34} V${y}" ${Ln(OL, 4)}/><rect x="${x}" y="${y}" width="${w}" height="58" rx="16" ${K(c || '#ffd21a')}/><path d="M${x + 18},${y + 13} H${x + w * 0.4}" ${Ln('#fff', 5)} opacity=".6"/><text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-size="30" font-weight="800" fill="${OL}">${txt}</text>`;
  const books = (x, y, w, seed) => {
    let s = '', cx = x + 6, i = seed || 0;
    while (cx < x + w - 30) {
      const bw = 17 + (i * 7) % 11, bh = 40 + (i * 11) % 22, lean = i % 6 === 5;
      s += `<g${lean ? ` transform="rotate(11 ${cx + bw} ${y})"` : ''}><rect x="${cx}" y="${y - bh}" width="${bw}" height="${bh}" rx="3" ${K(CL[i % 7], 3)}/><path d="M${cx + 4},${y - bh + 10} h${bw - 8}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/></g>`;
      cx += bw + (lean ? 14 : 1); i++;
    }
    return s;
  };
  const shelf = (x, y, w) => books(x, y, w, Math.round((x + y) / 10)) + `<rect x="${x - 8}" y="${y}" width="${w + 16}" height="14" rx="5" ${K('#b9793f')}/>`;
  const bookcase = (x, y, w, h, rows, c) => {
    c = c || '#c98a4b'; const rh = (h - 28) / rows;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" ${K(c)}/><rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" rx="5" ${K(A.shade(c, -0.36), 3)}/>` +
      rep(rows, r => { const last = r === rows - 1, by = y + 14 + (r + 1) * rh - (last ? 2 : 8); return books(x + 16, by, w - 32, r * 3 + Math.round(x / 10)) + (last ? '' : `<rect x="${x + 14}" y="${by}" width="${w - 28}" height="12" ${K(c, 3)}/>`); });
  };
  const windowK = (x, y, w, h, o) => {
    o = o || {}; const fr = o.frame || '#fff';
    let s = `<rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="12" ${K(fr)}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#bfe6ff"/>` +
      `<path d="M${x},${y + h} V${y + h * 0.78} Q${x + w * 0.3},${y + h * 0.56} ${x + w * 0.58},${y + h * 0.76} Q${x + w * 0.8},${y + h * 0.62} ${x + w},${y + h * 0.7} V${y + h} Z" fill="#9be07f"/>` +
      `<g transform="translate(${x + w * 0.62} ${y + h * 0.3}) scale(${(w / 420).toFixed(2)})"><path d="${CLOUD}" fill="#fff"/></g>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" ${Ln(OL, 3)}/>` +
      `<path d="M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}" ${Ln(OL, 10)}/><path d="M${x + w / 2},${y} v${h} M${x},${y + h / 2} h${w}" stroke="${fr}" stroke-width="4" fill="none"/>` +
      `<path d="M${x + 14},${y + h * 0.34} L${x + w * 0.26},${y + 14}" ${Ln('#fff', 7)} opacity=".85"/>` +
      `<rect x="${x - 22}" y="${y + h + 8}" width="${w + 44}" height="14" rx="6" ${K(fr)}/>`;
    if (o.curtain) s += `<path d="M${x - 16},${y - 16} H${x + w * 0.36} Q${x + w * 0.3},${y + h * 0.5} ${x - 2},${y + h * 0.8} L${x - 16},${y + h + 6} Z" ${K(o.curtain)}/><path d="M${x + w + 16},${y - 16} H${x + w * 0.64} Q${x + w * 0.7},${y + h * 0.5} ${x + w + 2},${y + h * 0.8} L${x + w + 16},${y + h + 6} Z" ${K(o.curtain)}/>` +
      `<path d="M${x - 34},${y - 20} h${w + 68}" ${Ln(OL, 9)}/><path d="M${x - 32},${y - 20} h${w + 64}" ${Ln('#b9793f', 4)}/><circle cx="${x - 36}" cy="${y - 20}" r="8" ${K('#ffd21a', 3)}/><circle cx="${x + w + 36}" cy="${y - 20}" r="8" ${K('#ffd21a', 3)}/>`;
    return s;
  };
  const plant = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M0,-40 Q-34,-70 -44,-112 Q-14,-96 0,-40 Z" ${K('#37b24d')}/><path d="M0,-40 Q34,-76 50,-104 Q14,-100 0,-40 Z" ${K('#2f9e44')}/><path d="M0,-40 Q-6,-96 4,-136 Q22,-96 0,-40 Z" ${K('#51cf66')}/><path d="M-30,-44 H30 L22,0 H-22 Z" ${K('#e8590c')}/><rect x="-34" y="-52" width="68" height="14" rx="5" ${K('#f76707')}/></g>`;
  const rug = (cx, cy, rx, ry, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${K(c)}/><ellipse cx="${cx}" cy="${cy}" rx="${rx - 22}" ry="${ry - 10}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round" opacity=".85"/>`;
  // the lower part of a wall, panelled in another colour
  const wainscot = (c) => `<rect x="${X0}" y="292" width="${XW}" height="108" fill="${c}"/>` + rep(37, i => `<path d="M${X0 + i * 60},300 V396" stroke="${A.shade(c, -0.14)}" stroke-width="3"/>`) + `<rect x="${X0}" y="282" width="${XW}" height="14" fill="${A.shade(c, -0.2)}" stroke="${OL}" stroke-width="4"/>`;
  // a rectangular rug seen from above (wider at the front), striped, with a fringe at both ends
  const rugR = (x, y, w, h, c1, c2) => `<path d="M${x + 26},${y} H${x + w - 26} L${x + w},${y + h} H${x} Z" ${K(c1)}/>` + [0.26, 0.5, 0.74].map(f => `<path d="M${(x + 26 - 26 * f + 6).toFixed(0)},${(y + h * f).toFixed(0)} H${(x + w - 26 + 26 * f - 6).toFixed(0)}" ${Ln(c2, 6)}/>`).join('') +
    rep(9, i => `<path d="M${x + 6 + i * (w - 12) / 8},${y + h} v9" ${Ln(OL, 3)}/>`);
  const sparkle = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s || 1})" d="M0,-16 Q2,-2 16,0 Q2,2 0,16 Q-2,2 -16,0 Q-2,-2 0,-16 Z" fill="#fff" stroke="#ffd21a" stroke-width="2.5" stroke-linejoin="round"/>`;
  const bunting = (y, n) => `<path d="M-40,${y} Q250,${y + 56} 500,${y + 4} Q750,${y + 56} 1040,${y}" ${Ln(OL, 3)}/>` + rep(n, i => { const x = (i + 0.5) / n * 1000, u = x < 500 ? x / 500 : (x - 500) / 500, fy = y + 112 * u * (1 - u) + (x < 500 ? 4 * u : 4 * (1 - u) * (1 - u)); return `<path d="M${(x - 13).toFixed(0)},${fy.toFixed(1)} L${x.toFixed(0)},${(fy + 30).toFixed(1)} L${(x + 13).toFixed(0)},${fy.toFixed(1)} Z" ${K(['#e5383b', '#ffd21a', '#4c8df6', '#37b24d', '#ff7eb9'][i % 5], 3)}/>`; });
  const lampPost = (x) => `<path d="M${x},420 V232" ${Ln(OL, 13)}/><path d="M${x},418 V234" ${Ln('#4a6076', 6)}/><path d="M${x - 20},232 h40 l-8,-44 h-24 Z" ${K('#ffe680')}/><path d="M${x - 26},188 h52 l-12,-16 h-28 Z" ${K('#4a6076')}/><rect x="${x - 16}" y="412" width="32" height="12" rx="4" ${K('#4a6076')}/>`;
  const house = (x, w, h, c, rc, tilt) => {
    const y = 420 - h, wy = y + 34, dx = x + w / 2 - 30;
    const win = (wx) => `<rect x="${wx - 15}" y="${wy}" width="14" height="62" rx="3" ${K(rc, 3)}/><rect x="${wx + 47}" y="${wy}" width="14" height="62" rx="3" ${K(rc, 3)}/><rect x="${wx}" y="${wy}" width="46" height="62" rx="5" ${K('#bfe6ff', 3)}/><path d="M${wx + 23},${wy} v62 M${wx},${wy + 31} h46" ${Ln(OL, 3)}/><path d="M${wx + 6},${wy + 22} l12,-14" ${Ln('#fff', 4)}/>` +
      `<rect x="${wx - 8}" y="${wy + 62}" width="62" height="14" rx="4" ${K('#b9793f', 3)}/>` + ['#e5383b', '#ffd21a', '#ff7eb9'].map((fc, i) => `<circle cx="${wx + 6 + i * 17}" cy="${wy + 58}" r="7" fill="${fc}" stroke="${OL}" stroke-width="2"/>`).join('');
    return `<g transform="rotate(${tilt || 0} ${x + w / 2} 420)"><rect x="${x}" y="${y}" width="${w}" height="${h + 4}" rx="6" ${K(c)}/><path d="M${x - 18},${y + 8} L${x + w / 2},${y - 74} L${x + w + 18},${y + 8} Z" ${K(rc)}/><path d="M${x + w * 0.28},${y - 12} q9,8 18,0 q9,8 18,0 M${x + w * 0.5},${y - 30} q9,8 18,0" ${Ln(A.shade(rc, -0.22), 3)}/>` +
      win(x + 26) + win(x + w - 72) +
      `<path d="M${dx},424 V330 Q${dx},300 ${dx + 30},300 Q${dx + 60},300 ${dx + 60},330 V424 Z" ${K(A.shade(rc, -0.1))}/><circle cx="${dx + 46}" cy="368" r="5" ${K('#ffd21a', 2.5)}/><path d="M${dx + 12},330 Q${dx + 30},312 ${dx + 48},330" ${Ln(A.shade(rc, 0.3), 4)}/></g>`;
  };

  // shared with the « Mon coin » scenes (js/art/homes.js)
  A.bgKit = { K, Ln, rep, rugR, X0, XW, CL, sky, cloud, treeBg, bush, flower, wall, floor, windowK, plant, rug, sparkle, bunting, books };

  BG.boutique = (P) => { P = P || { wall: '#ffe6f0', dot: '#ffd3e5', aw1: '#ff9ec7', aw2: '#ff7eb9', floor: '#f1d3ae', frame: '#ffd21a', desk: '#8b3dd9', top: '#b197fc', rug: '#ff9ec7' };
    return wall(P.wall, 'dots', P.dot) + awning(P.aw1, P.aw2, 54) + floor(P.floor, 'planks') + [150, 252].map((y, r) => rep(4, i => { const hh = 26 + ((i + r) % 2) * 12; return `<rect x="${50 + i * 62}" y="${y - hh}" width="50" height="${hh}" rx="7" ${K(CL[(i + r * 2) % 6], 3)}/><path d="M${50 + i * 62},${y - hh / 2} h50" ${Ln(OL, 2)}/>`; }) + `<rect x="30" y="${y}" width="280" height="14" rx="5" ${K('#b9793f')}/>`).join('') +
    `<ellipse cx="460" cy="238" rx="90" ry="128" ${K(P.frame)}/><ellipse cx="460" cy="238" rx="73" ry="111" ${K('#d3ecff', 3)}/><path d="M418,206 L462,160 M430,262 L504,184" ${Ln('#fff', 10)} opacity=".85"/>` + sparkle(566, 128, 1.2) + sparkle(366, 350, 0.9) +
    `<path d="M716,134 V420 M916,134 V420" ${Ln(OL, 11)}/><path d="M716,136 V418 M916,136 V418" ${Ln('#ced4da', 5)}/><rect x="694" y="122" width="244" height="16" rx="8" ${K('#dee2e6')}/>` +
    rep(4, i => { const gx = 726 + i * 46, gl = 74 + (i % 2) * 34; return `<path d="M${gx + 22},138 v16" ${Ln(OL, 3)}/><path d="M${gx},168 l22,-14 l22,14 l-8,9 v${gl} h-28 v-${gl} Z" ${K(['#4c8df6', '#ffd21a', '#37b24d', '#e5383b'][i], 3)}/>`; }) +
    `<rect x="552" y="332" width="136" height="92" rx="10" ${K(P.desk)}/><rect x="542" y="320" width="156" height="18" rx="8" ${K(P.top)}/><text x="620" y="392" text-anchor="middle" font-size="28" font-weight="800" fill="#fff">Mode</text>` +
    rug(300, 494, 190, 34, P.rug) + plant(962, 426, 0.9); };
  BG.refuge = () => wall('#e4f5dc', 'paws', '#d0eac5') + floor('#e6c995', 'tiles') + sign(310, 34, 380, 'Le refuge') +
    [40, 250, 760].map((x, k) => `<rect x="${x}" y="150" width="190" height="214" rx="18" ${K(['#ffd8a8', '#bde0fe', '#ffc9de'][k])}/><path d="M${x + 24},364 V236 Q${x + 24},180 ${x + 95},180 Q${x + 166},180 ${x + 166},236 V364 Z" ${K('#7d6148', 3)}/><ellipse cx="${x + 95}" cy="352" rx="60" ry="13" ${K(['#e5383b', '#ffd21a', '#4c8df6'][k], 3)}/><circle cx="${x + 95}" cy="165" r="10" ${K('#fff', 3)}/>`).join('') +
    `<path d="M514,374 H666 L652,422 H528 Z" ${K('#e0a458')}/><path d="M520,392 H660 M525,408 H655" ${Ln('#b9793f', 3)}/><path d="M522,374 Q556,340 598,366 Q630,344 658,374 Z" ${K('#ff9ec7')}/>` +
    `<path d="M452,402 H508 L500,424 H460 Z" ${K('#4c8df6')}/><ellipse cx="480" cy="402" rx="28" ry="6" ${K('#8a5524', 3)}/>`;
  const AW = ['#e5383b', '#37b24d', '#4c8df6'], PR = ['#e5383b', '#ff9f1c', '#ffd21a', '#51cf66', '#8b3dd9'];
  BG.marche = () => sky('#aee0ff', '#eefaff') + farTown('#cfe5f6', '#dbeefa') + floor('#dccfb9', 'cobble') + cloud(140, 84, 1) + cloud(650, 60, 0.8) +
    [60, 380, 700].map((x, k) => `<rect x="${x + 2}" y="160" width="14" height="262" rx="5" ${K('#8a5524')}/><rect x="${x + 224}" y="160" width="14" height="262" rx="5" ${K('#8a5524')}/>` +
      `<path d="M${x - 20},132 Q${x + 120},104 ${x + 260},132 V184 H${x - 20} Z" ${K(AW[k])}/>` + rep(7, i => `<path d="M${x - 20 + i * 40},182 h40 v8 q-20,26 -40,0 Z" ${K(i % 2 ? '#fff' : AW[k], 3)}/>`) +
      rep(3, j => { const cx = x + 24 + j * 76; return `<circle cx="${cx + 18}" cy="278" r="15" ${K(PR[(j + k) % 5], 3)}/><circle cx="${cx + 46}" cy="278" r="15" ${K(PR[(j + k) % 5], 3)}/><circle cx="${cx + 32}" cy="262" r="15" ${K(PR[(j + k) % 5], 3)}/><path d="M${cx},284 h64 l-6,34 h-52 Z" ${K('#e0a458', 3)}/><path d="M${cx + 4},298 h56" ${Ln('#b9793f', 3)}/>`; }) +
      `<rect x="${x - 10}" y="314" width="260" height="110" rx="10" ${K('#f3dcab')}/><path d="M${x - 10},346 h260 M${x + 76},346 v78 M${x + 164},346 v78" ${Ln('#d6b673', 4)}/>`).join('');
  BG.place = () => sky('#9fd8ff', '#e9f7ff') + farTown('#cbe6f8', '#d8eefb') + floor('#e4ded4', 'tiles') + cloud(250, 70, 1) + cloud(700, 56, 0.9) + treeBg(296, 340, 1.05) +
    house(26, 214, 236, '#ffc9b5', '#e5553b', -1) + house(762, 220, 258, '#d9c8f5', '#7b52c7', 1) + lampPost(700) +
    `<g transform="translate(404 262)">${LM.fontaine.back()}${LM.fontaine.draw()}</g>` + bunting(108, 16);
  BG.parc = () => sky('#93d5ff', '#e8f8ff') +
    `<path d="M${X0},330 Q-300,300 -30,340 Q200,250 460,320 Q720,380 1030,280 Q1300,240 1600,300 V760 H${X0} Z" fill="#a9e07d" stroke="${OL}" stroke-width="4"/>` +
    cloud(300, 74, 1) + cloud(720, 54, 1.1) + treeBg(96, 262, 1.15) + treeBg(908, 238, 1.25) + treeBg(690, 292, 0.75) + bush(250, 322, 1) + bush(560, 346, 0.9) +
    `<path d="M${X0},420 Q-300,440 -30,420 Q250,392 520,414 Q780,436 1030,404 Q1300,390 1600,420 V760 H${X0} Z" fill="#8fd168" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M290,600 Q400,480 520,416 L570,418 Q480,490 450,600 Z" ${K('#f5e4b5', 3)}/>` + flower(110, 452, '#ff7eb9', 1) + flower(176, 506, '#fff', 0.9) + flower(862, 462, '#e5383b', 1) + flower(934, 508, '#ffd21a', 0.9) + flower(646, 520, '#b197fc', 0.8) +
      `<g ${Ln('#5fb548', 4)}>` + [[40, 520], [240, 462], [720, 470], [800, 532], [600, 452]].map(([x, y]) => `<path d="M${x},${y} l5,-14 l5,14 M${x + 14},${y + 2} l4,-10 l4,10"/>`).join('') + `</g>`;
  BG.cabane = () => wall('#ffe3b3', 'planks', '#f1c888') + floor('#c98d52', 'boards') +
    bookcase(46, 56, 320, 346, 3) +
    `<circle cx="640" cy="176" r="96" ${K('#c98a4b')}/><circle cx="640" cy="176" r="78" ${K('#bfe6ff', 3)}/><path d="M566,200 Q604,170 640,196 Q680,168 714,200 Q700,240 640,250 Q580,240 566,200 Z" fill="#9be07f"/><path d="M640,98 V254 M562,176 H718" ${Ln(OL, 10)}/><path d="M640,98 V254 M562,176 H718" stroke="#c98a4b" stroke-width="4" fill="none"/><path d="M588,156 L614,124" ${Ln('#fff', 7)} opacity=".85"/>` +
    `<path d="M380,24 Q700,90 1020,24" ${Ln(OL, 3)}/>` + rep(9, i => { const u = (i + 0.5) / 9; return `<ellipse cx="${(380 + 640 * u).toFixed(0)}" cy="${(24 + 132 * u * (1 - u) + 12).toFixed(1)}" rx="8" ry="11" ${K(CL[i % 7], 2.5)}/>`; }) +
    `<path d="M812,426 V306 Q812,262 858,262 H930 Q976,262 976,306 V426 Z" ${K('#e5383b')}/><rect x="792" y="334" width="44" height="92" rx="18" ${K('#c92a2a')}/><rect x="952" y="334" width="44" height="92" rx="18" ${K('#c92a2a')}/><rect x="832" y="360" width="124" height="48" rx="14" ${K('#ff6b6b')}/><rect x="858" y="318" width="72" height="50" rx="14" ${K('#ffd43b', 3)}/>` +
    `<rect x="408" y="388" width="74" height="14" rx="4" ${K('#4c8df6', 3)}/><rect x="414" y="374" width="66" height="14" rx="4" ${K('#37b24d', 3)}/><rect x="404" y="402" width="80" height="20" rx="4" ${K('#ff9f1c', 3)}/>` +
    rugR(370, 462, 400, 70, '#2a9d8f', '#ffd166');
  BG.maison = () => wall('#e6f0ff', 'stars', '#d2e1fb') + floor('#d8bf9c', 'planks') +
    windowK(112, 84, 190, 150, { curtain: '#ffd43b' }) +
    `<rect x="46" y="262" width="36" height="162" rx="12" ${K('#b9793f')}/><path d="M92,410 v14 M404,410 v14" ${Ln(OL, 10)}/><rect x="70" y="334" width="350" height="78" rx="16" ${K('#fff')}/><rect x="86" y="308" width="80" height="42" rx="18" ${K('#fff')}/><path d="M168,330 H406 Q422,330 422,346 V400 H168 Z" ${K('#74c0fc')}/>` +
    [[210, 352], [270, 378], [330, 352], [390, 378]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" opacity=".9"/>`).join('') +
    `<circle cx="126" cy="296" r="20" ${K('#c98a4b', 3)}/><circle cx="110" cy="280" r="8" ${K('#c98a4b', 3)}/><circle cx="142" cy="280" r="8" ${K('#c98a4b', 3)}/><circle cx="120" cy="294" r="2.6" fill="${OL}"/><circle cx="132" cy="294" r="2.6" fill="${OL}"/><ellipse cx="126" cy="303" rx="6" ry="4" fill="#f6d5a8" stroke="${OL}" stroke-width="2"/>` +
    `<path d="M644,404 v18 M896,404 v18" ${Ln(OL, 10)}/><rect x="620" y="88" width="300" height="320" rx="12" ${K('#f6c98a')}/><rect x="604" y="72" width="332" height="26" rx="10" ${K('#e0a458')}/><path d="M770,100 V406" ${Ln(OL, 4)}/><rect x="640" y="118" width="112" height="268" rx="8" ${Ln('#dba862', 4)}/><rect x="788" y="118" width="112" height="268" rx="8" ${Ln('#dba862', 4)}/><circle cx="754" cy="254" r="8" ${K('#ffd21a', 3)}/><circle cx="786" cy="254" r="8" ${K('#ffd21a', 3)}/>` +
    `<rect x="468" y="366" width="118" height="58" rx="8" ${K('#ff9f1c')}/><rect x="460" y="356" width="134" height="18" rx="7" ${K('#ffd43b')}/><circle cx="500" cy="340" r="18" ${K('#e5383b', 3)}/><rect x="528" y="326" width="32" height="32" rx="5" ${K('#51cf66', 3)}/>` +
    rugR(430, 466, 300, 62, '#ff9ec7', '#fff');
  // ----- Mon parcours (tutor's town) -----
  BG.cafe = () => wall('#fff3e0') + wainscot('#7fb69e') + awning('#e5383b', '#e5383b', 60) + floor('#f6ead8', 'checker') +
    sign(330, 112, 340, 'Café de la gare', '#ffe0b2') +
    `<rect x="64" y="130" width="220" height="150" rx="10" ${K('#8a5524')}/><rect x="78" y="144" width="192" height="122" rx="4" ${K('#343a40', 3)}/><path d="M98,196 h120 M98,218 h90 M98,240 h130" ${Ln('#f1f3f5', 5)}/><text x="174" y="180" text-anchor="middle" font-size="26" font-weight="800" fill="#ffd43b">Menu</text>` +
    `<path d="M190,362 V414" ${Ln(OL, 14)}/><path d="M190,362 V414" ${Ln('#8a5524', 7)}/><ellipse cx="190" cy="420" rx="46" ry="9" ${K('#8a5524')}/><ellipse cx="190" cy="356" rx="92" ry="17" ${K('#fff')}/><path d="M168,336 h34 l-4,18 h-26 Z" ${K('#74c0fc', 3)}/><path d="M202,340 q11,2 2,11" ${Ln(OL, 3)}/>` +
    [760].map(x => `<path d="M${x},100 V150" ${Ln(OL, 3)}/><path d="M${x - 30},186 Q${x - 30},150 ${x},150 Q${x + 30},150 ${x + 30},186 Z" ${K('#ffd43b')}/><ellipse cx="${x}" cy="190" rx="13" ry="8" fill="#fff7c2" stroke="${OL}" stroke-width="3"/>`).join('') +
    `<rect x="600" y="300" width="360" height="124" rx="8" ${K('#9c6644')}/><path d="M690,318 v100 M780,318 v100 M870,318 v100" ${Ln('#7f5539', 4)}/><rect x="588" y="286" width="384" height="20" rx="8" ${K('#5d3a22')}/>` +
    `<rect x="640" y="200" width="76" height="88" rx="10" ${K('#adb5bd')}/><circle cx="678" cy="232" r="15" ${K('#343a40', 3)}/><rect x="660" y="262" width="36" height="10" rx="4" ${K('#495057', 3)}/><path d="M760,262 h34 l-4,24 h-26 Z" ${K('#fff', 3)}/><path d="M794,268 q12,2 2,14" ${Ln(OL, 3)}/>` +
    `<circle cx="880" cy="180" r="44" ${K('#fff')}/><path d="M880,180 V150 M880,180 L900,190" ${Ln(OL, 5)}/>`;
  BG.appart = () => wall('#eef3ff') + `<path d="M${X0},60 h${XW}" stroke="#d5def3" stroke-width="8"/>` + floor('#d7b98a', 'boards') +
    `<rect x="372" y="84" width="256" height="320" rx="12" ${K('#fff')}/><rect x="386" y="98" width="228" height="292" rx="4" ${K('#bfe6ff', 3)}/>` +
    [[392, 250, 44], [440, 200, 52], [496, 270, 40], [540, 220, 68]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${388 - y}" fill="${i % 2 ? '#8ea4cf' : '#a9bbdf'}"/>` + rep(Math.floor((388 - y - 30) / 34), r => `<rect x="${x + 8}" y="${y + 12 + r * 34}" width="10" height="14" fill="#ffe680"/><rect x="${x + w - 18}" y="${y + 12 + r * 34}" width="10" height="14" fill="#ffe680"/>`)).join('') +
    `<rect x="386" y="98" width="228" height="292" rx="4" ${Ln(OL, 3)}/><path d="M500,98 V390" ${Ln(OL, 10)}/><path d="M500,98 V390" stroke="#fff" stroke-width="4" fill="none"/><path d="M386,330 H614 M410,330 V390 M440,330 V390 M470,330 V390 M530,330 V390 M560,330 V390 M590,330 V390" ${Ln(OL, 4)}/><path d="M402,160 L436,116" ${Ln('#fff', 7)} opacity=".85"/>` +
    `<path d="M70,398 v22 M302,398 v22" ${Ln(OL, 9)}/><rect x="60" y="232" width="252" height="120" rx="26" ${K('#9775fa')}/><rect x="40" y="268" width="46" height="130" rx="18" ${K('#7950f2')}/><rect x="286" y="268" width="46" height="130" rx="18" ${K('#7950f2')}/><rect x="76" y="318" width="220" height="70" rx="18" ${K('#845ef7')}/><path d="M186,322 v62" ${Ln(OL, 3)}/>` +
    `<path d="M740,236 V414" ${Ln(OL, 11)}/><path d="M740,238 V412" ${Ln('#adb5bd', 5)}/><ellipse cx="740" cy="418" rx="34" ry="8" ${K('#868e96')}/><path d="M712,170 H768 L786,238 H694 Z" ${K('#ffd43b')}/>` +
    `<rect x="840" y="110" width="112" height="86" rx="8" ${K('#b9793f')}/><rect x="852" y="122" width="88" height="62" rx="3" ${K('#ffe8cc', 3)}/><circle cx="880" cy="146" r="11" fill="#ff922b"/><path d="M854,182 L886,158 L908,174 L938,150 V182 Z" fill="#74c0fc"/><rect x="852" y="222" width="88" height="110" rx="8" ${K('#343a40')}/><rect x="864" y="234" width="64" height="86" rx="3" ${K('#ffc9de', 3)}/><path d="M896,252 q-14,-12 -14,4 q0,12 14,22 q14,-10 14,-22 q0,-16 -14,-4 Z" fill="#e5383b"/>` +
    rugR(360, 464, 340, 62, '#9775fa', '#e5dbff');
  BG.bureau = () => wall('#eef2f5') + floor('#aebdc8', 'carpet') + sign(360, 34, 280, 'Le bureau', '#b3e5fc') +
    `<rect x="60" y="30" width="170" height="100" rx="8" ${K('#fff')}/><path d="M84,112 V84 M118,112 V62 M152,112 V74 M186,112 V50" ${Ln('#4c8df6', 16)}/><path d="M76,114 H214" ${Ln(OL, 3)}/><circle cx="880" cy="78" r="40" ${K('#fff')}/><path d="M880,78 V52 M880,78 L898,86" ${Ln(OL, 5)}/>` +
    [60, 380, 700].map(x => `<rect x="${x + 30}" y="150" width="180" height="120" rx="12" ${K('#495057')}/><rect x="${x + 44}" y="164" width="152" height="92" rx="5" ${K('#d0ebff', 3)}/><path d="M${x + 58},200 l18,-20" ${Ln('#fff', 6)}/><path d="M${x + 120},270 v30" ${Ln(OL, 12)}/><rect x="${x + 80}" y="296" width="80" height="12" rx="5" ${K('#495057')}/>` +
      `<path d="M${x + 14},328 V420 M${x + 226},328 V420" ${Ln(OL, 11)}/><path d="M${x + 14},330 V418 M${x + 226},330 V418" ${Ln('#b9793f', 5)}/><rect x="${x - 6}" y="308" width="252" height="20" rx="8" ${K('#e0a458')}/>`).join('');
  BG.mediatheque = () => wall('#fff6da') + floor('#9fd3a0', 'carpet') + sign(320, 30, 360, 'La médiathèque', '#c5e1a5') +
    bookcase(40, 104, 300, 318, 3) + bookcase(660, 104, 300, 318, 3) +
    `<path d="M410,330 V210 Q410,120 500,120 Q590,120 590,210 V330 Z" ${K('#fff')}/><path d="M424,318 V212 Q424,134 500,134 Q576,134 576,212 V318 Z" ${K('#bfe6ff', 3)}/><path d="M500,134 V318 M424,226 H576" ${Ln(OL, 4)}/><path d="M440,200 l30,-34" ${Ln('#fff', 7)} opacity=".85"/>` +
    `<path d="M430,378 V422 M570,378 V422" ${Ln(OL, 11)}/><path d="M430,380 V420 M570,380 V420" ${Ln('#b9793f', 5)}/><rect x="404" y="360" width="192" height="20" rx="8" ${K('#e0a458')}/><path d="M500,348 v12 M480,360 h40" ${Ln(OL, 5)}/><circle cx="500" cy="318" r="30" ${K('#74c0fc')}/><path d="M484,304 q12,-10 22,2 q4,14 -10,16 q-14,-2 -12,-18 Z M508,326 q10,-2 12,8 q-8,8 -12,-8 Z" fill="#51cf66" stroke="${OL}" stroke-width="2"/>`;
  BG.theatre = () => `<rect x="${X0}" y="-200" width="${XW}" height="960" fill="#2b2d42"/><rect x="100" y="60" width="800" height="362" fill="#a5d8ff"/><circle cx="700" cy="150" r="44" fill="#ffd43b"/><path d="M100,422 V330 Q260,250 420,320 Q600,390 900,290 V422 Z" fill="#8fd168"/><path d="M320,326 v-56 l40,-34 l40,34 v56 Z" fill="#ffc9b5" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M312,274 l48,-42 l48,42" ${Ln('#e5553b', 9)}/>` +
    `<rect x="${X0}" y="420" width="${XW}" height="340" fill="#d9a066"/>` + rep(30, i => `<path d="M${X0 + i * 80},420 v340" stroke="#b9793f" stroke-width="3"/>`) + `<path d="M${X0},420 h${XW}" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M100,60 H260 Q220,250 250,422 H100 Z" ${K('#3b5bdb')}/><path d="M150,64 Q138,250 152,420 M200,64 Q180,250 204,420" ${Ln('#2f44a8', 6)}/><path d="M900,60 H740 Q780,250 750,422 H900 Z" ${K('#3b5bdb')}/><path d="M850,64 Q862,250 848,420 M800,64 Q820,250 796,420" ${Ln('#2f44a8', 6)}/>` +
    `<path d="M80,36 Q500,110 920,36 V72 Q500,146 80,72 Z" ${K('#364fc7')}/>` + rep(22, i => { const u = i / 21; return `<circle cx="${(80 + 840 * u).toFixed(0)}" cy="${(74 + 148 * u * (1 - u)).toFixed(1)}" r="7" ${K('#ffd21a', 2.5)}/>`; }) +
    rep(9, i => `<circle cx="${160 + i * 85}" cy="408" r="9" ${K('#ffd21a', 3)}/>`);
  BG.edition = () => wall('#f5e6f7') + floor('#c4b0a8', 'planks') + sign(290, 30, 420, 'La maison d’édition', '#e1bee7') +
    [[56, '#4c8df6'], [146, '#ff9f1c'], [236, '#37b24d']].map(([x, c], i) => `<rect x="${x}" y="${116 + (i % 2) * 10}" width="78" height="106" rx="6" ${K(c)}/><path d="M${x + 12},${138 + (i % 2) * 10} h54 M${x + 12},${154 + (i % 2) * 10} h36" ${Ln('#fff', 6)}/><circle cx="${x + 39}" cy="${192 + (i % 2) * 10}" r="15" fill="#fff" opacity=".85"/>`).join('') +
    `<rect x="60" y="322" width="126" height="102" rx="6" ${K('#e0a458')}/><path d="M123,322 V424" ${Ln('#f1d9a7', 14)}/><rect x="84" y="262" width="92" height="62" rx="6" ${K('#d9a066')}/><path d="M130,262 V324" ${Ln('#f1d9a7', 12)}/><rect x="206" y="356" width="84" height="68" rx="6" ${K('#e0a458')}/><path d="M248,356 V424" ${Ln('#f1d9a7', 12)}/>` +
    `<path d="M370,272 V422 M690,272 V422" ${Ln(OL, 12)}/><path d="M370,274 V420 M690,274 V420" ${Ln('#8a5524', 6)}/><rect x="334" y="250" width="392" height="24" rx="8" ${K('#b9793f')}/>` +
    [0, 1, 2].map(i => `<rect x="${400 + i * 76}" y="${204 - i * 5}" width="66" height="48" rx="4" ${K('#fff', 3)} transform="rotate(${-6 + i * 6} ${433 + i * 76} 228)"/>`).join('') +
    `<path d="M664,250 V196 Q664,170 690,170" ${Ln(OL, 9)}/><path d="M664,248 V196 Q664,172 690,172" ${Ln('#868e96', 4)}/><path d="M684,160 h34 l10,30 h-54 Z" ${K('#e5383b', 3)}/>` +
    windowK(784, 116, 164, 200, {}) + rep(8, i => `<path d="M784,${130 + i * 24} h164" ${Ln('#f1f3f5', 9)}/>`);
  // ----- « La lune en papier »: a school stage seen from the wings -----
  BG.spectacle = () => `<rect x="${X0}" y="-200" width="${XW}" height="960" fill="#1f2c45"/>` + rep(11, i => `<path d="M${130 + i * 74},70 Q${122 + i * 74},250 ${132 + i * 74},420" stroke="#243352" stroke-width="10" fill="none"/>`) +
    `<rect x="${X0}" y="-200" width="${XW}" height="270" fill="#162036"/><rect x="${X0}" y="-200" width="602" height="622" fill="#c0392b"/><rect x="998" y="-200" width="602" height="622" fill="#c0392b"/>` +
    `<rect x="${X0}" y="420" width="${XW}" height="42" fill="#b9793f"/>` + rep(23, i => `<path d="M${X0 + i * 100},420 v42" stroke="#8a5524" stroke-width="3"/>`) + `<path d="M${X0},420 h${XW} M${X0},462 h${XW}" stroke="${OL}" stroke-width="4"/><rect x="${X0}" y="464" width="${XW}" height="300" fill="#141b2c"/>` +
    rep(6, i => `<path d="M${102 + i * 150},10 h36 l10,34 h-56 Z" ${K('#3a4a6b', 3)}/><ellipse cx="${120 + i * 150}" cy="46" rx="26" ry="7" fill="#ffe680" stroke="${OL}" stroke-width="3"/>`) +
      `<path d="M-40,-40 H170 Q140,200 166,422 H-40 Z" ${K('#c0392b')}/><path d="M40,0 Q34,210 44,420 M92,0 Q80,210 96,420 M134,0 Q116,210 134,420" ${Ln('#8e2c2c', 6)}/><path d="M66,10 Q58,200 70,410" ${Ln('#e0685c', 5)} opacity=".7"/>` +
      `<path d="M1040,-40 H830 Q860,200 834,422 H1040 Z" ${K('#c0392b')}/><path d="M960,0 Q966,210 956,420 M908,0 Q920,210 904,420 M866,0 Q884,210 866,420" ${Ln('#8e2c2c', 6)}/><path d="M934,10 Q942,200 930,410" ${Ln('#e0685c', 5)} opacity=".7"/>` +
      `<path d="M-40,56 Q500,120 1040,56 V92 Q500,156 -40,92 Z" ${K('#a93226')}/>` + rep(23, i => { const u = i / 22; return `<circle cx="${(-40 + 1080 * u).toFixed(0)}" cy="${(94 + 128 * u * (1 - u)).toFixed(1)}" r="8" ${K('#ffd21a', 2.5)}/>`; }) +
      rep(9, i => `<path d="M${40 + i * 110},600 V504 Q${90 + i * 110},476 ${140 + i * 110},504 V600 Z" fill="#2a3552" stroke="#0b101c" stroke-width="4"/>`);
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
  LM.boite = { rim: 86, pos: { dans: [100, 118], devant: [100, 205], derriere: [150, 96], cote: [250, 150] },
    back: (c) => { const h = A.hex(c || 'marron'); return `<path d="M30,70 L170,70 L170,150 L30,150 Z" fill="${A.shade(h, -0.3)}" stroke="${A.OL}" stroke-width="2.5"/>`; },
    draw: (c) => { const h = A.hex(c || 'marron'); return `<rect x="24" y="86" width="152" height="64" ${S(h)}/><path d="M24,86 L4,64 L30,70 Z M176,86 L196,64 L170,70 Z" ${S(A.shade(h, 0.15))}/>`; } };
  LM.panier = { rim: 92, pos: { dans: [100, 116], devant: [100, 205], cote: [250, 150] },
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
     cfg: {bg, landmarks:[{id, t, c, x}], objects:[{id, spec, pos, land, land2, size}], zones: bool, selected, card}
     card: the scene is one of two or three answer cards (half the width or less), so the things are drawn bigger
     Returns {svg, anchors:[{pos, land, land2, x, y}]} */
  A.sceneLayout = function (cfg) {
    const ground = 480, nl = (cfg.landmarks || []).length, sc = cfg.scale || (nl >= 3 ? 1.35 : cfg.card ? (nl === 1 ? 2.2 : 1.9) : 1.6);
    const L = {};
    (cfg.landmarks || []).forEach(l => { L[l.id] = Object.assign({}, l, { ox: cfg.card ? Math.max(8, Math.min(992 - 200 * sc, l.x - 100 * sc)) : l.x - 100 * sc, oy: ground - 150 * sc }); });   // a card keeps the furniture inside the frame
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
    const objs = cfg.objects || [];
    const objSize = (o) => {
      const nn = ARA.lex.nouns[A.parse(o.spec).t];
      const ani = nn && nn.cat === 'ani', big = cfg.card ? (objs.length > 1 ? 1.4 : 2) : 1;
      const base = (o.size || (ani ? 140 : 84)) * big;
      const lt = (lay.L[o.land] || {}).t;
      // under something, the thing still fits under it: a cap from the room under the seat or the table top
      const room = { chaise: 56, banc: 54, table: 66, toboggan: 60 }[lt];
      if (o.pos === 'sous') return Math.min(base * (ani ? 0.62 : 0.8), room ? room * lay.sc * (ani ? 1.15 : 1) : 999);
      return o.pos === 'dans' ? base * (ani ? 0.62 : 0.85) : o.pos === 'derriere' ? base * 0.8 : base;
    };
    const drawObj = (o) => {
      const a = lay.anchor(o.pos, o.land, o.land2); if (!a) return '';
      const w = objSize(o); const spec = A.parse(o.spec);
      const nn = ARA.lex.nouns[spec.t];
      const h = nn && nn.cat === 'ani' ? w * 100 / 120 : w, l = lay.L[o.land], rim = o.pos === 'dans' && l && LM[l.t].rim;
      // in a basket or a box: more than half of the thing shows above the rim, so it can be seen
      const y = rim ? Math.min(a[1], l.oy + rim * lay.sc + h * 0.45) : a[1];
      return `<g class="sobj" data-obj="${o.id}">${A.place(spec, a[0] - w / 2, y - h + (nn && nn.cat === 'ani' ? h * 0.04 : 0), w)}</g>`;
    };
    let out = cfg.bgSvg != null ? cfg.bgSvg : A.background(cfg.bg || 'parc');
    if (cfg.weather) out += A.weather(cfg.weather);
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
    // ---- cartoon map: soft hills, a winding sandy road, and one hand-drawn building per place ----
    const st4 = (f) => `fill="${f}" stroke="${A.OL}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
    const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" ${st4('#bfe6ff')}/><path d="M${x + 6},${y + h - 7} L${x + w - 9},${y + 6}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
    const shadow = (rx) => `<ellipse cx="0" cy="62" rx="${rx || 94}" ry="12" fill="#1b4d1b" opacity=".16"/>`;
    const mapTree = (x, y, sc) => `<g transform="translate(${x} ${y}) scale(${sc})"><ellipse cx="0" cy="34" rx="30" ry="8" fill="#1b4d1b" opacity=".16"/><rect x="-8" y="0" width="16" height="34" rx="4" ${st4('#8a5524')}/><circle cx="-18" cy="-8" r="20" ${st4('#2f9e44')}/><circle cx="18" cy="-8" r="20" ${st4('#2f9e44')}/><circle cx="0" cy="-24" r="26" ${st4('#37b24d')}/><path d="M-12,-36 Q-6,-44 4,-44" stroke="#8ce99a" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
    const bush = (x, y, sc) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-30,10 Q-38,-10 -18,-12 Q-12,-28 4,-20 Q22,-28 26,-10 Q42,-4 30,10 Z" ${st4('#51cf66')}/><path d="M-14,-8 q6,-6 12,-3" stroke="#b2f2bb" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    const bloom = (x, y, c) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="${A.OL}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.4" fill="#fff3bf"/>`;
    const ROAD = 'M190,190 Q340,120 500,150 Q670,130 810,200 M500,150 Q530,270 500,380 M190,190 Q300,330 500,380 Q700,340 810,200 M500,380 Q330,390 190,470 M500,380 Q670,390 810,480';
    let s = `<defs><linearGradient id="mapg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3f3b4"/><stop offset="1" stop-color="#a5de86"/></linearGradient></defs><rect width="1000" height="640" fill="url(#mapg)"/>`;
    s += `<ellipse cx="130" cy="330" rx="170" ry="60" fill="#bfe9a2"/><ellipse cx="880" cy="350" rx="160" ry="56" fill="#bfe9a2"/><ellipse cx="500" cy="610" rx="300" ry="60" fill="#97d477" opacity=".7"/><ellipse cx="500" cy="40" rx="260" ry="46" fill="#e0f7c6" opacity=".8"/>`;
    s += `<path d="${ROAD}" stroke="#d9bf8a" stroke-width="54" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${ROAD}" stroke="#f8ebc9" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${ROAD}" stroke="#e3cb9a" stroke-width="5" stroke-dasharray="4 20" stroke-linecap="round" fill="none"/>`;
    s += `<g stroke="#6cbf55" stroke-width="3.5" fill="none" stroke-linecap="round">` + [[110, 250], [300, 560], [700, 590], [900, 300], [420, 250], [620, 260], [80, 520], [930, 560], [560, 90]].map(([x, y]) => `<path d="M${x},${y} l4,-11 l4,11 M${x + 12},${y + 2} l3,-8 l3,8"/>`).join('') + `</g>`;
    s += `<ellipse cx="520" cy="598" rx="62" ry="22" ${st4('#8fd3ff')}/><path d="M492,594 q10,-6 20,0 M526,606 q10,-6 20,0" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/><ellipse cx="553" cy="591" rx="11" ry="6" fill="#51cf66" stroke="${A.OL}" stroke-width="2.5"/>`;
    s += [[60, 80, .8], [935, 70, .8], [55, 590, .85], [945, 600, .85], [350, 565, .7], [330, 55, .7], [680, 50, .7]].map(a => mapTree(a[0], a[1], a[2])).join('') +
      [[250, 320, .7], [760, 330, .7], [420, 520, .6], [590, 500, .6], [100, 420, .6]].map(a => bush(a[0], a[1], a[2])).join('') +
      [[230, 300, '#ff7eb9'], [272, 334, '#ffd21a'], [740, 312, '#e5383b'], [782, 346, '#b197fc'], [400, 506, '#fff'], [612, 484, '#ff7eb9'], [120, 404, '#ffd21a'], [84, 436, '#e5383b']].map(a => bloom(a[0], a[1], a[2])).join('');
    const BUILD = {
      boutique: (L) => shadow() + `<rect x="-70" y="-34" width="140" height="94" rx="8" ${st4(L.color)}/><path d="M-82,-30 Q-82,-76 -42,-84 L42,-84 Q82,-76 82,-30 Z" ${st4(L.roof)}/><path d="M-50,-72 Q-30,-80 -10,-78" stroke="#c69cf4" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<rect x="-30" y="-74" width="60" height="26" rx="13" ${st4('#fff')}/><path d="M0,-52 q-11,-8 -7,-15 q4,-5 7,1 q3,-6 7,-1 q4,7 -7,15 Z" fill="#e5383b"/>` +
        Array.from({ length: 8 }, (_, i) => `<path d="M${-76 + i * 19},-32 h19 v16 q-9.5,11 -19,0 Z" ${st4(i % 2 ? '#fff' : '#ff9ec7')}/>`).join('') +
        win(-58, -2, 52, 42) + `<path d="M-37,8 h10 l8,26 h-26 Z" fill="#8b3dd9" stroke="${A.OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-37,8 q5,5 10,0" fill="none" stroke="${A.OL}" stroke-width="2.5"/>` +
        `<rect x="12" y="0" width="40" height="60" rx="7" ${st4('#8b3dd9')}/><rect x="20" y="8" width="24" height="20" rx="4" fill="#d0bfff" stroke="${A.OL}" stroke-width="2.5"/><circle cx="20" cy="36" r="3.5" fill="#ffd21a" stroke="${A.OL}" stroke-width="2"/>`,
      refuge: (L) => shadow(110) + `<path d="M76,60 V36 l7,-7 l7,7 V60 M94,60 V36 l7,-7 l7,7 V60 M-108,60 V36 l7,-7 l7,7 V60 M-90,60 V36 l7,-7 l7,7 V60" ${st4('#fff')}/><path d="M72,46 H112 M-112,46 H-72" stroke="${A.OL}" stroke-width="4" stroke-linecap="round"/>` +
        `<rect x="-70" y="-30" width="140" height="90" rx="8" ${st4(L.color)}/><path d="M-84,-28 L-62,-70 L0,-100 L62,-70 L84,-28 Z" ${st4(L.roof)}/><path d="M-52,-62 L-6,-86" stroke="#8ce99a" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<circle cx="0" cy="-56" r="21" ${st4('#fff')}/><ellipse cx="0" cy="-50" rx="8.5" ry="6.5" fill="#8a5524"/><circle cx="-10" cy="-60" r="3.6" fill="#8a5524"/><circle cx="-3.5" cy="-66" r="3.6" fill="#8a5524"/><circle cx="3.5" cy="-66" r="3.6" fill="#8a5524"/><circle cx="10" cy="-60" r="3.6" fill="#8a5524"/>` +
        `<path d="M-20,60 V22 Q-20,0 0,0 Q20,0 20,22 V60 Z" ${st4('#8a5524')}/><path d="M0,2 V60" stroke="${A.OL}" stroke-width="3"/><circle cx="-6" cy="34" r="3" fill="#ffd21a" stroke="${A.OL}" stroke-width="1.8"/>` + win(-60, -12, 30, 30) + win(30, -12, 30, 30),
      marche: (L) => shadow(100) + `<rect x="-70" y="-44" width="9" height="104" rx="3" ${st4('#8a5524')}/><rect x="61" y="-44" width="9" height="104" rx="3" ${st4('#8a5524')}/>` +
        `<rect x="-78" y="14" width="156" height="46" rx="7" ${st4('#e0a458')}/><path d="M-78,32 H78 M-30,14 V60 M30,14 V60" stroke="#b9793f" stroke-width="3.5"/>` +
        [['#e5383b', -56], ['#ff9f1c', -36], ['#ffd21a', -16], ['#51cf66', 4], ['#e5383b', 24], ['#ff9f1c', 44]].map(a => `<circle cx="${a[1]}" cy="6" r="10" ${st4(a[0])}/>`).join('') + `<circle cx="-46" cy="-10" r="10" ${st4('#51cf66')}/><circle cx="-6" cy="-10" r="10" ${st4('#e5383b')}/><circle cx="34" cy="-10" r="10" ${st4('#ffd21a')}/>` +
        Array.from({ length: 6 }, (_, i) => `<path d="M${-87 + i * 29},-84 h29 v40 q-14.5,15 -29,0 Z" ${st4(i % 2 ? '#fff' : L.roof)}/>`).join('') + `<path d="M-87,-84 Q0,-100 87,-84" ${st4(L.color)}/>`,
      cabane: (L) => shadow() + `<rect x="30" y="-96" width="22" height="44" rx="3" ${st4('#c9705a')}/><g fill="#fff" stroke="#c9d6df" stroke-width="2.5" opacity=".95"><circle cx="43" cy="-110" r="9"/><circle cx="54" cy="-128" r="12"/><circle cx="46" cy="-150" r="8"/></g>` +
        `<rect x="-68" y="-30" width="136" height="90" rx="7" ${st4('#e0a458')}/><path d="M-68,-6 H68 M-68,18 H68 M-68,42 H68" stroke="#b9793f" stroke-width="4"/>` +
        `<path d="M-88,-24 L0,-96 L88,-24 Q0,-38 -88,-24 Z" ${st4(L.roof)}/><path d="M-50,-44 L-8,-78" stroke="#d9a066" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path d="M-18,60 V26 Q-18,8 0,8 Q18,8 18,26 V60 Z" ${st4('#8a5524')}/><circle cx="10" cy="38" r="3" fill="#ffd21a" stroke="${A.OL}" stroke-width="1.8"/>` +
        `<circle cx="-44" cy="6" r="14" ${st4('#bfe6ff')}/><path d="M-44,-8 V20 M-58,6 H-30" stroke="${A.OL}" stroke-width="3"/>` +
        `<path d="M30,-2 Q38,-8 46,-2 Q54,-8 62,-2 V18 Q54,12 46,18 Q38,12 30,18 Z" ${st4('#fff')}/><path d="M46,-2 V18" stroke="${A.OL}" stroke-width="2.5"/>`,
      place: (L) => `<ellipse cx="0" cy="12" rx="96" ry="58" ${st4('#e9e3da')}/><ellipse cx="0" cy="12" rx="72" ry="42" fill="none" stroke="#cfc6b8" stroke-width="3" stroke-dasharray="14 10"/><g transform="translate(-50 -42) scale(.5)">${LM.fontaine.back()}${LM.fontaine.draw()}</g>` +
        `<path d="M-84,-52 Q0,-28 84,-52" fill="none" stroke="${A.OL}" stroke-width="2.5"/>` + [-64, -38, -12, 14, 40, 66].map((x, i) => `<path d="M${x - 8},${-46 + (3 - Math.abs(2.5 - i)) * 3.2} l8,14 l8,-14 Z" fill="${['#e5383b', '#ffd21a', '#4c8df6', '#51cf66', '#ff7eb9', '#8b3dd9'][i]}" stroke="${A.OL}" stroke-width="2" stroke-linejoin="round"/>`).join(''),
      parc: (L) => `<ellipse cx="0" cy="12" rx="100" ry="62" ${st4(L.color)}/><ellipse cx="10" cy="26" rx="60" ry="22" fill="#b7e07a" opacity=".8"/>` + mapTree(-48, -22, .95) + `<path d="M-22,34 H22 M-22,44 H22" stroke="${A.OL}" stroke-width="11" stroke-linecap="round"/><path d="M-22,34 H22 M-22,44 H22" stroke="#4c8df6" stroke-width="5.5" stroke-linecap="round"/><path d="M-16,48 V58 M16,48 V58" stroke="${A.OL}" stroke-width="4" stroke-linecap="round"/>` +
        `<path d="M40,-40 V20 M56,-40 V20 M40,-26 H56 M40,-10 H56 M40,6 H56" stroke="${A.OL}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M56,-40 Q84,-30 92,24 H78 Q74,-10 56,-22 Z" ${st4('#ff9f1c')}/>` + bloom(-84, 30, '#ff7eb9') + bloom(-66, 46, '#fff') + bloom(0, 58, '#ffd21a')
    };
    Object.keys(A.mapLocations).forEach(k => {
      const L = A.mapLocations[k];
      const locked = opts.locked && opts.locked.indexOf(k) >= 0;
      const lt = opts.lit && opts.lit[k], allDone = !!(lt && lt.of && lt.done >= lt.of);
      s += `<g class="maploc${locked ? ' locked' : ''}${allDone ? ' lit' : ''}" data-loc="${k}" transform="translate(${L.x} ${L.y})">`;
      // every mission here finished: the place lights up (sun rays behind it, a gold star on top)
      if (allDone) s += `<g class="lit-rays"><circle r="118" fill="#fff3bf" opacity=".75"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, b = a + 0.13; return `<path d="M0,0 L${Math.round(150 * Math.cos(a - .13))},${Math.round(150 * Math.sin(a - .13))} L${Math.round(150 * Math.cos(b))},${Math.round(150 * Math.sin(b))} Z" fill="#ffe066" opacity=".55"/>`; }).join('') + `</g>`;
      s += (BUILD[k] || BUILD.cabane)(L);
      if (allDone) s += `<path transform="translate(78 -92)" d="M0,-24 L7,-8 L24,-7 L11,4 L15,21 L0,12 L-15,21 L-11,4 L-24,-7 L-7,-8 Z" fill="#ffd21a" stroke="${A.OL}" stroke-width="4" stroke-linejoin="round"/>`;
      if (locked) s += `<g><circle cx="0" cy="0" r="32" fill="#fff" stroke="${A.OL}" stroke-width="4"/><rect x="-13" y="-4" width="26" height="20" rx="4" fill="#ffd21a" stroke="${A.OL}" stroke-width="3"/><path d="M-8,-4 L-8,-12 Q0,-23 8,-12 L8,-4" fill="none" stroke="${A.OL}" stroke-width="4"/><circle cx="0" cy="5" r="3" fill="${A.OL}"/></g>`;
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
