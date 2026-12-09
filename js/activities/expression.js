/* SPEAKING AND WRITING (Phase 5): « J’écris » (a sentence with a word bank), « On joue la scène » (a dialogue the
   tutor plays), « Raconte l’histoire » (retelling with picture cues, at the end of « La fin de l’histoire ») and
   « Mon carnet de reporter » (every sentence the child writes, kept on the bookshelf).
   Content: content/expression.js. Children's side: French only, silent. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, CUR = ARA.curriculum;
  const ACT = ARA.acts, W = ARA.widgets;
  const EX = ARA.expression = ARA.expression || {};
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  /* « Mon carnet de reporter »: one book on the shelf; each sentence is a page with the mission's picture. */
  EX.NOTE_ID = 'carnet';
  W.saveNote = function (s, page) {
    s.books = s.books || [];
    let b = s.books.find(x => x.id === EX.NOTE_ID);
    if (!b) { b = { id: EX.NOTE_ID, title: 'Mon carnet de reporter', carnet: true, created: new Date().toISOString(), pages: [] }; s.books.push(b); }
    b.pages.push(Object.assign({ t: new Date().toISOString() }, page));
    if (b.pages.length > 200) b.pages.shift();
    b.updated = new Date().toISOString();
    if (ARA.store) ARA.store.save();
    return b;
  };

  // ---------- J’ÉCRIS : a sentence with a word bank ----------
  ACT.ecrire = {
    init(step, api) {
      const L = ARA.ui.context().lesson, bank = step.bank || EX.banks[L.unit] || EX.banks[1];
      return { slots: EX.SLOTS[api.band] || EX.SLOTS.g1, picks: {}, cur: null, saved: [], unit: L.unit, order: {
        who: api.rng.shuffle(bank.who.slice()), does: api.rng.shuffle(bank.does.map(d => api.band === 'k' ? d.k : d.v)),
        what: api.rng.shuffle(bank.what.slice()), where: api.rng.shuffle(bank.where.slice()), why: api.rng.shuffle(bank.why.slice()) } };
    },
    sentence: (st) => cap(st.slots.map(k => st.picks[k]).join(' ')) + '.',
    render(el, step, st, api) {
      const c = ARA.ui.context(), L = c.lesson;
      const full = st.slots.every(k => st.picks[k]);
      const active = st.cur && !st.picks[st.cur] ? st.cur : st.slots.find(k => !st.picks[k]) || st.cur || st.slots[0];
      const pic = L.outcome && L.outcome.scene ? `<div class="wr-pic">${W.storyScene(L.outcome.scene, api.student, api.ls)}</div>` : '';
      el.innerHTML = `<div class="ecrire">${pic}<p class="prompt">${W.words('Écris une phrase sur l’histoire.')}</p>
        <div class="wr-slots">${st.slots.map(k => `<button class="wr-slot ${st.picks[k] ? 'full' : ''} ${k === active && !full ? 'cur' : ''}" data-k="${k}">${st.picks[k] ? U.esc(FR.typo(st.picks[k])) : `<span class="wr-lab">${U.esc(EX.SLOT_FR[k])}</span>`}</button>`).join('')}<span class="wr-dot">.</span></div>
        ${full ? `<div class="wr-done"><p class="wr-sent">${W.words(ACT.ecrire.sentence(st))}</p><div class="row center"><button class="btn big" id="wr-save">📋 Dans mon carnet</button><button class="btn ghost" id="wr-redo">↻ Une autre phrase</button></div></div>`
          : `<div class="wr-bank">${st.order[active].map((t, i) => `<button class="wr-tile" data-t="${i}">${U.esc(FR.typo(t))}</button>`).join('')}</div>`}
        ${st.saved.length ? `<p class="wr-note">📋 ${st.saved.length} phrase${st.saved.length > 1 ? 's' : ''} dans ton carnet.</p>` : ''}</div>`;
      U.$$('.wr-slot', el).forEach(b => b.onclick = () => { const k = b.dataset.k; if (st.picks[k]) delete st.picks[k]; st.cur = k; api.save(); api.rerender(); });
      U.$$('.wr-tile', el).forEach(b => b.onclick = () => { st.picks[active] = st.order[active][+b.dataset.t]; st.cur = null; api.save(); api.rerender(); });
      const sv = U.$('#wr-save', el); if (sv) sv.onclick = () => {
        const text = ACT.ecrire.sentence(st);
        W.saveNote(api.s, { text: text, scene: L.outcome && L.outcome.scene ? L.outcome.scene : null, lessonId: L.id, kind: 'write' });
        st.saved.push(text); st.picks = {}; st.cur = null;
        W.track(api, st, 'w' + st.saved.length, ['write'], true);     // writing: a finished sentence counts (Speaking & writing)
        W.toast(true, 'Dans ton carnet !');
        api.save(); api.complete({ creative: true }); api.rerender();
      };
      const rd = U.$('#wr-redo', el); if (rd) rd.onclick = () => { st.picks = {}; st.cur = null; api.save(); api.rerender(); };
    },
    answers: (step, st) => st.saved.slice(-3),
    tutorInfo: (step, st) => `<p class="small">Blocks: ${st.slots.map(k => EX.SLOT_FR[k]).join(' + ')}. Every combination is correct French. ${st.saved.length ? 'Written so far: ' + st.saved.map(t => '« ' + U.esc(t) + ' »').join(', ') : ''}</p>`
  };

  // ---------- ON JOUE LA SCÈNE : a dialogue the tutor plays ----------
  const av = (who) => { const p = who === 'self' ? (ARA.store.active().profile || {}).avatar : ARA.characters[who]; return p ? A.person(p, { vb: '40 0 120 120' }) : ''; };
  ACT.dialogue = {
    init: (step, api) => ({ i: 0, said: [] }),
    next(step, st) { const L = step.dlg.lines; let i = st.i; while (i < L.length && !L[i].kid) i++; return i; },   // the child's next turn
    render(el, step, st, api) {
      const D = step.dlg, turn = ACT.dialogue.next(step, st), lines = D.lines;
      const shown = lines.slice(0, Math.min(turn, lines.length));
      const bub = (who, text, kid) => `<div class="dl-line ${kid ? 'kid' : ''}"><div class="dl-av">${av(who)}</div><div class="dl-bub">${W.words(text)}</div></div>`;
      let k = 0;
      const log = shown.map(l => l.kid ? bub('self', st.said[k++] || '', true) : bub(l.c, l.fr)).join('');
      const cur = lines[turn];
      el.innerHTML = `<div class="dialogue"><h3 class="dl-title">${U.esc(FR.typo(D.title))}</h3><div class="dl-log">${log}</div>` +
        (cur ? `<div class="dl-turn"><p class="prompt">${W.words('Choisis ta réponse, puis dis-la !')}</p><div class="opts dl-opts">${cur.kid.map((o, i) => `<button class="opt dl-opt" data-i="${i}"><span class="opt-text">${U.esc(FR.typo(o.fr))}</span></button>`).join('')}</div>${st.hint ? `<p class="hint">💡 ${W.words(st.hint)}</p>` : ''}</div>`
          : `<div class="done-panel"><p class="rq">${W.words(W.endMsg('Bravo ! Vous avez joué la scène.', !W.anyMiss(st)))}</p></div>`) + `</div>`;
      const box = U.$('.dl-log', el); if (box) box.scrollTop = box.scrollHeight;
      if (!cur) return;
      const lock = W.roundLock(), at = turn;
      U.$$('.dl-opt', el).forEach(b => b.onclick = () => {
        if (lock.busy() || ACT.dialogue.next(step, st) !== at) return;
        const o = cur.kid[+b.dataset.i];
        W.track(api, st, 'd' + turn, ['dlg'], o.ok);
        const go = (shownAns) => {
          lock.done = true; st.said.push(shownAns || o.fr); st.i = turn + 1; st.hint = '';
          if (ACT.dialogue.next(step, st) >= lines.length) api.complete();
          api.save(); api.next(shownAns ? 1900 : 900);
        };
        if (o.ok) { b.classList.add('right'); W.toast(true, W.praise(o.fr)); go(); return; }
        lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600);
        st.hint = cur.hint || 'Écoute encore la question.';
        if (W.spent(st, 'd' + turn)) { const ri = cur.kid.findIndex(x => x.ok); W.showAnswer(U.$('.dl-opt[data-i="' + ri + '"]', el)); api.wrong(st.hint); go(cur.kid[ri].fr); return; }
        api.save(); api.wrong(st.hint); api.rerender();
      });
    },
    answers: (step, st) => { const cur = step.dlg.lines[ACT.dialogue.next(step, st)]; return cur ? cur.kid.filter(o => o.ok).map(o => o.fr) : []; },
    tutorInfo: (step, st) => { const D = step.dlg, cur = D.lines[ACT.dialogue.next(step, st)], prev = D.lines.slice(0, ACT.dialogue.next(step, st)).filter(l => !l.kid).pop();
      return `<div class="say"><span class="lab">Play ${U.esc((ARA.characters[D.c] || {}).name || '')}</span> ${U.esc(FR.typo(prev ? prev.fr : D.lines[0].fr))}</div>` + (cur ? `<p class="small">Then the child answers. Fits: ${cur.kid.filter(o => o.ok).map(o => '« ' + U.esc(FR.typo(o.fr)) + ' »').join(' or ')}. Any other reply that answers the question is fine too: accept it aloud.</p>` : ''); }
  };

  // ---------- LA FIN DE L’HISTOIRE : the story questions, then « Raconte l’histoire » ----------
  const FRAMES = [['1', '2', '3'], ['D’abord, ___.', 'Ensuite, ___.', 'À la fin, ___.'], ['Au début, ___.', 'Le problème, c’est que ___.', 'À la fin, ___.'],
    ['Au début, ___.', 'Le problème, c’est que ___, alors ___.', 'À la fin, ___, parce que ___.']];
  EX.retellCues = function (L, s) {
    const intro = CUR.step(L, 'intro') || CUR.step(L, 'probleme'), host = (CUR.unit(L.unit) || {}).host;
    const sc = (x) => x ? W.storyScene(x, s) : '';
    return [intro && intro.scene ? sc(intro.scene) : (host ? `<div class="big-pic person-pic">${A.person(ARA.characters[host])}</div>` : ''),
      `<div class="rt-mid">${host ? A.person(ARA.characters[host], { vb: '-6 -8 212 312' }) : ''}<span class="rt-pc">🧩</span></div>`,
      L.outcome && L.outcome.scene ? sc(L.outcome.scene) : ''];
  };
  ACT.histoire = Object.assign({}, ACT.questions, {
    init(step, api) { return Object.assign(ACT.questions.init(step, api), { phase: 'q', told: [] }); },
    render(el, step, st, api) {
      ACT.histoire._api = api;
      if (st.phase !== 'retell') {
        // the questions; when they are done, the retelling follows (the step is complete only after it)
        // Kindergarten: no retelling screen (no sentence frames to read): the two-picture recall is their retelling,
        // with the tutor reading the prompt, so the step ends with it
        const kinder = api.band === 'k' || (api.student && api.student.grade === 'K');
        const qapi = Object.assign({}, api, { complete: (o) => { if (kinder) return api.complete(o); st.phase = 'retell'; api.save(); } });
        ACT.questions.render(el, step, st, qapi);
        return;
      }
      const c = ARA.ui.context(), L = c.lesson, lv = Math.min(3, api.set.speak || 0), fr = FRAMES[lv], cues = EX.retellCues(L, api.student);
      el.innerHTML = `<div class="retell"><p class="prompt">${W.words('Raconte l’histoire à ton tuteur ou à ta tutrice.')}</p>
        <div class="rt-cards">${cues.map((pic, i) => `<button class="rt-card ${st.told.indexOf(i) >= 0 ? 'on' : ''}" data-i="${i}"><div class="rt-pic">${pic}</div><span class="rt-frame">${lv ? U.esc(FR.typo(fr[i])).replace(/___/g, '<span class="blank">&nbsp;</span>') : '<b>' + (i + 1) + '</b>'}</span></button>`).join('')}</div>
        <p class="hint">${W.words('Touche chaque image quand tu l’as racontée.')}</p>
        ${st.told.length >= 3 ? `<div class="row center"><button class="btn big" id="rt-done">✓ J’ai raconté !</button></div>` : ''}</div>`;
      U.$$('.rt-card', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (st.told.indexOf(i) < 0) st.told.push(i); else st.told = st.told.filter(x => x !== i); api.save(); api.rerender(); });
      const d = U.$('#rt-done', el); if (d) d.onclick = () => { W.toast(true, 'Merci ! Tu as raconté l’histoire.'); api.complete(); api.rerender(); };
    },
    answers: (step, st) => st.phase === 'retell' ? [ARA.ui.context().lesson.quest.end] : ACT.questions.answers(step, st),
    tutorInfo: (step, st) => st.phase === 'retell' ? `<p><b>Retelling with picture cues.</b> The child tells the story in three parts (beginning, the problem and what we did, the end), touching each picture. Then record how it went: the buttons below count toward Speaking &amp; writing.</p>${st.retold ? `<p class="small">Recorded: ${st.retold === 'alone' ? 'retold alone' : 'retold with help'}.</p>` : ''}${st.R ? W.recallInfo(st.R, st.rc, st.b) : ''}` : ACT.questions.tutorInfo(step, st),
    tutorButtons: (step, st) => st.phase !== 'retell' ? [] : [
      { id: 'rt-alone', label: 'Retold it alone', fn: (s) => { if (!s.retold) { ACT.histoire._api.item('retell', true); } s.retold = 'alone'; } },
      { id: 'rt-help', label: 'Retold it with help', fn: (s) => { if (!s.retold) { ACT.histoire._api.item('retell', false); } s.retold = 'help'; } }]
  });
})(typeof window !== 'undefined' ? window : globalThis);
