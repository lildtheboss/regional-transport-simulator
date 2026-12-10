/* Lesson player, tutor drawer, focus reader (phonics) and pause. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CUR = ARA.curriculum, FR = ARA.fr, W = ARA.widgets, A = ARA.art;
  const UI = ARA.ui = ARA.ui || {};

  // ---------- session bookkeeping ----------
  UI.ensureSession = function (s) {
    const last = s.sessions[s.sessions.length - 1];
    const now = Date.now();
    if (last && !last.ended && last.lastAt && now - new Date(last.lastAt).getTime() < 3 * 3600 * 1000) { last.lastAt = new Date().toISOString(); return last; }
    if (last && !last.ended) last.ended = last.lastAt || new Date().toISOString();
    const sess = { id: U.uid('se'), start: new Date().toISOString(), lastAt: new Date().toISOString(), lessons: [] };
    s.sessions.push(sess); ST.save();
    return sess;
  };

  // ---------- start / resume ----------
  UI.startLesson = function (lessonId, opts) {
    opts = opts || {};
    const s = ST.active();
    const sess = UI.ensureSession(s);
    const lesson = CUR.byId[lessonId];
    if (opts.single) {
      s.progress.side = { lessonId: lessonId, stepId: opts.single, stepState: {}, ls: {}, run: Date.now() % 1000, from: opts.from || 'single' };
      ST.save(); UI.go('lesson'); return;
    }
    s.progress.side = null;
    let cur = s.progress.current;
    const today = cur && cur.today;
    // Teaching out of order: park the unfinished lesson so it can be resumed exactly later
    if (cur && cur.lessonId && cur.lessonId !== lessonId && !cur.finished) {
      const prev = s.progress.lessons[cur.lessonId] = s.progress.lessons[cur.lessonId] || { runs: 1 };
      prev.saved = Object.assign({}, cur, { today: null, paused: null });
    }
    const lpSaved = s.progress.lessons[lessonId] && s.progress.lessons[lessonId].saved;
    if (lpSaved && !opts.fresh && (!cur || cur.lessonId !== lessonId)) {
      cur = s.progress.current = Object.assign(lpSaved, { today: today });
      delete s.progress.lessons[lessonId].saved;
    }
    if (opts.fresh && lpSaved) delete s.progress.lessons[lessonId].saved;
    if (!cur || cur.lessonId !== lessonId || cur.finished || opts.fresh) {
      const lp = s.progress.lessons[lessonId] = s.progress.lessons[lessonId] || { runs: 0 };
      lp.runs = (lp.runs || 0) + 1;
      const rec = opts.noReview ? null : CUR.reviewCandidate(s, lessonId);
      cur = s.progress.current = { lessonId: lessonId, route: opts.route || 'full', idx: 0, rv: 2, run: lp.runs, stepState: {}, ls: {}, review: rec ? CUR.makeReview(rec) : null, paused: null, today: today, started: new Date().toISOString() };
    }
    // Resuming in a NEW session: first bring back something that needed help last time, in a new context
    if (cur.sessionId && cur.sessionId !== sess.id && !opts.noReview && !opts.fresh) {
      const rec = CUR.reviewCandidate(s, null);
      const rv = rec ? CUR.makeReview(rec) : null;
      if (rv) s.progress.side = { lessonId: lessonId, stepId: '_review', stepDef: rv, stepState: {}, ls: {}, run: 1, from: 'review' };
    }
    cur.sessionId = sess.id;
    if (sess.lessons.indexOf(lessonId) < 0) sess.lessons.push(lessonId);
    ST.save();
    UI.go('lesson');
  };

  function context() {
    const s = ST.active();
    const side = s.progress.side;
    if (side) {
      const lesson = CUR.byId[side.lessonId];
      return { s, side, lesson, steps: [side.stepDef || CUR.step(lesson, side.stepId)], idx: 0, holder: side };
    }
    const cur = s.progress.current;
    if (!cur) return null;
    const lesson = CUR.byId[cur.lessonId];
    const steps = CUR.routeSteps(lesson, cur);
    if (!cur.rv) {   // saved before the reading moments were woven into every lesson: stay on the same activity
      const old = steps.filter(x => !x.woven), at = old[U.clamp(cur.idx || 0, 0, old.length - 1)], k = steps.indexOf(at);
      if (k >= 0) cur.idx = k;
      cur.rv = 2;
    }
    cur.idx = U.clamp(cur.idx || 0, 0, steps.length - 1);
    return { s, cur, lesson, steps, idx: cur.idx, holder: cur };
  }
  UI.context = context;

  function sigOf(set, meta) { return [set.read, set.vocab, set.numMax, set.speak, meta.support ? 1 : 0, meta.fresh || 0].join('-'); }

  // Build the API object an activity uses
  function makeApi(c, step) {
    const s = c.s;
    const set = ST.effective(s);
    const holder = c.holder;
    holder.stepState = holder.stepState || {};
    holder.meta = holder.meta || {};
    const meta = holder.meta[step.id] = holder.meta[step.id] || {};
    const sig = sigOf(set, meta);
    const band = ST.band(set);
    const run = holder.run || 1;
    const seed = U.hash([s.id, c.lesson.id, run, step.id, sig].join('|'));
    const rng = U.rng(seed);
    const b = U.clamp(set.read - (meta.support ? 1 : 0), 0, 3);
    const ctx = { rng, set, band: ST.bands[b], b, tier: set.vocab, numMax: set.numMax, opt: {} };
    const api = {
      s, student: s, set, band: ST.bands[b], b, ctx, rng, support: !!meta.support, ver: (run - 1) + (meta.fresh || 0),
      gen: (name, opt) => ARA.gen[name](Object.assign({}, ctx, { opt: opt || step.opt || {} })),
      byBand: (obj) => {
        if (obj == null) return null;
        if (typeof obj === 'string') return obj;
        const v = (obj.k || obj.g1 || obj.g2 || obj.g3) ? U.pickBand(obj, ST.bands[b]) : obj.all != null ? obj.all : obj;
        if (Array.isArray(v) && v.length && v.every(x => typeof x === 'string')) return v[api.ver % v.length];
        return v;
      },
      resolveScene: (sc) => sc,
      ls: holder.ls = holder.ls || {},
      setLs: (k, v) => { holder.ls[k] = v; ST.save(); },
      save: () => ST.save(),
      rerender: () => UI.renderLessonBody(),
      /* Run fn after ms only if the child is still on this same step (not after leaving, jumping or changing screen). */
      later: (fn, ms) => { const g = UI.viewGen; setTimeout(() => { if (UI.viewGen === g) fn(); }, ms); },
      /* the next question opens after ms: the feedback of the last one goes away with it */
      next: (ms) => api.later(() => { W.clearToast(); api.rerender(); }, ms),
      item: (key, ok) => { if (ARA.skills) ARA.skills.item(s, key, ok); ARA.progress.record(ARA.progress.ensure(s).items, key, ok); ARA.progress.cover(s, key, ok, c.lesson.id); ST.save(); },
      aloud: () => !!(ARA.skills && ARA.skills.aloud(s)),
      saveCreation: (book) => { book.id = U.uid('bk'); book.created = new Date().toISOString(); book.lessonId = c.lesson.id; s.books.push(book); ST.save(); },
      complete: (o) => completeStep(c, step, o || {}),
      wrong: (msg) => {
        const st = holder.stepState[step.id]; st._tries = (st._tries || 0) + 1; ST.save();
        W.toast(false, msg);
        if (st._tries >= 2) UI.flagSupport(true);
      }
    };
    return { api, sig, meta };
  }

  function stateFor(c, step, act) {
    const { api, sig, meta } = makeApi(c, step);
    let st = c.holder.stepState[step.id];
    // A completed activity is kept when levels change; unfinished ones regenerate at the new level.
    if (!st || (st._sig !== sig && !st._done)) {
      st = act.init(step, api) || {};
      st._sig = sig; st._tries = 0; st._done = false; st.form = c.s.profile.form;
      c.holder.stepState[step.id] = st;
      ST.save();
    }
    return { st, api };
  }

  function reviewTag(step, st) {
    if (step.review) return step.review;
    if (step.type === 'place') return { kind: 'pos' };
    if (step.type === 'pick' && step.gen === 'pickColor') return { kind: 'color', shades: !!(step.opt && step.opt.shades) };
    if (step.type === 'pick' || step.type === 'questions' || step.type === 'histoire') return { kind: 'read' };
    if (step.type === 'pack' || step.type === 'graph') return { kind: 'num' };
    if (step.type === 'math') { const p = st && st.ps && (st.ps.find(x => x.missed) || st.ps[0]); return p ? { kind: 'math', spec: p.spec } : { kind: 'num' }; }
    if (step.type === 'sort' || step.type === 'search') return { kind: 'sort' };
    if (step.type === 'dress') return { kind: 'color' };
    return null;
  }

  function completeStep(c, step, o) {
    const st = c.holder.stepState[step.id];
    if (st._done) return;
    st._done = true;
    const meta = (c.holder.meta || {})[step.id] || {};
    const result = meta.support ? 'support' : (st._tries || 0) === 0 ? 'first' : 'retry';
    const set = ST.effective(c.s);
    ST.logScreen(c.s, { session: (c.cur || {}).sessionId || lastSession(c.s), lessonId: c.lesson.id, stepId: step.id, title: step.title, skill: step.skill, result: result, tries: st._tries || 0, review: reviewTag(step, st), read: set.read });
    if ((result === 'first' || o.creative) && !o.shown && !W.shownRecently()) {
      if (ST.awardStar(c.s, c.lesson.id + ':' + step.id + ':' + set.read, step.skill)) UI.starBurst(step.skill);
    }
    // the step ended on an answer shown after two misses: credit for the work, but no star, no pop, no celebration
    const quiet = !!o.shown || W.shownRecently();
    const rw = ARA.progress.rewardActivity(c.s, c.lesson.id + ':' + step.id, c.side && c.side.from === 'revision' ? 'cabane' : c.lesson.loc, !quiet && (result === 'first' || !!o.creative), set.read);
    if (quiet) UI.renderStars(); else UI.coinPop(rw);
    UI.flagSupport(false);
    const Q = !c.side && c.lesson.quest;
    if (Q && Q.pieces && Q.pieces[step.id]) UI.piecePop(c, step);
    UI.renderNav();
  }
  /* STORY WITH A DESTINATION (content/quests.js): the goal stays in view, each activity earns a piece of the solution. */
  const questPieces = (c) => { const Q = c.lesson.quest; return Object.keys(Q.pieces || {}).filter(id => c.steps.some(s => s.id === id)); };
  UI.questGoal = (c) => { const g = c.lesson.quest.goal; return ST.band(ST.effective(c.s)) === 'k' ? g[0] : g[1]; };
  UI.questBar = function (c) {
    const ids = questPieces(c), got = ids.filter(id => (c.holder.stepState[id] || {})._done).length;
    return `<div class="quest" role="status"><span class="q-goal"><span class="q-ico">🎯</span> ${W.words(UI.questGoal(c))}</span>` +
      (ids.length ? `<span class="q-pieces" aria-label="${got} / ${ids.length}">${ids.map(id => `<i class="q-pc ${(c.holder.stepState[id] || {})._done ? 'on' : ''}" title="${U.esc(c.lesson.quest.pieces[id])}">🧩</i>`).join('')}</span>` : '') + `</div>`;
  };
  UI.piecePop = function (c, step) {
    const ids = questPieces(c), got = ids.filter(id => (c.holder.stepState[id] || {})._done).length;
    const el = U.h(`<div class="piece-pop" role="status"><span class="pp-ico">🧩</span><b>${got} / ${ids.length}</b><span>${U.esc(FR.typo(c.lesson.quest.pieces[step.id]))}</span></div>`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
    const bar = U.$('.quest'); if (bar) bar.outerHTML = UI.questBar(c);
  };
  UI.completeStep = function (id) { const c = context(); if (!c) return; const step = c.steps.find(x => x.id === id); if (!step) return; c.holder.stepState[id] = c.holder.stepState[id] || {}; completeStep(c, step, {}); };
  function lastSession(s) { const l = s.sessions[s.sessions.length - 1]; return l ? l.id : null; }

  UI.starBurst = function (skill) {
    const el = U.h(`<div class="starburst"><span>⭐</span><b>${U.esc(CUR.skillNames[skill] || '')}</b></div>`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
    UI.renderStars();
  };
  UI.renderStars = function () { const h = U.$('#hud'); if (h) h.innerHTML = UI.hudHtml(ST.active()); };
  UI.hudHtml = function (s) {
    const PR = ARA.progress; PR.ensure(s);
    const need = PR.xpNeed(s.level);
    return `<span class="lvl" title="Niveau">Niv. ${s.level}<span class="xpbar"><i style="width:${Math.round(100 * s.xp / need)}%"></i></span></span><span class="coins">🪙 ${s.coins}</span><span class="starc">⭐ ${s.stars.total}</span>`;
  };
  // Floating "+coins +XP" and a level-up celebration
  UI.coinPop = function (rw, title) {
    if (!rw) return;
    const el = U.h(`<div class="coinpop">${title ? `<b>${U.esc(title)}</b>` : ''}<span>+${rw.coins} 🪙</span><span>+${rw.xp} XP</span></div>`);
    document.body.appendChild(el); setTimeout(() => el.remove(), 1700);
    UI.renderStars();
    if (rw.up) {
      const s = ST.active();
      setTimeout(() => UI.modal(`<div class="levelup"><div class="big">🎉</div><h2>Niveau ${s.level} !</h2><p>Bravo ${U.esc(s.profile.name)} ! Tu gagnes une étoile ⭐ pour tes récompenses.</p><button class="btn big" id="lv-ok">Super !</button></div>`, (m, close) => { U.$('#lv-ok', m).onclick = close; }), 600);
    }
  };
  // Rosetta-style review as a side activity
  UI.startReview = function (area) {
    const s = ST.active();
    UI.ensureSession(s);
    const lessonId = (s.progress.current && s.progress.current.lessonId) || CUR.lessons[0].id;
    const def = { id: '_revision', type: 'pick', gen: 'pickReview', opt: area ? { area } : {}, title: 'Révision', min: 8, skill: 'lecture',
      tutor: { fr: 'Qu’est-ce que c’est ? Montre-moi.', en: 'Spaced review (Rosetta Stone style): French word or sentence ↔ picture, no translation. Items the student missed or has not seen for a while come back first. Ask them to say each answer aloud after choosing.', follow: 'Dis-le en français !' } };
    s.progress.side = { lessonId, stepId: '_revision', stepDef: def, stepState: {}, ls: {}, run: Date.now() % 100000, from: 'revision' };
    ST.save(); UI.go('lesson');
  };

  // ---------- screen ----------
  UI.screens = UI.screens || {};
  UI.screens.lesson = function (app) {
    const c = context();
    if (!c) { UI.go('home'); return; }
    const L = c.lesson;
    const unit = CUR.unit(L.unit);
    app.innerHTML = `<div class="lesson-screen loc-${L.loc}">
      <header class="topbar">
        <button class="icon-btn" id="btn-home" aria-label="Accueil">🏠</button>
        <div class="title"><span class="loc">${c.side && c.side.from === 'revision' ? 'Mon petit quartier' : U.esc(unit.place)}</span><b>${c.side && c.side.from === 'revision' ? 'Révision' : U.esc(L.title)}</b></div>
        <div class="dots" id="dots"></div>
        <div class="hud" id="hud"></div>
        <button class="icon-btn" id="btn-pause" aria-label="Pause">⏸</button>
        <button class="tutor-btn" id="btn-tutor" aria-label="Tuteur">Tutor<span class="flag" id="supflag"></span></button>
      </header>
      <main id="stage" class="stage"></main>
      <footer class="navbar"><button class="btn ghost" id="btn-prev">←</button><div class="step-title" id="step-title"></div><button class="btn next" id="btn-next">Suivant →</button></footer>
      <div id="pause" class="pause hidden"></div>
    </div>`;
    U.$('#btn-home').onclick = () => UI.go('home');
    U.$('#btn-tutor').onclick = () => UI.toggleDrawer();
    U.$('#btn-pause').onclick = () => UI.pause(true);
    U.$('#btn-prev').onclick = () => move(-1);
    U.$('#btn-next').onclick = () => move(1);
    UI.renderLessonBody();
    UI.renderStars();
  };

  UI.currentStep = function () { const c = context(); if (!c) return null; return { c, step: c.steps[c.idx] }; };

  UI.renderLessonBody = function () {
    const c = context(); if (!c) return;
    const step = c.steps[c.idx];
    const stage = U.$('#stage'); if (!stage) return;
    const act = ARA.acts[step.type];
    const { st, api } = stateFor(c, step, act);
    stage.className = 'stage act-' + step.type;
    stage.innerHTML = '';
    if (ARA.reading) { ARA.reading.current = null; ARA.reading.onLook = null; }   // set again by the activity that has a reading question
    if (UI.closeWordCard) UI.closeWordCard();
    if (c.cur && c.cur.finished && !c.side) { UI.renderFinish(stage, c); }
    else {
      if (!c.side && c.lesson.quest) stage.appendChild(U.h(UI.questBar(c)));
      const el = document.createElement('div'); el.className = 'act';
      stage.appendChild(el);
      try { act.render(el, step, st, api); } catch (e) { console.error(e); el.innerHTML = '<p class="error">Oups — this activity could not be drawn. Use the tutor drawer to skip it.</p>'; }
    }
    UI.renderNav();
    UI.renderPause();
    if (UI.drawerOpen()) UI.renderDrawer();
  };

  UI.renderNav = function () {
    const c = context(); if (!c) return;
    const step = c.steps[c.idx];
    const st = c.holder.stepState[step.id] || {};
    const act = ARA.acts[step.type];
    const dots = U.$('#dots');
    if (dots) dots.innerHTML = c.side ? `<span class="side-tag">${c.side.from === 'review' ? 'Rappel' : c.side.from === 'revision' ? 'Révision' : 'Activité seule'}</span>` : c.steps.map((s2, i) => `<span class="dot ${i < c.idx ? 'done' : i === c.idx ? 'cur' : ''}"></span>`).join('');
    const t = U.$('#step-title'); if (t) t.textContent = step.title || '';
    const nx = U.$('#btn-next'), pv = U.$('#btn-prev');
    if (!nx) return;
    const finished = c.cur && c.cur.finished && !c.side;
    const ready = act.free || st._free || st._done || (c.holder.meta && c.holder.meta[step.id] && c.holder.meta[step.id].skipped);
    nx.disabled = !ready || finished;
    nx.classList.toggle('pulse', !!(st._done && !act.free && !st._free));
    nx.textContent = c.side ? (c.side.from === 'review' ? 'On continue →' : 'Terminer ✓') : (c.idx === c.steps.length - 1 ? 'Fin de la mission ✓' : 'Suivant →');
    pv.disabled = c.side || c.idx === 0 || finished;
  };

  function move(d) {
    const c = context(); if (!c) return;
    if (c.side) { ST.active().progress.side = null; ST.save(); UI.closeDrawer(); if (c.side.from === 'extension' || c.side.from === 'review') UI.go('lesson'); else if (c.side.from === 'revision') UI.go('home'); else UI.go('tutor', { tab: 'curriculum' }); return; }
    if (d > 0 && c.idx === c.steps.length - 1) { finishLesson(c); return; }
    c.cur.idx = U.clamp(c.idx + d, 0, c.steps.length - 1);
    UI.viewGen++; W.clearToast();
    ST.save();
    UI.renderLessonBody();
    const stage = U.$('#stage'); if (stage) stage.scrollTop = 0;
  }
  UI.move = move;
  UI.jump = function (i) { const c = context(); if (!c || c.side) return; UI.viewGen++; W.clearToast(); c.cur.idx = i; c.cur.finished = false; ST.save(); UI.renderLessonBody(); };

  function finishLesson(c) {
    const lp = c.s.progress.lessons[c.lesson.id] = c.s.progress.lessons[c.lesson.id] || { runs: 1 };
    const last = c.steps[c.steps.length - 1];
    const lastRec = c.s.screen.filter(r => r.lessonId === c.lesson.id && r.stepId === last.id).pop();
    lp.completedAt = new Date().toISOString();
    lp.endCheck = lastRec ? (lastRec.result === 'first' ? 'independent' : 'with support') : 'not checked on screen';
    c.cur.finished = true;
    if (ARA.race) ARA.race.grant(c.s, 1); // a ticket for « La course du quartier »
    UI.coinPop(ARA.progress.reward(c.s, ARA.progress.rates.lesson, ARA.progress.rates.xpLesson), 'Mission accomplie !');
    ST.save();
    UI.renderLessonBody();
  }

  UI.renderFinish = function (stage, c) {
    const L = c.lesson;
    const scene = L.outcome && L.outcome.scene ? W.storyScene(L.outcome.scene, c.s, c.cur.ls) : '';
    const cap = L.outcome ? (U.pickBand(L.outcome.cap, ST.band(ST.effective(c.s))) || '') : '';
    const Q = L.quest, pcs = Q ? questPieces(c) : [];
    const closing = Q ? `<div class="q-end"><p class="q-endline">${W.words(Q.end)}</p>${pcs.length ? `<ul class="q-list">${pcs.map(id => `<li class="${(c.holder.stepState[id] || {})._done ? 'on' : ''}"><i>🧩</i> ${U.esc(FR.typo(Q.pieces[id]))}</li>`).join('')}</ul>` : ''}</div>` : '';
    stage.innerHTML = `<div class="finish">${scene}<h2>Mission accomplie !</h2>${cap ? W.readText(Array.isArray(cap) ? cap[0] : cap, 'big') : ''}${closing}
      <p class="stars-line">⭐ ${c.s.stars.total} — ${ST.available(c.s)} à dépenser · 🎟 +1 ticket ${ARA.race ? ARA.race.label(c.s).ticket : 'pour la course'} !</p>
      <div class="finish-btns"><button class="btn big race-btn" id="f-race">${ARA.race ? ARA.race.label(c.s).icon + ' ' + ARA.race.label(c.s).name : '🏁 La course'} !</button><button class="btn big" id="f-rew">Choisir une récompense</button><button class="btn big ghost" id="f-map">La carte</button><button class="btn big ghost" id="f-books">Ma bibliothèque</button></div></div>`;
    W.bindReadText(stage);
    U.$('#f-rew').onclick = () => UI.go('rewards');
    U.$('#f-race').onclick = () => UI.go('course', { restart: true });
    U.$('#f-map').onclick = () => UI.go('map');
    U.$('#f-books').onclick = () => UI.go('books');
  };

  // ---------- pause: off-screen work, a movement break or a calm break ----------
  /* kind: 'cartes' (cards and objects, the default) · 'bouge' (a movement break: one French action at a time, the
     child does it, « Encore ! » gives the next) · 'souffle' (a calm break: breathe with the circle). The screen keeps
     where we stopped and how long the pause has lasted. Children's side: French only, silent. */
  UI.MOVES = (ARA.continuity && ARA.continuity.moves) || ['Saute trois fois !'];
  UI.pause = function (on, note, kind) {
    const c = context(); if (!c) return;
    const h = c.side || c.cur;
    h.paused = on ? { at: new Date().toISOString(), note: note || '', kind: kind || 'cartes', i: Math.floor(Math.random() * UI.MOVES.length) } : null;
    ST.save(); UI.renderPause();
  };
  UI.renderPause = function () {
    const c = context(); const p = U.$('#pause'); if (!p || !c) return;
    const h = c.side || c.cur;
    clearInterval(UI._pauseClock);
    if (!h.paused) { p.classList.add('hidden'); return; }
    const step = c.steps[c.idx], P = h.paused, kind = P.kind || 'cartes';
    const mins = () => Math.max(0, Math.floor((Date.now() - new Date(P.at).getTime()) / 60000));
    const body = kind === 'bouge' ? `<div class="off-icon">🤸</div><h2>${W.words('On bouge !')}</h2><p class="move-cmd">${W.words(UI.MOVES[(P.i || 0) % UI.MOVES.length])}</p><button class="btn big" id="p-more">${U.esc(FR.typo('Encore !'))}</button>`
      : kind === 'souffle' ? `<h2>${W.words('On respire.')}</h2><div class="breathe" aria-hidden="true"><i></i></div><p class="breathe-txt">${W.words('Inspire…')} · ${W.words('Expire…')}</p>`
      : `<div class="off-icon">🃏</div><h2>${W.words('Pause !')}</h2><p>${W.words('On travaille avec les cartes.')}</p>`;
    p.classList.remove('hidden');
    p.innerHTML = `<div class="pause-card pk-${kind}">${body}
      <div class="pause-modes" role="group">${[['cartes', '🃏'], ['bouge', '🤸'], ['souffle', '🫧']].map(([k, ic]) => `<button class="pm ${k === kind ? 'on' : ''}" data-pk="${k}" aria-label="${k}">${ic}</button>`).join('')}</div>
      <p class="return">${W.words('On revient ici :')}<br><b>${U.esc(c.lesson.title)} — ${U.esc(step.title || '')}</b></p>${P.note ? `<p class="hint">${U.esc(P.note)}</p>` : ''}
      <p class="pause-clock">⏱ <span id="p-min">${mins()}</span> min</p>
      <button class="btn big" id="resume">Reprendre ▶</button></div>`;
    U.$('#resume').onclick = () => UI.pause(false);
    const more = U.$('#p-more'); if (more) more.onclick = () => { P.i = ((P.i || 0) + 1 + Math.floor(Math.random() * 3)) % UI.MOVES.length; ST.save(); UI.renderPause(); };
    U.$$('.pause-modes .pm', p).forEach(b => b.onclick = () => { P.kind = b.dataset.pk; ST.save(); UI.renderPause(); });
    UI._pauseClock = setInterval(() => { const el = U.$('#p-min'); if (!el) { clearInterval(UI._pauseClock); return; } el.textContent = mins(); }, 15000);
  };

  // ---------- focus reader (tutor-controlled visual phonics) ----------
  /* opts.plain (story reader): the sentence opens in plain text; the tutor turns on 🎨 sound colours or ❌ silent
     letters here. Otherwise it opens with the child's « Lecture en couleurs » setting. With read-aloud on:
     🔊 normal speed and 🐢 slowly, both highlighting the word being read. */
  UI.openFocus = function (sentence, opts) {
    opts = opts || {};
    const f = U.$('#focus');
    const PH = ARA.phonics, F = ARA.soundFamilies || {}, C = ARA.soundChart || {};
    const toks = PH.tokens(FR.typo(sentence));
    const words = toks.filter(t => t.word), nexts = PH.nextWords(toks);
    const nextOf = (k) => nexts[k] || null;
    const s0 = ST.active(), set0 = s0 ? ST.effective(s0) : {};
    let hi = opts.word ? words.findIndex(t => t.word.toLowerCase() === String(opts.word).toLowerCase()) : -1, syl = false, colours = !opts.plain && W.soundMode('focus') === 'sons', mutes = !opts.plain && W.soundMode('focus') !== 'off', fam = null;
    const mode = () => colours ? 'sons' : mutes ? 'muettes' : 'off';
    // where each word starts in the spoken sentence (for the tracking highlight)
    const spoken = FR.typo(sentence); let cpos = 0;
    const wordAt = words.map(t => { const c = spoken.indexOf(t.word, cpos); if (c >= 0) cpos = c + t.word.length; return c; });
    const track = (rate) => ARA.audio.say(spoken, { rate, onWord: (c) => { let k = -1; wordAt.forEach((x, i) => { if (x >= 0 && x <= c) k = i; }); U.$$('.focus-line .fw', f).forEach((b, i) => b.classList.toggle('tw-on', i === k)); }, onEnd: () => U.$$('.focus-line .fw', f).forEach(b => b.classList.remove('tw-on')) });
    const voice = !!(set0.voice && ARA.audio && ARA.audio.available());
    // the coloured sounds of this sentence (for the key)
    const present = {}; let hasMute = false;
    const hasLink = words.some((t, k) => nextOf(k) && PH.liaisonKind(t.word, nextOf(k)) === 'req');
    words.forEach((t, k) => PH.sounds(t.word, nextOf(k)).forEach(([L, id]) => { if (id === '_') hasMute = true; else if (PH.isColoured(L, id)) (present[id] = present[id] || new Set()).add(L.toLowerCase()); }));
    const draw = () => {
      let wi = -1, after = -1;
      const line = toks.map(t => {
        if (t.space) { const g = after >= 0 && nextOf(after) ? PH.linkHtml(words[after].word, nextOf(after)) : ' '; after = -1; return g; }
        if (t.punct) { after = -1; return `<span class="punct">${U.esc(t.punct)}</span>`; }
        after = wi + 1;
        wi++;
        return `<button class="fw ${wi === hi ? 'hi' : ''}" data-w="${wi}">${PH.soundHtml(t.word, nextOf(wi))}</button>`;
      }).join('');
      const key = Object.keys(present).map(id => `<button class="key-chip ${fam === id ? 'on' : ''}" data-fam="${id}" style="--ink:${F[id][2]}"><b>${U.esc(Array.from(present[id]).join(' / '))}</b> <span>comme dans <i>${U.esc((C[id] || F[id])[1])}</i></span></button>`).join('') +
        (hasMute ? `<span class="key-chip mute-chip"><b class="ph-mute">e</b> lettre muette</span>` : '') +
        (hasLink ? `<span class="key-chip mute-chip"><b>s<span class="ph-link">‿</span>a</b> liaison</span>` : '');
      let sup = '';
      if (hi >= 0) {
        const w = words[hi].word, nx = nextOf(hi);
        const sounds = PH.soundList(w, nx).filter(x => PH.isColoured(x.letters, x.id));
        const mutes = PH.sounds(w, nx).filter(x => x[1] === '_').map(x => x[0]);
        const mean = ARA.gloss && ARA.gloss.meaning ? ARA.gloss.meaning(words.map(t => t.word), hi) : null;
        sup += `<div class="wk">${mean && mean.en ? `<div class="wk-en">${U.esc(mean.en)}</div>` : ''}<div class="wk-word rt-${colours ? 'sons' : 'muettes'}">${PH.soundHtml(w, nx)}</div>`;  // the word workshop always shows its silent letters
        if (syl) { const ch = PH.syllables(w); sup += `<div class="fw-syl">${ch.map((c2, i) => `<span class="syl s${i % 2}">${U.esc(c2)}</span>`).join('<span class="sdot">·</span>')}</div>`; }
        if (sounds.length) sup += `<div class="wk-sounds">${sounds.map(x => `<span class="sound-chip" style="--ink:${x.ink}"><b>${U.esc(x.letters)}</b> comme dans <i>${U.esc(x.ex)}</i></span>`).join('')}</div>`;
        const lk = nx ? PH.liaisonKind(w, nx) : 'none';
        if (lk === 'req') sup += `<div class="wk-mute">Liaison avec « ${U.esc(nx)} » : on entend <b>« ${({ s: 'z', x: 'z', z: 'z', d: 't', t: 't', n: 'n', p: 'p', r: 'r' })[w.slice(-1).toLowerCase()] || U.esc(w.slice(-1))} »</b>.</div>`;
        if (lk === 'opt' && /[sxtdzp]$/i.test(w)) sup += `<div class="wk-mute">Liaison possible avec « ${U.esc(nx)} » (on peut la faire ou non).</div>`;
        if (mutes.length) sup += `<div class="wk-mute">Lettre${mutes.join('').length > 1 ? 's' : ''} muette${mutes.join('').length > 1 ? 's' : ''} : <b class="ph-mute">${U.esc(mutes.join(' '))}</b></div>`;
        if (voice) sup += `<button class="btn small" id="t-sayw">🔊 Le mot</button>`;
        sup += '</div>';
      }
      f.innerHTML = `<div class="focus-card"><div class="focus-tools"><button class="chip ${colours ? 'on' : ''}" id="t-col">🎨 Couleurs des sons</button><button class="chip ${mutes || colours ? 'on' : ''}" id="t-mute">❌ Lettres muettes</button><button class="chip ${syl ? 'on' : ''}" id="t-syl">Syllabes</button>${voice ? '<button class="chip" id="t-say">🔊 Écouter</button><button class="chip" id="t-slow">🐢 Lentement</button>' : ''}<button class="chip" id="t-clear">Effacer</button><button class="icon-btn" id="t-close" aria-label="Fermer">✕</button></div>
        <div class="focus-line rt-${mode()} ${fam ? 'pick' : ''}" ${fam ? `data-pick="${fam}"` : ''}>${line}</div>
        ${colours && key ? `<div class="sound-key">${key}</div>` : ''}
        <div class="focus-support">${sup || '<span class="hint">Touche un mot pour l’atelier du mot.</span>'}</div></div>`;
      if (fam) U.$$(`.focus-line .ph-c[data-fam="${fam}"]`, f).forEach(sp => sp.classList.add('chosen'));
      U.$$('.fw', f).forEach(b => b.onclick = () => { hi = +b.dataset.w; draw(); });
      U.$$('.key-chip[data-fam]', f).forEach(b => b.onclick = () => { fam = fam === b.dataset.fam ? null : b.dataset.fam; draw(); });
      U.$('#t-col').onclick = () => { colours = !colours; if (colours) mutes = true; fam = null; draw(); };
      U.$('#t-mute').onclick = () => { if (colours) { colours = false; mutes = false; } else mutes = !mutes; fam = null; draw(); };
      U.$('#t-syl').onclick = () => { syl = !syl; draw(); };
      const sy = U.$('#t-say', f); if (sy) sy.onclick = () => track(ARA.audio.rate);
      const sl = U.$('#t-slow', f); if (sl) sl.onclick = () => track(0.55);
      const sw = U.$('#t-sayw', f); if (sw) sw.onclick = () => ARA.audio.say(words[hi].word);
      U.$('#t-clear').onclick = () => { hi = -1; syl = false; fam = null; draw(); };
      U.$('#t-close').onclick = () => { if (voice && ARA.audio.stop) ARA.audio.stop(); f.classList.add('hidden'); };
    };
    f.classList.remove('hidden');
    draw();
  };


  // ---------- tutor drawer ----------
  let drawerFlag = false;
  UI.flagSupport = function (on) { drawerFlag = on; const fl = U.$('#supflag'); if (fl) fl.classList.toggle('on', on); if (UI.drawerOpen()) UI.renderDrawer(); };
  UI.drawerOpen = () => U.$('#drawer').classList.contains('open');
  UI.toggleDrawer = () => { if (UI.drawerOpen()) UI.closeDrawer(); else { U.$('#drawer').classList.add('open'); U.$('#drawer').setAttribute('aria-hidden', 'false'); UI.renderDrawer(); } };
  UI.closeDrawer = () => { U.$('#drawer').classList.remove('open'); U.$('#drawer').setAttribute('aria-hidden', 'true'); };
  const reveal = {};

  UI.renderDrawer = function () {
    const d = U.$('#drawer');
    const c = context();
    if (!c) { d.innerHTML = ''; return; }
    const step = c.steps[c.idx];
    const s = c.s;
    const set = ST.effective(s);
    const act = ARA.acts[step.type];
    const st = c.holder.stepState[step.id] || {};
    const { api } = makeApi(c, step);
    const t = step.tutor || {};
    let answers = (t.answers || []).slice();
    try { if (act.answers) answers = answers.concat(act.answers(step, st, api) || []); } catch (e) { /* ignore */ }
    answers = U.uniq(answers.filter(Boolean));
    const L = c.lesson;
    const tries = st._tries || 0;
    const meta = (c.holder.meta || {})[step.id] || {};
    const textForFocus = act.text ? act.text(step, st) : (st.rounds && st.rounds[st.i] ? st.rounds[st.i].text : st.d && st.d.text ? st.d.text : st.clue ? st.clue.text : st.r ? st.r.text : api.byBand(step.cap));
    const rv = (k, label, body) => body ? `<div class="reveal"><button class="chip ${reveal[k] ? 'on' : ''}" data-rv="${k}">${label}</button>${reveal[k] ? `<div class="rv-body">${body}</div>` : ''}</div>` : '';
    const seg = (name, vals, cur, labels) => `<div class="seg" data-set="${name}">${vals.map((v, i) => `<button class="${String(v) === String(cur) ? 'on' : ''}" data-v="${v}" title="${U.esc(labels ? labels[i] : v)}">${labels ? labels[i] : v}</button>`).join('')}</div>`;
    const steps = c.steps;
    const own = !!(act.marks && act.marks(step, st));   // the activity takes the marks itself (a speaking bank prompt)
    d.innerHTML = `<div class="drawer-head"><b>Tutor</b> · ${U.esc(s.profile.name)} <span class="muted">(${U.esc(s.profile.grade)})</span><button class="icon-btn" id="d-close" aria-label="Close">✕</button></div>
    <div class="drawer-body">
      <section><h4>${U.esc(step.title || '')} <span class="muted">· ${step.type} · ~${step.min} min · ${U.esc(CUR.skillNames[step.skill] || '')}</span></h4>
        ${step.goal ? `<p class="muted">${U.esc(step.goal)}</p>` : ''}
        ${t.fr ? `<div class="say"><span class="lab">Say</span> ${U.esc(FR.typo(t.fr))}</div>` : ''}
        ${act.tutorInfo ? act.tutorInfo(step, st) : ''}
        ${rv('en', 'English', t.en ? U.esc(t.en) : '')}
        ${rv('fol', 'Follow-up', t.follow ? U.esc(FR.typo(t.follow)) : '')}
        ${rv('ans', 'Sample answers', answers.length ? '<ul>' + answers.map(a => `<li>${U.esc(FR.typo(a))}</li>`).join('') + '</ul>' + (t.alt ? `<p class="muted">Also fine: ${U.esc(t.alt)}</p>` : '') : '')}
        ${rv('hands', 'Hands-on idea', t.hands ? U.esc(t.hands) : '')}
        ${rv('ez', 'Easier / harder', (t.easier || t.harder) ? (t.easier ? `<p><b>Easier:</b> ${U.esc(FR.typo(t.easier))}</p>` : '') + (t.harder ? `<p><b>Harder:</b> ${U.esc(FR.typo(t.harder))}</p>` : '') : '')}
        ${rv('why', 'Why do we say it that way?', t.why ? U.esc(FR.typo(t.why)) + (L.dire && UI.screens.p_dire ? ` <button class="linkish" id="d-dire">More in Mon parcours →</button>` : '') : '')}
        ${(act.tutorButtons ? act.tutorButtons(step, st) : []).map(b => `<button class="btn small" data-tb="${b.id}">${U.esc(b.label)}</button>`).join('')}
      </section>
      <section class="${step.type === 'speak' || own ? 'hl' : ''}"><h4>Spoken French (your judgement)</h4>
        ${own ? `<p class="small">Mark what you heard for THIS prompt: the mark chooses the next prompt.</p><div class="marks own"><button class="mark" data-mark="indep">Independent</button><button class="mark" data-mark="help">With help</button><button class="mark" data-mark="miss">Try again</button></div>`
        : `<div class="marks"><button class="mark" data-mark="indep">Independent</button><button class="mark" data-mark="help">With help</button><button class="mark" data-mark="revisit">Revisit</button><button class="mark ghost" data-mark="cont">Just continue</button></div>`}
        ${own ? '' : `<p class="muted small">${lastMark(s, L.id, step.id)}</p>`}
      </section>
      ${skillsSection(s)}
      ${readingSection(c, step, st)}
      <section class="${drawerFlag || tries >= 2 ? 'hl warn' : ''}"><h4>Support ${tries ? `<span class="muted">· ${tries} tries</span>` : ''}</h4>
        <div class="row"><button class="btn small" id="d-simpler">${meta.support ? 'Back to normal level' : 'Simpler version'}</button><button class="btn small" id="d-fresh">New examples</button><button class="btn small" id="d-skip">Allow moving on</button></div>
        ${textForFocus ? `<button class="btn small" id="d-focus">Open focus reader (syllables / silent letters)</button>` : ''}
      </section>
      <section><h4>Levels <span class="muted">(${s.progress.current && s.progress.current.today && s.progress.current.today.date === U.today() ? 'today’s settings active' : 'profile settings'})</span></h4>
        <label>Reading</label>${seg('read', [0, 1, 2, 3], set.read, ['K', '1', '2', '3'])}
        <label>Speaking</label>${seg('speak', [0, 1, 2, 3], set.speak, ['K', '1', '2', '3'])}
        <label>Vocabulary</label>${seg('vocab', [0, 1, 2], set.vocab, ['Fam', 'Exp', 'Ext'])}
        <label>Number range (up to)</label>${seg('numMax', ST.numRanges, set.numMax)}
        <div class="row"><label class="inline"><input type="radio" name="scope" value="today" checked> Just for today</label><label class="inline"><input type="radio" name="scope" value="profile"> Save to profile</label></div>
        <div class="row">${Object.keys(ST.presets).map(k => `<button class="chip" data-preset="${k}">${k}</button>`).join('')}</div>
        <p class="muted small">Changing levels keeps the mission and saved progress; only the current activity is regenerated at the new level.</p>
      </section>
      ${c.side ? `<section><h4>Single activity</h4><button class="btn small" id="d-endside">Close this activity</button></section>` : `
      <section><h4>Route</h4><div class="seg" id="d-route"><button class="${c.cur.route !== 'short' ? 'on' : ''}" data-r="full">Full ~${CUR.minutes(L)} min</button><button class="${c.cur.route === 'short' ? 'on' : ''}" data-r="short">Short ~${CUR.minutes(L, L.short)} min</button></div>
        <ol class="steplist">${steps.map((s2, i) => { const done = (c.holder.stepState[s2.id] || {})._done; return `<li class="${i === c.idx ? 'cur' : ''}"><button data-jump="${i}">${done ? '✓ ' : ''}${U.esc(s2.title || s2.id)} <span class="muted">${s2.min}′</span></button></li>`; }).join('')}</ol>
      </section>
      <section><h4>Extra challenges (open now)</h4>${L.extensions.length ? L.extensions.map(x => `<button class="btn small block" data-ext="${x.id}">${U.esc(x.title)} <span class="muted">· ${x.type}</span></button>`).join('') : '<p class="muted">—</p>'}</section>
      <section><h4>Off-screen</h4><div class="row"><button class="btn small" id="d-pause">🃏 Pause for cards</button><button class="btn small" id="d-pause-move">🤸 Movement break</button><button class="btn small" id="d-pause-calm">🫧 Calm break</button></div>
        <p class="small muted">Movement break: one French action at a time (« Touche ta tête ! »); the child does it, « Encore ! » gives the next. Calm break: breathe with the circle. The pause shows how long it has lasted.</p>
        ${L.hands ? `<p class="small">${U.esc(L.hands)}</p>` : ''}</section>`}
      <section><h4>Session</h4><div class="row"><button class="btn small" id="d-summary">End session · summary</button><button class="btn small ghost" id="d-tutorhub">Tutor settings</button></div></section>
    </div>`;
    U.$('#d-close').onclick = UI.closeDrawer;
    U.$$('[data-rv]', d).forEach(b => b.onclick = () => { reveal[b.dataset.rv] = !reveal[b.dataset.rv]; UI.renderDrawer(); });
    U.$$('[data-plstep]', d).forEach(b => b.onclick = () => { if (act.setStep) act.setStep(step, st, api, +b.dataset.plstep); ST.save(); UI.renderLessonBody(); UI.renderDrawer(); });
    U.$$('[data-tb]', d).forEach(b => b.onclick = () => { const bt = act.tutorButtons(step, st).find(x => x.id === b.dataset.tb); bt.fn(st); ST.save(); UI.renderLessonBody(); });
    U.$$('[data-mark]', d).forEach(b => b.onclick = () => {
      const mark = b.dataset.mark;
      if (own) { if (act.mark(step, st, api, mark)) { UI.renderDrawer(); } return; }
      const rv2 = step.type === 'speak' || step.review ? Object.assign({ kind: 'chunk', fr: (step.frames && (step.frames[set.speak] || step.frames.all || step.frames[1])) || (L.featured && L.featured.fr) || '' }, step.review || {}) : null;
      ST.logObs(s, { session: (c.cur || {}).sessionId || lastSession(s), lessonId: L.id, stepId: step.id, title: step.title, mark: mark, review: rv2, speak: set.speak });
      if (mark === 'indep') { if (ST.awardStar(s, L.id + ':' + step.id + ':speak' + set.speak, 'parole')) UI.starBurst('parole'); }
      const pay = { indep: [10, 15], help: [5, 8], revisit: [2, 3] }[mark];
      if (pay) UI.coinPop(ARA.progress.reward(s, pay[0], pay[1]));
      W.toast(true, { indep: 'Noted: independent', help: 'Noted: with help', revisit: 'Noted: revisit', cont: 'Continuing' }[mark]);
      UI.renderDrawer();
    });
    bindReading(d, c, step);
    const al = U.$('#d-aloud', d); if (al) al.onclick = () => { ARA.skills.setAloud(s, !ARA.skills.aloud(s)); UI.renderDrawer(); UI.renderLessonBody(); };
    const doSupport = (fn) => { c.holder.meta = c.holder.meta || {}; const m = c.holder.meta[step.id] = c.holder.meta[step.id] || {}; fn(m); ST.save(); UI.renderLessonBody(); };
    U.$('#d-simpler').onclick = () => doSupport(m => { m.support = !m.support; });
    U.$('#d-fresh').onclick = () => doSupport(m => { m.fresh = (m.fresh || 0) + 1; });
    U.$('#d-skip').onclick = () => doSupport(m => { m.skipped = true; });
    const dd = U.$('#d-dire'); if (dd) dd.onclick = () => { UI.closeDrawer(); UI.go('p_dire', { id: L.dire, tab: 'francais' }); };
    const fb = U.$('#d-focus'); if (fb) fb.onclick = () => { const sents = ARA.phonics.sentences(textForFocus); UI.openFocus(sents[0] || textForFocus); };
    U.$$('.seg[data-set] button', d).forEach(b => b.onclick = () => {
      const name = b.parentElement.dataset.set; const scope = (U.$('input[name=scope]:checked', d) || {}).value || 'today';
      ST.applySettings(s, { [name]: +b.dataset.v }, scope); UI.renderLessonBody();
    });
    U.$$('[data-preset]', d).forEach(b => b.onclick = () => { const p = ST.presets[b.dataset.preset]; const scope = (U.$('input[name=scope]:checked', d) || {}).value || 'today'; ST.applySettings(s, { read: p.read, speak: p.speak, vocab: p.vocab, numMax: p.numMax }, scope); UI.renderLessonBody(); });
    if (!c.side) {
      U.$$('#d-route button', d).forEach(b => b.onclick = () => {
        const cur = c.cur; const curStep = c.steps[c.idx];
        cur.route = b.dataset.r;
        const ns = CUR.routeSteps(L, cur); const k = ns.findIndex(x => x.id === curStep.id);
        cur.idx = k >= 0 ? k : Math.min(cur.idx, ns.length - 1); ST.save(); UI.renderLessonBody();
      });
      U.$$('[data-jump]', d).forEach(b => b.onclick = () => UI.jump(+b.dataset.jump));
      U.$$('[data-ext]', d).forEach(b => b.onclick = () => UI.startLesson(L.id, { single: b.dataset.ext, from: 'extension' }));
      U.$('#d-pause').onclick = () => { UI.pause(true); };
      U.$('#d-pause-move').onclick = () => { UI.closeDrawer(); UI.pause(true, '', 'bouge'); };
      U.$('#d-pause-calm').onclick = () => { UI.closeDrawer(); UI.pause(true, '', 'souffle'); };
    } else U.$('#d-endside').onclick = () => move(1);
    U.$('#d-summary').onclick = () => { UI.closeDrawer(); UI.go('summary'); };
    U.$('#d-tutorhub').onclick = () => { UI.closeDrawer(); UI.go('tutor'); };
  };
  /* READING LADDER (tutor view). The app judges what it can see (the answer); only the tutor knows whether the child
     read the words alone. « Read together » keeps the practice credit and brings a fresh example later; it never
     moves the ladder. The two kinds of help are kept apart: reading the WORDS vs understanding the PASSAGE. */
  const HELP_EN = { '': 'Read alone', words: 'Read together · I read the words', sense: 'Read together · I explained the meaning' };
  function readingSection(c, step, st) {
    const RD = ARA.reading; if (!RD) return '';
    const s = c.s, R = RD.ensure(s), S = RD.state(s), cur = RD.current, last = RD.lastDone, rep = RD.report(s, U.today());
    const helpBtns = (attr, on) => `<div class="marks rd-marks">${['', 'words', 'sense'].map(h => `<button class="mark ${on === h ? 'on' : ''}" ${attr}="${h}">${HELP_EN[h]}</button>`).join('')}</div>`;
    const li = (arr) => arr.map(e => `<li>${RD.stars(e.rung)} ${U.esc(FR.typo(e.text || e.q || ''))}${e.look && e.look.length ? ` <span class="muted">(looked up: ${U.esc(e.look.join(', '))})</span>` : ''}</li>`).join('');
    const G = RD.gradeOf(s), RG = RD.rungsFor(G);
    return `<section class="rd-sec ${cur ? 'hl' : ''}"><h4>Reading ladder <span class="muted">· ${U.esc(RD.GRADES[G])} ${RD.stars(S.rung)} ${U.esc(RG[S.rung].en)}</span></h4>
        <p class="muted small">${RD.isToday(s) ? `Today only (saved rung: ${RD.stars(R.rung)}). ` : 'Saved in the profile. '}${S.streak}/${RD.UP} independent first-try answers in a row to move up · ${S.misses}/${RD.DOWN} misses to ease back one rung. A word looked up is help, never a miss.</p>
        <div class="seg" id="d-rung">${[0, 1, 2, 3, 4].map(r => `<button class="${r === S.rung ? 'on' : ''}" data-r="${r}" title="${U.esc(RG[r].en)}">${r + 1}★</button>`).join('')}</div>
        <p class="muted small">Each grade has its own five rungs (the Reading level in Levels picks the grade). ${U.esc(RD.GRADES[G])}: ${RG.map((x, r) => (r + 1) + '★ ' + U.esc(x.en)).join(' · ')}.</p>
        <div class="row"><label class="inline"><input type="radio" name="rscope" value="today" checked> Just for today</label><label class="inline"><input type="radio" name="rscope" value="profile"> Save to profile</label></div>
        ${cur ? `<label>This question${cur.cs.look && cur.cs.look.length ? ` <span class="muted">· looked up: ${U.esc(cur.cs.look.join(', '))}</span>` : ''}</label>${helpBtns('data-rh', cur.cs.help || '')}
          ${cur.tutorOnly ? '<p class="muted small">The child acts in the room: tap what happened to record it (once).</p>' : '<button class="btn small block" id="d-accept">Accept a spoken answer / a clue they pointed to</button><p class="muted small">Mark it before the child answers. Any defensible answer counts: accept it here.</p>'}` : ''}
        ${last ? `<label>Last answer <span class="muted">· ${U.esc(FR.typo(String(last.text || '').slice(0, 60)))} · ${last.gave ? 'right, after looking up an answer word (practice, no climb)' : ({ indep: 'read alone', together: 'read together', miss: 'missed' })[last.res] || ''}</span></label>${helpBtns('data-ra', last.help || '')}` : ''}
        ${rv('rdsum', 'Today’s reading (' + rep.n + ')', rep.n ? `<p><b>${rep.indep}</b> read alone${rep.byRung.some(Boolean) ? ' (' + rep.byRung.map((n, r) => n ? (r + 1) + '★ × ' + n : '').filter(Boolean).join(', ') + ')' : ''}.</p>` +
          (rep.helpWords.length ? `<p><b>Needed help reading the words:</b></p><ul>${li(rep.helpWords)}</ul>` : '') +
          (rep.helpSense.length ? `<p><b>Read the words, needed help understanding:</b></p><ul>${li(rep.helpSense)}</ul>` : '') +
          (rep.helpSentence.length ? `<p><b>Missed a full sentence:</b></p><ul>${li(rep.helpSentence)}</ul>` : '') +
          (rep.looked.length ? `<p><b>Words looked up:</b> ${U.esc(rep.looked.join(', '))}</p>` : '') +
          (rep.owed ? `<p class="muted">${rep.owed} fresh example(s) owed after supported reading.</p>` : '') : '<p class="muted">No reading question answered yet today.</p>')}
        <button class="btn small" id="d-voy">Open « Les sons »</button>
      </section>`;
    function rv(k, label, body) { return `<div class="reveal"><button class="chip ${reveal[k] ? 'on' : ''}" data-rv="${k}">${label}</button>${reveal[k] ? `<div class="rv-body">${body}</div>` : ''}</div>`; }
  }
  /* SKILLS (tutor view): the five strands for today, and the « Read it to me » switch (today only). With it on, the
     tutor reads the text aloud: answers count as listening, the reading ladder records « I read the words », and
     math still counts as math. */
  function skillsSection(s) {
    const SK = ARA.skills; if (!SK) return '';
    const on = SK.aloud(s), rep = SK.report(s, { since: U.today() });
    const cell = (r) => `<span class="sk-chip ${r.n ? ARA.progress.STATUS[r.status].cls : 'st-new'}" title="${U.esc(r.how)}"><b>${U.esc(r.en)}</b> ${r.n ? (Math.round(r.right * 2) / 2) + '/' + r.n : '—'}</span>`;
    return `<section class="sk-sec ${on ? 'hl' : ''}"><h4>Skills today <span class="muted">· first tries, kept apart</span></h4>
        <div class="sk-row">${rep.map(cell).join('')}</div>
        <button class="btn small ${on ? 'on' : ''}" id="d-aloud" aria-pressed="${on}">${on ? '🔊 Read it to me: ON' : 'Read it to me: off'}</button>
        <p class="muted small">${on ? 'You read the text aloud: answers count as <b>listening</b>, not reading; reading questions are recorded as « I read the words »; math still counts. Turns itself off tomorrow.' : 'Turn on when you read the questions aloud to the child: their answers then count as listening instead of reading.'}</p>
      </section>`;
  }
  function bindReading(d, c, step) {
    const RD = ARA.reading; if (!RD || !U.$('#d-rung', d)) return;
    const s = c.s;
    U.$$('#d-rung button', d).forEach(b => b.onclick = () => {
      RD.setRung(s, +b.dataset.r, (U.$('input[name=rscope]:checked', d) || {}).value || 'today');
      // the question on screen is rebuilt at the new rung (finished ones are kept)
      const st = c.holder.stepState[step.id];
      if (st && !st._done && ['lire', 'story', 'lirechap', 'offscreen'].indexOf(step.type) >= 0) delete c.holder.stepState[step.id];
      ST.save(); UI.renderLessonBody();
    });
    U.$$('[data-rh]', d).forEach(b => b.onclick = () => {
      const cur = RD.current; if (!cur) return;
      cur.cs.help = b.dataset.rh || null;
      if (cur.tutorOnly) cur.accept();
      ST.save(); UI.renderDrawer();
    });
    const ac = U.$('#d-accept', d); if (ac) ac.onclick = () => { const cur = RD.current; if (cur) { cur.accept(); UI.renderLessonBody(); } };
    U.$$('[data-ra]', d).forEach(b => b.onclick = () => {
      const last = RD.lastDone; if (!last) return;
      const e = RD.amend(s, last.cid, b.dataset.ra || null);
      if (e) { last.res = e.res; last.help = e.help || (e.res === 'miss' ? 'x' : ''); last.gave = !!e.gave; }
      ST.save(); UI.renderStars(); UI.renderDrawer();
    });
    U.$('#d-voy', d).onclick = () => { UI.closeDrawer(); const p = step.pat || (ARA.voyelles.forLesson || {})[c.lesson.id]; UI.openVoyelles(p); };
  }
  function lastMark(s, lid, sid) {
    const o = s.obs.filter(x => x.lessonId === lid && x.stepId === sid).pop();
    return o ? 'Last mark: ' + ({ indep: 'Independent', help: 'With help', revisit: 'Revisit', cont: 'Continued' }[o.mark]) + ' · ' + U.fmtDate(o.t) : 'Not marked yet. “Just continue” is never counted as independent.';
  }
})(typeof window !== 'undefined' ? window : globalThis);
