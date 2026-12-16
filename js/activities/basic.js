/* Story cards, off-screen pauses, speaking, read-and-pick, comprehension, sequencing, sentence building. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts;

  // ---------- STORY ----------
  ACT.story = {
    free: true,
    init: () => ({}),
    render(el, step, st, api) {
      const cap = api.byBand(step.cap);
      el.innerHTML = `<div class="story">${W.storyScene(api.resolveScene(step.scene), api.student, api.ls)}` +
        (cap ? `<div class="caption">${W.readText(cap)}</div>` : '') + `</div>`;
      W.bindReadText(el);
    }
  };

  // ---------- OFF-SCREEN (physical activity, game paused) ----------
  ACT.offscreen = {
    free: true,
    init: () => ({}),
    render(el, step, st, api) {
      const icon = step.icon || 'cartes';
      const icons = { cartes: '🃏', bouge: '🤸', dessin: '✏️', jeu: '🎲', objets: '🧺' };
      el.innerHTML = `<div class="offscreen"><div class="off-icon" aria-hidden="true">${icons[icon] || '🃏'}</div>` +
        `<h2>${U.esc(FR.typo(step.title || 'Pause cartes !'))}</h2>` +
        `<p class="off-sub">${U.esc(FR.typo(step.student || 'On joue avec les cartes. L’écran attend.'))}</p>` +
        (step.pics ? `<div class="off-pics">${step.pics.map(p => `<div class="card">${W.pic(p)}</div>`).join('')}</div>` : '') +
        `<p class="return">On revient ici ensuite.</p></div>`;
    }
  };

  // ---------- SPEAK (tutor listens and marks; nothing is recorded) ----------
  ACT.speak = {
    free: true,
    init(step, api) {
      const st = {};
      if (step.gen) Object.assign(st, api.gen(step.gen, step.opt));
      if (step.guess) { const g = step.guess; st.cards = ((g.k || g.g1 || g.g2 || g.g3) ? U.pickBand(g, api.band) : g.all).slice(); st.secret = api.rng.int(0, st.cards.length - 1); st.revealed = false; }
      return st;
    },
    render(el, step, st, api) {
      const lvl = api.set.speak;
      const frames = step.frames || {};
      const frame = frames[lvl] || frames[Math.min(lvl, 3)] || frames.all || '';
      let pic = '';
      if (step.scene) pic = W.storyScene(api.resolveScene(step.scene), api.student, api.ls);
      else if (st.cards) pic = `<div class="guess-cards">` + st.cards.map((c, i) => `<div class="card ${st.revealed && i === st.secret ? 'secret' : ''}">${W.pic(c)}</div>`).join('') + `</div>`;
      else if (step.from && api.ls[step.from]) { const v = api.ls[step.from]; pic = Array.isArray(v) ? `<div class="row-pics">${v.map(x => `<div class="card">${W.pic(x)}</div>`).join('')}</div>` : `<div class="big-pic">${W.pic(v)}</div>`; }
      else if (step.pics) pic = `<div class="row-pics">${step.pics.map(p => `<div class="card">${W.pic(p)}</div>`).join('')}</div>`;
      else if (st.landmarks) pic = A.scene({ bg: 'parc', landmarks: st.landmarks, objects: st.tasks.map(t => Object.assign({}, st.objects.find(o => o.id === t.obj), { pos: t.pos, land: t.land, land2: t.land2 })) }).svg;
      const bank = (lvl === 0 || st.visual || api.support) && step.bank ? `<div class="bank">${ARA.gen.bank(step.bank).map(b => `<div class="bank-item">${W.pic(b.spec)}<span>${U.esc(b.word)}</span></div>`).join('')}</div>` : '';
      el.innerHTML = `<div class="speak">${pic}${frame ? W.frame(frame) : ''}${bank}<p class="speak-note">Parle avec ton tuteur ou ta tutrice.</p></div>`;
    },
    answers: (step, st) => st.say || [],
    tutorButtons: (step, st) => st.cards ? [{ id: 'reveal', label: st.revealed ? 'Hide secret card' : 'Reveal the secret card', fn: (s) => { s.revealed = !s.revealed; } }] : [],
    tutorInfo: (step, st) => { if (!st.cards) return ''; const c = st.cards[st.secret]; const d = c.person ? FR.wears(c.person === 'self' ? 'elle' : ARA.characters[c.person].name, c.outfit.map(A.parse)) : FR.np(A.parse(c), { det: 'le' }); return `<p><b>Your secret card:</b> ${U.esc(d)}</p>`; }
  };

  // ---------- PICK (read, then choose the matching picture) ----------
  ACT.pick = {
    init(step, api) {
      let rounds, textMode = false;
      if (step.gen) { const g = api.gen(step.gen, step.opt); rounds = g.rounds; textMode = !!g.textMode; }
      else {
        const v = api.byBand(step.rounds);
        rounds = (Array.isArray(v[0]) ? v[api.ver % v.length] : (Array.isArray(v) ? v : [v])).map(r => Object.assign({}, r, { opts: r.opts.map(o => (o && (o.person || o.scene)) ? o : A.parse(o)) }));
        // shuffle option order but keep the answer
        rounds = rounds.map(r => { const ord = api.rng.shuffle(r.opts.map((_, i) => i)); return Object.assign({}, r, { opts: ord.map(i => r.opts[i]), ans: ord.indexOf(r.ans) }); });
      }
      if (api.support) rounds = rounds.map(r => ACT.pick.simplify(r));
      return { rounds: rounds, i: 0, chosen: [], textMode: textMode };
    },
    simplify(r) {
      // Simpler version: keep the answer and one distractor
      if (r.textOpts) return r;
      if (r.opts.length <= 2) return r;
      const keep = [r.ans, (r.ans + 1) % r.opts.length].sort();
      return Object.assign({}, r, { opts: keep.map(i => r.opts[i]), ans: keep.indexOf(r.ans) });
    },
    render(el, step, st, api) {
      if (st.i >= st.rounds.length) { el.innerHTML = `<div class="done-panel">${st.chosen.map(c => `<div class="card won">${W.pic(c)}</div>`).join('')}</div>`; return; }
      const r = st.rounds[st.i];
      const prompt = step.prompt ? `<p class="prompt">${W.words(api.byBand(step.prompt) || '')}</p>` : '';
      const head = (step.note ? `<div class="note-card">${W.readText(r.text)}</div>` : W.readText(r.text, 'big'));
      const opts = r.textOpts ? `<div class="agree-pic">${W.pic(r.pic)}</div>` + W.options(r.textOpts, 'text', true) : W.options(r.opts);
      el.innerHTML = `<div class="pick">${prompt}${head}<div class="round-dots">${st.rounds.map((_, i) => `<span class="${i < st.i ? 'on' : i === st.i ? 'cur' : ''}"></span>`).join('')}</div>${opts}</div>`;
      W.bindReadText(el);
      const keys = ACT.pick.keys(step, r), lock = W.roundLock(), round = st.i;
      U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
        if (lock.busy() || st.i !== round) return;          // double tap: the round was already answered (or that miss already counted)
        const i = +b.dataset.i;
        W.track(api, st, 'r' + st.i, keys, i === r.ans, r.textOpts || step.gen === 'pickReview' ? null : { rung: [1, 2, 3, 3][api.b] || 1, text: r.text, step: step });
        const finish = (rb, shown) => {
          lock.done = true;
          U.$$('.opt', el).forEach(x => { x.disabled = x !== rb; });
          if (shown) W.showAnswer(rb); else rb.classList.add('right');
          st.chosen.push(r.textOpts ? Object.assign({}, r.pic) : r.opts[r.ans]);
          W.played(api, step, 'r' + round, r.textOpts ? { text: r.text, pic: r.pic, textOpts: r.textOpts, right: r.right, keys, say: ACT.pick.answers(step, { rounds: st.rounds, i: round })[0] }
            : { text: r.text, opts: r.opts, ans: r.ans, keys, say: ACT.pick.answers(step, { rounds: st.rounds, i: round })[0] }, W.missesOf(st, 'r' + round) > 0);
          if (step.save) api.setLs(step.save, r.opts ? r.opts[r.ans] : r.pic);
          st.i++;
          if (!shown) W.toast(true, W.praise(ACT.pick.answers(step, { rounds: st.rounds, i: round })[0]));
          api.save();
          if (st.i >= st.rounds.length) api.complete();     // credit at once, even if the child leaves during the animation
          api.next(shown ? 1900 : 900);
        };
        if (i === r.ans) finish(b, false);
        else {
          lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong(r.textOpts ? 'Regarde le nom : masculin ou féminin ? un ou plusieurs ?' : 'Relis l’indice.');
          if (W.spent(st, 'r' + st.i)) finish(U.$('.opt[data-i="' + r.ans + '"]', el), true);
        }
      }));
    },
    keys(step, r) {
      if (r.akey) return [r.akey];
      if (r.keys) return r.keys;
      if (step.gen === 'pickColor') return ['c:' + r.clue.c, 'n:' + r.clue.t];
      if (step.gen === 'pickAnimal') return ['n:' + r.clue.t, 'det:animal'];
      const t = r.opts && r.opts[r.ans];
      if (!t) return [];
      if (t.scene) return t.scene.objects.map(o => 'pos:' + o.pos).concat(t.scene.objects.length > 1 ? ['det:scene'] : []);
      if (t.person) return ['det:outfit'];
      const sp = A.parse(t);
      return ['n:' + sp.t].concat(sp.acc ? ['det:animal'] : []);
    },
    answers: (step, st) => { const r = st.rounds[Math.min(st.i, st.rounds.length - 1)]; if (!r) return []; return [r.say || (r.textOpts ? r.text.replace('___', r.right) : 'C’est ' + FR.animalOrNP(r.opts[r.ans]) + '.')]; }
  };
  FR.animalOrNP = (s) => { s = A.parse(s); return s.acc ? FR.animal(s, 'le') : FR.np(s, { det: 'le' }); };

  // a picture choice of an authored question: an icon (i:…), a character id, or an item spec
  W.qPic = (p) => (typeof p === 'string' && /^i:/.test(p)) ? { html: `<span class="ch-pic ico-pic">${A.icon(p.slice(2))}</span>` }
    : (typeof p === 'string' && /^x:/.test(p)) ? { html: `<span class="ch-pic">${W.storyIcon(W.storyKey(p.slice(2)))}</span><span class="who">${U.esc(FR.typo(p.slice(2)))}</span>` }
    : (typeof p === 'string' && ARA.characters[p]) ? { html: A.person(ARA.characters[p]) + `<span class="who">${U.esc(ARA.characters[p].name)}</span>` } : A.parse(p);
  // ---------- QUESTIONS (comprehension: literal, inference, evidence, vrai/faux, qui ?) ----------
  ACT.questions = {
    init(step, api) {
      const v = api.byBand(step.texts);
      const t0 = Array.isArray(v) ? v[api.ver % v.length] : v;
      // authored answers are often written first: shuffle the choices (the answer moves with them), so the place of a
      // tile never gives the answer away
      const mixQ = (q) => {
        const key = q.pics ? 'pics' : q.opts && q.kind !== 'vf' && q.kind !== 'evidence' ? 'opts' : null; if (!key) return q;
        const ord = api.rng.shuffle(q[key].map((_, i) => i));
        const ans = Array.isArray(q.ans) ? q.ans.map(a => ord.indexOf(a)) : ord.indexOf(q.ans);
        return Object.assign({}, q, { [key]: ord.map(i => q[key][i]), ans: ans });
      };
      const t = Object.assign({}, t0, { qs: (t0.qs || []).map(mixQ) });
      delete t.recall;
      // a story ends with the recall routine (content/recall.js): the passage is hidden, the events go in order
      const vi = Array.isArray(v) ? api.ver % v.length : 0, R = t0.recall || W.recallPick(step.recall, api.band, vi);
      const out = { t: t, i: 0, showText: true };
      if (R) { const before = R.from ? W.stepText(R.from, api) : ''; Object.assign(out, { R: R, b: api.b, rtext: (before ? before + ' ' : '') + t.text, rc: W.recallInit(R, api.rng) }); }
      return out;
    },
    render(el, step, st, api) {
      const t = st.t;
      const q = t.qs[st.i];
      if (!q && st.R) {
        if (ARA.reading) ARA.reading.current = null;
        W.recall(el, st.R, st.rc, W.recallHk(api, st, { passage: st.rtext, done: (res) => api.complete({ shown: res === 'shown' }) }));
        return;
      }
      let qhtml = '';
      if (q) {
        if (q.kind === 'evidence') qhtml = `<p class="q">${W.words(q.q)}</p><button class="trad-btn" type="button">🔤 Traduire</button><p class="hint">Touche la phrase qui le dit.</p>`;
        else if (q.pics) qhtml = `<p class="q">${W.words(q.q)}</p>` + W.options(q.pics.map(W.qPic));
        else qhtml = `<p class="q">${W.words(q.q)}</p><button class="trad-btn" type="button">🔤 Traduire</button>` + W.options(q.kind === 'vf' ? ['Vrai', 'Faux'] : q.opts, 'text', true);
      } else {
        // the end says what happened: « Bravo » only when every answer was right the first time
        const all = (st.res || []).length === t.qs.length && st.res.every(Boolean);
        qhtml = `<p class="q ${all ? 'all-ok' : 'some-miss'}">${W.words(all ? 'Bravo ! Tu as répondu à toutes les questions.' : 'Tu as répondu à toutes les questions.')}</p>`;
      }
      const sents = ARA.phonics.sentences(t.text);
      const ctx = /^quiz/.test(step.id) ? 'quiz' : null;  // story quizzes (« Les questions ») follow « Sound colours in quizzes »
      const passage = `<div class="passage ${st.showText ? '' : 'collapsed'}">${t.title ? `<h3>${U.esc(t.title)}</h3>` : ''}<div class="readtext rt-${W.soundMode(ctx)}">${sents.map((s, i) => `<span class="sent ${q && q.kind === 'evidence' ? 'ev ev-on' : ''}" data-i="${i}" data-sent="${U.esc(s)}">${W.soundLine(s)}${W.zoomBtn(i)}</span>`).join(' ')}</div></div>`;
      el.innerHTML = `<div class="questions">${t.pic ? `<div class="q-pic">${W.storyScene(api.resolveScene(t.pic), api.student, api.ls)}</div>` : ''}` +
        `<button class="toggle-text small">${st.showText ? 'Cacher le texte' : 'Relire le texte'}</button>${passage}` +
        `<div class="qbox"><div class="round-dots">${t.qs.map((_, i) => `<span class="${i < st.i ? 'on' : i === st.i ? 'cur' : ''}"></span>`).join('')}</div>${qhtml}</div></div>`;
      U.$('.toggle-text', el).addEventListener('click', () => { st.showText = !st.showText; api.rerender(); });
      const qkey = q ? (q.kind === 'evidence' ? 'q:ev' : q.kind === 'inference' ? 'q:inf' : 'q:lit') : null;
      const lock = W.roundLock(), round = st.i;
      const credit = q ? { rung: q.kind === 'inference' || q.kind === 'evidence' ? 4 : [1, 2, 3, 3][api.b] || 1, text: t.text, q: q.q, step: step } : null;
      U.$$('.sent', el).forEach(s => s.addEventListener('click', (e) => {
        if (e.target.closest('.sent-zoom')) { ARA.ui.openFocus(s.dataset.sent); return; }      // the magnifier: sentence view
        if (q && q.kind === 'evidence') {
          if (lock.busy() || st.i !== round) return;
          const good = (Array.isArray(q.ev) ? q.ev : [q.ev]).indexOf(+s.dataset.i) >= 0;
          W.track(api, st, 'q' + st.i, [qkey], good, credit);
          if (good) { s.classList.add('right'); next(false, 'Oui ! Cette phrase le dit.'); }
          else {
            lock.hold(); s.classList.add('wrong'); setTimeout(() => s.classList.remove('wrong'), 600); api.wrong(q.hint || 'Relis le texte.');
            if (W.spent(st, 'q' + st.i)) { W.showAnswer(U.$('.sent[data-i="' + (Array.isArray(q.ev) ? q.ev[0] : q.ev) + '"]', el)); next(true); }
          }
        } else if (e.detail === 0) ARA.ui.openFocus(s.dataset.sent);
      }));
      // one recorded result per question (first try), and the feedback follows it
      const next = (shown, msg) => {
        lock.done = true; (st.res = st.res || [])[st.i] = !shown && !W.missesOf(st, 'q' + st.i);
        if (q && q.kind !== 'evidence' && !Array.isArray(q.ans)) ARA.progress.did(api.s, { kind: 'q', id: step.id + ':' + st.i, q: { q: q.q, pics: q.pics, opts: q.opts, kind: q.kind, ans: q.ans } });
        if (!shown) W.toast(true, msg || 'Oui !'); st.i++; api.save(); if (st.i >= t.qs.length && !st.R) api.complete(); api.next(shown ? 1900 : 900);
      };
      const said = (i) => q.say || (q.kind === 'vf' ? (i === 0 ? 'Vrai.' : 'Faux.') : q.opts ? q.opts[i] : null);
      U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
        if (lock.busy() || st.i !== round) return;
        const i = +b.dataset.i;
        const ok = q.kind === 'vf' ? (i === 0) === !!q.ans : (Array.isArray(q.ans) ? q.ans.indexOf(i) >= 0 : i === q.ans);
        W.track(api, st, 'q' + st.i, [qkey], ok, credit);
        if (ok) { b.classList.add('right'); next(false, W.praise(said(i))); }
        else {
          lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong(q.hint || 'Relis le texte.');
          if (W.spent(st, 'q' + st.i)) { const ri = q.kind === 'vf' ? (q.ans ? 0 : 1) : Array.isArray(q.ans) ? q.ans[0] : q.ans; U.$$('.opt', el).forEach(x => { x.disabled = true; }); W.showAnswer(U.$('.opt[data-i="' + ri + '"]', el)); next(true); }
        }
      }));
    },
    answers: (step, st) => { const q = st.t.qs[st.i]; if (!q && st.R) return st.R.cards.map(c => c.cap); return q && q.say ? [q.say] : []; },
    tutorInfo: (step, st) => !st.t.qs[st.i] && st.R ? W.recallInfo(st.R, st.rc, st.b) : (st.R ? '<p class="muted">After the questions: story recall (the passage is hidden; the child orders events from this story).</p>' : ''),
    text: (step, st) => st.t.text
  };
  // the text a child read in another step of this lesson (its version for this run): the start of a story told in two steps
  W.stepText = function (id, api) {
    const c = ARA.ui.context(), sp = c && c.steps.find(x => x.id === id); if (!sp) return '';
    const v = sp.texts ? U.pickBand(sp.texts, api.band) : sp.cap ? U.pickBand(sp.cap, api.band) : null; if (!v) return '';
    const t = Array.isArray(v) ? v[api.ver % v.length] : v;
    return typeof t === 'string' ? t : (t && t.text) || '';
  };

  /* ---------- STORY RECALL (« Te souviens-tu ? ») ----------
     At the end of a story the passage is hidden; the child puts short event cards from THAT story in order.
     R (content): { p: story-specific question, cards: [{ cap, pic | scene }], y: praise (optional), first: cue (optional),
                    why: { q, ans } (Grade 3 follow-up: « Quel événement a permis à … ? », the choices are the cards) }
     Tap a card to put it in the next free place, tap a placed card to send it back; « Vérifie » when all are placed.
     Two tries: the cards already in their place stay, the others go back with a cue about the step that needs work;
     after the second miss the order is shown (neutral, no praise) and the story goes on. « Relire l’histoire » opens
     the passage: the tutor view tells an independent recall from one after rereading. Both let the child continue.
     st.rc = { order, slots, reread, res: 'indep' | 'reread' | 'retry' | 'shown', phase: 'order' | 'why' | 'done' }
     hk: { b (band index), passage (text or null), save, rerender, wrong(msg), track(ok), done(res), scene(spec) → svg } */
  const LOW = /^(le|la|les|l’|un|une|des|du|tu|il|elle|ils|elles|on|nous|vous|ce|c’|cette|ses|son|sa|ton|ta|tes|tout|toute|tous|quand|au|aux|dans|sur|avec|après|ensuite|pendant)\b/i;
  const DAY = /^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche)(?=,)/;     // « Mardi, il neige » → « … à la fin, mardi, il neige » (not « Mardi gras »)
  const low = (c) => { c = FR.typo(c).replace(/[\s\u00a0\u202f]*[.!]+$/, ''); return LOW.test(c) || DAY.test(c) ? c.charAt(0).toLowerCase() + c.slice(1) : c; };
  W.recallPraise = function (R) {
    if (R.y) return R.y;
    const c = R.cards.map(x => x.cap);
    return c.length === 2 ? 'Oui ! ' + FR.cap(low(c[0])) + ', puis ' + low(c[1]) + '.' : 'Oui ! ' + FR.cap(low(c[0])) + ', et à la fin, ' + low(c[c.length - 1]) + '.';
  };
  // « Pas encore. » + who did the first thing: « Essaie de te rappeler ce que Lina a fait en premier. »
  W.recallFirst = function (R) {
    if (R.first) return R.first;
    const c = FR.typo(R.cards[0].cap), names = Object.keys(ARA.characters || {}).map(k => ARA.characters[k].name).concat(['Moustache', 'Biscuit', 'Pompon', 'Lina']);
    const who = /^Tu /.test(c) ? 'tu as' : (names.find(n => n && c.indexOf(n + ' ') === 0) || '') && (names.find(n => n && c.indexOf(n + ' ') === 0) + ' a');
    const que = who && /^[aeiouyhàâéèêîïôûœ]/i.test(who) ? 'ce qu’' : 'ce que ';      // ce qu’Inès
    return 'Pas encore. Essaie de te rappeler ' + (who ? que + who + ' fait en premier.' : 'ce qui arrive en premier dans l’histoire.');
  };
  W.recallInit = function (R, rng) {
    const n = R.cards.length; let order = rng.shuffle(R.cards.map((_, i) => i));
    if (order.every((x, i) => x === i)) order = order.slice(1).concat(order[0]);       // never already in order
    return { order: order, slots: [], tries: 0, reread: false, phase: 'order', res: null, wt: 0 };
  };
  W.recall = function (el, R, rc, hk) {
    const n = R.cards.length, k0 = hk.b === 0;
    const card = (i, cls) => { const e = R.cards[i]; const pic = e.scene ? hk.scene(e.scene) : e.pic ? W.pic(e.pic) : '';
      return `<button class="rc-card ${cls || ''} ${pic ? 'has-pic' : 'cap-only'}" data-i="${i}">${pic ? `<span class="rc-pic">${pic}</span>` : ''}<span class="rc-cap">${W.words(e.cap)}</span></button>`; };
    const pass = hk.passage ? `<button class="btn ghost small rc-reread" type="button">${rc.open ? 'Cacher l’histoire' : '📖 Relire l’histoire'}</button>${rc.open ? `<div class="rc-pass">${W.passage(hk.passage)}</div>` : ''}` : '';
    if (rc.phase === 'why') {
      el.innerHTML = `<div class="recall rc-why"><p class="rq">${W.words(R.why.q)}</p><button class="trad-btn" type="button">🔤 Traduire</button>${W.textOpts(R.cards.map(c => c.cap))}${pass}</div>`;
    } else {
      const done = rc.phase === 'done', inBank = rc.order.filter(i => rc.slots.indexOf(i) < 0);
      el.innerHTML = `<div class="recall ${done ? 'rc-done' : ''}"><p class="rq">${W.words(R.p + ' ' + (k0 ? 'Touche les images dans l’ordre de l’histoire.' : 'Touche les cartes dans l’ordre de l’histoire.'))}</p>${done ? '' : '<button class="trad-btn" type="button">🔤 Traduire</button>'}` +
        `<div class="rc-slots n${n}">${R.cards.map((_, k) => `<div class="rc-slot" data-k="${k}"><span class="num">${k + 1}</span>${rc.slots[k] != null ? card(rc.slots[k], 'placed' + ((rc.lock || []).indexOf(k) >= 0 || done ? ' locked' : '') + (done && rc.res === 'shown' ? ' shown' : '')) : ''}</div>`).join('')}</div>` +
        (done ? '' : `<div class="rc-bank n${n}">${inBank.map(i => card(i)).join('')}</div>` +
        `<div class="row center-row"><button class="btn big rc-check" ${rc.slots.filter(x => x != null).length < n ? 'disabled' : ''}>Vérifie</button></div>`) + pass + `</div>`;
    }
    W.bindPassage(el);
    const rr = U.$('.rc-reread', el); if (rr) rr.onclick = () => { rc.open = !rc.open; if (rc.open && rc.phase !== 'done') rc.reread = true; hk.save(); hk.rerender(); };
    if (rc.phase === 'done') return;
    const lock = W.roundLock();
    if (rc.phase === 'why') {
      U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
        if (lock.busy()) return;
        const i = +b.dataset.i;
        if (i === R.why.ans) { lock.done = true; b.classList.add('right'); W.toast(true, W.praise(R.cards[i].cap)); rc.phase = 'done'; hk.save(); hk.done(rc.res); setTimeout(() => { if (el.isConnected) { W.clearToast(); hk.rerender(); } }, 1500); return; }
        lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); rc.wt++;
        if (rc.wt >= W.TRIES) { lock.done = true; U.$$('.opt', el).forEach(x => { x.disabled = true; }); W.showAnswer(U.$('.opt[data-i="' + R.why.ans + '"]', el)); rc.phase = 'done'; rc.whyShown = true; hk.save(); hk.wrong(null); hk.done(rc.res); setTimeout(() => { if (el.isConnected) { W.clearToast(); hk.rerender(); } }, 2200); }
        else hk.wrong('Pas encore. Relis la question : qu’est-ce qui a rendu cela possible ?');
      }));
      return;
    }
    // tap a card in the bank: it takes the next free place; tap a placed card (not locked): it goes back
    U.$$('.rc-bank .rc-card', el).forEach(b => b.addEventListener('click', () => {
      const k = Array.from({ length: n }, (_, j) => j).find(j => rc.slots[j] == null); if (k == null) return;
      rc.slots[k] = +b.dataset.i; hk.save(); hk.rerender();
    }));
    U.$$('.rc-slot .rc-card:not(.locked)', el).forEach(b => b.addEventListener('click', () => { const k = rc.slots.indexOf(+b.dataset.i); if (k >= 0) rc.slots[k] = null; hk.save(); hk.rerender(); }));
    const ck = U.$('.rc-check', el);
    if (ck) ck.addEventListener('click', () => {
      if (lock.busy()) return;
      if (rc.slots.filter(x => x != null).length < n) { W.toast('info', 'Place toutes les cartes.'); return; }
      const right = R.cards.map((_, k) => rc.slots[k] === k), all = right.every(Boolean);
      hk.track(all && !rc.reread);                                      // the first check is the one recorded
      if (all) {
        lock.done = true;
        rc.res = rc.tries ? 'retry' : rc.reread ? 'reread' : 'indep';
        U.$$('.rc-slot', el).forEach(x => x.classList.add('right'));
        W.toast(true, W.recallPraise(R));
        rc.phase = R.why && hk.b >= 3 ? 'why' : 'done'; rc.lock = R.cards.map((_, k) => k); hk.save();
        if (rc.phase === 'done') { W.recall(el, R, rc, hk); hk.done(rc.res); }        // credit at once; the board stays a moment
        setTimeout(() => { if (el.isConnected) { W.clearToast(); hk.rerender(); } }, 1500);
        return;
      }
      lock.hold(); rc.tries++;
      const firstBad = right.indexOf(false);
      if (rc.tries >= W.TRIES) {
        lock.done = true; rc.res = 'shown'; rc.slots = R.cards.map((_, k) => k); rc.phase = R.why && hk.b >= 3 ? 'why' : 'done'; hk.save();
        hk.wrong(null); W.showAnswer(null, 'Voici l’ordre de l’histoire. Raconte-la avec ton tuteur ou ta tutrice.');
        const ph = rc.phase; rc.phase = 'done'; W.recall(el, R, rc, hk); rc.phase = ph; hk.save();   // the right order, shown
        if (ph === 'done') hk.done('shown');
        setTimeout(() => { if (el.isConnected) { W.clearToast(); hk.rerender(); } }, 2400);
        return;
      }
      // partial: the cards already in their place stay; the message names the step that still needs attention
      rc.lock = right.map((ok, k) => ok ? k : -1).filter(k => k >= 0);
      rc.slots = rc.slots.map((x, k) => right[k] ? x : null);
      const msg = firstBad === 0 ? W.recallFirst(R)
        : 'Pas encore. ' + (firstBad === 1 ? 'La carte 1 est à sa place.' : 'Les cartes 1 à ' + firstBad + ' sont à leur place.') + ' Qu’est-ce qui arrive ensuite ?';
      hk.save(); hk.wrong(msg); hk.rerender();
    });
  };
  W.recallInfo = function (R, rc, b) {
    const RES = { indep: 'Independent recall: the right order on the first check, without rereading.', reread: 'Correct after rereading the story (« Relire l’histoire »).', retry: 'Correct on the second check' + (rc && rc.reread ? ', after rereading.' : '.'), shown: 'Order shown after two checks: retell the story together.' };
    return `<p><b>Story recall</b> · ${b === 0 ? 'read the prompt aloud' : 'the child reads the prompt'}: « ${U.esc(FR.typo(R.p))} »</p>` +
      `<p>Order: ${R.cards.map((c, i) => (i + 1) + '. ' + U.esc(FR.typo(c.cap))).join(' · ')}</p>` +
      (R.why ? `<p>Then: « ${U.esc(FR.typo(R.why.q))} » → <b>${U.esc(FR.typo(R.cards[R.why.ans].cap))}</b></p>` : '') +
      (rc ? `<p>${rc.res ? '<b>' + RES[rc.res] + '</b>' : rc.reread ? 'The child has reopened the story.' : 'Passage hidden: recalling from memory.'}${rc.whyShown ? ' The follow-up answer was shown.' : ''}</p>` : '');
  };
  /* the recall data of one band: one R, or one per version of the text (alternate paths) */
  W.recallPick = function (src, band, vi) {
    const v = src && (src[band] || src.all); if (!v) return null;
    if (Array.isArray(v) && v[0] && v[0].cap) return { p: 'Remets l’histoire dans l’ordre.', cards: v };     // the extras: one list of cards for every grade
    return Array.isArray(v) ? v[(vi || 0) % v.length] || null : v;
  };
  W.recallHk = function (api, st, extra) {
    return Object.assign({ b: api.b, save: api.save, rerender: api.rerender, wrong: (m) => api.wrong(m || 'Pas encore.'),
      track: (ok) => W.track(api, st, 'recall', ['seq:recall'], ok), scene: (sc) => W.storyScene(api.resolveScene(sc), api.student, api.ls) }, extra || {});
  };

  // ---------- SEQUENCE: the story order of a lesson, done with the recall routine ----------
  // step.from: the id of the story step the child just read (its caption is the passage behind « Relire l’histoire »);
  // step.events[band]: one R, or one per version of that caption.
  ACT.sequence = {
    passage(step, api) {
      const c = ARA.ui.context(), from = step.from && c && c.steps.find(x => x.id === step.from); if (!from) return { text: null, vi: 0 };
      const capV = from.cap ? U.pickBand(from.cap, api.band) : from.texts ? U.pickBand(from.texts, api.band) : null;
      const vi = Array.isArray(capV) ? api.ver % capV.length : 0, t = Array.isArray(capV) ? capV[vi] : capV;
      return { text: t && typeof t === 'object' ? t.text : t, vi };
    },
    init(step, api) {
      const P = ACT.sequence.passage(step, api), R = W.recallPick(step.events, api.band, P.vi);
      return { R: R, text: P.text, b: api.b, rc: W.recallInit(R, api.rng) };
    },
    render(el, step, st, api) {
      W.recall(el, st.R, st.rc, W.recallHk(api, st, { passage: st.text, done: (res) => api.complete({ shown: res === 'shown' }) }));
    },
    tutorInfo: (step, st) => W.recallInfo(st.R, st.rc, st.b),
    answers: (step, st) => st.R.cards.map(c => c.cap)
  };

  // ---------- BUILD: sentence blocks (« Blocs de phrases »: coloured jobs, levels that climb, two tries) ----------
  // Each block's job (Qui ? Action Quoi ? Où ? …) comes from ARA.blocks. The child taps or drags a block; in the coloured
  // levels it lands in the slot of its colour, at 📖 the slots are numbered and the child puts every word in order.
  const BL = ARA.blocks;
  const blocsP = (api) => { const p = api.student.progress; if (!p.blocs) p.blocs = { tier: BL.startTier(api.b), run: 0, cool: 0 }; return p.blocs; };
  ACT.build = {
    init(step, api) {
      let s;
      if (step.gen) s = api.gen(step.gen, step.opt);
      else { const v = api.byBand(step.sentences); s = Array.isArray(v) ? v[api.ver % v.length] : v; }
      let tier = api.support ? 0 : blocsP(api).tier;
      const expand = (tiles) => [].concat(...tiles.map(BL.split));
      // block size by grade: K one word (or one sound: « J’aime », « il y a »), Grade 1 small groups, then phrases
      const cut = BL.chunk(s.tiles, api.b);
      let answer = cut.tiles, alts = (s.alt || []).map(a => BL.pieces(a, api.b)), roles = cut.roles;
      if (tier === 3) {
        const ex = expand(answer);
        if (ex.length < 2) tier = 2;
        else if (ex.length > answer.length) { answer = ex; alts = alts.map(expand); roles = BL.roles(answer); }
      }
      const fixed = tier === 0 && answer.length > 1 ? [0] : [];
      // an extra block is the size of the others: in K and Grade 1 only its new word(s) are kept (« un manteau bleu » → « bleu »)
      const inAns = new Set(answer.map(x => U.norm ? U.norm(x) : x.toLowerCase()));
      const dsrc = [].concat(...(s.distract || []).map(d => {
        if (BL.size(api.b) === 'groupe') return [d];
        const ps = BL.pieces([d], api.b).filter(x => !inAns.has(U.norm ? U.norm(x) : x.toLowerCase()));
        return ps.slice(0, 1);
      }));
      const dlist = tier === 0 ? [] : tier === 1 ? dsrc.slice(0, 1) : dsrc;
      const roleOf = (d) => {
        let r = BL.role(d, answer.length, answer);
        if (roles.indexOf(r) < 0) { // a distractor always competes for a slot that exists: the answer block it looks most like
          const w = U.norm ? U.norm(d) : d.toLowerCase(); let best = -1, k = 0;
          answer.forEach((a, i) => { const sc = a.toLowerCase().split(/\s+/).filter(x => w.indexOf(x) >= 0).length; if (sc > best) { best = sc; k = i; } });
          r = roles[k];
        }
        return r;
      };
      const tiles = answer.map((t, i) => ({ t, i, role: roles[i] })).filter(x => fixed.indexOf(x.i) < 0)
        .concat(dlist.map((d, k) => ({ t: d, i: 100 + k, role: roleOf(d), extra: true })));
      return { s, tier, answer, alts, roles, fixed, bank: api.rng.shuffle(tiles), picked: answer.map((t, i) => fixed.indexOf(i) >= 0 ? -1 - i : null), missed: 0, out: '', retry: -1 };
    },
    render(el, step, st, api) {
      const s = st.s, order = st.tier === 3, R = BL.ROLES;
      const textOf = (id) => id === null ? null : id < 0 ? st.answer[-1 - id] : st.bank.find(x => x.i === id).t;
      let pic = '';
      if (s.pic && s.pic.scene) pic = A.scene({ bg: s.pic.bg || 'parc', landmarks: s.pic.landmarks, objects: s.pic.objects }).svg;
      else if (s.pic && s.pic.item) pic = `<div class="big-pic">${W.pic(s.pic.item)}</div>`;
      else if (s.scene) pic = W.storyScene(api.resolveScene(s.scene), api.student, api.ls);
      const done = !!st.out;
      const slot = (id, k) => {
        const role = st.roles[k], [ico, lab, colr] = R[role] || R.comment, t = textOf(id), fixed = id !== null && id < 0;
        const style = order ? '' : `style="--rc:${colr}"`;
        const inner = t !== null ? `${order ? '' : `<i class="bl-ico">${ico}</i>`}<span>${U.esc(FR.typo(t))}</span>`
          : order ? `<b class="bl-num">${k + 1}</b>` : `<i class="bl-ico">${ico}</i><small>${lab}</small>`;
        return `<button class="bl-slot ${order ? 'ord' : 'col'} ${t !== null ? 'filled' : 'empty'} ${fixed ? 'fixed' : ''} ${st.retry === k ? 'retry' : ''}" data-slot="${k}" ${style} ${done || fixed || t === null ? 'tabindex="-1"' : ''}>${inner}</button>`;
      };
      const hearts = '♥'.repeat(Math.max(0, W.TRIES - st.missed)) + '♡'.repeat(Math.min(W.TRIES, st.missed));
      const free = st.bank.filter(x => st.picked.indexOf(x.i) < 0);
      el.innerHTML = `<div class="build blocs">${pic ? `<div class="build-pic">${pic}</div>` : ''}
        <div class="bl-meta"><span class="bl-tier" title="niveau">${BL.TIERS[st.tier]}</span><span class="bl-hearts" aria-label="${W.TRIES - st.missed} essais">${done ? '' : hearts}</span></div>
        <div class="bl-rail" data-drop="rail">${st.picked.map(slot).join('')}</div>
        ${done ? `<div class="bl-said readtext big rt-${W.soundMode()}">${W.soundLine(st.answer.join(' ').replace(/\s+([.,!?])/g, '$1'))}</div><p class="bl-msg">${st.out === 'win' ? 'Bravo ! Lis ta phrase.' : 'Voici la phrase. Lis-la avec ton tuteur.'}</p>`
          : `<div class="bl-bank">${free.map(x => `<button class="tile bl-tile ${order ? '' : 'col'}" data-i="${x.i}" ${order ? '' : `style="--rc:${(R[x.role] || R.comment)[2]}"`}>${order ? '' : `<i class="bl-ico">${(R[x.role] || R.comment)[0]}</i>`}${U.esc(FR.typo(x.t))}</button>`).join('') || '<span class="ph">✓</span>'}</div>
          <button class="btn check" ${st.picked.some(p => p === null) ? 'disabled' : ''}>Vérifie</button>`}
      </div>`;
      if (done) return;
      const place = (id, target) => {
        const x = st.bank.find(b => b.i === id); if (!x) return;
        const open = (k) => st.picked[k] === null || st.picked[k] >= 0;
        let k = -1;
        if (target !== undefined && open(target) && (order || st.roles[target] === x.role)) k = target;
        if (k < 0) k = st.picked.findIndex((p, j) => p === null && (order || st.roles[j] === x.role));
        if (k < 0 && !order) k = st.picked.findIndex((p, j) => p !== null && p >= 0 && st.roles[j] === x.role);
        if (k < 0) k = st.picked.findIndex(p => p === null);
        if (k < 0) return;
        st.picked[k] = id; st.retry = -1; api.save(); api.rerender();
      };
      U.$$('.bl-slot.filled:not(.fixed)', el).forEach(b => b.onclick = () => { st.picked[+b.dataset.slot] = null; st.retry = -1; api.save(); api.rerender(); });
      U.$$('.bl-tile', el).forEach(b => {
        b.addEventListener('click', () => { if (!b.dataset.dragged) place(+b.dataset.i); });
        b.addEventListener('pointerdown', (e) => {
          const sx = e.clientX, sy = e.clientY; let g = null;
          const mv = (ev) => {
            if (!g && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 10) { g = b.cloneNode(true); g.classList.add('drag-ghost'); document.body.appendChild(g); }
            if (g) { g.style.left = (ev.clientX - 30) + 'px'; g.style.top = (ev.clientY - 20) + 'px'; }
          };
          const up = (ev) => {
            window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
            if (!g) return;
            g.remove(); b.dataset.dragged = '1'; setTimeout(() => { delete b.dataset.dragged; }, 60);
            const u = document.elementFromPoint(ev.clientX, ev.clientY), sl = u && u.closest('.bl-slot');
            if (sl) place(+b.dataset.i, +sl.dataset.slot); else if (u && u.closest('.bl-rail')) place(+b.dataset.i);
          };
          window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        });
      });
      const ck = U.$('.check', el);
      if (ck) ck.onclick = () => {
        const words = st.picked.map(textOf);
        const goods = [st.answer].concat(st.alts);
        const good = goods.some(g => g.length === words.length && g.every((w, k) => w === words[k]));
        W.track(api, st, 'build', ['build'], good);
        if (!st._kept) { st._kept = 1; ACT.build.keep(step, st, api, !good); }
        const P = blocsP(api);
        if (good) {
          st.out = 'win'; BL.next(P, st.missed === 0, false); ARA.store.save();
          W.toast(true); api.setLs(step.save || '_built', words.join(' ')); api.complete(); api.rerender(); return;
        }
        st.missed++;
        const k = words.findIndex((w, j) => w !== st.answer[j]);
        if (st.missed >= W.TRIES) {
          st.out = 'reveal'; st.picked = st.answer.map((t, i) => -1 - i); BL.next(P, false, true); ARA.store.save();
          api.wrong('Voici la phrase.'); api.complete(); api.rerender(); return;
        }
        const wrongTile = st.bank.find(x => x.i === st.picked[k]);
        const msg = order ? (k === 0 ? `Commence par « ${FR.typo(st.answer[0])} ».` : 'Vérifie l’ordre. Relis ta phrase tout bas.')
          : wrongTile && wrongTile.extra ? `« ${FR.typo(wrongTile.t)} » ne va pas ici. Regarde bien.`
          : 'Les blocs de la même couleur sont dans le désordre.';
        if (st.picked[k] >= 0) st.picked[k] = null;
        st.retry = k; api.save(); api.wrong(msg); api.rerender();
      };
    },
    // for the quiz: the picture and the sentence that goes with it, among the same sentence with an extra block in it
    keep(step, st, api, miss) {
      const s = st.s, pic = s.pic && s.pic.item ? s.pic.item : s.pic && s.pic.scene ? { scene: { bg: s.pic.bg || 'parc', landmarks: s.pic.landmarks, objects: s.pic.objects } } : null;
      if (!pic) return;
      const say = (ts) => FR.typo(ts.join(' ').replace(/\s+([.,!?])/g, '$1')), right = say(st.answer), others = [];
      st.bank.filter(x => x.extra).forEach(x => { const k = st.roles.indexOf(x.role); if (k < 0) return; const t = say(st.answer.map((a, j) => j === k ? x.t : a)); if (t !== right && others.indexOf(t) < 0 && others.length < 2) others.push(t); });
      // a step with several pictures: the other sentences of the step are wrong for this picture too
      const sib = step.sentences ? [].concat(api.byBand(step.sentences) || []).filter(x => x && x.tiles && x !== s && !(x.pic && s.pic && JSON.stringify(x.pic) === JSON.stringify(s.pic))) : [];
      sib.forEach(x => { const t = say(x.tiles); if (t !== right && others.indexOf(t) < 0 && others.length < 2) others.push(t); });
      if (!others.length) return;
      W.played(api, step, 'build', { text: 'Quelle phrase va avec l’image ?', pic, textOpts: api.rng.shuffle([right].concat(others)), right, keys: ['build'], say: right }, miss);
    },
    tutorInfo(step, st) {
      const R = BL.ROLES, lv = ['🌱 first block given, coloured slots, no extra block', '🌼 coloured slots, one extra block', '🌟 coloured slots, every extra block', '📖 numbered slots only, subject and verb separate: put the words in order'][st.tier];
      return `<p><b>Sentence blocks · level ${lv}.</b> ${st.missed}/${W.TRIES} misses (the sentence is shown after ${W.TRIES}).</p>
        <p>${st.answer.map((t, i) => `<span class="bl-mini" style="--rc:${(R[st.roles[i]] || R.comment)[2]}">${U.esc(FR.typo(t))} <small>${(R[st.roles[i]] || R.comment)[1]}</small></span>`).join(' ')}</p>
        <p class="muted">How they build it: tap or drag a block; in the coloured levels it jumps to the slot of its colour (who, action, what, where, when…). A first-try success moves the child up a level next time, a miss moves them down; 📖 comes only after three first-try successes in a row. After two misses the sentence is shown and read together, with no credit. Block size follows the grade: one word or one sound in K (J’aime, il y a, s’il te plaît), small groups in Grade 1, phrases in Grades 2–3. Ask them to read the finished sentence aloud (sound colours on), then say a new one by changing one block.</p>`;
    },
    answers: (step, st) => [st.answer.join(' ')]
  };
})(typeof window !== 'undefined' ? window : globalThis);
