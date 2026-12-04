/* Activity registry and shared student-facing widgets. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util, A = ARA.art, FR = ARA.fr;
  const ACT = ARA.acts = {};
  const W = ARA.widgets = {};

  W.esc = U.esc;
  // Record mastery for the FIRST attempt only of each tag (a later correct answer after a miss is not counted)
  W.track = function (api, st, tag, keys, ok) {
    st._trk = st._trk || {};
    if (st._trk[tag]) return;
    st._trk[tag] = 1;
    (keys || []).filter(Boolean).forEach(k => api.item(k, ok));
  };
  W.pic = function (spec, opts) {
    if (spec && spec.person) {
      const base = spec.person === 'self' ? (ARA.store.active().profile.avatar) : ARA.characters[spec.person];
      return A.person(Object.assign({}, base, { outfit: spec.outfit || base.outfit, expr: spec.expr || 'sourire' }), { vb: '-6 -8 212 312' });
    }
    if (spec && spec.scene) return A.scene(Object.assign({ bg: 'parc' }, spec.scene)).svg;
    return A.item(spec, opts || {});
  };

  // Brief French feedback (never spoken aloud — visual only)
  const GOOD = ['Bravo !', 'Oui !', 'Super !', 'Bien joué !', 'Exact !'];
  const TRY = ['Regarde encore.', 'Relis l’indice.', 'Presque ! Essaie encore.', 'Pas tout à fait.'];
  W.toast = function (ok, msg) {
    const t = U.$('#toast');
    if (!t) return;
    t.textContent = FR.typo(msg || (ok ? GOOD[Math.floor(Math.random() * GOOD.length)] : TRY[Math.floor(Math.random() * TRY.length)]));
    t.className = 'toast show ' + (ok ? 'ok' : 'no');
    clearTimeout(W._tt);
    W._tt = setTimeout(() => { t.className = 'toast'; }, 1600);
  };

  /* Reading text: each sentence is tappable to open the focus reader (tutor phonics tools).
     Returns HTML. */
  /* Reading text: every word is sound-coded (coloured letter groups, silent letters red and crossed out) like
     « La lune en papier ». The child's setting (Tutor › Levels › Lecture en couleurs) picks the layer:
     rt-sons (colours + silent letters), rt-muettes (silent letters only), rt-off (plain). */
  /* ctx 'quiz' (La course / Le grand quiz questions): plain text unless the tutor turned on
     « Sound colours in quizzes » for this child (Tutor › Levels; off by default). */
  W.soundMode = function (ctx) {
    const s = ARA.store && ARA.store.active(); const set = s ? ARA.store.effective(s) : {};
    if (ctx === 'quiz' && !set.quizSounds) return 'off';
    return set.sounds || 'sons';
  };
  W.soundLine = function (sentence) {
    const toks = ARA.phonics.tokens(FR.typo(sentence));
    const words = toks.filter(t => t.word);
    let k = -1;
    return toks.map(t => { if (t.space) return t.space; if (t.punct) return U.esc(t.punct); k++; const nx = words[k + 1] ? words[k + 1].word : null; return ARA.phonics.soundHtml(t.word, nx); }).join('');
  };
  W.readText = function (text, cls, ctx) {
    const sents = ARA.phonics.sentences(text);
    return `<div class="readtext rt-${W.soundMode(ctx)} ${cls || ''}">` + sents.map((s, i) => `<span class="sent" data-sent="${U.esc(s)}" role="button" tabindex="0">${W.soundLine(s)}</span>`).join(' ') + `</div>`;
  };
  W.bindReadText = function (rootEl) {
    U.$$('.sent', rootEl).forEach(s => s.addEventListener('click', (e) => { e.stopPropagation(); ARA.ui.openFocus(s.dataset.sent); }));
  };

  /* Tap-or-drag: every draggable element also works with two taps
     (tap the item, then tap the destination). */
  W.dragTap = function (container, opts) {
    // opts: itemSel, dropSel, onDrop(itemEl, dropEl, point), onSelect(itemEl)
    let sel = null, drag = null;
    const clear = () => { U.$$(opts.itemSel, container).forEach(x => x.classList.remove('selected')); container.classList.remove('has-sel'); sel = null; };
    container.addEventListener('pointerdown', (e) => {
      const it = e.target.closest(opts.itemSel);
      if (!it || !container.contains(it) || it.classList.contains('locked')) return;
      drag = { el: it, x: e.clientX, y: e.clientY, moved: false, ghost: null, id: e.pointerId };
    });
    container.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 10) {
        drag.moved = true;
        const r = drag.el.getBoundingClientRect();
        const g = drag.el.cloneNode(true);
        g.classList.add('drag-ghost'); g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
        document.body.appendChild(g); drag.ghost = g; drag.ox = e.clientX - r.left; drag.oy = e.clientY - r.top;
        try { container.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
        clear(); drag.el.classList.add('dragging'); container.classList.add('has-sel');
      }
      if (drag.moved) { drag.ghost.style.left = (e.clientX - drag.ox) + 'px'; drag.ghost.style.top = (e.clientY - drag.oy) + 'px'; e.preventDefault(); }
    });
    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      if (d.moved) {
        d.ghost.remove(); d.el.classList.remove('dragging'); container.classList.remove('has-sel');
        const under = document.elementFromPoint(e.clientX, e.clientY);
        const drop = under && under.closest(opts.dropSel);
        if (drop) opts.onDrop(d.el, drop, { x: e.clientX, y: e.clientY });
        return;
      }
    };
    container.addEventListener('pointerup', end);
    container.addEventListener('pointercancel', (e) => { if (drag && drag.ghost) drag.ghost.remove(); drag = null; container.classList.remove('has-sel'); });
    container.addEventListener('click', (e) => {
      const it = e.target.closest(opts.itemSel);
      if (it && container.contains(it) && !it.classList.contains('locked')) {
        if (sel === it) { clear(); return; }
        clear(); sel = it; it.classList.add('selected'); container.classList.add('has-sel');
        if (opts.onSelect) opts.onSelect(it);
        return;
      }
      const drop = e.target.closest(opts.dropSel);
      if (drop && sel) { const s = sel; clear(); opts.onDrop(s, drop, { x: e.clientX, y: e.clientY }); }
    });
    return { clear };
  };

  // Drag one thing somewhere (a fruit into the basket, back out to the shelf). A plain tap (or Enter) still works.
  // opts: onDrop(elementUnderFinger, point) → true if it landed somewhere useful; onTap()
  W.dragItem = function (el, opts) {
    let d = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      d = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false, g: null };
      try { el.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
    });
    el.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) {
        d.moved = true; const r = el.getBoundingClientRect();
        d.g = el.cloneNode(true); d.g.classList.add('drag-ghost'); d.g.style.width = r.width + 'px'; d.g.style.height = r.height + 'px';
        d.ox = e.clientX - r.left; d.oy = e.clientY - r.top; document.body.appendChild(d.g); el.classList.add('dragging');
        document.body.classList.add('is-dragging');
      }
      if (d.moved) { d.g.style.left = (e.clientX - d.ox) + 'px'; d.g.style.top = (e.clientY - d.oy) + 'px'; e.preventDefault(); }
    });
    const end = (e, cancel) => {
      if (!d || e.pointerId !== d.id) return;
      const x = d; d = null;
      if (!x.moved) { if (!cancel) { el.dataset.tapped = '1'; opts.onTap && opts.onTap(); } return; }
      x.g.style.display = 'none'; el.classList.remove('dragging'); document.body.classList.remove('is-dragging');
      const under = cancel ? null : document.elementFromPoint(e.clientX, e.clientY);
      x.g.remove();
      if (under) opts.onDrop(under, { x: e.clientX, y: e.clientY });
    };
    el.addEventListener('pointerup', (e) => end(e, false));
    el.addEventListener('pointercancel', (e) => end(e, true));
    el.addEventListener('click', (e) => { if (el.dataset.tapped) { delete el.dataset.tapped; return; } if (e.detail === 0 && opts.onTap) opts.onTap(); });
  };

  // Option cards (pictures or text) — returns HTML
  W.options = function (opts, kind) {
    return `<div class="opts n${opts.length}">` + opts.map((o, i) => `<button class="opt" data-i="${i}">${kind === 'text' ? `<span class="opt-text">${U.esc(FR.typo(o))}</span>` : (o.html || W.pic(o))}</button>`).join('') + `</div>`;
  };

  // Sentence frame for speaking (visual only)
  W.frame = function (frame) {
    return `<div class="frame">${U.esc(FR.typo(frame)).replace(/___/g, '<span class="blank">&nbsp;</span>')}</div>`;
  };

  // Scene picture from a story scene spec
  W.storyScene = function (sc, student, ls) {
    sc = sc || {};
    let s = A.background(sc.bg || 'place');
    if (sc.weather) s += A.weather(sc.weather);
    if (sc.svg) s += sc.svg; // raw props drawn behind the people (e.g. the story stage props)
    const ppl = sc.people || [];
    const n = ppl.length;
    ppl.forEach((p, i) => {
      const who = p.who === 'self' ? Object.assign({}, student.profile.avatar) : Object.assign({}, ARA.characters[p.who] || {});
      if (p.outfit) who.outfit = p.outfit;
      if (p.outfitFrom && ls && ls[p.outfitFrom]) who.outfit = ls[p.outfitFrom];
      who.expr = p.expr || 'sourire';
      const x = p.x != null ? p.x : (1000 / (n + 1)) * (i + 1);
      const h = p.h || 330;
      s += `<svg x="${x - h * 0.33}" y="${(p.y || 470) - h}" width="${h * 0.66}" height="${h}" viewBox="-6 -8 212 312">${A.person(who, { raw: true })}</svg>`;
    });
    (sc.items || []).forEach(it => {
      let spec = it.spec;
      if (it.from && ls && ls[it.from]) spec = ls[it.from];
      if (!spec) return;
      const arr = Array.isArray(spec) ? spec : [spec];
      arr.forEach((sp, k) => {
        const p = A.parse(sp);
        if (p.n != null && p.n > 1) { const g = A.groupInner(p); const w = it.w || 180; const scale = w / g.w; s += `<g transform="translate(${it.x + k * (w + 10)} ${it.y}) scale(${scale})">${g.svg}</g>`; }
        else s += A.place(p, (it.x || 500) + k * ((it.w || 110) + 8), it.y || 360, it.w || 110);
      });
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" class="scene" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
