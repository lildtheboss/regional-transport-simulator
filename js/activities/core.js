/* Activity registry and shared student-facing widgets. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util, A = ARA.art, FR = ARA.fr;
  const ACT = ARA.acts = {};
  const W = ARA.widgets = {};

  W.esc = U.esc;
  // Record mastery for the FIRST attempt only of each tag (a later correct answer after a miss is not counted)
  W.track = function (api, st, tag, keys, ok, read) {
    st._trk = st._trk || {};
    if (st._trk[tag]) return;
    st._trk[tag] = 1;
    (keys || []).filter(Boolean).forEach(k => api.item(k, ok));
    if (read && W.readCredit) W.readCredit(api, st, tag, ok, read);   // a reading question also moves the reading ladder (once)
  };
  /* WHAT THE CHILD JUST DID, kept for the quiz after the mission: one tap round as a quiz question, the same words and
     the same choices (q: { text, opts + ans | textOpts + right [+ pic], keys, say }; miss: the child missed it there).
     The quiz asks it again as it was, the missed ones first. */
  W.played = function (api, step, tag, q, miss) {
    if (!q || !q.text || !api || !api.s || !ARA.progress || !ARA.progress.did) return;
    if (q.textOpts ? q.textOpts.indexOf(q.right) < 0 : !(q.opts && q.opts[q.ans])) return;
    try { ARA.progress.did(api.s, { kind: 'round', id: (step.id || step.type) + ':' + tag, act: step.type, miss: !!miss, r: JSON.parse(JSON.stringify(q)) }); } catch (e) { /* not kept */ }
  };
  W.pic = function (spec, opts) {
    if (typeof spec === 'string' && /^i:/.test(spec)) return `<span class="ico-pic">${A.icon(spec.slice(2))}</span>`;   // the custom icon set
    if (spec && spec.person) {
      const base = spec.person === 'self' ? (ARA.store.active().profile.avatar) : ARA.characters[spec.person];
      return A.person(Object.assign({}, base, { outfit: spec.outfit || base.outfit, expr: spec.expr || 'sourire' }), { vb: '-6 -8 212 312' });
    }
    if (spec && spec.scene) return A.scene(Object.assign({ bg: 'parc', card: true }, spec.scene)).svg;   // an answer card: the things are drawn bigger
    return A.item(spec, opts || {});
  };

  /* Brief French feedback (never spoken aloud — visual only). ONE rule: what the child sees follows the recorded result.
     W.toast(true, msg)    praise, green — only for an answer that was right (a specific msg when there is one: W.praise)
     W.toast(false, msg)   a cue to try again, red
     W.toast('info', msg)  neutral (the answer shown after the second miss, the ladder going back, a step to finish)
     After W.showAnswer (the second miss) no praise can appear until the next question opens (W.clearToast), so a
     late « Bravo ! » from any code path is impossible: the toast stays the neutral « Voici la bonne réponse. ». */
  const GOOD = ['Bravo !', 'Oui !', 'Super !', 'Bien joué !', 'Exact !'];
  const TRY = ['Regarde encore.', 'Relis l’indice.', 'Presque ! Essaie encore.', 'Pas tout à fait.'];
  W._quiet = 0;
  W.toast = function (ok, msg) {
    if (ok === true && Date.now() < W._quiet) return;           // the answer was just shown: no praise for this question
    const t = U.$('#toast');
    if (!t) return;
    t.textContent = FR.typo(msg || (ok === true ? GOOD[Math.floor(Math.random() * GOOD.length)] : ok === 'info' ? '' : TRY[Math.floor(Math.random() * TRY.length)]));
    if (!t.textContent) return;
    t.className = 'toast show ' + (ok === true ? 'ok' : ok === 'info' ? 'info' : 'no');
    clearTimeout(W._tt);
    W._tt = setTimeout(() => { t.className = 'toast'; }, Math.max(1600, 70 * t.textContent.length));   // a hint stays long enough to read
  };
  // a new question is on screen: the last feedback goes away and praise is possible again
  W.clearToast = function () { W._quiet = 0; clearTimeout(W._tt); const t = U.$('#toast'); if (t) t.className = 'toast'; };
  // the answer of a question shown after the second miss: was it in the last moments (a step completing now is quiet)?
  W.shownRecently = () => Date.now() - (W._shownAt || 0) < 2600;
  // an end panel after a miss keeps its message but drops the praise word (« Bravo ! Le décor est prêt. » → « Le décor est prêt. »)
  W.endMsg = (msg, allOk) => allOk ? msg : String(msg || '').replace(/^\s*(Bravo|Super|Bien joué|Génial)\s*!\s*/i, '');
  W.anyMiss = (st) => Object.keys((st && st._mt) || {}).some(k => st._mt[k] > 0);
  /* Specific praise: « Oui ! » and the answer itself (« Oui : un manteau bleu ! », « Oui ! Il pleut très fort. »). */
  W.praise = function (ans) {
    const a = String(ans == null ? '' : ans).trim();
    if (!a || a.length > 90) return 'Oui !';
    if (/[.!?…»]$/.test(a)) return 'Oui ! ' + FR.cap(a);
    return 'Oui : ' + a + ' !';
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
    if (ctx === 'quiz') return set.quizSounds ? (set.sounds || 'sons') : 'off';
    // the text a child reads to answer stays clean; colours, silent letters and syllables are one tap away in the
    // sentence view (the magnifier beside a sentence), which opens with the child's « Lecture en couleurs » setting
    return ctx === 'focus' ? (set.sounds || 'sons') : 'off';
  };
  W.soundLine = function (sentence) {
    const PH = ARA.phonics, toks = PH.tokens(FR.typo(sentence)), nexts = PH.nextWords(toks);
    let k = -1, prev = null;
    return toks.map(t => {
      if (t.space) { const gap = prev && prev.nx ? PH.linkHtml(prev.w, prev.nx) : t.space; prev = null; return gap; }
      if (t.punct) { prev = null; return U.esc(t.punct); }
      k++; prev = { w: t.word, nx: nexts[k] };
      return `<span class="w" data-w="${U.esc(t.word)}">${PH.soundHtml(t.word, nexts[k])}</span>`;     // tap a word: its meaning (lessons)
    }).join('');
  };
  W.readText = function (text, cls, ctx) {
    const sents = ARA.phonics.sentences(text);
    return `<div class="readtext rt-${W.soundMode(ctx)} ${cls || ''}">` + sents.map((s, i) => `<span class="sent" data-sent="${U.esc(s)}">${W.soundLine(s)}${W.zoomBtn ? W.zoomBtn(i) : ''}</span>`).join(' ') + `</div>`;
  };
  /* Answer lock for one drawn round: once a right answer is accepted, further taps (the same picture twice, or a
     second picture) do nothing until the next round is drawn. A wrong answer leaves it open for the retry.
     Usage: const lock = W.roundLock(); … if (lock.done) return; … if (right) lock.done = true; */
  /* busy(): the round is answered, or a miss was just counted (a rapid double tap on a wrong answer is ONE miss) */
  const mono = () => (root.performance && root.performance.now ? root.performance.now() : Date.now());   // not moved by the device clock
  W.roundLock = () => ({ done: false, until: 0, hold() { this.until = mono() + 450; }, busy() { return this.done || mono() < this.until; } });
  /* TWO TRIES. A child may miss a question once (a hint helps); the second miss on the same question shows the right
     answer and moves on, with no credit (the first attempt is already recorded as a miss). Tapping every choice until
     one works is not possible. W.spent(st, key) counts a miss and says whether the tries are used up. */
  W.TRIES = 2;
  W.spent = function (st, key) { st._mt = st._mt || {}; st._mt[key] = (st._mt[key] || 0) + 1; return st._mt[key] >= W.TRIES; };
  W.missesOf = (st, key) => (st._mt || {})[key] || 0;
  W.showAnswer = function (elx, msg) {
    if (elx) elx.classList.add('right', 'shown');
    W._shownAt = Date.now(); W._quiet = Date.now() + 2600;     // until the next question opens: no praise, no celebration
    setTimeout(() => W.toast('info', msg || 'Voici la bonne réponse.'), 0);   // after the miss message
  };
  /* Story pictures for short answers (« la lampe », « le garçon »…): the girl is the child's own character, the boy with
     the basket is Sami, the little spectator is Léo. W.storyKey('Le petit garçon.') → 'enfant'; null when there is no picture. */
  const STORY_KEYS = { 'fille': 'fille', 'garçon': 'garcon', 'petit garçon': 'enfant', 'enfant': 'enfant', 'petit spectateur': 'enfant',
    'lampe': 'lampe', 'bateau': 'bateau', 'boîte': 'boite', 'panier': 'panier', 'lune': 'lune', 'tabouret': 'tabouret', 'voile': 'voile' };
  W.storyKey = function (txt) {
    const s = String(txt).toLowerCase().replace(/[.!?]+$/, '').trim().replace(/^(le |la |les |l’|l'|un |une )/, '');
    return STORY_KEYS[s] || null;
  };
  W.storyIcon = function (key) {
    const X = A.story, svg = (vb, body) => `<svg viewBox="${vb}" class="story-ico" aria-hidden="true">${body}</svg>`;
    const who = (p) => p ? A.person(p) : '';
    switch (key) {
      case 'fille': { const st = ARA.store && ARA.store.active(); return who(st && st.profile && st.profile.avatar); }
      case 'garcon': return who(ARA.characters.sami);
      case 'enfant': return who(ARA.characters.leo);
      case 'lampe': return svg('-28 -60 150 76', X.beam(50, -18, 118, -18, 26) + X.lamp(0, 0, 0));
      case 'bateau': return svg('-80 -128 160 172', X.boat(0, 0, false));
      case 'voile': return svg('-80 -128 160 172', X.boat(0, 0, true));
      case 'boite': return svg('-56 -80 112 90', X.box(0, 0));
      case 'lune': return svg('-50 -50 100 100', X.moon(0, 0));
      case 'tabouret': return svg('-50 -70 100 76', X.stool(0, 0));
      case 'panier': return W.pic('panier');
    }
    return null;
  };
  W.bindReadText = function (rootEl, opts) {
    // the magnifier beside a sentence opens the sentence view (a tap on a word shows its meaning instead)
    const open = (s) => { if (opts && opts.onOpen) opts.onOpen(s); ARA.ui.openFocus(s.dataset.sent, opts); };
    U.$$('.sent', rootEl).forEach(s => s.addEventListener('click', (e) => { if (s.classList.contains('ev-on') && !e.target.closest('.sent-zoom')) return; if (e.target.closest('.sent-zoom') || e.detail === 0 || !s.querySelector('.sent-zoom')) { e.stopPropagation(); open(s); } }));
  };
  /* Story paragraph: plain, readable text (no sound colours, no crossed-out letters). Each sentence opens the focused
     sentence view; each word carries its position in `spoken` so read-aloud can highlight the word being read. */
  W.trackText = function (text, cls, at, o) {
    const PH = ARA.phonics, sents = PH.sentences(text), spoken = sents.join(' ');
    let pos = 0;
    const html = sents.map((s, i) => {
      const words = PH.tokens(FR.typo(s)).map(t => {
        if (t.space) return t.space;
        if (t.punct) return U.esc(t.punct);
        const c = spoken.indexOf(t.word, pos); if (c >= 0) pos = c + t.word.length;
        return `<span class="tw w" data-c="${c}" data-w="${U.esc(t.word)}">${U.esc(t.word)}</span>`;
      }).join('');
      return `<span class="sent ${i === at ? 'was' : ''} ${o && o.ev ? 'ev-on' : ''}" data-i="${i}" data-sent="${U.esc(s)}">${words}${W.zoomBtn ? W.zoomBtn(i) : ''}</span>`;
    }).join(' ');
    return { html: `<div class="readtext rt-off story-plain ${cls || ''}">${html}</div>`, spoken };
  };
  // Highlight the word at char index c inside a W.trackText block (null clears)
  W.trackWord = function (rootEl, c) {
    let best = null;
    U.$$('.tw', rootEl).forEach(w => { w.classList.remove('tw-on'); if (c != null && +w.dataset.c >= 0 && +w.dataset.c <= c) best = w; });
    if (best) best.classList.add('tw-on');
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
  W.options = function (opts, kind, words) {
    if (kind === 'text' && words && W.textOpts) return W.textOpts(opts);     // lessons: tap a word for its meaning, ✓ to answer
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
    if (sc.front) s += sc.front;   // raw props drawn in front of everyone (the upgraded displays of a place)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" class="scene" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
