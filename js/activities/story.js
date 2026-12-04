/* STORY CHAPTER (« La lune en papier » and future read-together stories).
   step.chapter = { title, icon, lines[4], tasks[4], replay }
   tasks: ['sound', word, pattern with __, 'right|wrong|wrong', hint]   find the missing letter group
          ['word',  phrase, 'meaning|wrong|wrong', hint]                what does it mean?
          ['link',  prompt, 'right|wrong|wrong', hint]                   who / what does it refer to?
          ['voice', prompt, instruction]                                 read with expression (tutor listens)
          ['act',   prompt, instruction]                                 mime / act it out
   Flow: read the paragraph in plain text (tap a sentence: the focused sentence view, where the tutor can turn on
   sound colours / crossed-out silent letters, tap a word for help, or play the sentence slowly) → sentence 1…4,
   each with its task → partner replay → done. The paragraph marks the last sentence opened, so the child keeps
   her place. Silent unless the tutor turns on read-aloud for this child: then « Écouter » highlights each word as
   it is read (tracking only — no colours). Everything works with the voice off. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts, PH = ARA.phonics;
  const voiceOn = (api) => !!(api.set && api.set.voice && ARA.audio && ARA.audio.available());
  const sayBtn = (api, text, label) => voiceOn(api) ? `<button class="btn small say-fr" data-say-fr="${U.esc(text)}">🔊 ${label || 'Écouter'}</button>` : '';

  ACT.chapitre = {
    init(step, api) {
      const order = step.chapter.tasks.map(t => { const n = (t[0] === 'sound' ? t[3] : t[0] === 'word' || t[0] === 'link' ? t[2] : '').split('|').filter(Boolean).length; return api.rng.shuffle(Array.from({ length: n }, (_, i) => i)); });
      return { phase: 'read', s: 0, solved: {}, tries: {}, order };
    },
    render(el, step, st, api) {
      const C = step.chapter;
      const scene = step.scene ? W.storyScene(api.resolveScene(step.scene), api.student, api.ls) : '';
      const head = `<div class="ch-head"><span class="ch-icon">${C.icon}</span><b>${U.esc(FR.typo(C.title))}</b><span class="ch-dots">${C.lines.map((_, i) => `<i class="${st.phase === 'read' ? '' : i < st.s || st.phase === 'replay' ? 'on' : i === st.s ? 'cur' : ''}"></i>`).join('')}</span></div>`;
      let body = '';
      let tt = null;
      if (st.phase === 'read') {
        tt = W.trackText(C.lines.join(' '), 'big', st.at);
        body = `<div class="ch-para">${tt.html}</div>
          <p class="ch-hint">Lis tout le paragraphe. Touche une phrase pour la lire de près.</p>
          <div class="row center-row">${voiceOn(api) ? '<button class="btn small say-track" id="ch-say">🔊 Écouter le paragraphe</button>' : ''}<button class="btn big" id="ch-go">J’ai lu ! ▶</button></div>`;
      } else if (st.phase === 'sent') {
        const line = C.lines[st.s], t = C.tasks[st.s], solved = !!st.solved[st.s];
        tt = W.trackText(line, 'big');
        body = `<div class="ch-line">${tt.html}</div><div class="row center-row">${voiceOn(api) ? '<button class="btn small say-track" id="ch-say">🔊 Écouter</button>' : ''}</div>` + taskHtml(t, st, st.s, solved) +
          (solved ? `<div class="row center-row"><button class="btn big" id="ch-next">${st.s < C.lines.length - 1 ? 'Phrase suivante ▶' : 'À deux ! ▶'}</button></div>` : '');
      } else {
        body = `<div class="ch-replay"><div class="off-icon">🎭</div><h3>À deux !</h3><p class="rt-off">${U.esc(FR.typo(C.replay))}</p></div>
          <div class="row center-row">${st._done ? '<span class="saved-badge">Bravo ✓</span>' : '<button class="btn big" id="ch-done">C’est fait ! ✓</button>'}<button class="btn ghost" id="ch-reread">Relire le paragraphe</button></div>`;
      }
      el.innerHTML = `<div class="chapitre">${head}<div class="ch-main"><div class="ch-text">${body}</div>${scene ? `<div class="ch-scene">${scene}</div>` : ''}</div></div>`;
      // tap a sentence → focused sentence view (starts plain; the tutor turns colours on there). Remember the place.
      W.bindReadText(el, { plain: true, onOpen: (s) => { if (st.phase !== 'read') return; st.at = +s.dataset.i; U.$$('.ch-para .sent', el).forEach(x => x.classList.toggle('was', x === s)); api.save(); } });
      const sb = U.$('#ch-say', el);
      if (sb && tt) sb.onclick = (e) => {
        e.stopPropagation();
        const box = U.$('.ch-para, .ch-line', el);
        ARA.audio.say(tt.spoken, { onWord: (c) => { if (box.isConnected) W.trackWord(box, c); }, onEnd: () => { if (box.isConnected) W.trackWord(box, null); } });
      };
      const stopVoice = () => { if (ARA.audio && ARA.audio.stop && voiceOn(api)) ARA.audio.stop(); };
      const go = U.$('#ch-go', el); if (go) go.onclick = () => { stopVoice(); st.phase = 'sent'; st.s = 0; api.save(); api.rerender(); };
      const nx = U.$('#ch-next', el); if (nx) nx.onclick = () => { stopVoice(); if (st.s < C.lines.length - 1) st.s++; else st.phase = 'replay'; api.save(); api.rerender(); };
      const dn = U.$('#ch-done', el); if (dn) dn.onclick = () => { W.toast(true, 'Bravo !'); api.complete(); api.rerender(); };
      const rr = U.$('#ch-reread', el); if (rr) rr.onclick = () => { st.phase = 'read'; api.save(); api.rerender(); };
      // task answers
      const lock = W.roundLock(), sAt = st.s;
      U.$$('[data-opt]', el).forEach(b => b.onclick = () => {
        if (lock.done || st.s !== sAt || st.solved[st.s]) return;
        const i = +b.dataset.opt, k = st.s, ok = i === 0;
        if (ok) lock.done = true;
        W.track(api, st, 't' + k, [C.tasks[k][0] === 'sound' ? 'phon:' + C.tasks[k][3].split('|')[0] : 'q:lit'], ok);
        if (ok) { st.solved[k] = true; W.toast(true); api.save(); api.rerender(); }
        else { st.tries[k] = (st.tries[k] || 0) + 1; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong(st.tries[k] >= 2 ? FR.typo(C.tasks[k][C.tasks[k][0] === 'sound' ? 4 : 3]) : 'Relis la phrase.'); }
      });
      const did = U.$('#ch-did', el); if (did) did.onclick = () => { st.solved[st.s] = true; W.toast(true); api.save(); api.rerender(); };
    },
    tutorInfo(step, st) {
      const C = step.chapter;
      if (st.phase === 'read') return `<p><b>First read (1 min):</b> the paragraph is in plain text. Let the child read it all. Tap a sentence to open it up close: there you can turn on 🎨 sound colours or ❌ silent letters, tap a word for help, or (with read-aloud on) play it slowly. Closing it returns to the paragraph with that sentence marked. Model a sentence only if needed.</p>`;
      if (st.phase === 'replay') return `<p><b>Partner replay:</b> ${U.esc(FR.typo(C.replay))}</p><p>Then ask what the paragraph means, in their own words (English first is fine), and help them say a short French sentence.</p>`;
      const t = C.tasks[st.s];
      const right = t[0] === 'sound' ? t[3].split('|')[0] : t[0] === 'word' || t[0] === 'link' ? t[2].split('|')[0] : '';
      return `<p><b>Sentence ${st.s + 1}/4 · ${U.esc(t[0])}</b>${right ? ` — answer: <b>${U.esc(FR.typo(right))}</b>` : ''}</p><p>${U.esc(FR.typo(t[t[0] === 'sound' ? 4 : t[0] === 'word' || t[0] === 'link' ? 3 : 2]))}</p><p class="muted">The child reads, you model if needed, then they do the activity and read the sentence again.</p>`;
    },
    answers(step, st) { return [step.chapter.lines[Math.min(st.s, 3)]]; },
    text: (step, st) => st.phase === 'sent' ? step.chapter.lines[st.s] : step.chapter.lines.join(' ')
  };

  function taskHtml(t, st, k, solved) {
    const kind = t[0], order = st.order[k] || [];
    const opts = (list) => `<div class="ch-opts">${order.map(i => `<button class="btn ch-opt ${solved && i === 0 ? 'okb' : ''}" data-opt="${i}" ${solved ? 'disabled' : ''}>${U.esc(FR.typo(list[i]))}</button>`).join('')}</div>`;
    if (kind === 'sound') {
      const [, word, pattern, choices, hint] = t;
      const list = choices.split('|');
      const shown = solved ? `<span class="rt-sons">${PH.soundHtml(word, '')}</span>` : U.esc(pattern).replace(/_+/, '<span class="gap-box">?</span>');
      return `<div class="task-card"><div class="task-kind">🔤 Les sons</div><p>Quel groupe de lettres manque ?</p><div class="task-word">${shown}</div>${opts(list)}${solved || (st.tries[k] || 0) >= 2 ? `<p class="task-hint">${U.esc(FR.typo(hint))}</p>` : ''}</div>`;
    }
    if (kind === 'word' || kind === 'link') {
      const [, prompt, choices, hint] = t;
      const list = choices.split('|');
      const q = kind === 'word' ? `Que veut dire « ${U.esc(FR.typo(prompt))} » ?` : U.esc(FR.typo(prompt));
      return `<div class="task-card"><div class="task-kind">${kind === 'word' ? '💬 Le sens' : '🔗 Qui ? Quoi ?'}</div><p class="task-q">${q}</p>${opts(list)}${solved || (st.tries[k] || 0) >= 2 ? `<p class="task-hint">${U.esc(FR.typo(hint))}</p>` : ''}</div>`;
    }
    const [, prompt, how] = t;
    return `<div class="task-card"><div class="task-kind">${kind === 'voice' ? '🎙 Lis avec ta voix' : '🤸 Joue la scène'}</div><p class="task-q">${U.esc(FR.typo(prompt))}</p><p>${U.esc(FR.typo(how))}</p>${solved ? '<span class="saved-badge">✓</span>' : '<button class="btn" id="ch-did">C’est fait ! ✓</button>'}</div>`;
  }
})(typeof window !== 'undefined' ? window : globalThis);
