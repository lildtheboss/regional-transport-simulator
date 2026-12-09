/* STORY CHAPTERS (« La lune en papier » and future read-together stories).
   step.chapter = { title, icon, k|g1|g2|g3: { lines[], tasks[] }, replay: { k, g1, g2, g3 } }   (one version per reading level)
   tasks: ['sound', word, pattern with __, 'right|wrong|wrong', hint]   find the missing letter group
          ['pick',  question, 'right|wrong|wrong', hint]                short answer; pictures when every choice has one
          ['voice', prompt, instruction]                                 read with expression (tutor listens)
          ['act',   prompt, instruction]                                 mime / act it out
   Two steps per chapter:
   · lirechap (📖 reading): the whole paragraph at the child's reading level, in plain text, WITH a question about it
     (js/engine/reading.js › storyQs, at the child's rung). Answering the question finishes the step: there is no
     « I have read » button. Tap a word: its meaning. The magnifier beside a sentence: the focused sentence view (the
     tutor can turn on sound colours / crossed-out silent letters, play it slowly); closing it returns to the
     paragraph with that sentence marked.
   · chapitre (activities): sentence 1…n, each with its task → partner replay → done.
   The level is fixed when the step starts (st.lv) so a finished step always redraws the text it was done with; an
   unfinished step follows a level change (lesson.js regenerates it). Silent unless the tutor turns on read-aloud for
   this child: then « Écouter » highlights each word as it is read. Everything works with the voice off. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts, PH = ARA.phonics;
  const voiceOn = (api) => !!(api.set && api.set.voice && ARA.audio && ARA.audio.available());
  const LV = ['k', 'g1', 'g2', 'g3'];
  const LV_EN = { k: 'K', g1: 'Gr 1', g2: 'Gr 2', g3: 'Gr 3' };
  // the chapter at one level (older chapters without levels: the chapter itself)
  const levelOf = (C, lv) => C.lines ? C : (C[lv] || U.pickBand(C, lv) || C.g3);
  const replayOf = (C, lv) => typeof C.replay === 'string' ? C.replay : U.pickBand(C.replay, lv);
  const bandOf = (api) => api.band || LV[api.b] || 'g3';
  const scenePane = (step, api) => step.scene ? `<div class="ch-scene">${W.storyScene(api.resolveScene(step.scene), api.student, api.ls)}</div>` : '';
  const stopVoice = (api) => { if (ARA.audio && ARA.audio.stop && voiceOn(api)) ARA.audio.stop(); };
  const bindSay = (el, tt, api) => {
    const sb = U.$('#ch-say', el);
    if (sb && tt) sb.onclick = (e) => {
      e.stopPropagation();
      const box = U.$('.ch-para, .ch-line', el);
      ARA.audio.say(tt.spoken, { onWord: (c) => { if (box.isConnected) W.trackWord(box, c); }, onEnd: () => { if (box.isConnected) W.trackWord(box, null); } });
    };
  };

  // ---------- 📖 the reading step ----------
  ACT.lirechap = {
    init(step, api) { return { lv: bandOf(api), at: null }; },
    render(el, step, st, api) {
      if (!st.lv) st.lv = bandOf(api);
      const C = step.chapter, L = levelOf(C, st.lv), RD = ARA.reading, text = L.lines.join(' ');
      // the question is about exactly the paragraph shown at this level, at the child's rung
      if (!st.qs) {
        const rung = RD.rung(api.s), rng = U.rng((Date.now() >>> 0) || 1), lv = L === C.g3 ? 'g3' : '';
        const ask = lv === 'g3' && ARA.readingBank.lune && ARA.readingBank.lune[step.id];
        const picks = (L.tasks || []).filter(t => t[0] === 'pick');
        // ★★★★+ on the Grade 3 text: a question about the meaning (cause, intention, evidence); otherwise the chapter's own questions
        st.qs = st._done ? [] : (rung >= 3 && ask) ? RD.storyQs(text, rung, rng, ask)
          : picks.length ? picks.slice(0, rung >= 1 ? 2 : 1).map(t => RD.storyQs(text, 3, rng, { q: t[1], o: t[2].split('|'), rung: Math.min(rung, 2), hint: t[3] })[0])
          : RD.storyQs(text, rung, rng, null);
        st.qi = 0; st.cs = {};
      }
      const q = st.qs[st.qi], ev = !!(q && st.cs && st.cs.phase === 'ev' && q.ev && !q.evp);
      if (!st.qs.length && !st._done) st._free = true;
      const tt = W.trackText(text, 'big', st.at, { ev: ev });
      el.innerHTML = `<div class="chapitre lirechap"><div class="ch-head"><span class="ch-icon">📖</span><b>${U.esc(FR.typo(C.title))}</b></div>
        <div class="ch-main"><div class="ch-text"><div class="ch-para">${tt.html}</div>
          ${voiceOn(api) ? '<div class="row center-row"><button class="btn small say-track" id="ch-say">🔊 Écouter le paragraphe</button></div>' : ''}
          <div class="qbox" id="rd-box"></div>
          <p class="ch-hint">Touche un mot pour voir son sens. La loupe ouvre la phrase.</p>
        </div>${scenePane(step, api)}</div></div>`;
      W.bindReadText(el, { plain: true, onOpen: (s) => { st.at = +s.dataset.i; U.$$('.ch-para .sent', el).forEach(x => x.classList.toggle('was', x === s)); api.save(); } });
      bindSay(el, tt, api);
      W.storyRun(el, step, st, api, U.$('.ch-para', el));
    },
    tutorInfo(step, st, api) {
      const lv = st.lv || 'g3', L = levelOf(step.chapter, lv);
      const q = st.qs && st.qs[st.qi];
      return `<p><b>📖 Reading · level ${LV_EN[lv] || lv}</b> (${L.lines.length} sentences). The story is written at four levels (K · Gr 1 · Gr 2 · Gr 3): same events, simpler or richer French. Change it with the reading level below (just for today or for the profile); an unfinished reading step switches at once.</p>
        ${q && W.chInfo ? W.chInfo(q) : ''}
        <p>The paragraph comes with a question: the child reads to answer it, and answering finishes the step. A tap on a word shows its English meaning (never an answer). The magnifier beside a sentence opens it up close: there you can turn on 🎨 sound colours or ❌ silent letters, or (with read-aloud on) play it slowly.</p>`;
    },
    answers: (step, st) => { const q = st.qs && st.qs[st.qi]; return q ? [ARA.reading.answerOf(q)] : []; },
    text: (step, st) => levelOf(step.chapter, st.lv || 'g3').lines.join(' ')
  };

  // ---------- the activity step: one task per sentence, then a partner replay ----------
  const nChoices = (t) => (t[0] === 'sound' ? t[3] : t[0] === 'pick' || t[0] === 'word' || t[0] === 'link' ? t[2] : '').split('|').filter(Boolean).length;
  ACT.chapitre = {
    init(step, api) {
      const lv = bandOf(api), L = levelOf(step.chapter, lv);
      const order = L.tasks.map(t => { const n = nChoices(t); const o = api.rng.shuffle(Array.from({ length: n }, (_, i) => i)); return n > 1 && o.every((x, i) => x === i) ? o.reverse() : o; });
      return { lv, phase: 'sent', s: 0, solved: {}, tries: {}, order };
    },
    render(el, step, st, api) {
      // saved by an older version (no level, or the old « read first » phase): a finished step keeps the original
      // text; an unfinished one starts again at the child's level.
      if (!st.lv) { if (st._done) st.lv = 'g3'; else Object.assign(st, ACT.chapitre.init(step, api)); }
      const C = step.chapter, L = levelOf(C, st.lv), n = L.lines.length;
      const head = `<div class="ch-head"><span class="ch-icon">${C.icon}</span><b>${U.esc(FR.typo(C.title))}</b><span class="ch-dots">${L.lines.map((_, i) => `<i class="${st.phase === 'read' ? '' : i < st.s || st.phase === 'replay' ? 'on' : i === st.s ? 'cur' : ''}"></i>`).join('')}</span></div>`;
      let body = '', tt = null;
      if (st.phase === 'read') {
        tt = W.trackText(L.lines.join(' '), 'big', st.at);
        body = `<div class="ch-para">${tt.html}</div><p class="ch-hint">Touche un mot pour voir son sens. La loupe ouvre la phrase.</p>
          <div class="row center-row">${voiceOn(api) ? '<button class="btn small say-track" id="ch-say">🔊 Écouter le paragraphe</button>' : ''}<button class="btn big" id="ch-back">Retour ▶</button></div>`;
      } else if (st.phase === 'sent') {
        const line = L.lines[st.s], t = L.tasks[st.s], solved = !!st.solved[st.s];
        tt = W.trackText(line, 'big');
        body = `<div class="ch-line">${tt.html}</div><div class="row center-row">${voiceOn(api) ? '<button class="btn small say-track" id="ch-say">🔊 Écouter</button>' : ''}</div>` + taskHtml(t, st, st.s, solved) +
          (solved ? `<div class="row center-row"><button class="btn big" id="ch-next">${st.s < n - 1 ? 'Phrase suivante ▶' : 'À deux ! ▶'}</button></div>` : '');
      } else {
        body = `<div class="ch-replay"><div class="off-icon">🎭</div><h3>À deux !</h3><p class="rt-off">${U.esc(FR.typo(replayOf(C, st.lv)))}</p></div>
          <div class="row center-row">${st._done ? '<span class="saved-badge">Bravo ✓</span>' : '<button class="btn big" id="ch-done">C’est fait ! ✓</button>'}<button class="btn ghost" id="ch-reread">📖 Relire le paragraphe</button></div>`;
      }
      el.innerHTML = `<div class="chapitre">${head}<div class="ch-main"><div class="ch-text">${body}</div>${scenePane(step, api)}</div></div>`;
      W.bindReadText(el, { plain: true, onOpen: (s) => { if (st.phase !== 'read') return; st.at = +s.dataset.i; U.$$('.ch-para .sent', el).forEach(x => x.classList.toggle('was', x === s)); api.save(); } });
      bindSay(el, tt, api);
      const nx = U.$('#ch-next', el); if (nx) nx.onclick = () => { stopVoice(api); if (st.s < n - 1) st.s++; else st.phase = 'replay'; api.save(); api.rerender(); };
      const dn = U.$('#ch-done', el); if (dn) dn.onclick = () => { if (st._done) return; W.toast(true, 'Bravo !'); api.complete(); api.rerender(); };
      const rr = U.$('#ch-reread', el); if (rr) rr.onclick = () => { st.phase = 'read'; api.save(); api.rerender(); };
      const bk = U.$('#ch-back', el); if (bk) bk.onclick = () => { stopVoice(api); st.phase = 'replay'; api.save(); api.rerender(); };
      // task answers: the first choice of each task is the right one (shown in a shuffled order)
      const lock = W.roundLock(), sAt = st.s;
      U.$$('[data-opt]', el).forEach(b => b.onclick = () => {
        if (lock.busy() || st.s !== sAt || st.solved[st.s]) return;
        const i = +b.dataset.opt, k = st.s, t = L.tasks[k], ok = i === 0;
        if (ok) lock.done = true;
        W.track(api, st, 't' + k, [t[0] === 'sound' ? 'phon:' + t[3].split('|')[0] : 'q:lit'], ok);
        if (ok) { st.solved[k] = true; W.toast(true); api.save(); api.rerender(); }
        else {
          lock.hold(); st.tries[k] = (st.tries[k] || 0) + 1; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong(st.tries[k] >= 2 ? FR.typo(t[t[0] === 'sound' ? 4 : 3]) : 'Relis la phrase.');
          if (st.tries[k] >= W.TRIES) { lock.done = true; U.$$('[data-opt]', el).forEach(x => { x.disabled = true; }); W.showAnswer(U.$('[data-opt="0"]', el), FR.typo(t[t[0] === 'sound' ? 4 : 3]) || 'Voici la bonne réponse.'); st.solved[k] = true; api.save(); api.later(() => api.rerender(), 2200); }
        }
      });
      const did = U.$('#ch-did', el); if (did) did.onclick = () => { st.solved[st.s] = true; W.toast(true); api.save(); api.rerender(); };
    },
    tutorInfo(step, st) {
      const C = step.chapter, lv = st.lv || 'g3', L = levelOf(C, lv);
      if (st.phase === 'read') return `<p><b>Rereading the paragraph</b> (level ${LV_EN[lv] || lv}). « Retour » goes back to the partner replay.</p>`;
      if (st.phase === 'replay') return `<p><b>Partner replay:</b> ${U.esc(FR.typo(replayOf(C, lv)))}</p><p>Then ask what the paragraph means, in their own words (English first is fine), and help them say a short French sentence.</p>`;
      const t = L.tasks[st.s] || [];
      const right = t[0] === 'sound' ? t[3].split('|')[0] : t[0] === 'pick' || t[0] === 'word' || t[0] === 'link' ? t[2].split('|')[0] : '';
      const how = t[0] === 'sound' ? t[4] : t[0] === 'pick' || t[0] === 'word' || t[0] === 'link' ? t[3] : t[2];
      return `<p><b>Sentence ${st.s + 1}/${L.lines.length} · ${U.esc(t[0] || '')}</b> · level ${LV_EN[lv] || lv}${right ? ` — answer: <b>${U.esc(FR.typo(right))}</b>` : ''}</p><p>${U.esc(FR.typo(how || ''))}</p><p class="muted">The child reads, you model if needed, then they do the activity and read the sentence again.</p>`;
    },
    answers(step, st) { const L = levelOf(step.chapter, st.lv || 'g3'); return [L.lines[Math.min(st.s || 0, L.lines.length - 1)]]; },
    text: (step, st) => { const L = levelOf(step.chapter, st.lv || 'g3'); return st.phase === 'sent' ? L.lines[st.s] : L.lines.join(' '); }
  };

  function taskHtml(t, st, k, solved) {
    const kind = t[0], order = st.order[k] || [];
    const showHint = solved || (st.tries[k] || 0) >= 2;
    const opts = (list) => {
      const keys = list.map(W.storyKey), pics = keys.every(Boolean);   // every choice has a picture → picture buttons
      return `<div class="ch-opts ${pics ? 'pics' : ''}">${order.map(i => `<button class="btn ch-opt ${pics ? 'pic-opt' : ''} ${solved && i === 0 ? 'okb' : ''}" data-opt="${i}" ${solved ? 'disabled' : ''}>${pics ? `<span class="ch-pic">${W.storyIcon(keys[i])}</span>` : ''}<span>${U.esc(FR.typo(list[i]))}</span></button>`).join('')}</div>`;
    };
    if (kind === 'sound') {
      const [, word, pattern, choices, hint] = t;
      const shown = solved ? `<span class="rt-sons">${PH.soundHtml(word, '')}</span>` : U.esc(pattern).replace(/_+/, '<span class="gap-box">?</span>');
      return `<div class="task-card"><div class="task-kind">🔤 Les sons</div><p>Quel groupe de lettres manque ?</p><div class="task-word">${shown}</div>${opts(choices.split('|'))}${showHint ? `<p class="task-hint">${U.esc(FR.typo(hint))}</p>` : ''}</div>`;
    }
    if (kind === 'pick' || kind === 'word' || kind === 'link') {
      const [, prompt, choices, hint] = t;
      const q = kind === 'word' ? `Que veut dire « ${U.esc(FR.typo(prompt))} » ?` : (W.words ? W.words(prompt) : U.esc(FR.typo(prompt)));
      return `<div class="task-card"><div class="task-kind">${kind === 'word' ? '💬 Le sens' : '❓ La question'}</div><p class="task-q">${q}</p>${opts(choices.split('|'))}${showHint ? `<p class="task-hint">${U.esc(FR.typo(hint))}</p>` : ''}</div>`;
    }
    const [, prompt, how] = t;
    return `<div class="task-card"><div class="task-kind">${kind === 'voice' ? '🎙 Lis avec ta voix' : '🤸 Joue la scène'}</div><p class="task-q">${U.esc(FR.typo(prompt))}</p><p>${U.esc(FR.typo(how))}</p>${solved ? '<span class="saved-badge">✓</span>' : '<button class="btn" id="ch-did">C’est fait ! ✓</button>'}</div>`;
  }
})(typeof window !== 'undefined' ? window : globalThis);
