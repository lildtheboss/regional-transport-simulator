/* THE WORD CARD (children's side) and the « Les voyelles » screen.
   · One tap on a French word, anywhere a child reads in a lesson (passage, clue, question, written answer choice):
     a small card with its English meaning IN THAT SENTENCE first, then the French word (js/core/gloss.js › meaning).
     The page stays visible behind it; closing it changes nothing: same question, same choice, same progress.
   · A word tap is caught before anything else, so it can never answer a question or move the lesson on. Written
     An answer tile, or a sentence that can be chosen as evidence, IS the answer: one tap answers. To see the meaning of a
     word inside one, tap « Traduire » first: the next word tap opens its card instead (and never answers).
   · Silent: the 🔊 button appears only when the tutor has turned read-aloud on for this child. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  if (typeof document === 'undefined') return;
  const U = ARA.util, GL = ARA.gloss, RD = ARA.reading, W = ARA.widgets, ST = ARA.store;
  const UI = ARA.ui = ARA.ui || {};
  const KID = '.lesson-screen, #voy';
  let card = null, onWord = null;
  const ctxOf = (w) => {
    const box = w.closest('.sent, .opt-text, .rq, .q, .prompt, .frame, .task-q, .seq-cap, .rd-frame, .readtext, .note-card, .voy-say, p') || w.parentElement;
    const ws = U.$$('.w[data-w]', box);
    return { words: ws.map(x => x.dataset.w), i: ws.indexOf(w), box: box };
  };
  const close = () => { if (card) card.classList.remove('show'); if (onWord) onWord.classList.remove('wc-on'); onWord = null; };
  UI.closeWordCard = () => { close(); UI.trad = false; };
  UI.wordCardOpen = () => !!(card && card.classList.contains('show'));
  function show(w) {
    if (!card) { card = U.h('<div id="wordcard" class="wordcard" role="dialog" aria-label="Sens du mot"></div>'); document.body.appendChild(card); }
    const c = ctxOf(w), m = GL.meaning(c.words, c.i) || { fr: w.dataset.w, en: null };
    const s = ST.active(), set = s ? ST.effective(s) : {}, voice = !!(set.voice && ARA.audio && ARA.audio.available());
    const sent = (w.closest('.sent') || {}).dataset;
    close(); onWord = w; w.classList.add('wc-on');
    card.innerHTML = `<button class="wc-x" aria-label="Fermer">✕</button><div class="wc-en">${m.en ? U.esc(m.en) : '?'}</div><div class="wc-fr">${U.esc(m.fr)}</div>` +
      (m.en ? '' : '<div class="wc-ask">Demande à ton tuteur ou ta tutrice.</div>') +
      `<div class="wc-row">${voice ? '<button class="wc-btn" id="wc-say">🔊</button>' : ''}${sent && sent.sent ? '<button class="wc-btn" id="wc-more">Atelier du mot</button>' : ''}</div>`;
    card.classList.add('show');
    // near the word, never off the screen
    const r = w.getBoundingClientRect(), cw = Math.min(280, window.innerWidth - 16);
    card.style.width = cw + 'px';
    // inside an answer choice the card goes ABOVE the word, so the « ✓ Je choisis » bar under it stays free
    const ch = card.offsetHeight, inOpt = !!w.closest('.opt'), below = inOpt && r.top - ch - 8 >= 8 ? false : r.bottom + 8 + ch < window.innerHeight;
    card.style.left = Math.round(U.clamp(r.left + r.width / 2 - cw / 2, 8, window.innerWidth - cw - 8)) + 'px';
    card.style.top = Math.round(below ? r.bottom + 8 : Math.max(8, r.top - ch - 8)) + 'px';
    card.querySelector('.wc-x').onclick = close;
    const sy = card.querySelector('#wc-say'); if (sy) sy.onclick = () => ARA.audio.say(m.fr.replace(/ … /g, ' '));
    const mo = card.querySelector('#wc-more'); if (mo) mo.onclick = () => { close(); UI.openFocus(sent.sent, { plain: !!w.closest('.story-plain'), word: w.dataset.w }); };
    const key = String(m.fr).toLowerCase();
    RD.looks = RD.looks || []; if (RD.looks.indexOf(key) < 0) RD.looks.push(key);
    if (RD.onLook) { try { RD.onLook(key); } catch (e) { /* the step may be gone */ } }
  }
  UI.wordCard = show;
  document.addEventListener('click', (e) => {
    const t = e.target; if (!t || !t.closest) return;
    const tb = t.closest('.trad-btn');
    if (tb && tb.closest(KID)) { e.stopPropagation(); e.preventDefault(); if (UI.wordCardOpen()) close(); UI.trad = !UI.trad; U.$$('.trad-btn').forEach(b => b.classList.toggle('on', !!UI.trad)); return; }
    const w0 = t.closest('.w[data-w]');
    // inside an answer (a tile, or a sentence to pick as evidence) a word is part of the answer, unless « Traduire » is on
    const inAns = !!(w0 && (w0.closest('.opt, .rc-card') || w0.closest('.sent.ev-on')));
    const w = inAns && !UI.trad ? null : w0, kidWord = !!(w && w.closest(KID) && !w.closest('.fr'));
    if (UI.wordCardOpen()) {
      if (t.closest('#wordcard')) return;
      close();
      if (!kidWord) { e.stopPropagation(); e.preventDefault(); return; }      // closing the card never answers anything
    }
    if (kidWord) { e.stopPropagation(); e.preventDefault(); if (inAns) { UI.trad = false; U.$$('.trad-btn').forEach(b => b.classList.remove('on')); } show(w); return; }
    // Traduire is on: a tap beside a word inside an answer does not answer either
    if (UI.trad && t.closest('.opt, .rc-card, .sent.ev-on') && t.closest(KID) && !t.closest('.sent-zoom')) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', close);
  if (U.on) U.on('view', close);

  // ---------- Les voyelles: open it whenever a child needs pronunciation practice ----------
  UI.openVoyelles = function (patId) {
    let v = U.$('#voy'); if (!v) { v = U.h('<div id="voy" class="voy-screen hidden" role="dialog" aria-label="Les voyelles"></div>'); document.body.appendChild(v); }
    const V = ARA.voyelles, F = ARA.soundFamilies || {}, s = ST.active();
    let st = patId && V.byId[patId] ? W.voyInit(V.byId[patId], U.rng(Date.now() >>> 0)) : null, tutor = false;
    const done = (s && s.voy) || {};
    const draw = () => {
      const p = st ? V.byId[st.pat] : null, fin = st && st.i >= st.qs.length;
      v.innerHTML = `<div class="voy-card"><header class="voy-top"><b>Les voyelles</b>${p ? '<button class="btn small ghost" id="v-all">← Tous les sons</button>' : ''}<span class="grow"></span><button class="tutor-btn" id="v-tutor">Tutor</button><button class="icon-btn" id="v-close" aria-label="Fermer">✕</button></header>` +
        (tutor ? `<div class="voy-tutor">${p ? W.voyCue(p) : '<p>Pick one sound. The child sees the spelling, <b>you</b> say it, you say it together, then the child finds it in a word and reads it in a phrase. No voice is played and nothing is recorded: it all works with the sound off.</p>'}</div>` : '') +
        (p ? `<div id="v-body"></div>${fin ? '<div class="row center-row"><button class="btn" id="v-again">Encore !</button><button class="btn ghost" id="v-other">Un autre son</button></div>' : ''}`
          : `<p class="voy-intro">${W.words('Choisis un son.')}</p><div class="voy-grid">${V.list.map(x => `<button class="voy-chip" data-p="${x.id}" style="--son:${(F[x.fams[0]] || [])[2] || '#0060b4'}"><b>${U.esc(x.sp)}</b><small>${U.esc(x.yes[0])}</small>${done[x.id] ? '<i>✓</i>' : ''}</button>`).join('')}</div>`) + `</div>`;
      U.$('#v-close', v).onclick = () => { close(); v.classList.add('hidden'); };
      U.$('#v-tutor', v).onclick = () => { tutor = !tutor; draw(); };
      const all = U.$('#v-all', v); if (all) all.onclick = () => { st = null; draw(); };
      const ot = U.$('#v-other', v); if (ot) ot.onclick = () => { st = null; draw(); };
      const ag = U.$('#v-again', v); if (ag) ag.onclick = () => { st = W.voyInit(V.byId[st.pat], U.rng(Date.now() >>> 0)); draw(); };
      U.$$('.voy-chip', v).forEach(b => b.onclick = () => { st = W.voyInit(V.byId[b.dataset.p], U.rng(Date.now() >>> 0)); draw(); });
      if (p) W.voy(U.$('#v-body', v), st, { wrong: (m) => W.toast(false, m), save: () => {}, rerender: draw,
        track: (tag, ok) => { if (s && !st['_t' + tag]) { st['_t' + tag] = 1; ARA.progress.record(ARA.progress.ensure(s).items, 'phon:' + p.fams[0], ok); } },
        done: () => { if (s) { s.voy = s.voy || {}; s.voy[p.id] = (s.voy[p.id] || 0) + 1; ST.save(); } } });
    };
    v.classList.remove('hidden');
    draw();
  };
})(typeof window !== 'undefined' ? window : globalThis);
