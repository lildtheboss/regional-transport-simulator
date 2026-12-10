/* ACTION PICTURES — a child doing one thing (sauter, danser, manger…), for the speaking lessons.
   viewBox 0 0 60 60, the same ink as every other picture. A.action(id) returns the <svg>; A.actions lists them
   with the « je » form the tutor models (« Je saute »). */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const SKIN = '#c98e5a', HAIR = '#3b2a20', SHIRT = '#1f5fd6', PANTS = '#3a3f58';
  const pl = (pts) => pts.map(p => p.join(',')).join(' ');
  const limb = (pts, col, w) => `<polyline points="${pl(pts)}" fill="none" stroke="${A.OL}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<polyline points="${pl(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* f: { head:[x,y], neck:[x,y], hip:[x,y], aL, aR (shoulder → elbow → hand), lL, lR (hip → knee → foot) } */
  function fig(f) {
    return limb(f.lL, PANTS, 5) + limb(f.lR, PANTS, 5) + limb([f.neck, f.hip], SHIRT, 10) + limb(f.aL, SKIN, 4) + limb(f.aR, SKIN, 4) +
      [f.aL, f.aR].map(a => `<circle cx="${a[a.length - 1][0]}" cy="${a[a.length - 1][1]}" r="2.6" fill="${SKIN}" stroke="${A.OL}" stroke-width="1.5"/>`).join('') +
      `<circle cx="${f.head[0]}" cy="${f.head[1]}" r="7" fill="${SKIN}" stroke="${A.OL}" stroke-width="2"/>` +
      `<path d="M${f.head[0] - 7},${f.head[1] - 1} Q${f.head[0]},${f.head[1] - 12} ${f.head[0] + 7},${f.head[1] - 1} Q${f.head[0]},${f.head[1] - 5} ${f.head[0] - 7},${f.head[1] - 1} Z" fill="${HAIR}"/>` +
      `<circle cx="${f.head[0] - 2.4}" cy="${f.head[1] + 0.5}" r="1" fill="${A.OL}"/><circle cx="${f.head[0] + 2.4}" cy="${f.head[1] + 0.5}" r="1" fill="${A.OL}"/>` +
      (f.mouth ? `<ellipse cx="${f.head[0]}" cy="${f.head[1] + 3.6}" rx="1.6" ry="1.9" fill="#7a1f2b"/>` : `<path d="M${f.head[0] - 2},${f.head[1] + 3} Q${f.head[0]},${f.head[1] + 5} ${f.head[0] + 2},${f.head[1] + 3}" stroke="${A.OL}" stroke-width="1.2" fill="none"/>`);
  }
  const STAND = { head: [30, 12], neck: [30, 20], hip: [30, 36], aL: [[29, 22], [24, 30], [22, 37]], aR: [[31, 22], [36, 30], [38, 37]], lL: [[29, 36], [27, 46], [26, 56]], lR: [[31, 36], [33, 46], [34, 56]] };
  const st = (o) => Object.assign({}, STAND, o);
  const note = (x, y) => `<path d="M${x},${y} L${x},${y - 9} L${x + 6},${y - 11} L${x + 6},${y - 3}" fill="none" stroke="${A.OL}" stroke-width="1.8"/><ellipse cx="${x - 1.6}" cy="${y}" rx="2.4" ry="1.8" fill="${A.OL}"/><ellipse cx="${x + 4.4}" cy="${y - 2}" rx="2.4" ry="1.8" fill="${A.OL}"/>`;
  const D = {
    sauter: { je: 'je saute', inf: 'sauter', draw: () => fig({ head: [30, 9], neck: [30, 17], hip: [30, 32], aL: [[29, 19], [23, 12], [20, 5]], aR: [[31, 19], [37, 12], [40, 5]], lL: [[29, 32], [23, 38], [25, 45]], lR: [[31, 32], [37, 38], [35, 45]] }) +
      `<path d="M18,53 Q30,49 42,53 M23,57 Q30,55 37,57" fill="none" stroke="#9aa0a6" stroke-width="2" stroke-linecap="round"/>` },
    danser: { je: 'je danse', inf: 'danser', draw: () => fig(st({ aL: [[29, 22], [22, 15], [18, 8]], aR: [[31, 22], [39, 25], [47, 22]], lR: [[31, 36], [39, 41], [45, 39]] })) + note(48, 13) },
    tourner: { je: 'je tourne', inf: 'tourner', draw: () => `<path d="M12,34 A18,7 0 1 0 48,34" fill="none" stroke="#ff8a00" stroke-width="2.5"/><path d="M48,34 l-5,-4 M48,34 l-6,2" stroke="#ff8a00" stroke-width="2.5" stroke-linecap="round"/>` +
      fig(st({ aL: [[29, 22], [21, 23], [13, 22]], aR: [[31, 22], [39, 23], [47, 22]] })) },
    taper: { je: 'je tape des mains', inf: 'taper des mains', draw: () => fig(st({ aL: [[29, 21], [24, 13], [29, 5]], aR: [[31, 21], [36, 13], [31, 5]] })) +
      `<path d="M22,3 L18,0 M38,3 L42,0 M21,8 L16,8 M39,8 L44,8" stroke="#ff8a00" stroke-width="2" stroke-linecap="round"/>` },
    marcher: { je: 'je marche', inf: 'marcher', draw: () => fig(st({ aL: [[29, 22], [26, 30], [27, 37]], aR: [[31, 22], [34, 30], [37, 35]], lL: [[29, 36], [25, 46], [21, 56]], lR: [[31, 36], [34, 46], [37, 56]] })) },
    courir: { je: 'je cours', inf: 'courir', draw: () => fig({ head: [34, 12], neck: [32, 20], hip: [28, 35], aL: [[31, 22], [24, 26], [20, 21]], aR: [[33, 22], [40, 28], [45, 24]], lL: [[27, 35], [20, 42], [14, 40]], lR: [[29, 35], [36, 45], [36, 56]] }) +
      `<path d="M4,22 L12,22 M2,30 L11,30 M5,38 L12,38" stroke="#9aa0a6" stroke-width="2" stroke-linecap="round"/>` },
    chanter: { je: 'je chante', inf: 'chanter', draw: () => fig(st({ mouth: true, aR: [[31, 22], [38, 26], [42, 20]] })) + note(44, 12) + note(51, 22) },
    manger: { je: 'je mange', inf: 'manger', draw: () => fig(st({ aR: [[31, 22], [39, 27], [36, 18]] })) +
      `<circle cx="37" cy="16" r="4.5" fill="#e53935" stroke="${A.OL}" stroke-width="1.6"/><path d="M37,11.5 q1,-3 3,-3" stroke="#2e9e44" stroke-width="1.6" fill="none"/>` },
    boire: { je: 'je bois', inf: 'boire', draw: () => fig(st({ aR: [[31, 22], [39, 27], [36, 18]] })) +
      `<path d="M34,13 L41,13 L40,22 L35,22 Z" fill="#8fc8ff" stroke="${A.OL}" stroke-width="1.6"/>` },
    dormir: { je: 'je dors', inf: 'dormir', draw: () => `<rect x="4" y="44" width="52" height="8" rx="3" fill="#c98b52" stroke="${A.OL}" stroke-width="2"/><ellipse cx="11" cy="41" rx="7" ry="4" fill="#fff" stroke="${A.OL}" stroke-width="1.6"/>` +
      `<path d="M16,40 L52,40 L52,45 L16,45 Z" fill="#8fc8ff" stroke="${A.OL}" stroke-width="2"/>` +
      `<circle cx="12" cy="35" r="6.5" fill="${SKIN}" stroke="${A.OL}" stroke-width="2"/><path d="M9,35 q1.5,1.5 3,0 M13,35 q1.5,1.5 3,0" stroke="${A.OL}" stroke-width="1.2" fill="none"/>` +
      `<text x="24" y="28" font-size="9" font-weight="700" fill="${SHIRT}">z</text><text x="31" y="20" font-size="12" font-weight="700" fill="${SHIRT}">Z</text>` },
    lire: { je: 'je lis', inf: 'lire', draw: () => fig(st({ aL: [[29, 22], [24, 29], [27, 30]], aR: [[31, 22], [36, 29], [33, 30]] })) +
      `<path d="M30,26 L20,24 L20,35 L30,37 L40,35 L40,24 Z" fill="#fff" stroke="${A.OL}" stroke-width="1.8"/><path d="M30,26 L30,37" stroke="${A.OL}" stroke-width="1.5"/><path d="M23,28 L28,29 M23,31 L28,32 M32,29 L37,28 M32,32 L37,31" stroke="#9aa0a6" stroke-width="1"/>` },
    dessiner: { je: 'je dessine', inf: 'dessiner', draw: () => `<rect x="36" y="36" width="20" height="16" rx="1" fill="#fff" stroke="${A.OL}" stroke-width="1.8"/><path d="M40,47 Q45,39 51,45" stroke="#e53935" stroke-width="2" fill="none"/>` +
      fig(st({ head: [22, 12], neck: [22, 20], hip: [22, 36], aL: [[21, 22], [17, 30], [16, 37]], aR: [[23, 22], [32, 30], [40, 38]], lL: [[21, 36], [19, 46], [18, 56]], lR: [[23, 36], [25, 46], [26, 56]] })) +
      `<path d="M40,38 L47,31" stroke="#ffd21a" stroke-width="3" stroke-linecap="round"/>` },
    nager: { je: 'je nage', inf: 'nager', draw: () => `<rect x="0" y="34" width="60" height="26" fill="#8fd3ff"/>` +
      fig({ head: [16, 28], neck: [22, 31], hip: [38, 33], aL: [[23, 31], [15, 22], [7, 26]], aR: [[23, 32], [16, 37], [9, 35]], lL: [[37, 33], [45, 31], [53, 29]], lR: [[39, 34], [47, 36], [54, 37]] }) +
      `<path d="M0,36 Q7,32 14,36 Q21,40 28,36 Q35,32 42,36 Q49,40 56,36 L60,36" fill="none" stroke="#1f5fd6" stroke-width="2"/>` }
  };
  // ---------- weather pictures (soleil, chaud, froid, pluie, neige, frais) ----------
  const cloud = (c) => `<path d="M12,30 Q8,20 18,18 Q22,8 33,11 Q44,8 46,19 Q55,21 51,30 Z" fill="${c || '#e8eef5'}" stroke="${A.OL}" stroke-width="2"/>`;
  const sun = (x, y, r) => Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * (r + 3)},${y + Math.sin(a) * (r + 3)} L${x + Math.cos(a) * (r + 9)},${y + Math.sin(a) * (r + 9)}" stroke="#ff8a00" stroke-width="3" stroke-linecap="round"/>`; }).join('') +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd21a" stroke="${A.OL}" stroke-width="2"/>`;
  const thermo = (x, hot) => `<rect x="${x}" y="22" width="8" height="26" rx="4" fill="#fff" stroke="${A.OL}" stroke-width="2"/><rect x="${x + 2.5}" y="${hot ? 26 : 38}" width="3" height="${hot ? 22 : 10}" fill="${hot ? '#e53935' : '#1f5fd6'}"/><circle cx="${x + 4}" cy="50" r="5.5" fill="${hot ? '#e53935' : '#1f5fd6'}" stroke="${A.OL}" stroke-width="2"/>`;
  const flake = (x, y, r) => `<path d="M${x - r},${y} L${x + r},${y} M${x},${y - r} L${x},${y + r} M${x - r * 0.7},${y - r * 0.7} L${x + r * 0.7},${y + r * 0.7} M${x - r * 0.7},${y + r * 0.7} L${x + r * 0.7},${y - r * 0.7}" stroke="#4a90e2" stroke-width="2" stroke-linecap="round"/>`;
  const WX = {
    soleil: () => sun(30, 30, 12),
    chaud: () => sun(24, 24, 10) + thermo(42, true),
    froid: () => flake(20, 22, 10) + flake(26, 44, 7) + thermo(42, false),
    pluie: () => cloud() + [16, 26, 36, 46].map((x, i) => `<path d="M${x},${36 + (i % 2) * 4} l-3,9" stroke="#4a90e2" stroke-width="3" stroke-linecap="round"/>`).join(''),
    neige: () => cloud() + [[16, 40], [30, 46], [44, 40], [23, 53], [38, 54]].map(([x, y]) => flake(x, y, 3.5)).join(''),
    frais: () => `<path d="M6,20 Q24,12 40,20 Q50,25 46,32 M6,32 Q20,27 34,32 M10,44 Q28,38 44,44 Q54,48 50,54" fill="none" stroke="#78909c" stroke-width="3.5" stroke-linecap="round"/>`
  };
  A.wxIcon = (w) => WX[w] ? `<svg viewBox="0 0 60 60" class="pic wx" role="img" aria-label="${(ARA.lex.weather[w] || {}).fr || w}">${WX[w]()}</svg>` : '';

  A.actions = D;
  A.action = (id, cls) => D[id] ? `<svg viewBox="0 0 60 60" class="pic action ${cls || ''}" role="img" aria-label="${D[id].je}">${D[id].draw()}</svg>` : '';
})(typeof window !== 'undefined' ? window : globalThis);
