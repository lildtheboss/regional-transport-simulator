/* MATH activity: a problem from the neighbourhood (js/engine/math.js) with a picture the child can work on, a
   question and answer tiles. A wrong tile shows a hint aimed at that mistake and stays on screen; a right one changes
   the scene (the stars arrive, the audience sits, the ribbon is long enough…) and, from Grade 1, asks how the child
   knows. A problem that needed a second try is followed by a fresh one of the same kind, so the last success is
   independent. Only first attempts are recorded (keys m:<kind> and m:explain). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts, MA = ARA.math;
  const OL = () => A.OL;

  // ---------- drawings ----------
  const star = (cx, cy, R, fill, cls) => { let d = ''; for (let k = 0; k < 10; k++) { const r = k % 2 ? R * 0.45 : R, a = -Math.PI / 2 + k * Math.PI / 5; d += (k ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); } return `<path class="${cls || ''}" d="${d}Z" fill="${fill || '#ffd21a'}" stroke="${OL()}" stroke-width="3" stroke-linejoin="round"/>`; };
  const chair = (x, y, size, c, cls) => `<g${cls ? ` class="${cls}"` : ''}><svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="8 0 46 60" overflow="visible">${A.thingDefs.chaise(c || 'rouge')}</svg></g>`;
  const SKIN = ['#f3d3bd', '#d9a07a', '#a8683f', '#6b4226', '#f1c9a5', '#c68c5a'], SHIRT = ['#e53935', '#1f5fd6', '#43a047', '#ff8a00', '#8e44ad', '#00a3a3'];
  const sitter = (x, y, size, k) => { const s = size / 60; return `<g class="m-new"><g transform="translate(${x} ${y}) scale(${s})"><rect x="18" y="8" width="26" height="26" rx="10" fill="${SHIRT[k % 6]}" stroke="${OL()}" stroke-width="3"/><circle cx="31" cy="-4" r="11" fill="${SKIN[k % 6]}" stroke="${OL()}" stroke-width="3"/><circle cx="27" cy="-5" r="1.8" fill="${OL()}"/><circle cx="35" cy="-5" r="1.8" fill="${OL()}"/><path d="M27,0 Q31,3 35,0" stroke="${OL()}" stroke-width="2" fill="none"/></g></g>`; };
  const emptySeat = (x, y, size) => `<rect x="${x + size * 0.18}" y="${y + size * 0.08}" width="${size * 0.64}" height="${size * 0.84}" rx="8" fill="none" stroke="#9aa5b1" stroke-width="3" stroke-dasharray="7 6"/>`;
  const svg = (w, h, body, cls) => `<svg class="m-pic ${cls || ''}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const floor = (w, h, y) => `<rect x="0" y="0" width="${w}" height="${h}" fill="#fff8ec"/><rect x="0" y="${y}" width="${w}" height="${h - y}" fill="#f0d9b5"/><path d="M0,${y} H${w}" stroke="#c9a46b" stroke-width="4"/>`;

  const D = {};
  D.stars = (p, m, solved) => {
    const c = p.pic.chairs, gap = 900 / c, size = Math.min(170, gap - 10), y = 336 - size * 0.93;
    let s = floor(1000, 400, 336);
    const tray = solved ? 0 : p.pic.stars - m.on.length;
    s += `<rect x="40" y="30" width="${Math.max(160, p.pic.stars * 80 + 40)}" height="100" rx="18" fill="#fff" stroke="${OL()}" stroke-width="3"/>`;
    for (let k = 0; k < tray; k++) s += star(100 + k * 80, 80, 30);
    for (let i = 0; i < c; i++) {
      const x = 60 + i * gap + (gap - size) / 2, has = solved ? i < p.pic.stars : m.on.indexOf(i) >= 0, cx = x + size * 0.5, cy = y + size * 0.32;
      s += `<g class="m-hit" data-chair="${i}"><rect x="${x}" y="${y - 40}" width="${size}" height="${size + 40}" fill="transparent"/>${chair(x, y, size, 'bleu')}` +
        (has ? star(cx, cy, size * 0.2) : solved ? `<g class="m-new">${star(cx, cy, size * 0.2, '#fff1a8')}</g>` : '') + `</g>`;
    }
    return svg(1000, 400, s);
  };
  D.tenframe = (p, m, solved) => {
    const size = 74, x0 = 120, ys = [40, 150];
    let s = floor(1000, 400, 270);
    const total = p.pic.have + (solved ? p.pic.add : m.moved);
    for (let k = 0; k < 20; k++) {
      const x = x0 + (k % 10) * (size + 4), y = ys[Math.floor(k / 10)];
      if (k < total) { s += chair(x, y, size, k < p.pic.have ? 'bleu' : 'vert'); if (solved && k < p.pic.have + p.pic.add) s += sitter(x + 2, y + 10, size * 0.9, k); }
      else if (!solved) s += emptySeat(x, y, size);
    }
    s += `<path d="M${x0 - 14},${ys[0] - 10} h${10 * (size + 4) + 20} v${size + 20} h-${10 * (size + 4) + 20} Z" fill="none" stroke="#ff8a00" stroke-width="4" stroke-dasharray="2 0" opacity=".55"/>`;
    const wait = solved ? 0 : p.pic.add - m.moved;
    for (let k = 0; k < wait; k++) s += `<g class="m-hit" data-wait="${k}">${chair(120 + k * 70, 290, 64, 'vert')}</g>`;
    return svg(1000, 400, s);
  };
  D.ribbon = (p, m, solved) => {
    const N = p.pic.need, h = p.pic.have, X = (v) => 60 + v * 880 / N, pos = h + m.jumps.reduce((a, b) => a + b, 0);
    let s = `<rect x="0" y="0" width="1000" height="360" fill="#fff8ec"/>`;
    // ruler
    s += `<rect x="${X(0) - 10}" y="250" width="${X(N) - X(0) + 20}" height="56" rx="6" fill="#ffe9a8" stroke="${OL()}" stroke-width="3"/>`;
    for (let v = 0; v <= N; v++) { const big = v % 10 === 0, mid = v % 5 === 0; s += `<path d="M${X(v).toFixed(1)},250 v${big ? 24 : mid ? 16 : 9}" stroke="${OL()}" stroke-width="${big ? 3 : 1.5}"/>`; if (big) s += `<text x="${X(v).toFixed(1)}" y="298" text-anchor="middle" class="m-num">${v}</text>`; }
    // the piece Lina has, and the piece she needs
    s += `<path d="M${X(0)},214 H${X(h)} l-10,14 l10,14 H${X(0)} Z" fill="#ff7eb9" stroke="${OL()}" stroke-width="3"/>`;
    if (solved) s += `<path d="M${X(h) + 3},214 H${X(N)} V242 H${X(h) + 3} l10,-14 Z" fill="#8e44ad" stroke="${OL()}" stroke-width="3" class="m-new"/><text x="${(X(h) + X(N)) / 2}" y="236" text-anchor="middle" class="m-num m-lab">${N - h} cm</text>`;
    s += `<text x="${(X(0) + X(h)) / 2}" y="236" text-anchor="middle" class="m-num m-lab">${h} cm</text>`;
    // the target
    s += `<path d="M${X(N)},250 V120" stroke="${OL()}" stroke-width="4"/><path d="M${X(N)},120 l-56,16 l56,16 Z" fill="#43a047" stroke="${OL()}" stroke-width="3"/><text x="${X(N) - 8}" y="110" text-anchor="end" class="m-num">${N} cm</text>`;
    // jumps
    let at = h;
    m.jumps.forEach(j => { const a = X(at), b = X(at + j), top = 200 - Math.min(110, 30 + j * 3); s += `<path d="M${a},210 Q${(a + b) / 2},${top} ${b},210" fill="none" stroke="#1f5fd6" stroke-width="4"/><path d="M${b},210 l-9,-8 m9,8 l2,-12" stroke="#1f5fd6" stroke-width="4" fill="none"/><text x="${(a + b) / 2}" y="${(top + 210) / 2 - 4}" text-anchor="middle" class="m-num m-jump">+${j}</text>`; at += j; });
    if (!solved) s += `<path d="M${X(pos)},${208} l-10,-18 h20 Z" fill="#1f5fd6" stroke="${OL()}" stroke-width="2"/>`;
    return svg(1000, 330, s);
  };
  D.rows = (p, m, solved) => {
    const r = p.pic.rows, c = p.pic.cols, extra = solved ? p.pic.add : m.extra, n = r + extra, gx = Math.min(120, 720 / c), size = gx * 0.86, gy = size * 1.02;
    const w = 1000, h = 30 + n * gy + 20, x0 = (w - c * gx) / 2;
    let s = `<rect x="0" y="0" width="${w}" height="${h}" fill="#fff8ec"/>`;
    for (let i = 0; i < n; i++) {
      const y = 30 + i * gy, ghost = i >= r;
      s += `<g class="m-hit" data-row="${i}"><rect x="${x0 - 20}" y="${y - 4}" width="${c * gx + 30}" height="${gy}" rx="22" fill="${m.circled.indexOf(i) >= 0 ? '#fff1a8' : 'transparent'}" stroke="${m.circled.indexOf(i) >= 0 ? '#ff8a00' : 'none'}" stroke-width="5"/>`;
      for (let k = 0; k < c; k++) s += ghost && !solved ? `<g opacity=".6">${emptySeat(x0 + k * gx, y, size)}</g>` : chair(x0 + k * gx, y, size, ghost ? 'vert' : 'bleu', ghost ? 'm-new' : '');
      s += `</g>`;
    }
    return svg(w, h, s);
  };
  const sector = (cx, cy, R, a0, a1) => { const p = (a) => [cx + R * Math.cos(a), cy + R * Math.sin(a)].map(v => v.toFixed(1)).join(','); return `M${cx},${cy} L${p(a0)} A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`; };
  const UNEQ = { 2: [0, 140], 3: [0, 80, 230], 4: [0, 50, 170, 250] };
  const tart = (cx, cy, R, n, equal, lift, fillA) => {
    const angs = equal ? Array.from({ length: n }, (_, k) => k * 360 / n) : UNEQ[n];
    let s = `<circle cx="${cx}" cy="${cy}" r="${R + 10}" fill="#d9a05b" stroke="${OL()}" stroke-width="3"/>`;
    angs.forEach((a, k) => {
      const a0 = (a - 90) * Math.PI / 180, a1 = ((angs[k + 1] != null ? angs[k + 1] : 360) - 90) * Math.PI / 180, mid = (a0 + a1) / 2, up = lift === k;
      s += `<path data-slice="${k}" transform="translate(${up ? (24 * Math.cos(mid)).toFixed(1) : 0} ${up ? (24 * Math.sin(mid)).toFixed(1) : 0})" d="${sector(cx, cy, R, a0, a1)}" fill="${up ? '#ffb3cf' : (fillA || '#e05a7a')}" stroke="${OL()}" stroke-width="${up ? 5 : 3}" stroke-linejoin="round"/>`;
    });
    return s;
  };
  D.tarts2 = (p, m, solved) => {
    if (solved) m = Object.assign({}, m, { lift: [0, 0] });
    let s = `<rect x="0" y="0" width="1000" height="400" fill="#fff8ec"/><ellipse cx="500" cy="370" rx="470" ry="26" fill="#e6cfa6"/>`;
    s += `<g class="m-hit" data-tart="0">${tart(270, 190, 140, p.pic.a, true, m.lift[0])}</g><g class="m-hit" data-tart="1">${tart(730, 190, 140, p.pic.b, true, m.lift[1])}</g>`;
    if (solved) s += `<g class="m-new"><rect x="370" y="330" width="260" height="58" rx="14" fill="#fff" stroke="${OL()}" stroke-width="3"/><text x="500" y="370" text-anchor="middle" class="m-num" style="font-size:34px">1/${p.pic.a}  &gt;  1/${p.pic.b}</text></g>`;
    return svg(1000, 400, s);
  };
  D.tarts = (p, m, solved) => {
    const o = p.opts.find(x => x.ok).tart;
    let s = `<rect x="0" y="0" width="1000" height="400" fill="#fff8ec"/><rect x="120" y="300" width="760" height="26" rx="10" fill="#c99a5b" stroke="${OL()}" stroke-width="3"/><path d="M180,326 v60 M820,326 v60" stroke="${OL()}" stroke-width="10"/>`;
    s += solved ? `<g class="m-new">${tart(500, 170, 120, o.n, true, -1)}</g>` + Array.from({ length: o.n }, (_, k) => `<ellipse cx="${500 + (k - (o.n - 1) / 2) * 150}" cy="306" rx="56" ry="12" fill="#fff" stroke="${OL()}" stroke-width="3"/>`).join('')
      : `<ellipse cx="500" cy="290" rx="150" ry="22" fill="#fff" stroke="${OL()}" stroke-width="3"/><text x="500" y="230" text-anchor="middle" class="m-q" style="fill:#c99a5b">?</text>`;
    return svg(1000, 400, s);
  };
  const SHAPE = {
    triangle: (cx, cy, k, f) => `<path d="M${cx},${cy - 80 * k} L${cx + 80 * k},${cy + 60 * k} L${cx - 80 * k},${cy + 60 * k} Z" ${f}/>`,
    carre: (cx, cy, k, f) => `<rect x="${cx - 65 * k}" y="${cy - 65 * k}" width="${130 * k}" height="${130 * k}" ${f}/>`,
    cercle: (cx, cy, k, f) => `<circle cx="${cx}" cy="${cy}" r="${70 * k}" ${f}/>`,
    rectangle: (cx, cy, k, f) => `<rect x="${cx - 95 * k}" y="${cy - 50 * k}" width="${190 * k}" height="${100 * k}" ${f}/>`
  };
  const SCOL = { triangle: '#fff7c2', carre: '#7fd1ff', cercle: '#fff1a8', rectangle: '#c0392b' };
  D.shapes = (p, m, solved) => {
    const t = p.pic.target, f = solved ? `fill="${SCOL[t]}" stroke="${OL()}" stroke-width="4" class="m-new"` : `fill="none" stroke="#7d8696" stroke-width="5" stroke-dasharray="12 9"`;
    let s = `<rect x="0" y="0" width="1000" height="400" fill="#1f2c45"/><rect x="0" y="320" width="1000" height="80" fill="#b9793f"/><path d="M0,320 H1000" stroke="${OL()}" stroke-width="4"/>`;
    if (t === 'triangle') s += `<path d="M400,300 L600,300 L575,330 L425,330 Z" fill="#f4e3bd" stroke="${OL()}" stroke-width="3"/><path d="M500,300 V110" stroke="${OL()}" stroke-width="6"/>` + `<path d="M508,${solved ? 118 : 118} L508,290 L640,290 Z" ${f}/>`;
    else if (t === 'cercle') s += SHAPE.cercle(500, 160, 1, f) + (solved ? '' : '');
    else s += `<rect x="330" y="90" width="340" height="230" fill="#f4e3bd" stroke="${OL()}" stroke-width="4"/><path d="M310,92 L500,10 L690,92 Z" fill="#c0392b" stroke="${OL()}" stroke-width="4"/>` + (t === 'carre' ? SHAPE.carre(420, 175, 0.55, f) : `<rect x="530" y="170" width="80" height="150" ${f}/>`);
    if (!solved) s += `<text x="${t === 'triangle' ? 560 : t === 'cercle' ? 500 : t === 'carre' ? 420 : 570}" y="${t === 'triangle' ? 250 : t === 'cercle' ? 178 : t === 'carre' ? 192 : 262}" text-anchor="middle" class="m-q">?</text>`;
    return svg(1000, 400, s);
  };
  const shapePic = (t) => svg(240, 200, SHAPE[t](120, 100, t === 'rectangle' ? 1.05 : 1.05, `fill="${SCOL[t] === '#fff7c2' ? '#ffd21a' : SCOL[t] === '#fff1a8' ? '#ff8a00' : SCOL[t]}" stroke="${OL()}" stroke-width="5" stroke-linejoin="round"`), 'm-opt');
  const tartPic = (o) => svg(240, 240, tart(120, 120, 95, o.n, o.equal, -1), 'm-opt');
  ACT._mathDraw = D;
  ACT._mathKit = { star, chair, sitter, emptySeat, svg, floor, tart, sector };

  const blankState = () => ({ on: [], moved: 0, jumps: [], extra: 0, circled: [], lift: [-1, -1], aligned: false });
  // how far a tap-to-add picture can go (an animal goes inside, a cube is laid, two dogs pair up, a round of kibble…)
  const INC = { yard: p => p.pic.a, bars: p => p.pic.max, pairs: p => Math.floor(p.pic.n / 2), share: p => p.pic.T / p.pic.g };
  ACT._mathInc = INC;

  ACT.math = {
    init(step, api) {
      const lv = U.clamp(MA.level(api.ctx.numMax) - (api.support ? 1 : 0), 0, 3);
      const specs = MA.forLevel(step.problems, lv);
      const ps = specs.map(sp => MA.make(sp, api.rng, { numMax: api.ctx.numMax }));
      return { ps: ps, i: 0, phase: 'q', m: blankState(), hint: '', numMax: api.ctx.numMax, lv: lv };
    },
    render(el, step, st, api) {
      const p = st.ps[st.i];
      if (!p) {
        const last = st.ps[st.ps.length - 1];
        el.innerHTML = `<div class="math m-done">${last ? D[last.pic.type] ? D[last.pic.type](last, blankState(), true) : '' : ''}<p class="q">${W.words(W.endMsg(api.byBand(step.done) || 'Bravo ! Tout est prêt pour le spectacle.', !st.shown && !st.ps.some(x => x.missed) && !W.anyMiss(st)))}</p></div>`;
        W.bindReadText(el); return;
      }
      const solved = st.phase !== 'q';
      const pic = D[p.pic.type] ? D[p.pic.type](p, st.m, solved) : '';
      const tools = solved ? '' : p.pic.type === 'ribbon' ? `<div class="m-tools">${[1, 2, 5, 10].map(j => `<button class="chip m-j" data-j="${j}">+${j}</button>`).join('')}<button class="chip m-reset" aria-label="Recommencer">↺</button></div>`
        : p.pic.type === 'rows' ? `<div class="m-tools"><button class="chip m-add">+ une rangée</button><button class="chip m-del" ${st.m.extra ? '' : 'disabled'}>−</button></div>`
        : p.pic.type === 'clock' && p.pic.walk ? `<div class="m-tools">${[5, 10].map(j => `<button class="chip m-cj" data-j="${j}">+${j} min</button>`).join('')}<button class="chip m-reset" aria-label="Recommencer">↺</button></div>`
        : p.pic.align ? `<div class="m-tools"><button class="chip m-align ${st.m.aligned ? 'on' : ''}">${st.m.aligned ? '↺' : 'Aligne'}</button></div>`
        : ['stars', 'tenframe', 'bars', 'segs', 'yard', 'match', 'pairs', 'share', 'coins1', 'tens', 'purse', 'change', 'week', 'leaves', 'pgraph', 'bgraph', 'grid'].indexOf(p.pic.type) >= 0 ? `<div class="m-tools"><button class="chip m-reset" aria-label="Recommencer">↺</button></div>` : '';
      const ex = st.phase === 'explain' ? p.explain : null;
      const cur = ex || p;
      const tiles = st.phase === 'next' ? '' : (!ex && p.pics) ? W.options(p.opts.map(o => ({ html: o.shape ? shapePic(o.shape) : tartPic(o.tart) })))
        : `<div class="m-tiles ${cur.opts.some(o => o.t.length > 16) ? 'long' : ''}">${W.options(cur.opts.map(o => o.t), 'text', true)}</div>`;
      const dots = `<div class="round-dots">${st.ps.map((_, k) => `<span class="${k < st.i ? 'on' : k === st.i ? 'cur' : ''}"></span>`).join('')}</div>`;
      const isLast = st.i === st.ps.length - 1, freshNext = !isLast && st.ps[st.i + 1].fresh;
      const doIt = st.phase === 'q' && p.manip ? `<p class="m-do">${/^Touche/.test(p.manip) ? '👆 ' : ''}${W.words(p.manip)}</p>` : '';   // what to do on the picture
      el.innerHTML = `<div class="math">${dots}<div class="m-stage">${pic}${tools}${doIt}</div><div class="m-talk">` +
        (p.fresh && st.phase === 'q' ? `<p class="m-again">${W.words('Encore un, pour t’entraîner !')}</p>` : '') +
        (solved && st.reveal ? `<p class="m-shown">${W.words('La réponse : ' + st.reveal)}</p>` : '') +
        (solved ? `<p class="m-cons">${W.words(p.cons)}</p>` : `<p class="m-intro">${W.words(p.intro)}</p>`) +
        (st.phase === 'next' ? (p.frame && st.lv >= 3 ? `<p class="m-say">${W.words('À l’oral :')}</p>` + W.frame(p.frame) : '') + `<button class="btn big m-next">${isLast ? 'Terminé !' : freshNext ? 'Encore un !' : 'Continuer'}</button>`
          : `<p class="q">${W.words(cur.q)}</p>` + (!ex && p.pics ? '' : `<button class="trad-btn" type="button">🔤 Traduire</button>`) + tiles) +
        (st.hint ? `<p class="m-hint">💡 ${W.words(st.hint)}</p>` : '') + `</div></div>`;
      W.bindReadText(el);
      const box = U.$('.math', el);
      // ---- working on the picture ----
      const pic$ = U.$('.m-pic', box);
      if (pic$ && !solved) pic$.addEventListener('click', (e) => {
        const g = e.target.closest('.m-hit'); if (!g) return;
        const m = st.m;
        if (g.dataset.chair != null) { const i = +g.dataset.chair, k = m.on.indexOf(i); if (k >= 0) m.on.splice(k, 1); else if (m.on.length < p.pic.stars) m.on.push(i); else W.toast(false, 'Il n’y a plus d’étoiles.'); }
        else if (g.dataset.wait != null) { if (m.moved < p.pic.add) m.moved++; }
        else if (g.dataset.row != null) { const i = +g.dataset.row, k = m.circled.indexOf(i); if (k >= 0) m.circled.splice(k, 1); else m.circled.push(i); }
        else if (g.dataset.tart != null) { const sl = e.target.closest('[data-slice]'); if (sl) m.lift[+g.dataset.tart] = +sl.dataset.slice; }
        else if (g.dataset.tog != null) { const i = +g.dataset.tog, k = m.on.indexOf(i), lim = p.pic.lim; if (k >= 0) m.on.splice(k, 1); else if (lim == null || m.on.length < lim) m.on.push(i); else W.toast(false, p.pic.limMsg || 'Il n’y en a plus.'); }
        else if (g.dataset.inc != null) { const mx = INC[p.pic.type] ? INC[p.pic.type](p) : 99; if (m.moved < mx) m.moved++; }
        api.save(); api.rerender();
      });
      U.$$('.m-j', box).forEach(b => b.addEventListener('click', () => { const j = +b.dataset.j, pos = p.pic.have + st.m.jumps.reduce((a, x) => a + x, 0); if (pos + j > p.pic.need) { W.toast(false, 'Trop loin !'); return; } st.m.jumps.push(j); api.save(); api.rerender(); }));
      U.$$('.m-cj', box).forEach(b => b.addEventListener('click', () => { const tot = st.m.jumps.reduce((a, x) => a + x, 0); if (tot + (+b.dataset.j) > 60) { W.toast(false, 'Trop loin !'); return; } st.m.jumps.push(+b.dataset.j); api.save(); api.rerender(); }));
      U.$$('.m-align', box).forEach(b => b.addEventListener('click', () => { st.m.aligned = !st.m.aligned; api.save(); api.rerender(); }));
      U.$$('.m-reset', box).forEach(b => b.addEventListener('click', () => { st.m = blankState(); api.save(); api.rerender(); }));
      U.$$('.m-add', box).forEach(b => b.addEventListener('click', () => { if (st.m.extra < 3) st.m.extra++; api.save(); api.rerender(); }));
      U.$$('.m-del', box).forEach(b => b.addEventListener('click', () => { if (st.m.extra > 0) st.m.extra--; st.m.circled = st.m.circled.filter(i => i < p.pic.rows + st.m.extra); api.save(); api.rerender(); }));
      // ---- answering ----
      const lock = W.roundLock(), at = st.i + ':' + st.phase;
      U.$$('.opt', box).forEach(b => b.addEventListener('click', () => {
        if (lock.busy() || st.i + ':' + st.phase !== at) return;
        const o = cur.opts[+b.dataset.i]; if (!o) return;
        W.track(api, st, 'p' + st.i + (ex ? 'x' : ''), [ex ? 'm:explain' : 'm:' + p.kind], !!o.ok);
        if (!ex) W.track(api, st, 'r' + st.i, ['m:read'], !(ARA.skills && ARA.skills.isReadError(o)));
        if (!o.ok) {
          lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600);
          if (!ex) p.missed = true;
          st.hint = o.hint || 'Regarde encore l’image.';
          if (W.spent(st, 'p' + st.i + (ex ? 'x' : ''))) {          // second miss: the answer is shown, then the story goes on
            lock.done = true; U.$$('.opt', box).forEach(x => { x.disabled = true; });
            const okI = cur.opts.findIndex(x => x.ok);
            api.wrong('Lis l’indice.'); W.showAnswer(U.$('.opt[data-i="' + okI + '"]', box));
            st.shown = (st.shown || 0) + 1; st.reveal = cur.opts[okI].t;
            if (!ex && !p.fresh) { const f = MA.make(p.spec, api.rng, { numMax: st.numMax }); f.fresh = true; st.ps.splice(st.i + 1, 0, f); }
            st.phase = (!ex && p.explain) ? 'explain' : 'next'; if (!ex) st.hint = '';
            if (st.phase === 'next' && st.i === st.ps.length - 1) api.complete();
            api.save(); api.later(() => api.rerender(), 1900); return;
          }
          api.save(); api.wrong('Lis l’indice.'); api.rerender(); return;
        }
        lock.done = true; b.classList.add('right'); W.toast(true); st.hint = ''; st.reveal = '';
        if (!ex && p.missed && !p.fresh) { const f = MA.make(p.spec, api.rng, { numMax: st.numMax }); f.fresh = true; st.ps.splice(st.i + 1, 0, f); }
        st.phase = (!ex && p.explain) ? 'explain' : 'next';
        if (st.phase === 'next' && st.i === st.ps.length - 1) api.complete();
        api.save(); api.later(() => api.rerender(), 450);
      }));
      U.$$('.m-next', box).forEach(b => b.addEventListener('click', () => { st.i++; st.phase = 'q'; st.m = blankState(); st.hint = ''; st.reveal = ''; api.save(); api.rerender(); }));
      if (st.phase === 'next' && st.i === st.ps.length - 1) api.complete();     // after a tutor « accept »
    },
    answers: (step, st) => { const p = st.ps[st.i]; return p ? p.say : []; },
    text: (step, st) => { const p = st.ps[st.i]; return p ? p.intro + ' ' + p.q : ''; },
    tutorInfo(step, st) {
      const p = st.ps[st.i]; if (!p) return '';
      const okO = p.opts.find(o => o.ok);
      return `<div class="m-tutor"><p><b>Problem</b> <span class="muted">(${U.esc(p.std)})</span>${p.fresh ? ' · <i>fresh example after a miss</i>' : ''}</p><p>${U.esc(p.en)}</p>` +
        `<p><b>Answer:</b> ${U.esc(FR.typo(okO.t))}</p><p class="muted">If the child picks…</p><ul>${p.opts.filter(o => !o.ok).map(o => `<li><b>${U.esc(FR.typo(o.t))}</b> → ${U.esc(FR.typo(o.hint || ''))}</li>`).join('')}</ul>` +
        (p.explain ? `<p class="muted">Then « ${U.esc(FR.typo(p.explain.q))} » — any sound strategy is accepted; you can accept a spoken explanation.</p>` : '') + `</div>`;
    },
    tutorButtons(step, st) {
      const p = st.ps[st.i]; if (!p) return [];
      const b = [{ id: 'fresh', label: 'New example (same kind)', fn: (s) => { const f = MA.make(p.spec, U.rng((Date.now() >>> 0) || 7), { numMax: s.numMax }); f.fresh = p.fresh; s.ps[s.i] = f; s.phase = 'q'; s.m = blankState(); s.hint = ''; } }];
      if (st.phase === 'explain') b.push({ id: 'accept', label: 'Accept the spoken explanation', fn: (s) => { s.phase = 'next'; s.hint = ''; } });
      return b;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
