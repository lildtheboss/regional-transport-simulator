/* « Où en étions-nous ? » (Phase 6): the first screen of a new session, between ▶ Jouer and the mission.
     1. La dernière fois : the ending picture and line of the last mission (or the goal and pieces of the one in progress)
     2. Tu te souviens ? one story question about the last mission finished, two tries then the answer (Reading comprehension)
     3. Et maintenant… : the cliffhanger of the next mission (content/continuity.js), then « On y va ! »
   Shown once a day, only when a new session starts (more than 3 hours since the last activity) and there is a
   « last time ». The tutor can turn it off (Tutor › Settings). Silent and French-only like every child screen. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CUR = ARA.curriculum, FR = ARA.fr, W = ARA.widgets, A = ARA.art;
  const UI = ARA.ui = ARA.ui || {};
  const GAP = 3 * 3600 * 1000;

  // the mission finished most recently
  UI.lastDone = function (s) {
    let best = null;
    Object.keys(s.progress.lessons || {}).forEach(id => { const lp = s.progress.lessons[id]; if (lp && lp.completedAt && CUR.byId[id] && (!best || lp.completedAt > best.at)) best = { id: id, at: lp.completedAt }; });
    return best ? best.id : null;
  };
  const inProgress = (s) => { const c = s.progress.current; return c && c.lessonId && !c.finished && ((c.idx || 0) > 0 || Object.keys(c.stepState || {}).some(k => (c.stepState[k] || {})._done)) ? c : null; };

  UI.recapDue = function (s) {
    if (!s || ST.db().tutor.noRecap) return false;
    if (s.recap && s.recap.date === U.today()) return false;
    if (!UI.lastDone(s) && !inProgress(s)) return false;
    const last = s.sessions[s.sessions.length - 1];
    return !(last && !last.ended && last.lastAt && Date.now() - new Date(last.lastAt).getTime() < GAP);
  };

  // everything the screen shows, worked out once (pure: the tests read it)
  UI.recapData = function (s, rng) {
    rng = rng || U.rng(Date.now() % 100000);
    const set = ST.effective(s), b = ST.band(set), k = b === 'k';
    const cur = inProgress(s), lastId = UI.lastDone(s), nextId = CUR.nextLesson(s);
    const d = { band: b, nextId: nextId };
    if (cur) {
      const L = CUR.byId[cur.lessonId], steps = CUR.routeSteps(L, cur);
      const ids = Object.keys((L.quest && L.quest.pieces) || {}).filter(id => steps.some(x => x.id === id));
      d.mode = 'continue'; d.lessonId = L.id;
      d.line = L.quest ? L.quest.goal[k ? 0 : 1] : L.title;
      d.pieces = { got: ids.filter(id => (cur.stepState[id] || {})._done).length, of: ids.length };
      d.scene = { bg: (ARA.lex.places[L.loc] || {}).bg || L.loc, people: [{ who: 'self', x: 330, expr: 'joie' }, { who: (CUR.units.find(u => u.n === L.unit) || {}).host || 'mamiejo', x: 660 }] };
    } else {
      const L = CUR.byId[lastId];
      d.mode = 'next'; d.lessonId = L.id;
      d.line = L.quest ? L.quest.end : L.title;
      d.pieces = L.quest ? { got: Object.keys(L.quest.pieces).length, of: Object.keys(L.quest.pieces).length } : null;
      d.scene = L.outcome && L.outcome.scene;
    }
    // the question: about the last mission finished (its own story, at the child's level)
    const Q = lastId && CUR.byId[lastId].quest, story = Q && Q.story && Q.story[b];
    const pool = story ? story.qs.filter(q => q.kind !== 'evidence') : [];
    if (pool.length) {
      const q = pool[Math.floor(rng() * pool.length)], key = q.pics ? 'pics' : q.opts && q.kind !== 'vf' ? 'opts' : null;
      if (key) { const ord = rng.shuffle(q[key].map((_, i) => i)); d.q = Object.assign({}, q, { [key]: ord.map(i => q[key][i]), ans: ord.indexOf(q.ans) }); }
      else d.q = Object.assign({}, q);
      d.qFrom = lastId;
      // the « La dernière fois » card shows the mission the question is about (not the one still in progress,
      // which comes next: « On continue la mission… »)
      if (cur && lastId !== cur.lessonId) {
        const LL = CUR.byId[lastId];
        d.nowPieces = d.pieces;                           // the mission in progress keeps its pieces, on « Et maintenant… »
        d.line = LL.quest ? LL.quest.end : LL.title;
        d.pieces = LL.quest ? { got: Object.keys(LL.quest.pieces).length, of: Object.keys(LL.quest.pieces).length } : null;
        d.scene = LL.outcome && LL.outcome.scene;
      }
    }
    // the cliffhanger: the next mission (when one is in progress, its goal keeps the thread)
    const T = (ARA.continuity && ARA.continuity.tease) || {};
    const NL = CUR.byId[nextId];
    d.tease = d.mode === 'continue' ? (k ? 'On continue la mission !' : 'On continue la mission : ' + d.line) : (T[nextId] ? T[nextId][k ? 0 : 1] : NL.quest ? NL.quest.goal[k ? 0 : 1] : NL.title);
    d.nextScene = { bg: (ARA.lex.places[NL.loc] || {}).bg || NL.loc, people: [{ who: (CUR.units.find(u => u.n === NL.unit) || {}).host || 'mamiejo', x: 500, expr: 'surprise' }] };
    return d;
  };

  UI.screens.recap = function (app) {
    const s = ST.active();
    if (!s) { UI.go('welcome'); return; }
    const d = UI.recapShown = UI.recapData(s);
    const st = { phase: d.q ? 'q' : 'next', tries: 0, first: null };
    s.recap = { date: U.today(), lessonId: d.lessonId }; ST.save();
    const pieces = (p) => p && p.of ? `<span class="q-pieces rc-pieces" aria-label="${p.got} / ${p.of}">${Array.from({ length: p.of }, (_, i) => `<i class="q-pc ${i < p.got ? 'on' : ''}">🧩</i>`).join('')}</span>` : '';
    const draw = () => {
      let body;
      if (st.phase === 'q') {
        const q = d.q;
        const opts = q.kind === 'vf' ? W.options(['Vrai', 'Faux'], 'text', true) : q.pics ? W.options(q.pics.map(W.qPic)) : W.options(q.opts, 'text', true);
        body = `<section class="rc-card rc-last"><h2>La dernière fois</h2>${d.scene ? `<div class="rc-pic">${W.storyScene(d.scene, s)}</div>` : ''}<p class="rc-line">${W.words(d.line)}</p>${pieces(d.pieces)}</section>
          <section class="rc-card rc-q"><h2>Tu te souviens ?</h2><p class="q">${W.words(q.q)}</p>${opts}</section>`;
      } else {
        body = `<section class="rc-card rc-next"><h2>Et maintenant…</h2><div class="rc-pic">${W.storyScene(d.nextScene, s)}</div><p class="rc-tease">${W.words(d.tease)}</p>${pieces(d.nowPieces)}
          <button class="btn huge" id="rc-go"><span>On y va ! ▶</span></button></section>`;
      }
      app.innerHTML = `<div class="recap"><header class="topbar"><button class="icon-btn" id="rc-home" aria-label="Accueil">🏠</button><div class="title"><b>Où en étions-nous ?</b></div><div class="hud">${UI.hudHtml(s)}</div></header><div class="rc-body">${body}</div></div>`;
      U.$('#rc-home').onclick = () => UI.go('home');
      const go = U.$('#rc-go'); if (go) go.onclick = () => UI.startLesson(CUR.nextLesson(ST.active()));
      if (st.phase !== 'q') return;
      const q = d.q, lock = W.roundLock(), gen = UI.viewGen;
      const later = (ms) => setTimeout(() => { if (UI.viewGen === gen) { W.clearToast(); st.phase = 'next'; draw(); } }, ms);
      U.$$('.rc-q .opt').forEach(b => b.addEventListener('click', () => {
        if (lock.busy()) return;
        const i = +b.dataset.i, ok = q.kind === 'vf' ? (i === 0) === !!q.ans : i === q.ans;
        if (st.first == null) {   // first try only, like every other item
          st.first = ok;
          if (ARA.skills) ARA.skills.item(s, 'q:recap', ok);
          s.recap.ok = ok; ST.save();
        }
        if (ok) { lock.done = true; b.classList.add('right'); W.toast(true); later(900); return; }
        lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600);
        if (++st.tries >= W.TRIES) {
          lock.done = true;
          const ri = q.kind === 'vf' ? (q.ans ? 0 : 1) : q.ans;
          U.$$('.rc-q .opt').forEach(x => { x.disabled = true; });
          W.showAnswer(U.$('.rc-q .opt[data-i="' + ri + '"]'));
          later(2000);
        } else W.toast(false, 'Essaie encore !');
      }));
    };
    draw();
  };
})(typeof window !== 'undefined' ? window : globalThis);
