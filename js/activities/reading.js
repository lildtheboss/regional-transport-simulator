/* READING QUESTIONS ON SCREEN — the child reads because there is a question to answer, a clue to solve or something
   to do. No « J’ai lu » button anywhere: a passage always comes with its first question, and answering moves on.
     W.challenge   draws ONE question of the reading ladder (js/engine/reading.js builds it) and runs it
     ACT.lire      the short reading moments woven into every lesson (warm-up and exit check)
     ACT.story     the story picture + its text + a question about THAT text (+ « which sentence says so? »)
     ACT.voy       « Le son du jour »: one vowel spelling, found in a word, read in a phrase (the tutor does the talking)
     ACT.offscreen gets a written note to read and act on during the movement break
   Two kinds of tap, never confused: a WORD shows its English meaning (js/ui/wordcard.js); an ANSWER is chosen with
   its own ✓ control (or a picture). Looking a word up never answers, never costs a star. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts, RD = ARA.reading, GL = ARA.gloss;
  const ZOOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="#fff" stroke="currentColor" stroke-width="2.6"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
  W.zoomBtn = (i) => `<button class="sent-zoom" data-i="${i}" aria-label="Lire cette phrase de près">${ZOOM}</button>`;

  // every French word a child reads can be tapped for its meaning
  W.words = function (text) { return GL.tokens(FR.typo(String(text == null ? '' : text))).map(t => t.s ? t.s : t.p ? U.esc(t.p) : `<span class="w" data-w="${U.esc(t.w)}">${U.esc(t.w)}</span>`).join(''); };
  W.picOpt = function (p) {
    if (p && p.who) { const c = ARA.characters[p.who]; return A.person(c) + `<span class="who">${U.esc(c.name)}</span>`; }
    return W.pic(p);
  };
  // written choices: the words are for looking up, the ✓ bar is for answering
  W.textOpts = function (list, cls) {
    return `<div class="opts n${list.length} topts ${cls || ''}">` + list.map((o, i) => `<button class="opt has-w" data-i="${i}"><span class="opt-text">${W.words(o)}</span></button>`).join('') + `</div>`;
  };
  // a passage in plain text: tap a word for its meaning, the magnifier opens the sentence view (sounds, syllables, silent letters)
  W.passage = function (text, o) {
    o = o || {};
    const sents = ARA.phonics.sentences(FR.typo(text));
    return `<div class="readtext rt-off rd-pass ${o.cls || ''}">` + sents.map((s, i) => `<span class="sent ${o.was === i ? 'was' : ''} ${o.ev ? 'ev-on' : ''}" data-i="${i}" data-sent="${U.esc(s)}">${W.words(s)}${W.zoomBtn(i)}</span>`).join(' ') + `</div>`;
  };
  W.bindPassage = function (rootEl, opts) {
    U.$$('.sent-zoom', rootEl).forEach(b => b.addEventListener('click', (e) => { e.stopPropagation(); const s = b.closest('.sent'); if (opts && opts.onOpen) opts.onOpen(s); ARA.ui.openFocus(s.dataset.sent, {}); }));   // opens with the child's « Lecture en couleurs » setting
  };

  const picName = (p) => { if (!p) return ''; if (p.who) return ARA.characters[p.who].name; if (p.scene) return ''; const s = A.parse(p); try { return FR.np(s, { det: s.n != null ? 'num' : 'le' }); } catch (e) { return ''; } };
  RD.answerOf = function (ch) {
    if (!ch) return '';
    if (ch.kind === 'act') return ch.note + (ch.change ? ' → ' + ch.change.note : '');
    if (ch.say) return ch.say;
    if (ch.opts) return ch.opts[ch.ans];
    return picName((ch.pics || [])[ch.ans]) || ch.note || '';
  };

  // ---------- read and act: a thing to put in its place ----------
  function actHtml(ch, cs) {
    const R = RD.ROOMS[ch.room], lay = A.sceneLayout({ landmarks: R.lands });
    const put = cs.put != null ? R.spots[cs.put] : null;
    const sc = A.scene({ bg: R.bg, landmarks: R.lands.map(l => Object.assign({}, l)), objects: put ? [{ id: 'o', spec: ch.tray[ch.obj], pos: put[0], land: put[1] }] : [] });
    const zones = cs.phase === 'done' ? '' : R.spots.map((sp, k) => { const a = lay.anchor(sp[0], sp[1]); return a && k !== cs.put ? `<circle class="rd-zone" data-k="${k}" cx="${a[0]}" cy="${a[1] - 22}" r="50" tabindex="0" role="button" aria-label="${U.esc(FR.pos(sp[0], { t: R.lands.find(l => l.id === sp[1]).t }))}"/>` : ''; }).join('');
    const tray = cs.phase === 'q' ? `<div class="rd-tray">${ch.tray.map((t, i) => `<button class="tray-it ${cs.sel === i ? 'selected' : ''}" data-i="${i}">${W.pic(t)}</button>`).join('')}</div><p class="hint rd-hint">${cs.sel == null ? 'Touche l’objet, puis touche sa place.' : 'Touche sa place.'}</p>` : cs.phase === 'change' ? '<p class="hint rd-hint">Touche la nouvelle place.</p>' : '';
    return `<div class="rd-act">${tray}<div class="rd-scene">${sc.svg.replace('</svg>', zones + '</svg>')}</div></div>`;
  }

  /* ---------- ONE CHALLENGE ----------
     cs (saved with the step): { phase: 'q' | 'change' | 'ev' | 'done', tries, sel, put, look: [words looked up], help, rec }
     o: { onDone(firstTry), rerender(), passage: element already showing the text (stories) } */
  W.challenge = function (box, ch, cs, api, o) {
    o = o || {};
    cs.phase = cs.phase || 'q'; cs.tries = cs.tries || 0; cs.look = cs.look || [];
    const ph = cs.phase, isDone = ph === 'done';
    const qText = ph === 'ev' ? ch.evq : ph === 'change' ? 'Attention, un mot a changé ! Où va-t-il maintenant ?' : ch.q;
    let h = `<p class="rq">${W.words(qText)}</p>`;
    if (ch.kind === 'text' && !ch.onText) h += W.passage(ch.text, { ev: ph === 'ev' && !!ch.ev && !ch.evp });
    if (ch.note) h += `<div class="note-card rd-note ${ph === 'change' ? 'changed' : ''}"><div class="readtext big rt-off">${W.words(ph === 'change' ? ch.change.note : ch.note)}</div></div>`;
    if (ch.frame) h += `<div class="rd-frame readtext rt-off">${W.words(ch.frame).replace(/_{3,}/, '<span class="gap-box">?</span>')}</div>`;
    if (ch.pic) h += `<div class="rd-pic">${W.picOpt(ch.pic)}</div>`;
    if (ch.kind === 'act') h += actHtml(ch, cs);
    else if (ph === 'ev') h += ch.evp ? W.textOpts(ch.evp, 'ev-opts') : `<p class="hint rd-hint">Touche la phrase qui le dit.</p>`;
    else h += ch.opts ? W.textOpts(ch.opts) : ch.pics ? W.options(ch.pics.map(p => ({ html: W.picOpt(p) }))) : '';
    if (!isDone && (h.indexOf('opt has-w') >= 0 || ph === 'ev')) h = h.replace('</p>', '</p><button class="trad-btn" type="button">🔤 Traduire</button>');
    box.innerHTML = `<div class="rd-ch k-${ch.kind} ph-${ph}">${h}</div>`;
    W.bindPassage(box);
    if (isDone) { U.$$('.opt', box).forEach((b, i) => { b.disabled = true; if (i === ch.ans) b.classList.add('right'); }); return; }
    RD.onLook = (w) => { if (cs.phase !== 'done' && cs.look.indexOf(w) < 0) { cs.look.push(w); api.save(); } };
    const lock = W.roundLock();
    const miss = (elx, msg, soft) => {
      lock.hold();                                    // a rapid second tap is the same miss
      if (!soft) cs.tries++; if (elx) { elx.classList.add('wrong'); setTimeout(() => elx.classList.remove('wrong'), 600); } api.save(); if (soft) W.toast(false, msg); else api.wrong(msg);
      // two tries per question: the second miss shows the answer and moves on (no credit)
      cs.pt = (cs.pt || 0) + 1;
      if (cs.pt >= W.TRIES && !lock.done) {
        cs.gave = true; lock.done = true;
        let rx = null;
        if (cs.phase === 'ev') rx = ch.evp ? U.$('.opt[data-i="' + ch.evOk.indexOf(true) + '"]', box) : U.$('.sent.ev-on[data-i="' + (ch.ev || [])[0] + '"]', o.passage || box);
        else if (ch.kind !== 'act') rx = U.$('.opt[data-i="' + ch.ans + '"]', box);
        else if (cs.phase === 'q' && cs.sel !== ch.obj) { lock.done = false; cs.sel = ch.obj; api.save(); return void W.showAnswer(U.$('.tray-it[data-i="' + ch.obj + '"]', box), 'Voici le bon objet.'); }
        else { cs.put = cs.phase === 'change' ? ch.change.goal : ch.goal; rx = U.$('.rd-zone[data-k="' + cs.put + '"]', box); }
        U.$$('.opt', box).forEach(x => { x.disabled = true; });
        W.showAnswer(rx);
        api.later(() => advance(null, true), 1700);
      }
    };
    /* the praise names what was right; after a shown answer there is none (W.toast refuses it anyway) */
    const praise = () => cs.phase === 'ev' ? 'Oui ! Ces mots le disent.' : cs.phase === 'change' ? 'Oui ! Tu as vu le mot qui a changé.'
      : ch.kind === 'act' ? 'Oui ! C’est la bonne place.' : W.praise(RD.answerOf(ch));
    const advance = (elx, shown) => {
      lock.done = true; if (elx) elx.classList.add('right'); cs.pt = 0;
      if (!shown) W.toast(true, praise());
      if (cs.phase === 'q' && ch.change) { cs.phase = 'change'; api.save(); api.later(() => { W.clearToast(); o.rerender && o.rerender(); }, shown ? 50 : 900); return; }
      if (cs.phase !== 'ev' && (ch.evp || ch.ev)) { cs.phase = 'ev'; api.save(); api.later(() => { W.clearToast(); o.rerender && o.rerender(); }, shown ? 50 : 900); return; }
      cs.phase = 'done'; api.save();
      if (o.onDone) o.onDone(cs.tries === 0 && !cs.gave);
    };
    RD.current = { ch: ch, cs: cs, api: api, accept: () => { if (cs.phase === 'done') return; cs.byTutor = true; cs.phase = 'done'; api.save(); if (o.onDone) o.onDone(cs.tries === 0); } };
    U.$$('.opt', box).forEach(b => b.addEventListener('click', () => {
      if (lock.busy()) return;
      const i = +b.dataset.i;
      if (cs.phase === 'ev') { if (ch.evOk[i]) advance(b); else miss(b, 'Cherche les mots qui donnent la réponse.', !!ch.evSoft); return; }
      if (i === ch.ans) advance(b); else miss(b, ch.hint || (ch.kind === 'text' ? 'Relis le texte.' : 'Relis bien.'));
    }));
    // evidence: the sentence itself is the answer (the magnifier still opens the sentence view)
    if (cs.phase === 'ev' && ch.ev && !ch.evp) U.$$('.sent.ev-on', o.passage || box).forEach(s => s.addEventListener('click', (e) => {
      if (e.target.closest('.sent-zoom')) return;
      e.stopPropagation(); if (lock.busy() || cs.phase !== 'ev') return;
      if (ch.ev.indexOf(+s.dataset.i) >= 0) advance(s); else miss(s, 'Relis : quelle phrase le dit ?', !!ch.evSoft);
    }));
    if (ch.kind === 'act') {
      U.$$('.tray-it', box).forEach(b => b.addEventListener('click', () => { if (lock.busy()) return; cs.sel = +b.dataset.i; U.$$('.tray-it', box).forEach(x => x.classList.toggle('selected', x === b)); const hn = U.$('.rd-hint', box); if (hn) hn.textContent = 'Touche sa place.'; api.save(); }));
      const tap = (z) => {
        if (lock.busy()) return;
        const k = +z.dataset.k, goal = cs.phase === 'change' ? ch.change.goal : ch.goal;
        if (cs.phase === 'q' && cs.sel == null) { W.toast(false, 'Touche d’abord l’objet.'); return; }
        if (cs.phase === 'q' && cs.sel !== ch.obj) { const t = U.$(`.tray-it[data-i="${cs.sel}"]`, box); cs.sel = null; U.$$('.tray-it', box).forEach(x => x.classList.remove('selected')); miss(t, 'Relis : quel objet ?'); return; }
        if (k !== goal) { miss(null, 'Relis : où ?'); z.classList.add('wrong'); setTimeout(() => z.classList.remove('wrong'), 600); return; }
        cs.put = k; advance(null);
        if (cs.phase === 'done') api.later(() => o.rerender && o.rerender(), 50);
      };
      U.$$('.rd-zone', box).forEach(z => { z.addEventListener('click', () => tap(z)); z.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(z); } }); });
    }
  };

  /* A challenge is finished: the ladder moves (or not), reading is credited — once. */
  W.readDone = function (api, step, ch, cs, ok) {
    if (cs.rec) return cs.rec;
    const c = ARA.ui.context();
    const aloud = !!(api.aloud && api.aloud());
    if (c && !ch.review) (ch.words || []).forEach(w => { if (ARA.lex.nouns[w]) ARA.progress.cover(api.s, 'n:' + w, ok, c.lesson.id); });
    const e = RD.record(api.s, { ch: ch, ok: ok, tries: cs.tries, help: cs.help || (aloud ? 'words' : null), aloud: aloud, look: cs.look, lessonId: c && c.lesson.id, stepId: step.id, by: cs.byTutor ? 'tutor' : 'app' });
    cs.rec = { res: e.res, move: e.move };
    RD.looks = [];
    // reading counts toward levelling up: independent success pays most, supported practice still pays
    ARA.progress.reward(api.s, e.res === 'indep' ? 2 + ch.rung : 1, e.res === 'indep' ? 3 + ch.rung : 1);
    if (ARA.ui.renderStars) ARA.ui.renderStars();
    RD.lastDone = { cid: ch.id, text: ch.text || ch.note || ch.q, res: e.res, help: e.help || (e.res === 'miss' || e.gave ? 'x' : ''), gave: !!e.gave };
    if (e.move > 0) api.later(() => W.toast(true, 'Tu montes ! ' + RD.stars(RD.rung(api.s))), 500);
    if (e.move < 0) api.later(() => W.toast('info', 'On reprend plus doucement. ' + RD.stars(RD.rung(api.s))), 500);
    return cs.rec;
  };
  /* A reading question of an ordinary lesson activity (pick, questions): the same ladder, the same rules, counted once. */
  W.readCredit = function (api, st, tag, ok, o) {
    const c = ARA.ui.context(); if (!c || !o.step) return;
    const ch = { id: 'ls-' + c.lesson.id + '-' + o.step.id + '-' + tag + '-' + (c.holder.run || 1), rung: o.rung, kind: 'lesson', q: o.q || '', text: o.text || '' };
    W.readDone(api, o.step, ch, { tries: ok ? 0 : 1, look: RD.takeLooks() }, ok);
  };
  const kindEn = { words: 'match a word to a picture', pics: 'read a word or phrase, pick the picture', act: 'read and act', text: 'read and answer' };
  const chInfo = W.chInfo = (ch) => { const fm = ch.form && RD.formLabel(ch.g || 0, ch.form); return `<p><b>${RD.stars(ch.rung)}</b> ${U.esc(RD.GRADES[ch.g || 0])} · ${U.esc(fm ? fm : (RD.rungsFor(ch.g)[ch.rung] || {}).en || '')} · ${kindEn[ch.kind] || ''}${ch.review ? ' · <b>familiar review</b> (does not move the ladder)' : ''}${ch.bridge ? ' · <b>one demand taken away</b> after the last miss (does not move the ladder)' : ''}${ch.callback ? ' · <b>callback</b> to an earlier grade' : ''}${ch.fresh ? ' · fresh example of the same skill' : ''}</p>` +
    `<p>Answer: <b>${U.esc(FR.typo(RD.answerOf(ch)))}</b></p>${ch.why ? `<p class="muted">Then ask: ${U.esc(FR.typo(ch.why))}</p>` : ''}`; };

  // ---------- LIRE: the warm-up and exit-check reading moments ----------
  ACT.lire = {
    init: () => ({ n: 2, k: 0, cur: null, cs: null, hist: [], usedPin: false, last: null }),
    render(el, step, st, api) {
      const s = api.s, c = ARA.ui.context(), theme = step.theme || RD.themeOf(c.lesson), tier = api.set.vocab || 0;
      const g = api.b != null ? api.b : RD.gradeOf(s);      // the ladder of the child's reading level (one lower with « Simpler version »)
      const pins = (RD.PINS[c.lesson.id] || {})[step.slot] || null;
      if (!st.cur && st.k < st.n) {
        const rng = U.rng((Date.now() + st.k * 7919) >>> 0), R = RD.ensure(s);
        const missed = !!(st.last && st.last.miss);
        // a new lesson opens with a familiar review question (it never moves the ladder), then resumes at the saved rung
        if (step.slot === 'warm' && st.k === 0) st.cur = pins && pins.review ? Object.assign(RD.form('word', theme, rng, Object.assign({ tier }, pins.review)), { review: true, callback: g > 0 }) : RD.review(s, theme, rng, tier);
        // Kindergarten: the last clue of the lesson is read and acted on (from ★★★); after a miss the easier bridge comes first
        else if (step.slot === 'exit' && st.k === st.n - 1 && pins && pins.last && !missed && g === 0 && RD.rung(s) >= 2) st.cur = Object.assign(RD.form('act', theme, rng, Object.assign({ tier }, pins.last)), { pinned: true });
        else { st.cur = RD.next(s, { rng, theme, tier, g, slot: step.slot, last: st.last, pins: st.usedPin ? null : pins }); if (st.cur.pinned) st.usedPin = true; }
        st.cs = {}; api.save();
      }
      const dots = `<div class="round-dots">${Array.from({ length: st.n }, (_, i) => `<span class="${i < st.k ? 'on' : i === st.k ? 'cur' : ''}"></span>`).join('')}</div>`;
      const head = `<div class="rd-head"><span class="rd-stars" aria-label="Niveau de lecture">${RD.stars(RD.rung(s))}</span>${dots}</div>`;
      if (st.k >= st.n) {
        // the end panel says what happened: praise only when every question was right the first time
        const all = st.hist.length && st.hist.every(x => x.res === 'indep');
        const msg = (all ? 'Bravo ! ' : '') + 'Tu as lu ' + (step.slot === 'exit' ? 'le dernier indice.' : 'pour commencer.');
        RD.current = null; el.innerHTML = `<div class="lire">${head}<div class="done-panel rd-done ${all ? 'all-ok' : 'some-miss'}"><p class="rq">${W.words(msg)}</p><p class="rd-big">${RD.stars(RD.rung(s))}</p></div></div>`; return;
      }
      el.innerHTML = `<div class="lire">${head}<div id="rd-box"></div><p class="rd-tip">Touche un mot pour voir son sens.</p></div>`;
      const ch = st.cur, cs = st.cs;
      W.challenge(U.$('#rd-box', el), ch, cs, api, { rerender: () => api.rerender(), onDone: (ok) => {
        const r = W.readDone(api, step, ch, cs, ok);
        st.hist.push({ id: ch.id, res: r.res, rung: ch.rung }); st.last = { ch: ch, miss: r.res === 'miss' };
        st.k++; st.cur = null; st.cs = null; api.save();
        if (st.k >= st.n) api.complete();
        api.next(cs.gave ? 300 : 900);
      } });
    },
    tutorInfo: (step, st) => st.cur ? chInfo(st.cur) : '<p>Both questions are done.</p>',
    answers: (step, st) => st.cur ? [RD.answerOf(st.cur)] : [],
    text: (step, st) => st.cur ? (st.cur.text || st.cur.note || '') : ''
  };

  // ---------- STORY: the picture, the text and a question about that exact text, together ----------
  const storyQs = (step, st, api) => {
    if (st.qs) return;
    const band = api.band, capV = step.cap && (step.cap.k || step.cap.g1 || step.cap.g2 || step.cap.g3) ? U.pickBand(step.cap, band) : null;
    const vi = Array.isArray(capV) ? api.ver % capV.length : 0, askV = step.ask && step.ask[band];
    st.qs = RD.storyQs(st.cap, RD.rung(api.s), U.rng((Date.now() >>> 0) || 1), askV ? (Array.isArray(askV) ? askV[vi] : askV) : null);
    st.qi = 0; st.cs = {};
  };
  W.storyRun = function (el, step, st, api, passEl) {
    // the question box of a story / chapter; returns true while a question is open
    const box = U.$('#rd-box', el), q = st.qs[st.qi];
    if (!q) {
      RD.current = null;
      const all = (st.res || []).length === st.qs.length && st.res.every(Boolean);
      if (st.qs.length || st._done) box.innerHTML = `<p class="rq ${all ? 'rd-bravo' : 'rd-end'}">${W.words(all ? 'Bravo ! Tu as trouvé dans le texte.' : 'Tu as fini les questions.')}</p>`; else box.classList.add('hidden');
      return false;
    }
    W.challenge(box, q, st.cs, api, { passage: passEl, rerender: () => api.rerender(), onDone: (ok) => {
      const gave = !!st.cs.gave;
      W.readDone(api, step, q, st.cs, ok);
      (st.res = st.res || [])[st.qi] = ok;
      st.qi++; st.cs = {}; api.save();
      if (st.qi >= st.qs.length) api.complete();
      api.next(gave ? 300 : 900);
    } });
    return true;
  };
  ACT.story = {
    init: () => ({}),
    render(el, step, st, api) {
      const scene = W.storyScene(api.resolveScene(step.scene), api.student, api.ls);
      if (!st.cap) st.cap = api.byBand(step.cap) || '';
      if (!st.cap) { st._free = true; el.innerHTML = `<div class="story">${scene}</div>`; return; }
      storyQs(step, st, api);
      if (!st.qs.length) { st._free = true; el.innerHTML = `<div class="story">${scene}<div class="caption">${W.passage(st.cap)}</div></div>`; W.bindPassage(el); return; }
      const q = st.qs[st.qi], ev = !!(q && st.cs && st.cs.phase === 'ev' && q.ev && !q.evp);
      el.innerHTML = `<div class="story has-q"><div class="story-pic">${scene}</div><div class="story-read"><div class="caption">${W.passage(st.cap, { ev: ev })}</div><div class="qbox" id="rd-box"></div></div></div>`;
      W.bindPassage(U.$('.caption', el));
      W.storyRun(el, step, st, api, U.$('.caption', el));
    },
    tutorInfo: (step, st) => { const q = st.qs && st.qs[st.qi]; return q ? chInfo(q) + '<p class="muted">The question is about exactly the text on screen. Answering it moves the story on; the text stays for the follow-up.</p>' : ''; },
    answers: (step, st) => { const q = st.qs && st.qs[st.qi]; return q ? [RD.answerOf(q)] : []; },
    text: (step, st) => st.cap || ''
  };

  // ---------- OFF-SCREEN: a note to read, then do for real ----------
  const off = ACT.offscreen, offRender = off.render;
  off.init = function (step, api) {
    if (!step.readNote) return {};
    const c = ARA.ui.context(), rung = RD.rung(api.s);
    return { note: RD.moveNote(rung, api.rng, (RD.PINS[c.lesson.id] || {}).note), nr: rung, swap: false, ncs: {} };
  };
  off.render = function (el, step, st, api) {
    offRender(el, step, st, api);
    if (!st.note) { RD.current = null; return; }
    const txt = st.swap ? st.note.b : st.note.a, box = U.$('.offscreen', el), ret = U.$('.return', box);
    const card = U.h(`<div class="move-note"><p class="rq">${W.words(st.note.q)}</p><div class="note-card rd-note ${st.swap ? 'changed' : ''}"><div class="readtext big rt-off">${W.words(txt)}</div></div></div>`);
    box.insertBefore(card, ret);
    const key = st.swap ? 'b' : 'a';
    st.ncs[key] = st.ncs[key] || { look: [], tries: 0 };
    const cs = st.ncs[key], ch = { id: 'mv-' + step.id + '-' + key + '-' + (st._sig || ''), rung: st.nr, kind: 'move', q: st.note.q, text: txt, note: txt };
    RD.onLook = (w) => { if (cs.look.indexOf(w) < 0) cs.look.push(w); };
    // only the tutor can judge this one (the child acts in the room): « Read alone » / « Read together » in the tutor view
    RD.current = { ch: ch, cs: cs, api: api, tutorOnly: true, accept: () => { if (cs.rec) return; W.readDone(api, step, ch, cs, true); W.toast(true); } };
  };
  off.tutorButtons = (step, st) => st.note ? [{ id: 'swap', label: st.swap ? 'Back to the first note' : 'Change one word in the note', fn: (s2) => { s2.swap = !s2.swap; } }] : [];
  off.tutorInfo = (step, st) => st.note ? `<p><b>Note to read ${RD.stars(st.nr)}:</b> « ${U.esc(FR.typo(st.note.a))} » → then « ${U.esc(FR.typo(st.note.b))} ».</p><p>${U.esc(st.note.en)} Mark it in « Reading » below: nothing is judged by the app here.</p>` : '';
  off.text = (step, st) => st.note ? (st.swap ? st.note.b : st.note.a) : '';

  // ---------- LES VOYELLES: one spelling, found in a word, read in a phrase ----------
  const V = () => ARA.voyelles;
  const spellings = (p) => p.sp.split(' / ').map(x => '« ' + x + ' »').join(' ou ');
  W.voyInit = function (p, rng) {
    const yes = rng.shuffle(p.yes.filter(w => w.length > 1)), no = rng.shuffle(p.no), qs = [];
    const two = (a, b) => { const flip = rng() < 0.5; return { opts: flip ? [b, a] : [a, b], ans: flip ? 1 : 0 }; };
    qs.push(Object.assign({ q: p.findQ || 'Où vois-tu ' + spellings(p) + ' ?', show: yes[0] }, two(yes[0], no[0])));
    // the picture is always the word WITH the sound (pair[0]): the look-alike word without it is the other choice,
    // so the child tells them apart by that sound (a cat for « a »: chat or chien?)
    if (p.pair) { const nm = (id) => ARA.lex.nouns[id].sg; qs.push(Object.assign({ q: 'Quel mot va avec l’image ?', pic: p.pair[0], show: nm(p.pair[0]) }, two(nm(p.pair[0]), nm(p.pair[1])))); }
    qs.push(Object.assign({ q: 'Quel mot a le même son que « ' + yes[1] + ' » ?', show: yes[2] || yes[0] }, two(yes[2] || yes[0], no[1] || no[0])));
    return { pat: p.id, qs: qs, i: 0, tries: 0 };
  };
  const ink = (p) => ((ARA.soundFamilies || {})[p.fams[0]] || [])[2] || '#0060b4';
  W.voy = function (el, st, hk) {
    const p = V().byId[st.pat], q = st.qs[st.i], done = st.i >= st.qs.length;
    const strip = ['Regarde', 'Écoute', 'Dis', 'Trouve', 'Lis'].map((t, i) => `<span class="${(done ? i === 4 : i === 3) ? 'cur' : (i < 3 || done) ? 'on' : ''}"><i>${i + 1}</i>${t}</span>`).join('');
    let body;
    if (!done) body = `<div class="qbox"><p class="rq">${W.words(q.q)}</p>${q.pic ? `<div class="rd-pic">${W.pic(q.pic)}</div>` : ''}${W.textOpts(q.opts)}</div>`;
    else body = `<div class="qbox voy-phrase"><p class="rq">${W.words('Lis avec ton tuteur ou ta tutrice.')}</p><div class="readtext big rt-sons">${W.soundLine(p.phrase)}</div>${p.pic ? `<div class="rd-pic">${W.pic(p.pic)}</div>` : ''}</div>`;
    el.innerHTML = `<div class="voy" style="--son:${ink(p)}"><div class="voy-strip">${strip}</div><div class="voy-head"><div class="voy-sp">${U.esc(p.sp)}</div>${done ? '' : `<p class="voy-say">${W.words('Trouve ' + spellings(p) + ' dans les mots.')}</p>`}</div>${body}</div>`;
    if (done) return;
    const lock = W.roundLock();
    U.$$('.opt', el).forEach(b0 => b0.addEventListener('click', () => {
      let b = b0, shown = false;
      if (lock.busy()) return;
      const ok = +b.dataset.i === q.ans;
      if (hk.track) hk.track('v' + st.i, ok);
      if (!ok) {
        lock.hold(); st.tries++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); hk.wrong('Regarde bien les lettres.');
        if (!W.spent(st, 'v' + st.i)) return;
        b = U.$('.opt[data-i="' + q.ans + '"]', el); U.$$('.opt', el).forEach(x => { x.disabled = true; }); W.showAnswer(b); shown = true;
      }
      lock.done = true; b.classList.add('right');
      const t = U.$('.opt-text', b); if (t) { t.classList.add('rt-sons'); t.innerHTML = ARA.phonics.soundHtml(q.opts[q.ans], ''); }
      st.i++; if (!shown) W.toast(true, W.praise(q.opts[q.ans])); hk.save();
      if (st.i >= st.qs.length) hk.done();
      setTimeout(() => { if (el.isConnected) { W.clearToast(); hk.rerender(); } }, shown ? 1900 : 900);
    }));
  };
  W.voyCue = (p) => `<p><b>${U.esc(p.sp)}</b> — ${U.esc(p.cue)}</p><p>Model these words: <b>${U.esc(p.yes.join(' · '))}</b>${p.mute ? ` · silent e: <b>${U.esc(p.mute.join(' · '))}</b>` : ''}. Then the phrase: « ${U.esc(FR.typo(p.phrase))} ».</p>${p.note ? `<p class="muted">${U.esc(p.note)}</p>` : ''}`;
  ACT.voy = {
    init: (step, api) => W.voyInit(V().byId[step.pat], api.rng),
    render(el, step, st, api) {
      RD.current = null;
      W.voy(el, st, { wrong: api.wrong, save: api.save, done: () => api.complete(), rerender: () => api.rerender(), track: (tag, ok) => W.track(api, st, tag, ['phon:' + V().byId[st.pat].fams[0]], ok) });
    },
    tutorInfo: (step, st) => { const p = V().byId[st.pat || step.pat]; const q = st.qs && st.qs[st.i]; return W.voyCue(p) + (q ? `<p>Answer: <b>${U.esc(q.opts[q.ans])}</b></p>` : '') + '<p class="muted">You do the talking: the app plays no sound here and the child never speaks into the device. More sounds: « Les voyelles » (button below).</p>'; },
    answers: (step, st) => { const q = st.qs && st.qs[st.i]; return q ? [q.opts[q.ans]] : [V().byId[st.pat].phrase]; },
    text: (step, st) => V().byId[st.pat || step.pat].phrase
  };
})(typeof window !== 'undefined' ? window : globalThis);
