/* Pictures for the math problems of every unit (js/engine/math-units.js). Each drawing takes (problem, work, solved):
   `work` is what the child did on the picture (m.on: things tapped, m.moved: things moved, m.aligned, m.jumps,
   m.circled, m.lift) and `solved` draws the scene after the right answer, with the new part in .m-new.
   Tappable parts carry data-tog (tap on/off), data-inc (one more), data-row or data-tart; js/activities/math.js
   handles the taps. Coins: 1 ¢ copper, 5 ¢ big silver, 10 ¢ small silver, 25 ¢ biggest silver. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const A = ARA.art, ACT = ARA.acts, D = ACT._mathDraw, K = ACT._mathKit;
  const OL = () => A.OL;
  const svg = K.svg, star = K.star;
  const txt = (x, y, s, cls, extra) => `<text x="${x}" y="${y}" text-anchor="middle" class="m-num ${cls || ''}" ${extra || ''}>${s}</text>`;
  const bg = (w, h, c) => `<rect x="0" y="0" width="${w}" height="${h}" fill="${c || '#fff8ec'}"/>`;
  const COL = { rouge: '#e53935', bleu: '#1f5fd6', vert: '#43a047', jaune: '#ffc400', violet: '#8e44ad', orange: '#ff8a00' };
  const new_ = (s, on) => on ? `<g class="m-new">${s}</g>` : s;

  // ---------- La boutique ----------
  D.bars = (p, m, solved) => {
    const P = p.pic, uw = 860 / P.max, x0 = 70, rowH = P.ruler ? 90 : 120, top = P.cubes ? uw + 40 : 50, h = top + 10 + P.bars.length * rowH + (P.ruler ? 90 : 40);
    let s = bg(1000, h);
    const aligned = solved || m.aligned || !P.align;
    P.bars.forEach((b, i) => {
      const y = top + i * rowH, x = x0 + (aligned ? 0 : b.off) * uw, w = b.len * uw, c = COL[b.c] || '#e53935';
      if (P.scarf) {
        s += `<rect x="${x}" y="${y}" width="${w}" height="46" rx="14" fill="${c}" stroke="${OL()}" stroke-width="3"/>`;
        for (let k = 1; k < b.len; k++) s += `<path d="M${x + k * uw},${y + 6} v34" stroke="#fff" stroke-width="5" opacity=".45"/>`;
        [x, x + w].forEach(fx => { for (let k = 0; k < 4; k++) s += `<path d="M${fx},${y + 8 + k * 10} h${fx === x ? -16 : 16}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`; });
      } else s += `<rect x="${x}" y="${y + 10}" width="${w}" height="30" rx="6" fill="${c}" stroke="${OL()}" stroke-width="3"/>`;
      if (b.lab) s += txt(x + w + 54, y + 36, b.lab, 'm-big');
      if (P.align && aligned) s += `<path d="M${x0},${y - 8} v62" stroke="#ff8a00" stroke-width="4" stroke-dasharray="6 5"/>`;
    });
    if (P.align && solved) { const L = P.bars[0]; s += new_(star(x0 + L.len * uw + 40, top + 22, 26), true); }
    if (P.cubes) {                       // cubes laid end to end along the ribbon
      const n = solved ? P.cubes : m.moved, y = top - uw - 2;
      for (let k = 0; k < n; k++) s += new_(`<rect x="${x0 + k * uw}" y="${y}" width="${uw}" height="${uw}" fill="${k < P.cubes ? '#ffd21a' : '#ffab91'}" stroke="${OL()}" stroke-width="2.5"/>` + (n <= 20 ? txt(x0 + k * uw + uw / 2, y + uw * 0.68, k + 1, '', `style="font-size:${Math.min(28, uw * 0.55)}px"`) : ''), solved);
      if (!solved && n < P.max) s += `<g class="m-ghost"><rect x="${x0 + n * uw + 3}" y="${y + 3}" width="${uw - 6}" height="${uw - 6}" rx="4" fill="#fff1a8" stroke="#ff8a00" stroke-width="3" stroke-dasharray="7 5"/>` +
        txt(x0 + n * uw + uw / 2, y + uw * 0.7, '+', '', `style="font-size:${Math.min(34, uw * 0.7)}px;fill:#ff8a00"`) + `</g>`;   // where the next cube goes
      if (!solved) s += `<g class="m-hit" data-inc="1"><rect x="${x0 - 20}" y="${top - uw - 10}" width="${P.max * uw + 40}" height="${uw + 80}" fill="transparent"/></g>`;
    }
    if (P.ruler) {
      const y = top + 10 + P.bars.length * rowH;
      s += `<rect x="${x0 - 8}" y="${y}" width="${P.max * uw + 16}" height="48" rx="6" fill="#ffe9a8" stroke="${OL()}" stroke-width="3"/>`;
      for (let v = 0; v <= P.max; v++) { const big = v % 10 === 0, mid = v % 5 === 0; s += `<path d="M${(x0 + v * uw).toFixed(1)},${y} v${big ? 22 : mid ? 14 : 8}" stroke="${OL()}" stroke-width="${big ? 3 : 1.5}"/>`; if (big) s += txt(x0 + v * uw, y + 42, v); }
      if (P.diff && solved) { const a = P.bars[0].len, b = P.bars[1].len; s += new_(`<rect x="${x0 + b * uw}" y="${top + rowH + 6}" width="${(a - b) * uw}" height="36" rx="6" fill="#fff1a8" stroke="#ff8a00" stroke-width="4" stroke-dasharray="8 6"/>` + txt(x0 + (a + b) / 2 * uw, top + rowH + 32, (a - b) + ' cm', 'm-big'), true); }
    }
    return svg(1000, h, s);
  };
  D.segs = (p, m, solved) => {
    const P = p.pic, tot = P.n * P.L, uw = 860 / tot, x0 = 70;
    let s = bg(1000, 300);
    for (let k = 0; k < P.n; k++) {
      const x = x0 + k * P.L * uw, on = solved || m.on.indexOf(k) >= 0;
      s += `<g class="m-hit" data-tog="${k}"><rect x="${x}" y="80" width="${P.L * uw}" height="50" fill="${on ? '#8e44ad' : '#e05a7a'}" stroke="${OL()}" stroke-width="3"/>` +
        (on ? txt(x + P.L * uw / 2, 116, P.L + ' cm', 'm-lab') : '') + `</g>`;
    }
    s += `<rect x="${x0 - 8}" y="150" width="${tot * uw + 16}" height="48" rx="6" fill="#ffe9a8" stroke="${OL()}" stroke-width="3"/>`;
    for (let k = 0; k <= P.n; k++) s += `<path d="M${x0 + k * P.L * uw},150 v22" stroke="${OL()}" stroke-width="3"/>` + txt(x0 + k * P.L * uw, 192, k * P.L);
    const cnt = m.on.length;
    if (!solved && cnt) s += txt(500, 50, cnt + ' × ' + P.L + ' cm', 'm-big');
    if (solved) s += new_(`<path d="M${x0},240 h${tot * uw}" stroke="#ff8a00" stroke-width="5"/><path d="M${x0},228 v24 M${x0 + tot * uw},228 v24" stroke="#ff8a00" stroke-width="5"/>` + txt(500, 285, tot + ' cm', 'm-big'), true);
    return svg(1000, 300, s);
  };

  // ---------- Le refuge ----------
  const ani = (t, x, y, w) => A.place(t, x, y, w);
  const house = (x, y) => `<path d="M${x},${y + 90} L${x + 130},${y} L${x + 260},${y + 90} Z" fill="#c0392b" stroke="${OL()}" stroke-width="4"/><rect x="${x + 20}" y="${y + 90}" width="220" height="190" fill="#f4e3bd" stroke="${OL()}" stroke-width="4"/>`;
  D.yard = (p, m, solved) => {
    const P = p.pic, inside = solved ? P.b : Math.min(m.moved, P.a), out = P.a - inside;
    let s = bg(1000, 400, '#dff3ff') + `<rect x="0" y="250" width="1000" height="150" fill="#8bc34a"/>` + house(700, 60);
    const gap = Math.min(130, 620 / Math.max(1, out));
    for (let k = 0; k < out; k++) s += `<g class="m-hit${solved ? ' m-new' : ''}" data-inc="1">${ani(P.t, 30 + k * gap, 250 + (k % 2) * 40, Math.min(120, gap))}</g>`;
    for (let k = 0; k < inside; k++) s += `<g opacity=".95">${ani(P.t, 730 + (k % 3) * 70, 170 + Math.floor(k / 3) * 60, 64)}</g>`;
    return svg(1000, 400, s);
  };
  D.match = (p, m, solved) => {
    const P = p.pic, c = P.top, gap = 900 / c, w = Math.min(110, gap - 6);
    let s = bg(1000, 400) + `<rect x="0" y="300" width="1000" height="100" fill="#f0d9b5"/>`;
    const tray = solved ? 0 : P.bottom - m.on.length;
    for (let k = 0; k < tray; k++) s += `<svg x="${40 + k * 56}" y="10" width="54" height="54" viewBox="0 0 60 60">${A.thingInner('bol:bleu')}</svg>`;
    for (let i = 0; i < c; i++) {
      const x = 50 + i * gap, has = solved ? true : m.on.indexOf(i) >= 0, isNew = solved && i >= P.bottom;
      s += `<g class="m-hit" data-tog="${i}"><rect x="${x}" y="90" width="${w}" height="260" fill="transparent"/>${ani('chat:' + ['gris', 'noir', 'orange', 'blanc'][i % 4], x, 110, w)}` +
        (has ? new_(`<svg x="${x + w * 0.15}" y="270" width="${w * 0.7}" height="${w * 0.7}" viewBox="0 0 60 60">${A.thingInner(isNew ? 'bol:vert' : 'bol:bleu')}</svg>`, isNew) : `<rect x="${x + w * 0.15}" y="285" width="${w * 0.7}" height="${w * 0.4}" rx="10" fill="none" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="6 5"/>`) + `</g>`;
    }
    return svg(1000, 400, s);
  };
  D.pairs = (p, m, solved) => {
    const P = p.pic, made = solved ? Math.floor(P.n / 2) : m.moved, cols = Math.ceil(P.n / 2), gap = Math.min(150, 940 / cols), w = Math.min(84, gap * 0.62);
    let s = bg(1000, 400, '#e8f5e9') + `<rect x="0" y="330" width="1000" height="70" fill="#a5d6a7"/>`;
    for (let i = 0; i < P.n; i++) {
      const pairI = Math.floor(i / 2), paired = pairI < made && i < made * 2;
      const x = paired ? 30 + pairI * gap + (i % 2) * (w * 0.75) : 30 + Math.floor(i / 2) * gap + (i % 2) * (w * 0.75);
      const y = paired ? 90 : 220;
      s += `<g class="m-hit" data-inc="1">${ani('chien:' + ['marron', 'blanc', 'noir', 'gris'][i % 4], x, y, w)}</g>`;
      if (paired && i % 2 === 1) s += new_(`<path d="M${x - w * 0.3},${y + 30} q${w * 0.2},-30 ${w * 0.5},0" stroke="#e53935" stroke-width="4" fill="none"/>`, solved);
    }
    if (solved && P.n % 2) s += new_(star(30 + Math.floor(P.n / 2) * gap + w / 2, 200, 22));
    return svg(1000, 400, s);
  };
  D.share = (p, m, solved) => {
    const P = p.pic, e = P.T / P.g, rounds = solved ? e : Math.min(m.moved, e), left = P.T - rounds * P.g, gap = 760 / P.g;
    let s = bg(1000, 400) + `<rect x="0" y="330" width="1000" height="70" fill="#f0d9b5"/>`;
    s += `<g class="m-hit" data-inc="1"><path d="M40,80 L170,80 L190,250 L20,250 Z" fill="#c8935a" stroke="${OL()}" stroke-width="4"/>${txt(105, 180, left, 'm-big')}</g>`;
    for (let i = 0; i < P.g; i++) {
      const x = 220 + i * gap;
      s += ani('chien:' + ['marron', 'blanc', 'noir', 'gris', 'marron', 'blanc'][i], x + gap * 0.1, 120, Math.min(120, gap * 0.8));
      s += `<ellipse cx="${x + gap * 0.5}" cy="330" rx="${gap * 0.38}" ry="22" fill="#1f5fd6" stroke="${OL()}" stroke-width="3"/>`;
      for (let k = 0; k < rounds; k++) s += new_(`<circle cx="${x + gap * 0.5 + ((k % 4) - 1.5) * 14}" cy="${320 - Math.floor(k / 4) * 13}" r="7" fill="#8d5a2b" stroke="${OL()}" stroke-width="1.5"/>`, solved);
      if (rounds) s += txt(x + gap * 0.5, 385, rounds, '', 'style="font-size:28px"');
    }
    return svg(1000, 400, s);
  };

  // ---------- Le marché ----------
  const COIN = { 1: [34, '#c97a3d', '#8d4f1f'], 5: [42, '#cfd6dc', '#8d98a3'], 10: [30, '#d9dee3', '#8d98a3'], 25: [48, '#e3e7ea', '#8d98a3'] };
  const coin = (v, x, y, cls) => { const [r, f, e] = COIN[v]; return `<g${cls ? ` class="${cls}"` : ''}><circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${OL()}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r - 6}" fill="none" stroke="${e}" stroke-width="2"/>${txt(x, y + 9, v + '¢', '', `style="font-size:${Math.max(20, r * 0.62)}px"`)}</g>`; };
  const fruit = (f, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 60 60">${A.thingInner(f)}</svg>`;
  const tag = (x, y, s) => `<rect x="${x}" y="${y}" width="96" height="44" rx="10" fill="#fff" stroke="${OL()}" stroke-width="3"/>` + txt(x + 48, y + 32, s, '', 'style="font-size:26px"');
  D.coins1 = (p, m, solved) => {
    const P = p.pic, given = solved ? P.p : m.on.length;
    let s = bg(1000, 400) + `<rect x="620" y="250" width="360" height="130" rx="20" fill="#c8935a" stroke="${OL()}" stroke-width="4"/>`;
    s += fruit(P.f, 700, 40, 140) + tag(840, 80, P.p + ' ¢');
    for (let i = 0; i < P.purse; i++) {
      const on = solved ? i < P.p : m.on.indexOf(i) >= 0;
      const k = on ? (solved ? i : m.on.indexOf(i)) : i;
      const x = on ? 660 + (k % 5) * 62 : 70 + (i % 5) * 92, y = on ? 285 + Math.floor(k / 5) * 60 : 150 + Math.floor(i / 5) * 100;
      s += `<g class="m-hit" data-tog="${i}">${coin(1, x, y)}</g>`;
    }
    s += txt(800, 235, given, 'm-big');
    if (solved) s += new_(fruit(P.f, 860, 180, 70), true);
    return svg(1000, 400, s);
  };
  D.tens = (p, m, solved) => {
    const P = p.pic;
    let s = bg(1000, 400) + `<rect x="0" y="330" width="1000" height="70" fill="#f0d9b5"/>`;
    for (let i = 0; i < P.t; i++) {
      const x = 40 + i * 110, on = solved || m.on.indexOf(i) >= 0;
      s += `<g class="m-hit" data-tog="${i}"><path d="M${x},140 q50,-40 100,0 l10,180 h-120 Z" fill="${on ? '#ffe082' : '#e0c08a'}" stroke="${OL()}" stroke-width="4"/>` +
        fruit('pomme:rouge', x + 22, 170, 56) + txt(x + 50, 300, '10', '', 'style="font-size:30px"') + `</g>`;
      if (on && !solved) s += txt(x + 50, 110, 10 * (m.on.slice().sort((a, b) => a - b).indexOf(i) + 1), 'm-big');
    }
    for (let k = 0; k < P.u; k++) s += fruit('pomme:rouge', 40 + P.t * 110 + 20 + (k % 5) * 60, 200 + Math.floor(k / 5) * 64, 56);
    if (solved) s += new_(tag(820, 30, (10 * P.t + P.u) + ''), true);
    return svg(1000, 400, s);
  };
  D.purse = (p, m, solved) => {
    const P = p.pic, order = P.coins.map((v, i) => i);
    let s = bg(1000, 400);
    const tot = (solved ? order : m.on).reduce((a, i) => a + P.coins[i], 0);
    P.coins.forEach((v, i) => { const on = solved || m.on.indexOf(i) >= 0; s += `<g class="m-hit" data-tog="${i}" opacity="${on ? 0.45 : 1}">${coin(v, 90 + (i % 6) * 120, 120 + Math.floor(i / 6) * 120)}</g>`; });
    s += `<rect x="760" y="60" width="210" height="90" rx="16" fill="#fff" stroke="${OL()}" stroke-width="3"/>` + txt(865, 122, tot + ' ¢', 'm-big');
    if (solved) s += new_(fruit('fraise', 800, 190, 120), true);
    return svg(1000, 400, s);
  };
  D.change = (p, m, solved) => {
    const P = p.pic, cost = (solved ? P.k : m.on.length) * P.c;
    let s = bg(1000, 400) + `<rect x="0" y="330" width="1000" height="70" fill="#f0d9b5"/>`;
    for (let i = 0; i < P.k; i++) { const on = solved || m.on.indexOf(i) >= 0; s += `<g class="m-hit" data-tog="${i}">${fruit('pomme:rouge', 40 + i * 120, 140, 100)}${on ? tag(42 + i * 120, 250, P.c + ' ¢') : ''}</g>`; }
    s += `<rect x="660" y="40" width="300" height="80" rx="16" fill="#fff" stroke="${OL()}" stroke-width="3"/>` + txt(810, 95, 'Prix : ' + cost + ' ¢', 'm-big');
    s += `<rect x="660" y="140" width="300" height="80" rx="16" fill="#e8f5e9" stroke="${OL()}" stroke-width="3"/>` + txt(810, 195, 'Lina donne ' + P.pay + ' ¢', '', 'style="font-size:30px"');
    if (solved) s += new_(`<rect x="660" y="240" width="300" height="80" rx="16" fill="#fff1a8" stroke="#ff8a00" stroke-width="4"/>` + txt(810, 295, '+ ' + (P.pay - P.k * P.c) + ' ¢', 'm-big'), true);
    return svg(1000, 400, s);
  };

  // ---------- La place (météo, heure) ----------
  const sunIco = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd21a" stroke="${OL()}" stroke-width="3"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * (r + 6)},${y + Math.sin(a) * (r + 6)} L${x + Math.cos(a) * (r + 18)},${y + Math.sin(a) * (r + 18)}" stroke="#ffb300" stroke-width="5" stroke-linecap="round"/>`; }).join('');
  const rainIco = (x, y) => `<ellipse cx="${x}" cy="${y - 10}" rx="52" ry="28" fill="#9aa5b1" stroke="${OL()}" stroke-width="3"/>` + [-24, 0, 24].map(d => `<path d="M${x + d},${y + 26} l-6,22" stroke="#1f5fd6" stroke-width="5" stroke-linecap="round"/>`).join('');
  D.week = (p, m, solved) => {
    const days = p.pic.days, DN = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
    let s = bg(1000, 360);
    let n = 0;
    days.forEach((d, i) => {
      const x = 20 + i * 194, on = d === 'soleil' && (solved || m.on.indexOf(i) >= 0);
      s += `<g class="m-hit" data-tog="${i}"><rect x="${x}" y="30" width="180" height="300" rx="18" fill="${on ? '#fff1a8' : '#fff'}" stroke="${on ? '#ff8a00' : OL()}" stroke-width="${on ? 6 : 3}"/>` +
        txt(x + 90, 80, DN[i], '', 'style="font-size:30px"') + (d === 'soleil' ? sunIco(x + 90, 190, 40) : rainIco(x + 90, 190)) + `</g>`;
      if (on) { n++; s += new_(txt(x + 90, 300, n, 'm-big'), solved); }
    });
    return svg(1000, 360, s);
  };
  const hand = (cx, cy, ang, len, w, c) => { const a = (ang - 90) * Math.PI / 180; return `<path d="M${cx},${cy} L${(cx + Math.cos(a) * len).toFixed(1)},${(cy + Math.sin(a) * len).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  D.clock = (p, m, solved) => {
    const P = p.pic, cx = 330, cy = 200, R = 170;
    const add = P.walk ? (solved ? P.walk : m.jumps.reduce((a, x) => a + x, 0)) : 0, tot = P.m + add, h = P.h + Math.floor(tot / 60), mm = tot % 60;
    let s = bg(1000, 400) + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${OL()}" stroke-width="8"/>`;
    for (let k = 0; k < 60; k++) { const a = k * 6 * Math.PI / 180, big = k % 5 === 0; s += `<path d="M${(cx + Math.sin(a) * (R - (big ? 22 : 12))).toFixed(1)},${(cy - Math.cos(a) * (R - (big ? 22 : 12))).toFixed(1)} L${(cx + Math.sin(a) * (R - 4)).toFixed(1)},${(cy - Math.cos(a) * (R - 4)).toFixed(1)}" stroke="${OL()}" stroke-width="${big ? 4 : 1.5}"/>`; }
    for (let k = 1; k <= 12; k++) { const a = k * 30 * Math.PI / 180; s += txt((cx + Math.sin(a) * (R - 48)).toFixed(1), (cy - Math.cos(a) * (R - 48) + 12).toFixed(1), k, '', 'style="font-size:34px"'); }
    if (P.walk && add) {                // the time walked, as a coloured slice of the face
      const a0 = P.m * 6, a1 = tot * 6, big = a1 - a0 > 180 ? 1 : 0, pt = (a) => [(cx + Math.sin(a * Math.PI / 180) * (R - 30)).toFixed(1), (cy - Math.cos(a * Math.PI / 180) * (R - 30)).toFixed(1)].join(',');
      s += new_(`<path d="M${cx},${cy} L${pt(a0)} A${R - 30},${R - 30} 0 ${big} 1 ${pt(a1)} Z" fill="#8fd3ff" opacity=".55"/>`, solved);
    }
    s += hand(cx, cy, ((h % 12) + mm / 60) * 30, R * 0.5, 14, '#2d2a32') + hand(cx, cy, mm * 6, R * 0.8, 8, '#e53935') + `<circle cx="${cx}" cy="${cy}" r="12" fill="${OL()}"/>`;
    s += `<g transform="translate(620 120)"><rect x="0" y="0" width="300" height="70" rx="14" fill="#fff" stroke="${OL()}" stroke-width="3"/>${txt(150, 48, '<tspan fill="#2d2a32">petite</tspan> = heure', '', 'style="font-size:26px"')}</g>`;
    s += `<g transform="translate(620 210)"><rect x="0" y="0" width="300" height="70" rx="14" fill="#fff" stroke="${OL()}" stroke-width="3"/>${txt(150, 48, '<tspan fill="#e53935">grande</tspan> = minutes', '', 'style="font-size:26px"')}</g>`;
    if (P.walk) s += txt(770, 340, '+ ' + add + ' min', 'm-big');
    if (solved) s += new_(`<rect x="620" y="20" width="300" height="80" rx="16" fill="#fff1a8" stroke="#ff8a00" stroke-width="4"/>` + txt(770, 75, h + ' h ' + (mm < 10 ? '0' + mm : mm), 'm-big'), true);
    return svg(1000, 400, s);
  };

  // ---------- Le parc ----------
  const leaf = (x, y, c, rot) => `<path transform="rotate(${rot} ${x} ${y})" d="M${x},${y - 34} Q${x + 30},${y - 6} ${x},${y + 30} Q${x - 30},${y - 6} ${x},${y - 34} Z" fill="${c}" stroke="${OL()}" stroke-width="3"/><path transform="rotate(${rot} ${x} ${y})" d="M${x},${y - 28} V${y + 38}" stroke="${OL()}" stroke-width="2.5"/>`;
  D.leaves = (p, m, solved) => {
    const P = p.pic, all = [].concat(Array(P.r).fill('r'), Array(P.y).fill('y'));
    const seq = all.map((c, i) => [c, i]).sort((a, b) => ((a[1] * 7) % 11) - ((b[1] * 7) % 11));
    let s = bg(1000, 400, '#e8f5e9') + `<path d="M620,300 h150 l-15,80 h-120 Z M800,300 h150 l-15,80 h-120 Z" fill="#c8935a" stroke="${OL()}" stroke-width="4"/><rect x="630" y="285" width="130" height="16" fill="#e53935"/><rect x="810" y="285" width="130" height="16" fill="#ffc400"/>`;
    const inR = [], inY = [];
    seq.forEach(([c, i], k) => {
      const sorted = solved ? c === 'r' : m.on.indexOf(i) >= 0;
      if (sorted) (c === 'r' ? inR : inY).push(i);
      else s += `<g class="m-hit" data-tog="${i}">${leaf(70 + (k % 6) * 90, 90 + Math.floor(k / 6) * 110 + (k % 2) * 20, c === 'r' ? '#e53935' : '#ffc400', (k * 37) % 360)}</g>`;
    });
    inR.forEach((i, k) => { s += `<g class="m-hit" data-tog="${i}">${new_(leaf(650 + (k % 4) * 30, 250 - Math.floor(k / 4) * 40, '#e53935', k * 20), solved)}</g>`; });
    inY.forEach((i, k) => { s += `<g class="m-hit" data-tog="${i}">${leaf(830 + (k % 4) * 30, 250 - Math.floor(k / 4) * 40, '#ffc400', k * 20)}</g>`; });
    return svg(1000, 400, s);
  };
  const BIRD = { oiseau: 'oiseau:bleu', ecureuil: 'ecureuil', canard: 'canard', lapin: 'lapin:gris' };
  D.pgraph = (p, m, solved) => {
    const P = p.pic, n = P.cats.length, k = P.k, rowH = 110, h = 40 + n * rowH + 50;
    const max = Math.max.apply(null, P.counts) / k, iw = Math.min(70, 760 / max);
    const order = P.counts.map((c, i) => i).sort((a, b) => P.counts[b] - P.counts[a]), iA = order[0], iB = order[n - 1];
    let s = bg(1000, h);
    P.cats.forEach((c, i) => {
      const y = 30 + i * rowH, on = m.circled.indexOf(i) >= 0;
      s += `<g class="m-hit" data-row="${i}"><rect x="10" y="${y}" width="980" height="${rowH - 10}" rx="14" fill="${on ? '#fff1a8' : '#fff'}" stroke="${on ? '#ff8a00' : '#ddd'}" stroke-width="${on ? 5 : 2}"/>` +
        A.place(BIRD[c], 20, y + 8, 100);
      for (let j = 0; j < P.counts[i] / k; j++) {
        const extra = solved && i === iA && j >= P.counts[iB] / k;
        s += `<rect x="${140 + j * iw}" y="${y + 14}" width="${iw - 8}" height="${rowH - 38}" rx="10" fill="${extra ? '#fff1a8' : 'none'}" stroke="${extra ? '#ff8a00' : 'none'}" stroke-width="4" class="${extra ? 'm-new' : ''}"/>` + A.place(BIRD[c], 140 + j * iw, y + 20, iw - 8);
      }
      if (on) s += txt(950, y + 66, P.counts[i], 'm-big');
      s += `</g>`;
    });
    if (k > 1) s += `<g transform="translate(560 ${h - 48})"><rect width="420" height="44" rx="10" fill="#fff" stroke="${OL()}" stroke-width="3"/>${A.place(BIRD.oiseau, 12, 2, 46)}${txt(250, 32, '= ' + k + ' animaux', '', 'style="font-size:26px"')}</g>`;
    return svg(1000, h, s);
  };
  D.bgraph = (p, m, solved) => {
    const P = p.pic, n = P.cats.length, max = Math.max(12, Math.max.apply(null, P.counts)), x0 = 110, y0 = 340, H = 290, bw = 160, gap = 210;
    let s = bg(1000, 460);
    for (let v = 0; v <= max; v++) { const y = y0 - v * H / max; s += `<path d="M${x0},${y} H${x0 + n * gap}" stroke="${v % 2 ? '#eee' : '#ccc'}" stroke-width="2"/>` + (v % 2 === 0 ? txt(x0 - 30, y + 9, v, '', 'style="font-size:24px"') : ''); }
    P.cats.forEach((c, i) => {
      const x = x0 + 25 + i * gap, hh = P.counts[i] * H / max, on = m.circled.indexOf(i) >= 0;
      s += `<g class="m-hit" data-row="${i}"><rect x="${x}" y="${y0 - H}" width="${bw}" height="${H + 110}" fill="transparent"/><rect x="${x}" y="${y0 - hh}" width="${bw}" height="${hh}" fill="${['#1f5fd6', '#43a047', '#ff8a00', '#8e44ad'][i]}" stroke="${on ? '#ff8a00' : OL()}" stroke-width="${on ? 7 : 3}"/>` + A.place(BIRD[c], x + 30, y0 + 10, 100) +
        (on || solved ? new_(txt(x + bw / 2, y0 - hh - 12, P.counts[i], 'm-big'), solved) : '') + `</g>`;
      if (on) s += `<path d="M${x0},${y0 - hh} H${x}" stroke="#ff8a00" stroke-width="3" stroke-dasharray="8 6"/>`;
    });
    s += `<path d="M${x0},${y0} H${x0 + n * gap} M${x0},${y0} V${y0 - H - 10}" stroke="${OL()}" stroke-width="4"/>`;
    return svg(1000, 460, s);
  };

  // ---------- La fête ----------
  const cookie = (x, y, cls) => `<g${cls ? ` class="${cls}"` : ''}><circle cx="${x}" cy="${y}" r="26" fill="#d9a05b" stroke="${OL()}" stroke-width="3"/><circle cx="${x - 8}" cy="${y - 6}" r="4" fill="#5d3a1a"/><circle cx="${x + 9}" cy="${y + 2}" r="4" fill="#5d3a1a"/><circle cx="${x - 2}" cy="${y + 11}" r="3.5" fill="#5d3a1a"/></g>`;
  D.plates = (p, m, solved) => {
    const P = p.pic, al = solved || m.aligned, few = Math.min(P.a, P.b);
    let s = bg(1000, 400);
    [['Inès', P.a, 110], ['Sami', P.b, 290]].forEach(([who, n, y]) => {
      s += `<ellipse cx="560" cy="${y}" rx="440" ry="70" fill="#fff" stroke="${OL()}" stroke-width="3"/>` + txt(60, y + 10, who, '', 'style="font-size:30px"');
      const spread = !al && n === few, step = al ? 70 : spread ? Math.min(150, 760 / n) : 62;
      for (let k = 0; k < n; k++) s += cookie(170 + k * step, y, al && k >= few ? 'm-new' : '');
      if (al && n > few) s += `<rect x="${170 + few * 70 - 34}" y="${y - 40}" width="${(n - few) * 70}" height="80" rx="20" fill="none" stroke="#ff8a00" stroke-width="5" stroke-dasharray="10 7"/>`;
    });
    if (al) for (let k = 0; k < few; k++) s += `<path d="M${170 + k * 70},146 V254" stroke="#43a047" stroke-width="4" stroke-dasharray="6 6"/>`;
    return svg(1000, 400, s);
  };
  D.cake = (p, m, solved) => {
    const n = p.pic.n;
    let s = bg(1000, 400) + `<ellipse cx="380" cy="350" rx="300" ry="30" fill="#e6cfa6"/>`;
    s += `<g class="m-hit" data-tart="0">${K.tart(380, 200, 150, n, true, solved ? 0 : m.lift[0], '#8d5a2b')}</g>`;
    if (solved) s += new_(`<rect x="660" y="140" width="300" height="110" rx="18" fill="#fff1a8" stroke="#ff8a00" stroke-width="4"/>` + txt(810, 212, n === 2 ? 'une moitié' : 'un quart', 'm-big'), true);
    return svg(1000, 400, s);
  };
  D.grid = (p, m, solved) => {
    const P = p.pic, cw = Math.min(140, 700 / P.c), ch = Math.min(90, 300 / P.r), x0 = (1000 - P.c * cw) / 2, y0 = 40;
    let s = bg(1000, 40 + P.r * ch + 60);
    let run = 0;
    for (let i = 0; i < P.r; i++) {
      const on = solved || m.circled.indexOf(i) >= 0;
      s += `<g class="m-hit" data-row="${i}">`;
      for (let j = 0; j < P.c; j++) s += `<rect x="${x0 + j * cw}" y="${y0 + i * ch}" width="${cw}" height="${ch}" fill="${on ? '#f8bbd0' : '#f4c27a'}" stroke="${OL()}" stroke-width="3"/>` + `<circle cx="${x0 + j * cw + cw / 2}" cy="${y0 + i * ch + ch / 2}" r="7" fill="#e53935"/>`;
      if (on) { run += P.c; s += txt(x0 + P.c * cw + 60, y0 + i * ch + ch / 2 + 12, run, 'm-big'); }
      s += `</g>`;
    }
    if (solved) s += new_(txt(500, y0 + P.r * ch + 50, P.r * P.c + ' morceaux', 'm-big'), true);
    return svg(1000, 40 + P.r * ch + 60, s);
  };
  D.eaten = (p, m, solved) => {
    const P = p.pic, R = 150, cx = 360, cy = 200;
    let s = bg(1000, 400) + `<circle cx="${cx}" cy="${cy}" r="${R + 10}" fill="#d9a05b" stroke="${OL()}" stroke-width="3"/>`;
    for (let k = 0; k < P.b; k++) {
      const a0 = (k * 360 / P.b - 90) * Math.PI / 180, a1 = ((k + 1) * 360 / P.b - 90) * Math.PI / 180, gone = k < P.a;
      s += `<path d="${K.sector(cx, cy, R, a0, a1)}" fill="${gone ? '#fff8ec' : '#e05a7a'}" stroke="${OL()}" stroke-width="3" ${gone ? 'stroke-dasharray="8 6"' : ''}/>`;
      if (gone) { const mid = (a0 + a1) / 2; s += [0, 1, 2].map(j => `<circle cx="${(cx + Math.cos(mid) * (60 + j * 25)).toFixed(1)}" cy="${(cy + Math.sin(mid) * (60 + j * 25)).toFixed(1)}" r="4" fill="#d9a05b"/>`).join(''); }
    }
    if (solved) s += new_(`<rect x="640" y="120" width="300" height="160" rx="18" fill="#fff1a8" stroke="#ff8a00" stroke-width="4"/>` + txt(790, 220, P.a + '/' + P.b, 'm-big', 'style="font-size:64px"'), true);
    return svg(1000, 400, s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
