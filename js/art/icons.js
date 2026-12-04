/* CUSTOM ICON SET. The game's own hand-drawn icons (48 × 48, thick dark outline, flat colour + a highlight), used
   instead of the device's emoji so every screen has the same cartoon look on every phone, tablet and laptop.
   The source keeps writing plain emoji (« 🎟 3 », « ▶ Jouer »): A.iconize(node) swaps each known one for its icon as
   soon as it appears on the page (a MutationObserver started below). The original character stays in the page as
   hidden text, so screen readers, copy-paste and tests still see it. Emoji without an icon are left as they are.
   Text symbols (→ ✓ ✕ ▶ ⏸ ＋) become icons drawn in the current text colour. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art = ARA.art || {};
  const OL = '#2d2a32';
  const o = `stroke="${OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const p = (d, f) => `<path d="${d}" fill="${f || 'none'}" ${o}/>`;
  const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || 'none'}" ${o}/>`;
  const e = (x, y, rx, ry, f, tr) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f || 'none'}" ${o}${tr ? ` transform="${tr}"` : ''}/>`;
  const r = (x, y, w, h, rx, f, tr) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${f || 'none'}" ${o}${tr ? ` transform="${tr}"` : ''}/>`;
  const l = (d, col, w, extra) => `<path d="${d}" fill="none" stroke="${col || OL}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"${extra ? ' ' + extra : ''}/>`;
  const ol = (d, col, w) => l(d, OL, (w || 4) + 4.5) + l(d, col, w || 4);           // a coloured line with a dark outline
  const d = (x, y, rr, f) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${f || OL}"/>`;
  const hi = (dd) => l(dd, '#fff', 2.6, 'opacity=".8"');                             // highlight
  const g = (dd, w) => l(dd, 'currentColor', w || 5.5);                              // glyph in the text colour
  const txt = (s, y, size, fill) => `<text x="24" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill || OL}" font-family="Andika, sans-serif">${s}</text>`;
  const petals = (n, f, ry) => Array.from({ length: n }, (_, i) => e(24, 9, 4.6, ry || 7, f, `rotate(${i * 360 / n} 24 20)`)).join('');
  const STAR = 'M24,4 L29.8,16.8 L43.6,18.3 L33.3,27.6 L36.2,41.2 L24,34.2 L11.8,41.2 L14.7,27.6 L4.4,18.3 L18.2,16.8 Z';
  const stem = ol('M24,30 V44', '#2f9e44', 3) + p('M24,41 Q32,34 37,38 Q31,45 24,41 Z', '#8ce99a');
  const wheel = (x, y, rr) => c(x, y, rr || 5.5, '#495057') + d(x, y, 1.8, '#dee2e6');
  const medal = (col, n) => p('M14,4 H22 L26,18 H18 Z', '#e5383b') + p('M34,4 H26 L22,18 H30 Z', '#4c8df6') + c(24, 30, 13, col) + txt(n, 35, 15);
  const pencil = (col) => p('M8,40 L10,30 L32,8 L40,16 L18,38 Z', col) + p('M8,40 L10,30 L18,38 Z', '#f1c27d') + p('M32,8 L36,4 Q38,3 40,5 L43,8 Q45,10 44,12 L40,16 Z', '#ff7eb9') + d(9.6, 38.4, 1.8);
  const face = (hair) => hair + c(24, 26, 15, '#f1c27d') + d(18, 25, 2.2) + d(30, 25, 2.2) + l('M18,32 Q24,37 30,32', OL, 2.6) + `<ellipse cx="14" cy="30" rx="3" ry="2" fill="#ff5d8f" opacity=".4"/><ellipse cx="34" cy="30" rx="3" ry="2" fill="#ff5d8f" opacity=".4"/>`;
  const CROSS = 'M12,12 L36,36 M36,12 L12,36';

  const I = A.icons = {
    star: p(STAR, '#ffd21a') + hi('M15,21 Q17,19 21,19'),
    starEmpty: p(STAR, '#fff8dc'),
    starGlow: p(STAR, '#ffd21a') + hi('M15,21 Q17,19 21,19') + l('M41,3 v7 M37.5,6.5 h7 M6,33 v6 M3,36 h6', '#ff9f1c', 2.6),
    coin: c(24, 24, 19, '#ffc93c') + `<circle cx="24" cy="24" r="13" fill="#ffe08a" stroke="#d99a00" stroke-width="2.4"/><path d="M24,15 L26.6,21 L33,21.6 L28.2,25.9 L29.6,32.2 L24,28.9 L18.4,32.2 L19.8,25.9 L15,21.6 L21.4,21 Z" fill="#ff9f1c"/>` + hi('M9,19 Q12,11 19,8'),
    home: r(30, 7, 6, 10, 1, '#a0622d') + r(10, 22, 28, 20, 2, '#fff7e0') + p('M4,24 L24,6 L44,24 Z', '#e5383b') + r(20, 29, 8, 13, 1.5, '#a0622d') + `<rect x="13" y="27" width="5" height="6" fill="#9bd4ff" stroke="${OL}" stroke-width="1.8"/><rect x="30" y="27" width="5" height="6" fill="#9bd4ff" stroke="${OL}" stroke-width="1.8"/>` + d(26, 36, 1.1, '#ffd21a'),
    book: p('M3,12 L24,15 L45,12 V41 L24,44 L3,41 Z', '#4c8df6') + p('M24,13 Q14,7 6,10 V36 Q14,33 24,39 Z', '#fff7e0') + p('M24,13 Q34,7 42,10 V36 Q34,33 24,39 Z', '#fff7e0') + l('M10,17 Q15,15 20,18 M10,23 Q15,21 20,24 M10,29 Q15,27 20,30 M28,18 Q33,15 38,17 M28,24 Q33,21 38,23 M28,30 Q33,27 38,29', '#b9a88f', 2),
    books: r(7, 31, 34, 10, 2, '#e5383b') + r(11, 21, 30, 10, 2, '#4c8df6') + r(6, 11, 31, 10, 2, '#51cf66') + l('M12,36 H22 M16,26 H26 M11,16 H21', '#fff', 2.4, 'opacity=".85"'),
    ticket: p('M5,13 H43 V20 A4,4 0 0 0 43,28 V35 H5 V28 A4,4 0 0 0 5,20 Z', '#8b3dd9') + l('M16,16 V32', '#fff', 2.2, 'stroke-dasharray="2.5 3.5" opacity=".8"') + `<path d="M30,16.5 L32.2,21.4 L37.5,22 L33.6,25.6 L34.7,30.8 L30,28.1 L25.3,30.8 L26.4,25.6 L22.5,22 L27.8,21.4 Z" fill="#ffd21a"/>`,
    speaker: p('M5,19 H14 L26,9 V39 L14,29 H5 Z', '#4c8df6') + l('M32,18 Q36,24 32,30') + l('M37,12 Q45,24 37,36'),
    palette: p('M24,6 C10,6 4,16 5,25 C6,36 16,42 26,42 C31,42 31,38 29,35 C27,31 30,28 35,29 C41,30 44,25 43,20 C41,11 33,6 24,6 Z', '#e9c46a') + [[15, 18, '#e5383b'], [24, 13, '#ffd21a'], [33, 18, '#2f9e44'], [12, 28, '#4c8df6'], [19, 35, '#8b3dd9']].map(x => `<circle cx="${x[0]}" cy="${x[1]}" r="3.6" fill="${x[2]}" stroke="${OL}" stroke-width="1.6"/>`).join(''),
    masks: p('M23,11 H44 V24 Q44,37 33.5,39 Q23,37 23,24 Z', '#74c0fc') + l('M29,20 h4 M36,20 h4 M30,31 Q33.5,27 37,31', OL, 2.4) + p('M4,7 H26 V23 Q26,38 15,40 Q4,38 4,23 Z', '#ffd21a') + l('M9,17 h4 M17,17 h4', OL, 2.6) + p('M9,26 Q15,35 21,26 Z', '#fff'),
    lock: l('M15,22 V15 Q15,6 24,6 Q33,6 33,15 V22', OL, 8) + l('M15,22 V15 Q15,6 24,6 Q33,6 33,15 V22', '#ced4da', 3.5) + r(9, 21, 30, 22, 5, '#ffd21a') + d(24, 30, 3.2) + l('M24,31 V37', OL, 3.2),
    trophy: l('M12,11 Q3,11 5,19 Q7,26 14,25 M36,11 Q45,11 43,19 Q41,26 34,25') + p('M12,6 H36 V18 Q36,30 24,30 Q12,30 12,18 Z', '#ffd21a') + r(21, 30, 6, 7, 0, '#ffc93c') + r(14, 36, 20, 7, 2, '#a0622d') + hi('M17,11 V19'),
    gold: medal('#ffd21a', '1'), silver: medal('#dee2e6', '2'), bronze: medal('#e0a458', '3'),
    daisy: stem + petals(8, '#fff') + c(24, 20, 6, '#ffd21a'),
    tulip: stem + p('M13,9 L19,16 L24,7 L29,16 L35,9 V21 Q35,31 24,31 Q13,31 13,21 Z', '#ff7eb9'),
    sunflower: stem + petals(10, '#ffd21a', 6.5) + c(24, 20, 7.5, '#7a4a1e'),
    sprout: p('M9,43 Q24,33 39,43 Z', '#a0622d') + ol('M24,37 V24', '#2f9e44', 3) + p('M24,28 Q10,28 8,14 Q22,13 24,28 Z', '#8ce99a') + p('M24,24 Q38,24 40,10 Q26,9 24,24 Z', '#51cf66'),
    leaf: p('M7,41 Q5,14 41,7 Q43,37 7,41 Z', '#51cf66') + l('M10,38 Q24,26 36,12 M18,31 V22 M26,23 V15 M19,30 H28 M26,22 H34', '#2b8a3e', 2.2),
    tree: r(20, 28, 8, 16, 2, '#a0622d') + c(13, 23, 8, '#2f9e44') + c(35, 23, 8, '#2f9e44') + c(24, 17, 13, '#37b24d') + hi('M17,13 Q19,9 24,8'),
    bulb: p('M24,4 C14,4 9,12 9,19 C9,25 13,28 15,33 H33 C35,28 39,25 39,19 C39,12 34,4 24,4 Z', '#ffd21a') + r(17, 33, 14, 8, 2, '#ced4da') + l('M20,44 h8') + l('M20,25 L24,18 L28,25', '#ff9f1c', 2.6) + hi('M15,15 Q16,10 21,9'),
    chair: r(13, 5, 6, 26, 2, '#a0622d') + r(13, 23, 23, 7, 2, '#c98a4b') + r(14, 30, 4.5, 14, 1.5, '#8a5524') + r(31, 30, 4.5, 14, 1.5, '#8a5524'),
    sofa: r(8, 11, 32, 18, 6, '#ff7eb9') + r(11, 24, 26, 11, 3, '#ffa8cf') + r(3, 20, 10, 17, 4.5, '#f06595') + r(35, 20, 10, 17, 4.5, '#f06595') + l('M10,38 v4 M38,38 v4', OL, 3.5),
    bed: r(3, 9, 7, 30, 2, '#a0622d') + r(9, 25, 35, 10, 3, '#74c0fc') + r(12, 17, 13, 9, 4, '#fff') + l('M43,35 V41 M6.5,39 V41', OL, 3.5) + l('M27,28 H41', '#fff', 2.4, 'opacity=".7"'),
    door: r(10, 4, 28, 41, 2, '#a0622d') + `<rect x="15" y="9" width="18" height="12" rx="1.5" fill="#c98a4b" stroke="${OL}" stroke-width="1.8"/><rect x="15" y="25" width="18" height="15" rx="1.5" fill="#c98a4b" stroke="${OL}" stroke-width="1.8"/>` + c(33, 24, 2.2, '#ffd21a'),
    window: r(6, 6, 36, 34, 3, '#9bd4ff') + l('M24,6 V40 M6,23 H42') + r(3, 39, 42, 5, 2, '#fff7e0') + hi('M11,17 L17,11 M28,34 L36,26'),
    frame: r(5, 7, 38, 34, 2, '#e9c46a') + `<rect x="10" y="12" width="28" height="24" fill="#9bd4ff" stroke="${OL}" stroke-width="2"/><path d="M10,36 L20,22 L27,30 L32,25 L38,36 Z" fill="#51cf66" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>` + d(31, 18, 3, '#ffd21a'),
    lantern: l('M24,2 V8') + e(24, 24, 13, 14, '#e5383b') + r(16, 7, 16, 5, 1.5, '#495057') + r(16, 36, 16, 5, 1.5, '#495057') + l('M18,13 Q14,24 18,35 M30,13 Q34,24 30,35', '#ff8787', 2) + l('M24,41 V46', '#ffd21a', 3),
    mirror: p('M20,33 H28 L31,44 H17 Z', '#e9c46a') + e(24, 19, 14, 16, '#e9c46a') + e(24, 19, 9.5, 11.5, '#cfeeff') + hi('M20,14 L26,10 M21,21 L24,19'),
    flagCheck: l('M9,5 V44', OL, 4) + p('M9,7 H41 V29 H9 Z', '#fff') + `<path d="M9,7h8v7.3h-8z M25,7h8v7.3h-8z M17,14.3h8v7.3h-8z M33,14.3h8v7.3h-8z M9,21.6h8v7.4h-8z M25,21.6h8v7.4h-8z" fill="${OL}"/>`,
    flagRed: l('M10,5 V44', OL, 4) + p('M10,6 L41,15 L10,25 Z', '#e5383b'),
    turtle: e(13, 36, 5, 4.5, '#8ce99a') + e(31, 36, 5, 4.5, '#8ce99a') + c(39, 26, 6, '#8ce99a') + d(41, 24.5, 1.4) + p('M5,33 Q7,12 21,12 Q36,12 37,33 Z', '#2f9e44') + l('M13,23 L21,17 L29,23 M13,23 L15,32 M29,23 L27,32', '#1e6b30', 2.2),
    duck: e(21, 30, 16, 11, '#fff') + c(33, 16, 8.5, '#fff') + p('M40,14 L47,17 L40,20 Z', '#ff9f1c') + d(35, 14, 1.5) + l('M12,30 Q20,23 28,31', '#adb5bd', 2.6),
    cow: e(7, 20, 5, 3.5, '#fff') + e(41, 20, 5, 3.5, '#fff') + l('M15,11 Q12,6 16,4 M33,11 Q36,6 32,4', OL, 3) + e(24, 25, 15, 16, '#fff') + `<path d="M11,19 Q15,10 24,12 Q21,22 12,25 Z" fill="${OL}"/>` + e(24, 35, 10.5, 7, '#ffb3c7') + d(20, 35, 1.6) + d(28, 35, 1.6) + d(18, 24, 2.1) + d(30, 24, 2.1),
    paw: e(24, 32, 10.5, 8.5, '#a0622d') + c(10, 21, 4.6, '#a0622d') + c(19, 13, 4.6, '#a0622d') + c(29, 13, 4.6, '#a0622d') + c(38, 21, 4.6, '#a0622d'),
    brain: p('M24,9 C20,4 11,6 11,13 C5,14 4,23 9,26 C6,32 12,39 18,37 C20,42 24,41 24,38 Z', '#ff9ec4') + p('M24,9 C28,4 37,6 37,13 C43,14 44,23 39,26 C42,32 36,39 30,37 C28,42 24,41 24,38 Z', '#ff7eb9') + l('M16,16 Q19,19 16,23 M13,29 Q17,27 19,31 M32,16 Q29,19 32,23 M35,29 Q31,27 29,31', '#c2255c', 2.2),
    basket: l('M12,22 Q24,1 36,22', OL, 3.4) + p('M5,20 H43 L38,42 H10 Z', '#e0a458') + l('M8,27 H40 M9.5,34 H38.5 M17,21 L18,41 M24,21 V41 M31,21 L30,41', '#a0622d', 2.2),
    speech: p('M7,7 H41 Q45,7 45,11 V28 Q45,32 41,32 H23 L12,42 V32 H7 Q3,32 3,28 V11 Q3,7 7,7 Z', '#fff') + d(15, 19.5, 2.7, '#8b3dd9') + d(24, 19.5, 2.7, '#8b3dd9') + d(33, 19.5, 2.7, '#8b3dd9'),
    party: p('M5,43 L16,13 L35,32 Z', '#ffd21a') + l('M12,26 L22,36 M9,34 L14,39', '#ff7eb9', 3) + d(30, 9, 2.6, '#e5383b') + d(41, 22, 2.6, '#4c8df6') + d(23, 5, 2.2, '#2f9e44') + l('M36,7 q5,2 2,7 M42,33 q-5,-1 -3,-6 M27,17 q4,-3 7,1', '#8b3dd9', 2.6),
    gear: Array.from({ length: 8 }, (_, i) => r(20.5, 3, 7, 10, 2, '#adb5bd', `rotate(${i * 45} 24 24)`)).join('') + c(24, 24, 13, '#ced4da') + c(24, 24, 5, '#fff'),
    tshirt: p('M16,6 Q24,13 32,6 L44,14 L38,23 L34,20 V42 H14 V20 L10,23 L4,14 Z', '#4c8df6') + hi('M18,25 V35'),
    coat: p('M17,5 L24,12 L31,5 L43,13 L39,27 L35,25 V44 H13 V25 L9,27 L5,13 Z', '#e5383b') + l('M24,12 V44', OL, 2.4) + d(28, 22, 1.7) + d(28, 31, 1.7),
    rainbow: l('M8,37 A16,16 0 0 1 40,37', OL, 19, 'stroke-linecap="butt"') + l('M5,37 A19,19 0 0 1 43,37', '#e5383b', 5, 'stroke-linecap="butt"') + l('M10,37 A14,14 0 0 1 38,37', '#ffd21a', 5, 'stroke-linecap="butt"') + l('M15,37 A9,9 0 0 1 33,37', '#4c8df6', 5, 'stroke-linecap="butt"'),
    rocket: p('M19,33 Q24,48 29,33 Z', '#ff9f1c') + p('M15,25 L6,37 L15,34 Z', '#e5383b') + p('M33,25 L42,37 L33,34 Z', '#e5383b') + p('M24,3 Q36,14 33,33 H15 Q12,14 24,3 Z', '#fff') + c(24, 17, 4.6, '#74c0fc') + l('M17,28 H31', '#e5383b', 2.6),
    car: p('M4,30 Q4,24 10,23 L15,14 Q16,12 19,12 H31 Q34,12 35,14 L39,23 Q44,24 44,30 V35 H4 Z', '#e5383b') + `<path d="M17,16 H23 V23 H14 Z M26,16 H31 L35,23 H26 Z" fill="#cfeeff" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>` + wheel(13, 36) + wheel(35, 36),
    racecar: l('M4,21 H13 M8.5,21 V27', OL, 3.4) + p('M3,33 L8,26 H20 L24,20 H33 L37,26 H43 Q46,26 46,29 V34 H3 Z', '#4c8df6') + d(29, 27.5, 3.4, '#fff') + wheel(13, 35) + wheel(36, 35),
    truck: r(3, 11, 26, 23, 2, '#fff7e0') + p('M29,18 H38 L44,26 V34 H29 Z', '#4c8df6') + `<path d="M32,21 H37 L40,26 H32 Z" fill="#cfeeff" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>` + wheel(12, 36, 5) + wheel(36, 36, 5),
    sailboat: l('M23,4 V32', OL, 3.4) + p('M26,6 L42,28 H26 Z', '#fff') + p('M20,10 L7,28 H20 Z', '#ffd21a') + p('M4,32 H44 L37,43 H11 Z', '#a0622d'),
    tumble: l('M24,18 V30 M24,21 L11,12 M24,21 L37,12 M24,30 L13,42 M24,30 L35,42', OL, 4.6) + c(24, 10, 6.6, '#ffd21a'),
    smile: c(24, 24, 19, '#ffd21a') + d(17, 20, 2.6) + d(31, 20, 2.6) + l('M15,29 Q24,38 33,29', OL, 3.2),
    clap: l('M24,4 V10 M11,8 L15,13 M37,8 L33,13', '#ff9f1c', 3) + e(18, 29, 8.5, 13, '#f1c27d', 'rotate(-22 18 29)') + e(30, 29, 8.5, 13, '#e0ac69', 'rotate(22 30 29)'),
    tile123: r(4, 9, 40, 30, 6, '#4c8df6') + txt('123', 30, 17, '#fff'),
    tileAbc: r(4, 9, 40, 30, 6, '#8b3dd9') + txt('abc', 30, 17, '#fff'),
    question: l('M15,16 Q15,6 24,6 Q33,6 33,15 Q33,21 24,24 V30', OL, 10.5) + l('M15,16 Q15,6 24,6 Q33,6 33,15 Q33,21 24,24 V30', '#e5383b', 5.5) + c(24, 40, 3.8, '#e5383b'),
    pin: p('M24,45 Q9,27 9,18 A15,15 0 0 1 39,18 Q39,27 24,45 Z', '#e5383b') + c(24, 18, 5.2, '#fff'),
    clock: c(24, 24, 19, '#fff') + l('M24,7 v3 M24,38 v3 M7,24 h3 M38,24 h3', '#adb5bd', 2.2) + l('M24,12 V24 L32,28', OL, 3.2) + d(24, 24, 2.2, '#e5383b'),
    link: `<g transform="rotate(-35 24 24)"><rect x="3" y="17" width="23" height="14" rx="7" fill="none" stroke="${OL}" stroke-width="8"/><rect x="3" y="17" width="23" height="14" rx="7" fill="none" stroke="#adb5bd" stroke-width="3.4"/><rect x="22" y="17" width="23" height="14" rx="7" fill="none" stroke="${OL}" stroke-width="8"/><rect x="22" y="17" width="23" height="14" rx="7" fill="none" stroke="#74c0fc" stroke-width="3.4"/></g>`,
    pan: ol('M32,31 L44,41', '#a0622d', 3.4) + c(20, 23, 15.5, '#495057') + `<path d="M12,21 Q12,13 20,14 Q29,12 29,22 Q30,31 21,31 Q11,31 12,21 Z" fill="#fff" stroke="${OL}" stroke-width="1.8"/>` + d(21, 22, 4.6, '#ffc93c'),
    carrot: p('M26,15 Q28,4 36,5 Q34,12 28,16 Z', '#2f9e44') + p('M30,18 Q38,10 44,14 Q40,20 31,21 Z', '#51cf66') + p('M17,15 Q27,13 31,21 Q26,36 8,44 Q9,27 17,15 Z', '#ff9f1c') + l('M18,24 l5,3 M15,31 l5,3', '#d9480f', 2.2),
    apple: l('M24,14 Q24,8 28,5', OL, 3.2) + p('M27,9 Q33,3 38,8 Q33,13 27,9 Z', '#2f9e44') + p('M24,14 C17,8 6,12 6,24 C6,35 14,43 24,40 C34,43 42,35 42,24 C42,12 31,8 24,14 Z', '#e5383b') + hi('M12,21 Q13,16 18,15'),
    cup: l('M16,3 q3,3 0,7 M25,3 q3,3 0,7', '#adb5bd', 2.6) + l('M34,20 Q43,20 43,26 Q43,32 34,32') + p('M8,14 H34 V32 Q34,41 26,41 H16 Q8,41 8,32 Z', '#fff') + e(21, 15, 12.5, 3.4, '#7a4a1e'),
    tea: l('M18,3 q3,3 0,7 M28,3 q3,3 0,7', '#adb5bd', 2.6) + p('M5,19 H43 Q43,39 24,39 Q5,39 5,19 Z', '#8ce99a') + e(24, 19, 18.5, 4.2, '#c0eb75') + l('M17,43 h14', OL, 3.4),
    croissant: p('M4,30 Q7,13 24,11 Q41,13 44,30 Q39,37 34,28 Q30,22 24,22 Q18,22 14,28 Q9,37 4,30 Z', '#e9a24a') + l('M16,14 L19,23 M24,12 V22 M32,14 L29,23', '#b9722a', 2.4),
    moon: p('M31,4 A20,20 0 1 0 44,31 A16,16 0 0 1 31,4 Z', '#ffd21a') + d(38, 9, 1.6, '#ffd21a') + l('M40,14 v5 M37.5,16.5 h5', '#ff9f1c', 2.2),
    sunCloud: l('M17,2 v3 M5,7 l2,2 M2,18 h3 M29,6 l-2,2', '#ff9f1c', 2.8) + c(17, 16, 9, '#ffd21a') + p('M14,36 Q7,36 8,29 Q9,23 16,24 Q19,17 27,19 Q34,17 36,24 Q43,24 43,31 Q43,36 37,36 Z', '#fff') + l('M17,40 l-2,4 M25,40 l-2,4 M33,40 l-2,4', '#4c8df6', 2.8),
    map: p('M4,11 L17,6 L31,11 L44,6 V37 L31,42 L17,37 L4,42 Z', '#fff7e0') + l('M17,6 V37 M31,11 V42', '#d0bf9e', 2.2) + l('M9,31 Q14,22 22,27 T35,19', '#e5383b', 2.8, 'stroke-dasharray="1 5"') + p('M36,22 Q30,15 30,11.5 A6,6 0 0 1 42,11.5 Q42,15 36,22 Z', '#e5383b'),
    loop: ol('M9,23 V19 Q9,12 16,12 H35 M30,6 L36,12 L30,18', '#51cf66', 4) + ol('M39,25 V29 Q39,36 32,36 H13 M18,30 L12,36 L18,42', '#51cf66', 4),
    trash: r(10, 14, 28, 30, 3, '#ced4da') + r(6, 9, 36, 6, 2, '#adb5bd') + r(19, 4, 10, 5, 1.5, '#adb5bd') + l('M18,20 V38 M24,20 V38 M30,20 V38', '#868e96', 2.6),
    pencil: pencil('#ffd21a'), pen: pencil('#4c8df6'),
    die: r(6, 6, 36, 36, 8, '#fff') + d(16, 16, 3.2) + d(32, 16, 3.2) + d(24, 24, 3.2) + d(16, 32, 3.2) + d(32, 32, 3.2),
    mic: l('M10,22 Q10,35 24,35 Q38,35 38,22') + l('M24,35 V43 M16,44 H32') + r(17, 3, 14, 26, 7, '#adb5bd') + l('M21,11 h6 M21,16 h6 M21,21 h6', '#495057', 2),
    castle: l('M24,23 V7', OL, 3) + p('M24,7 L33,10.5 L24,14 Z', '#e5383b') + p('M5,43 V13 H10 V18 H14 V13 H19 V23 H29 V13 H34 V18 H38 V13 H43 V43 Z', '#ced4da') + p('M19,43 V34 Q24,27 29,34 V43 Z', '#a0622d'),
    beach: c(39, 9, 5, '#ffd21a') + p('M2,43 Q24,31 46,43 Z', '#f4d58d') + l('M25,39 L20,13', OL, 3.2) + p('M4,21 Q8,6 21,5 Q35,7 38,21 Q21,13 4,21 Z', '#e5383b') + l('M21,6 Q15,11 14,17 M21,6 Q27,11 29,16', '#fff', 2.4, 'opacity=".8"'),
    bags: l('M12,16 Q12,6 17,6 Q22,6 22,16') + p('M7,15 H27 L29,43 H5 Z', '#ff7eb9') + l('M29,23 Q29,15 33.5,15 Q38,15 38,23') + p('M24,22 H43 L44,43 H23 Z', '#74c0fc'),
    ball: c(24, 24, 19, '#fff') + `<path d="M24,15 L32,21 L29,30 H19 L16,21 Z" fill="${OL}"/>` + l('M24,15 V6 M32,21 L41,17 M29,30 L35,39 M19,30 L13,39 M16,21 L7,17', OL, 2.6),
    moneyBag: p('M16,5 H32 L29,13 H19 Z', '#e9c46a') + p('M17,13 Q5,24 7,34 Q9,44 24,44 Q39,44 41,34 Q43,24 31,13 Z', '#e9c46a') + l('M18,13 H30', '#a0622d', 3.4) + c(24, 29, 7, '#ffc93c') + hi('M12,27 Q13,22 17,19'),
    bandage: r(3, 16, 42, 16, 8, '#f1c27d', 'rotate(-35 24 24)') + `<rect x="17" y="17" width="14" height="14" rx="2" transform="rotate(-35 24 24)" fill="#fff3d6" stroke="${OL}" stroke-width="2"/>` + d(22, 22, 1.2, '#b08968') + d(26, 26, 1.2, '#b08968') + d(26, 21, 1.2, '#b08968') + d(22, 27, 1.2, '#b08968'),
    scales: l('M24,6 V41 M12,43 H36 M9,12 H39', OL, 3.4) + l('M10,12 L4,26 M10,12 L16,26 M38,12 L32,26 M38,12 L44,26', OL, 2) + p('M2,26 H18 Q10,37 2,26 Z', '#ffd21a') + p('M30,26 H46 Q38,37 30,26 Z', '#ffd21a'),
    sign: r(22, 24, 4.5, 21, 1, '#a0622d') + r(5, 5, 38, 21, 3, '#fff7e0') + l('M12,12 H36 M12,19 H28', '#adb5bd', 2.8),
    fountain: l('M24,18 Q24,5 14,9 Q10,11 11,18 M24,18 Q24,5 34,9 Q38,11 37,18', '#4c8df6', 3.2) + r(21, 17, 6, 15, 1, '#adb5bd') + p('M4,31 H44 L40,43 H8 Z', '#ced4da') + e(24, 31, 18, 4, '#74c0fc'),
    slide: l('M9,43 V7 M18,43 V7 M9,15 H18 M9,24 H18 M9,33 H18', OL, 3.2) + p('M18,7 Q40,11 45,43 H36 Q34,22 18,18 Z', '#ff9f1c'),
    laptop: r(8, 8, 32, 23, 2.5, '#495057') + `<rect x="11.5" y="11.5" width="25" height="16" rx="1" fill="#9bd4ff"/>` + p('M3,35 H45 L42,41 H6 Z', '#ced4da'),
    clipboard: r(8, 7, 32, 38, 3, '#e0a458') + `<rect x="12" y="12" width="24" height="29" rx="1" fill="#fff" stroke="${OL}" stroke-width="1.8"/>` + r(17, 3, 14, 8, 2, '#adb5bd') + l('M16,21 H32 M16,27 H32 M16,33 H26', '#adb5bd', 2.6),
    envelope: r(4, 10, 40, 28, 3, '#fff') + l('M5,12 L24,27 L43,12') + d(24, 30, 3, '#e5383b'),
    seat: l('M16,37 V45 M36,37 V45', OL, 3.4) + p('M14,4 Q22,2 24,8 L26,27 H38 Q43,27 43,32 V37 H12 Q8,37 9,31 Z', '#4c8df6'),
    scroll: p('M12,7 H38 V39 H12 Z', '#fff3d6') + r(6, 3, 36, 7, 3.5, '#e9c46a') + r(6, 37, 36, 7, 3.5, '#e9c46a') + l('M17,17 H33 M17,23 H33 M17,29 H27', '#b08968', 2.6),
    printer: r(13, 3, 22, 13, 1, '#fff') + r(4, 14, 40, 19, 4, '#adb5bd') + r(12, 26, 24, 17, 1, '#fff') + l('M16,32 H32 M16,37 H28', '#adb5bd', 2.2) + d(38, 20, 2.2, '#51cf66'),
    box: p('M5,16 L24,8 L43,16 V36 L24,44 L5,36 Z', '#e0a458') + l('M5,16 L24,24 L43,16 M24,24 V44') + l('M14,12 L33,20', '#fff3d6', 4),
    heart: p('M24,42 C8,30 4,20 9,13 C13,6 21,7 24,14 C27,7 35,6 39,13 C44,20 40,30 24,42 Z', '#e5383b') + hi('M12,17 Q13,13 17,12'),
    heartEmpty: p('M24,42 C8,30 4,20 9,13 C13,6 21,7 24,14 C27,7 35,6 39,13 C44,20 40,30 24,42 Z', '#fff'),
    redCross: l(CROSS, OL, 11) + l(CROSS, '#e5383b', 6),
    // text symbols, drawn in the current text colour
    arrowR: g('M7,24 H39 M27,11 L40,24 L27,37'), arrowL: g('M41,24 H9 M21,11 L8,24 L21,37'), arrowUp: g('M24,41 V9 M11,21 L24,8 L37,21'),
    arrowLR: g('M8,24 H40 M16,15 L7,24 L16,33 M32,15 L41,24 L32,33', 5),
    check: g('M8,25 L19,37 L40,11', 6.5), cross: g(CROSS, 6.5), plus: g('M24,8 V40 M8,24 H40', 6.5),
    pause: `<rect x="10" y="8" width="10" height="32" rx="3.5" fill="currentColor"/><rect x="28" y="8" width="10" height="32" rx="3.5" fill="currentColor"/>`,
    play: `<path d="M14,8 L40,24 L14,40 Z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>`,
    reload: g('M39,24 A15,15 0 1 1 33,12 M34,3 V13 H24', 5), boxEmpty: `<rect x="8" y="8" width="32" height="32" rx="6" fill="none" stroke="currentColor" stroke-width="4"/>`,
    // tutor side
    gradCap: p('M12,23 V34 Q24,42 36,34 V23 L24,30 Z', '#495057') + p('M2,18 L24,7 L46,18 L24,29 Z', '#343a40') + l('M41,20 V32', '#ffd21a', 3) + d(41, 35, 2.8, '#ffd21a'),
    flagUK: `<rect x="4" y="10" width="40" height="28" rx="3" fill="#1c4fa1"/>` + l('M5,11 L43,37 M43,11 L5,37', '#fff', 4, 'stroke-linecap="butt"') + l('M4,24 H44 M24,10 V38', '#fff', 9, 'stroke-linecap="butt"') + l('M4,24 H44 M24,10 V38', '#e5383b', 4.5, 'stroke-linecap="butt"') + r(4, 10, 40, 28, 3),
    chart: l('M4,43 H44', OL, 3.4) + r(8, 25, 8, 18, 1.5, '#4c8df6') + r(20, 11, 8, 32, 1.5, '#51cf66') + r(32, 18, 8, 25, 1.5, '#ff7eb9'),
    puzzle: p('M7,14 H18 Q15,5 22,5 Q29,5 26,14 H38 V24 Q47,21 47,28 Q47,35 38,32 V43 H7 Z', '#51cf66'),
    target: c(24, 24, 19, '#fff') + c(24, 24, 13, '#e5383b') + c(24, 24, 7, '#fff') + d(24, 24, 3, '#e5383b'),
    warning: p('M24,4 L46,42 H2 Z', '#ffd21a') + l('M24,17 V29', OL, 4.4) + d(24, 35.5, 2.5),
    school: r(6, 21, 36, 22, 2, '#fff7e0') + p('M3,22 L24,8 L45,22 Z', '#e5383b') + r(20, 31, 8, 12, 1, '#a0622d') + c(24, 17, 3.2, '#fff') + `<rect x="10" y="27" width="6" height="6" fill="#9bd4ff" stroke="${OL}" stroke-width="1.8"/><rect x="32" y="27" width="6" height="6" fill="#9bd4ff" stroke="${OL}" stroke-width="1.8"/>`,
    weights: l('M11,24 H37', OL, 5) + r(3, 16, 7, 16, 2.5, '#495057') + r(38, 16, 7, 16, 2.5, '#495057') + r(10, 11, 7, 26, 2.5, '#868e96') + r(31, 11, 7, 26, 2.5, '#868e96'),
    handshake: p('M3,17 H13 L22,14 L31,20 L24,27 L16,23 L10,31 H3 Z', '#f1c27d') + p('M45,17 H36 L28,15 L19,23 Q22,28 27,24 L35,31 H45 Z', '#e0ac69') + l('M14,32 L20,38 M20,30 L26,36 M27,28 L32,33', OL, 3.4),
    faceGirl: face(c(9, 14, 6.5, '#5c3a21') + c(39, 14, 6.5, '#5c3a21') + p('M8,27 Q6,8 24,8 Q42,8 40,27 Z', '#5c3a21')),
    faceChild: face(p('M8,26 Q6,7 24,7 Q42,7 40,26 Z', '#2d2a32')),
    faceWoman: face(p('M7,40 Q3,7 24,7 Q45,7 41,40 Z', '#a0622d'))
  };

  // emoji / symbol → icon name
  const MAP = A.emojiIcons = {
    '⭐': 'star', '★': 'star', '☆': 'starEmpty', '🌟': 'starGlow', '🪙': 'coin', '🏠': 'home', '🏡': 'home', '📖': 'book', '📚': 'books', '🎟': 'ticket',
    '🔊': 'speaker', '🎨': 'palette', '🎭': 'masks', '🔒': 'lock', '🏆': 'trophy', '🥇': 'gold', '🥈': 'silver', '🥉': 'bronze',
    '🌼': 'daisy', '🌷': 'tulip', '🌻': 'sunflower', '🌱': 'sprout', '🌿': 'leaf', '🌳': 'tree', '💡': 'bulb',
    '🪑': 'chair', '🛋': 'sofa', '🛏': 'bed', '🚪': 'door', '🪟': 'window', '🖼': 'frame', '🏮': 'lantern', '🪞': 'mirror',
    '🏁': 'flagCheck', '🚩': 'flagRed', '🐢': 'turtle', '🦆': 'duck', '🐄': 'cow', '🐾': 'paw', '🧠': 'brain', '🧺': 'basket', '💬': 'speech',
    '🎉': 'party', '⚙': 'gear', '👕': 'tshirt', '🧥': 'coat', '🌈': 'rainbow', '🚀': 'rocket', '🚗': 'car', '🏎': 'racecar', '🚚': 'truck', '⛵': 'sailboat',
    '🤸': 'tumble', '🙂': 'smile', '👏': 'clap', '🔢': 'tile123', '🔤': 'tileAbc', '❓': 'question', '📍': 'pin', '🕐': 'clock', '🔗': 'link',
    '🍳': 'pan', '🥕': 'carrot', '🍎': 'apple', '☕': 'cup', '🍵': 'tea', '🥐': 'croissant', '🌙': 'moon', '🌦': 'sunCloud',
    '🗺': 'map', '🔁': 'loop', '🗑': 'trash', '✏': 'pencil', '✎': 'pencil', '✍': 'pencil', '🖋': 'pen', '🎲': 'die', '🎙': 'mic',
    '🏰': 'castle', '🏖': 'beach', '🛍': 'bags', '⚽': 'ball', '💰': 'moneyBag', '🩹': 'bandage', '⚖': 'scales', '🪧': 'sign', '⛲': 'fountain', '🛝': 'slide',
    '💻': 'laptop', '📋': 'clipboard', '✉': 'envelope', '💺': 'seat', '📜': 'scroll', '🖨': 'printer', '📦': 'box', '♥': 'heart', '♡': 'heartEmpty', '❌': 'redCross',
    '→': 'arrowR', '➜': 'arrowR', '←': 'arrowL', '↑': 'arrowUp', '↔': 'arrowLR', '✓': 'check', '✔': 'check', '✕': 'cross', '✗': 'cross', '＋': 'plus',
    '⏸': 'pause', '▶': 'play', '↻': 'reload', '☐': 'boxEmpty',
    '🎓': 'gradCap', '🇬🇧': 'flagUK', '📊': 'chart', '🧩': 'puzzle', '🎯': 'target', '⚠': 'warning', '🏫': 'school', '🏋': 'weights', '🤝': 'handshake',
    '👧': 'faceGirl', '🧒': 'faceChild', '👩': 'faceWoman'
  };
  const GLYPH = { arrowR: 1, arrowL: 1, arrowUp: 1, arrowLR: 1, check: 1, cross: 1, plus: 1, pause: 1, play: 1, reload: 1, boxEmpty: 1 };
  A.icon = (name) => I[name] ? `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">${I[name]}</svg>` : '';
  // « 🎟 » → <span class="ico">…icon…<span class="ico-t">🎟</span></span>   (the character stays as hidden text)
  A.iconHtml = (ch) => { const k = ch.replace(/️/g, '').replace(/‍.*$/, ''); const n = MAP[k]; return n ? `<span class="ico${GLYPH[n] ? ' ico-g' : ''}" data-ico="${n}">${A.icon(n)}<span class="ico-t">${ch}</span></span>` : null; };
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RX = new RegExp('(?:' + Object.keys(MAP).sort((a, b) => b.length - a.length).map(esc).join('|') + ')\\uFE0F?(?:\\u200D[^\\s\\u200D]{1,2}\\uFE0F?)*', 'gu');
  A.emojiRx = RX;

  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, TITLE: 1 };
  const m0len = (s) => { RX.lastIndex = 0; const m = RX.exec(s.trim()); RX.lastIndex = 0; return m && m.index === 0 ? m[0].length : 0; };   // length of a leading icon (a lone icon needs no wrapper)
  const fix = (node) => {
    const par = node.parentNode;
    if (!par || par.nodeType !== 1 || SKIP[par.nodeName] || par.namespaceURI !== 'http://www.w3.org/1999/xhtml' || par.isContentEditable) return;
    if (par.closest && par.closest('.ico, [data-no-ico]')) return;
    const s = node.nodeValue;
    RX.lastIndex = 0;
    if (!s || !RX.test(s)) return;
    RX.lastIndex = 0;
    const frag = document.createDocumentFragment(), tmp = document.createElement('span');
    let last = 0, m;
    while ((m = RX.exec(s))) {
      const h = A.iconHtml(m[0]); if (!h) continue;
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      tmp.innerHTML = h; frag.appendChild(tmp.firstChild);
      last = m.index + m[0].length;
    }
    if (!last) return;
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    // in a flex / grid box a bare text run is ONE item: keep « ▶ Jouer » together by wrapping the run
    let run = frag;
    if (s.trim().length > m0len(s) && /flex|grid/.test(getComputedStyle(par).display)) { run = document.createElement('span'); run.className = 'ico-run'; run.appendChild(frag); }
    par.replaceChild(run, node);
  };
  A.iconize = function (rootNode) {
    if (!rootNode) return;
    if (rootNode.nodeType === 3) return fix(rootNode);
    if (rootNode.nodeType !== 1 || rootNode.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
    const w = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT), list = [];
    let n; while ((n = w.nextNode())) list.push(n);
    list.forEach(fix);
  };
  const start = () => {
    if (!document.body || A._icoObs) return;
    A.iconize(document.body);
    A._icoObs = new MutationObserver((muts) => {
      for (const mu of muts) {
        if (mu.type === 'characterData') fix(mu.target);
        else mu.addedNodes.forEach(A.iconize);
      }
    });
    A._icoObs.observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})(typeof window !== 'undefined' ? window : globalThis);
