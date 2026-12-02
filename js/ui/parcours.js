/* MON PARCOURS — the tutor's own French game (Tutor settings → 🎓 Mon parcours).
   Screens: p_home, p_ville, p_lieu, p_lecon (lesson player), p_briques (flashcards), p_revue (review session),
   p_progres (report), p_reglages (settings). English help everywhere; audio only here, only on tap.
   The children's screens never use any of this. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, FR = ARA.fr, W = ARA.widgets, A = ARA.art, GL = ARA.gloss, AU = ARA.audio, AD = ARA.adult, PR = ARA.progress;
  const UI = ARA.ui;
  const ACTS = () => ARA.adultActs;
  const fr = (t, c) => GL.wrap(FR.typo(t), c);
  const say = (t, c) => AU.btn(FR.typo(t), c);

  const me = () => AD.learner();
  const hud = (s) => { const need = PR.xpNeed(s.level); return `<span class="lvl" title="Level">Lv ${s.level}<span class="xpbar"><i style="width:${Math.round(100 * s.xp / need)}%"></i></span></span><span class="coins">🪙 ${s.coins}</span>`; };
  // Each screen's root binds tap-for-English and 🔊 (listeners vanish with the element)
  function shell(app, title, sub, back, body) {
    const s = me();
    app.innerHTML = `<div class="tutorscreen parcours"><header class="topbar"><button class="icon-btn" id="p-back" aria-label="back">←</button><div class="title"><b>${title}</b>${sub ? `<span class="loc">${sub}</span>` : ''}</div><div class="hud" id="phud">${hud(s)}</div></header><div class="p-wrap">${body}</div></div>`;
    const rootEl = U.$('.parcours', app);
    GL.bind(rootEl); AU.bind(rootEl);
    U.$('#p-back', app).onclick = back;
    return rootEl;
  }
  function pop(rw, title) {
    if (!rw) return;
    const s = me();
    const el = U.h(`<div class="coinpop">${title ? `<b>${U.esc(title)}</b>` : ''}<span>+${rw.coins} 🪙</span><span>+${rw.xp} XP</span></div>`);
    document.body.appendChild(el); setTimeout(() => el.remove(), 1700);
    const h = U.$('#phud'); if (h) h.innerHTML = hud(s);
    if (rw.up) setTimeout(() => UI.modal(`<div class="levelup"><div class="big">🎉</div><h2>Level ${s.level}!</h2><p>Keep going: your shops earn more as you level up.</p><button class="btn big" id="lv-ok">Super !</button></div>`, (m, close) => { U.$('#lv-ok', m).onclick = close; }), 600);
  }
  function celebrate(fresh) {
    if (!fresh || !fresh.length) return;
    const lv = AD.levelById[fresh[0]];
    setTimeout(() => UI.modal(`<div class="levelup"><div class="big">🎓</div><h2>Niveau ${lv.id} validé !</h2><p>You finished every mission of <b>${U.esc(lv.title)}</b> and you know at least 80% of its word groups.</p><p class="muted">${U.esc(lv.en)}</p><button class="btn big" id="lv-ok">Merci !</button></div>`, (m, close) => { U.$('#lv-ok', m).onclick = close; }), 900);
  }
  UI.pShell = shell; UI.pPop = pop; UI.pSay = say; UI.pFr = fr;
  const bar = (pct) => `<span class="mbar"><i style="width:${Math.round(100 * pct)}%"></i></span>`;
  const lessonLabel = (l) => `${l.level} · ${l.n}. ${FR.typo(l.title)}`;

  // ---------- HOME ----------
  UI.screens.p_home = function (app) {
    const s = me();
    const DI = ARA.dire;
    const nextD = DI.byId[DI.nextLesson(s)], nS = DI.status(s, nextD.id);
    const due = AD.dueCards(s).length;
    const pending = PR.pending(s);
    const stat = (id) => { const S = DI.status(s, id); return `<span class="dstat">${S.read ? '📖✓' : '📖'} · ✍ ${S.done}/${S.total}${S.recallTotal ? ` · 🔁 ${S.recallDone}/${S.recallTotal}` : ''} · ${S.taught ? '👩‍🏫 taught' : '👩‍🏫 —'}</span>`; };
    shell(app, '🎓 Mon parcours', 'Grow together: what you and your students want to say', () => UI.go('tutor'), `
      <div class="p-top">
        <button class="btn huge" id="ph-go">▶ Lesson ${nextD.n}: ${U.esc(nextD.say)}<small>${!nS.read ? 'Start with the French behind it' : nS.done < nS.total ? 'Continue your practice' : nS.recallDone < nS.recallTotal ? 'It comes back: earlier patterns' : 'Open the session plan'} · ${U.esc(nextD.can.kids)}</small></button>
        <div class="tycoon-card"><div class="tc-row"><span class="tc-lvl">Level ${s.level}</span><span class="tc-coins">🪙 ${s.coins}</span></div>
          <div class="xpbar big"><i style="width:${Math.round(100 * s.xp / PR.xpNeed(s.level))}%"></i></div><div class="muted small">${s.xp} / ${PR.xpNeed(s.level)} XP — reading, practising and teaching make your town grow.</div>
          <div class="tc-row"><span class="muted">Income: 🪙 ${PR.incomePerHour(s)} / hour</span><button class="btn small ${pending ? 'pulse' : ''}" id="ph-collect" ${pending ? '' : 'disabled'}>Collect 🪙 ${pending}</button></div></div>
      </div>
      <div class="p-menu"><button class="btn alt" id="ph-pat">🧩 My patterns</button><button class="btn rev" id="ph-cards">🃏 Mes briques${due ? ' (' + due + ' due)' : ''}</button><button class="btn" id="ph-prog">📊 My progress</button><button class="btn" id="ph-gym">🏋 Verb gym (tenses)</button><button class="btn ghost" id="ph-set">⚙ Settings</button></div>
      <h3>Ce qu’on veut dire — six lessons for you and your students</h3>
      <p class="muted small">Each lesson pairs a 60-minute mission for the children (unit 7 on their side) with the French behind it for you, practice one question at a time, and patterns that come back in later lessons.</p>
      <div class="dire-grid">${DI.lessons.map(l => `<button class="dire-card ${l.id === nextD.id ? 'next' : ''}" data-dire="${l.id}"><span class="dn">${l.n}</span><b>${U.esc(l.say)}</b><span class="dfr">${U.esc(FR.typo(l.title))}</span><span class="small">👧 ${U.esc(l.can.kids)}</span><span class="small muted">🎓 ${U.esc(l.focus.map(f => f.title).join(' · '))}</span>${stat(l.id)}</button>`).join('')}</div>
      <details class="p-extra"><summary>More practice: phrase missions by level (A1–C2) and flashcards</summary>
        <p class="muted small">Optional extra practice built on word groups and how they stack. Its word groups feed Mes briques.</p>
        <div class="row"><button class="btn alt small" id="ph-ville">🗺 Ma ville (A1–C2)</button><button class="btn small" id="ph-level">▶ Continue: ${U.esc(lessonLabel(AD.byId[AD.nextLesson(s)]))}</button></div>
        <div class="cefr">${AD.levels.map(l => { const open = AD.isOpen(s, l.id), d = AD.missionsDone(s, l.id), m = AD.mastery(s, l.id); return `<button class="cefr-card ${open ? '' : 'locked'} ${s.adult.validated[l.id] ? 'valid' : ''}" data-lv="${l.id}"><span class="cefr-id">${l.id}</span><b>${U.esc(FR.typo(l.title))}</b><span class="muted small">${U.esc(l.en)}</span><span class="small">Missions ${d}/${l.lessons.length} · word groups ${Math.round(100 * m)}% ${bar(m)}</span>${s.adult.validated[l.id] ? '<span class="badge">✓ validé</span>' : open ? '' : '<span class="badge">🔒</span>'}</button>`; }).join('')}</div></details>
      <details class="p-how"><summary>How Mon parcours works</summary><ul>
        <li>Lessons are organised by what you want to <b>say</b>: help me find it, go this way, can you help me?, guess what happened, my day, and then?</li>
        <li>Each lesson: <b>the plan</b> → <b>the French behind it</b> (what a French speaker communicates, what changes if you swap a word, a frame, a likely mistake, a line for a child, honest notes) → <b>your practice</b>, one question at a time with feedback on your exact wording → <b>it comes back</b> (earlier patterns on a new topic) → <b>the session</b> (60 minutes, with a button to teach the children’s mission).</li>
        <li>Tap <b>any French word</b> for its English meaning; 🔊 reads it with your device’s French voice. The children’s screens stay French-only and silent.</li>
        <li><b>My patterns</b> shows whether each pattern stuck when it came back.</li>
        <li>Coins and XP come from reading, practising and teaching; they upgrade the shops in each lesson’s place.</li></ul></details>`);
    U.$('#ph-go').onclick = () => UI.go('p_dire', { id: nextD.id });
    U.$$('[data-dire]').forEach(b => b.onclick = () => UI.go('p_dire', { id: b.dataset.dire }));
    U.$('#ph-collect').onclick = () => { const c = PR.collect(s); pop({ coins: c, xp: 0 }, 'Income'); UI.go('p_home'); };
    U.$('#ph-pat').onclick = () => UI.go('p_motifs');
    U.$('#ph-ville').onclick = () => UI.go('p_ville');
    U.$('#ph-level').onclick = () => UI.startAdult(AD.nextLesson(s));
    U.$('#ph-cards').onclick = () => UI.go('p_briques');
    U.$('#ph-prog').onclick = () => UI.go('p_progres');
    U.$('#ph-gym').onclick = () => UI.go('atelier', { from: 'parcours' });
    U.$('#ph-set').onclick = () => UI.go('p_reglages');
    U.$$('[data-lv]').forEach(b => b.onclick = () => {
      const l = AD.levelById[b.dataset.lv];
      if (!AD.isOpen(s, l.id)) { W.toast(false, 'Finish 3 missions of the previous level, or choose a starting level in Settings.'); return; }
      UI.go('p_lieu', { loc: l.place });
    });
  };

  // ---------- TOWN ----------
  UI.screens.p_ville = function (app) {
    const s = me();
    shell(app, '🗺 Ma ville', 'One place per level · upgrade shops with your coins', () => UI.go('p_home'), `
      <div class="ville">${AD.levels.map(l => { const open = AD.isOpen(s, l.id); return `<button class="place-card ${open ? '' : 'locked'}" data-loc="${l.place}"><div class="pc-pic"><svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice">${A.background(l.place)}</svg></div>
        <b>${l.id} · ${U.esc(FR.typo(l.title))}</b><span class="muted small">Missions ${AD.missionsDone(s, l.id)}/${l.lessons.length} · place level ${PR.locLevels(s, l.place)}${open ? '' : ' · 🔒'}</span>${s.adult.validated[l.id] ? '<span class="badge">✓</span>' : ''}</button>`; }).join('')}</div>`);
    U.$$('[data-loc]').forEach(b => b.onclick = () => {
      const lv = AD.levelOfLoc[b.dataset.loc];
      if (!AD.isOpen(s, lv)) { W.toast(false, 'Locked: finish 3 missions of the previous level (or change the starting level in Settings).'); return; }
      UI.go('p_lieu', { loc: b.dataset.loc });
    });
  };

  // ---------- PLACE (shops + missions) ----------
  UI.screens.p_lieu = function (app, p) {
    const s = me();
    const lvId = AD.levelOfLoc[p.loc], lv = AD.levelById[lvId];
    if (!lv) { UI.go('p_home'); return; }
    const stations = ARA.tycoon.stations[p.loc] || [];
    const lvls = s.stations[p.loc] || {};
    const maxLv = PR.maxStation(s, p.loc);
    const deco = [];
    stations.forEach((stn, si) => { const n = Math.min(lvls[stn.id] || 0, 10); for (let i = 0; i < n; i++) deco.push({ spec: stn.deco[i % stn.deco.length], x: 40 + ((si * 260 + i * 70) % 920), y: 120 + si * 70 + (i % 2) * 20, w: 64 }); });
    const hosts = U.uniq(lv.lessons.map(id => AD.byId[id].dialogue.with)).slice(0, 3);
    const total = PR.locLevels(s, p.loc);
    const people = hosts.map((w, i) => ({ who: w, x: 250 + i * 250, h: 300 }));
    const m = AD.mastery(s, lvId), d = AD.missionsDone(s, lvId);
    shell(app, `${lv.id} · ${U.esc(FR.typo(lv.title))}`, `Place level ${total} · earnings ×${PR.multiplier(s, p.loc).toFixed(2)}`, () => UI.go('p_ville'), `
      <div class="loc-bg">${W.storyScene({ bg: p.loc, people, items: deco }, s)}</div>
      <p class="muted center">${U.esc(lv.en)}</p>
      <h2 class="unit-h">Missions</h2>
      <div class="missions">${lv.lessons.map(id => { const l = AD.byId[id]; const done = s.adult.done[id]; const cur = s.adult.current && s.adult.current.lessonId === id && !s.adult.current.finished; return `<button class="mission ${done ? 'done' : ''} ${cur ? 'cur' : ''}" data-id="${id}"><span class="m-n">${lv.id}.${l.n}</span><b>${U.esc(FR.typo(l.title))}</b><span>${U.esc(l.mission.en)}</span><span class="muted small">${U.esc(l.canDo)}</span>${done ? '<span class="badge">✓</span>' : cur ? '<span class="badge">▶</span>' : ''}</button>`; }).join('')}</div>
      <div class="valid-box">${s.adult.validated[lvId] ? `<b>✓ Level ${lvId} validé</b>` : `<b>To validate ${lvId}:</b> missions ${d}/${lv.lessons.length} · word groups known ${Math.round(100 * m)}% / 80% ${bar(m)}`}
        <button class="btn small" id="pl-cards">🃏 Practise this level’s word groups</button></div>
      <h2 class="unit-h">Upgrade this place</h2>
      <div class="stations">${stations.map(stn => { const l = lvls[stn.id] || 0; const cost = PR.cost(l); const capped = l >= maxLv; return `<div class="station"><div class="st-icon">${stn.icon}</div><b>${fr(stn.fr)}</b><div class="pips">${Array.from({ length: 10 }, (_, i) => `<i class="${i < l ? 'on' : i < maxLv ? '' : 'lock'}"></i>`).join('')}</div>
        ${l >= 10 ? '<span class="muted">Max ★</span>' : capped ? '<span class="muted small">🔒 Finish a mission here to go higher</span>' : `<button class="btn small" data-up="${stn.id}" ${s.coins >= cost ? '' : 'disabled'}>Upgrade 🪙 ${cost}</button>`}</div>`; }).join('')}</div>`);
    U.$$('.mission').forEach(b => b.onclick = () => UI.startAdult(b.dataset.id));
    U.$$('[data-up]').forEach(b => b.onclick = () => { if (PR.upgrade(s, p.loc, b.dataset.up)) { W.toast(true, 'Upgraded!'); UI.go('p_lieu', p); } });
    U.$('#pl-cards').onclick = () => {
      const keys = AD.chunksOf(lvId).map(c => 'chunk:' + c.id).filter(k => s.items[k]);
      if (!keys.length) { W.toast(false, 'Start a mission here first: its word groups join your deck.'); return; }
      startReview(keys, 'p_lieu', p);
    };
  };

  // ---------- LESSON PLAYER ----------
  UI.startAdult = function (id) {
    const s = me();
    s.adult.saved = s.adult.saved || {};
    const cur = s.adult.current;
    if (cur && cur.lessonId !== id && !cur.finished) s.adult.saved[cur.lessonId] = cur;
    if (!cur || cur.lessonId !== id) s.adult.current = s.adult.saved[id] || { lessonId: id, idx: 0, st: {}, seed: Date.now() % 100000 };
    delete s.adult.saved[id];
    if (s.adult.current.finished) s.adult.current = { lessonId: id, idx: 0, st: {}, seed: Date.now() % 100000, replay: true };
    ST.save();
    UI.go('p_lecon');
  };
  UI.screens.p_lecon = function (app) {
    const s = me();
    const cur = s.adult.current;
    if (!cur || !AD.byId[cur.lessonId]) { UI.go('p_home'); return; }
    const L = AD.byId[cur.lessonId];
    const steps = AD.STEPS;
    cur.idx = U.clamp(cur.idx || 0, 0, steps.length - 1);
    const step = steps[cur.idx];
    const st = cur.st[step.id] = cur.st[step.id] || {};
    st.seed = cur.seed;
    const rootEl = shell(app, U.esc(lessonLabel(L)), `${cur.idx + 1}/${steps.length} · ${U.esc(step.fr)} — ${U.esc(step.en)}`, () => UI.go('p_lieu', { loc: L.place }), `
      <div class="pdots">${steps.map((x, i) => `<button class="pdot ${i === cur.idx ? 'on' : ''} ${cur.st[x.id] && cur.st[x.id]._done ? 'done' : ''}" data-step="${i}" title="${U.esc(x.en)}">${i + 1}</button>`).join('')}</div>
      ${cur.idx === 0 ? `<div class="mission-banner">🎯 ${fr(L.mission.fr)} ${say(L.mission.fr, 'mini')}<div class="muted">${U.esc(L.mission.en)} · <i>${U.esc(L.canDo)}</i></div></div>` : ''}
      <div id="pact" class="pact"></div>
      ${cur.finished ? `<div class="finish-box"><h2>🎉 Mission accomplie !</h2><p>${U.esc(L.canDo)}</p><div class="row"><button class="btn big" id="pf-next">Next mission →</button><button class="btn ghost" id="pf-place">Back to ${U.esc(FR.typo(AD.levelById[L.level].title))}</button><button class="btn ghost" id="pf-again">Replay with a fresh order</button></div></div>` : ''}
      <div class="navbar"><button class="btn ghost" id="pn-prev" ${cur.idx === 0 ? 'disabled' : ''}>← Back</button><button class="btn next ${st._done ? 'pulse' : ''}" id="pn-next" ${cur.idx === steps.length - 1 ? 'disabled' : ''}>Next →</button></div>`);
    const ctx = {
      s, lesson: L, step, st,
      save: () => ST.save(),
      record: (key, ok) => { PR.record(s.items, key, ok); },
      done: (firstTry) => {
        if (!st._done) {
          st._done = true;
          pop(PR.rewardActivity(s, 'adult:' + L.id + ':' + step.id, L.place, !!firstTry, 0));
          if (step.id === 'defi') completeLesson(s, L);
        }
        ST.save();
        UI.go('p_lecon');
      }
    };
    ACTS()[step.type].render(U.$('#pact', rootEl), ctx);
    U.$$('[data-step]').forEach(b => b.onclick = () => { cur.idx = +b.dataset.step; ST.save(); UI.go('p_lecon'); });
    U.$('#pn-prev').onclick = () => { cur.idx--; ST.save(); UI.go('p_lecon'); };
    U.$('#pn-next').onclick = () => { cur.idx++; ST.save(); UI.go('p_lecon'); };
    const nx = U.$('#pf-next'); if (nx) nx.onclick = () => { const id = AD.nextLesson(s); UI.startAdult(id); };
    const pl = U.$('#pf-place'); if (pl) pl.onclick = () => UI.go('p_lieu', { loc: L.place });
    const ag = U.$('#pf-again'); if (ag) ag.onclick = () => { s.adult.current = { lessonId: L.id, idx: 0, st: {}, seed: Date.now() % 100000, replay: true }; ST.save(); UI.go('p_lecon'); };
  };
  function completeLesson(s, L) {
    const first = !s.adult.done[L.id];
    s.adult.done[L.id] = s.adult.done[L.id] || new Date().toISOString();
    s.adult.current.finished = true;
    if (first) setTimeout(() => pop(PR.reward(s, PR.rates.lesson, PR.rates.xpLesson), 'Mission accomplie !'), 700);
    ST.save();
    celebrate(AD.checkValidated(s));
  }

  // ---------- FLASHCARDS ----------
  UI.screens.p_briques = function (app) {
    const s = me();
    const deck = AD.deck(s), due = AD.dueCards(s);
    const total = Object.keys(AD.chunkById).length;
    shell(app, '🃏 Mes briques', `${deck.length} of ${total} word groups unlocked · ${due.length} due`, () => UI.go('p_home'), `
      <div class="row"><button class="btn big" id="pb-due" ${due.length ? '' : 'disabled'}>Review due cards (${due.length})</button><button class="btn" id="pb-all" ${deck.length ? '' : 'disabled'}>Practise 10 at random</button>
        <span>Front of card:</span><div class="seg" id="pb-front"><button class="${s.adult.front === 'en' ? 'on' : ''}" data-f="en">English → French</button><button class="${s.adult.front === 'fr' ? 'on' : ''}" data-f="fr">French → English</button></div></div>
      <p class="muted">Boxes 1–5: a card moves up a box each time you know it and back to box 1 when you don’t. Higher boxes come back less often (1, 3, 7, 14 days).</p>
      ${deck.length ? AD.levels.map(l => { const ks = deck.filter(k => AD.chunkById[k.slice(6)].level === l.id); if (!ks.length) return ''; return `<h3>${l.id} · ${U.esc(FR.typo(l.title))}</h3><div class="cardlist">${ks.map(k => { const c = AD.chunkById[k.slice(6)], it = s.items[k]; return `<div class="fcard-row"><div>${fr(c.fr)} ${say(c.fr, 'mini')}<div class="muted small">${U.esc(c.en)}</div></div><span class="box b${it.box}" title="box ${it.box}">${'●'.repeat(it.box)}${'○'.repeat(5 - it.box)}</span>${(it.due || 0) <= Date.now() ? '<span class="badge-due">due</span>' : ''}</div>`; }).join('')}</div>`; }).join('') : '<p>No cards yet: start a mission. Its word groups join your deck in the first step.</p>'}`);
    U.$('#pb-due').onclick = () => startReview(due.slice(0, 20), 'p_briques');
    U.$('#pb-all').onclick = () => startReview(U.rng(Date.now()).sample(deck, Math.min(10, deck.length)), 'p_briques');
    U.$$('#pb-front [data-f]').forEach(b => b.onclick = () => { s.adult.front = b.dataset.f; ST.save(); UI.go('p_briques'); });
  };
  let rev = null;
  function startReview(keys, back, backP) { rev = { keys, i: 0, flipped: false, res: [], back, backP }; UI.go('p_revue'); }
  UI.startAdultReview = startReview;
  UI.screens.p_revue = function (app) {
    const s = me();
    if (!rev || !rev.keys.length) { UI.go('p_briques'); return; }
    const back = () => { const b = rev.back, p = rev.backP; rev = null; UI.go(b || 'p_briques', p); };
    if (rev.i >= rev.keys.length) {
      const n = rev.res.length, k = rev.res.filter(x => x === 2).length;
      shell(app, '🃏 Review finished', '', back, `<div class="finish-box"><h2>${k} / ${n} known</h2><p>${rev.res.filter(x => x === 0).length ? 'The cards you missed will come back first next time.' : 'Excellent!'}</p><button class="btn big" id="pr-done">Done</button></div>`);
      U.$('#pr-done').onclick = back;
      celebrate(AD.checkValidated(s));
      return;
    }
    const key = rev.keys[rev.i], c = AD.chunkById[key.slice(6)];
    const enFront = s.adult.front !== 'fr';
    shell(app, '🃏 Mes briques', `Card ${rev.i + 1} / ${rev.keys.length} · ${c.level}`, back, `
      <div class="flash ${rev.flipped ? 'flipped' : ''}">
        ${enFront ? `<div class="fl-front">🇬🇧 ${U.esc(c.en)}<div class="muted small">How do you say it in French? Say it aloud, then flip.</div></div>` : `<div class="fl-front">${fr(c.fr)} ${say(c.fr)}<div class="muted small">What does it mean? Then flip.</div></div>`}
        ${rev.flipped ? `<div class="fl-back">${enFront ? `${fr(c.fr)} ${say(c.fr)}` : `🇬🇧 ${U.esc(c.en)}`}<div class="bc-lit">${ACTS()._literal(c.fr)}</div><div class="bc-ex">${fr(c.ex[0])} ${say(c.ex[0], 'mini')}<div class="muted">${U.esc(c.ex[1])}</div></div>${c.note ? `<div class="bc-note">💡 ${U.esc(c.note)}</div>` : ''}</div>
          <div class="row center-row"><button class="btn danger" data-g="0">✗ I didn’t know</button><button class="btn ghost" data-g="1">≈ Almost</button><button class="btn" data-g="2">✓ I knew it</button></div>` : '<button class="btn big" id="fl-flip">Flip ↻</button>'}
      </div>`);
    const fl = U.$('#fl-flip'); if (fl) fl.onclick = () => { rev.flipped = true; if (enFront) AU.say(FR.typo(c.fr)); UI.go('p_revue'); };
    U.$$('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g;
      AD.rate(s, key, g); rev.res.push(g);
      pop(PR.reward(s, g === 2 ? 3 : 1, g === 2 ? 4 : 2));
      rev.i++; rev.flipped = false; ST.save(); UI.go('p_revue');
    });
  };

  // ---------- PROGRESS ----------
  UI.screens.p_progres = function (app) {
    const s = me();
    const R = AD.report(s);
    const T = PR.tutorReport ? PR.tutorReport() : null;
    const pct = (x) => x == null ? '—' : x + '%';
    const weakT = T ? Object.keys(T.tenses).filter(k => T.tenses[k].n >= 3 && T.tenses[k].right / T.tenses[k].n < 0.7).map(k => { const t = ARA.conj.tenses[k.slice(6)]; return t ? t.fr : k.slice(6); }) : [];
    shell(app, '📊 My progress', 'What is solid and what needs work', () => UI.go('p_home'), `<div class="p-report">
      <h3>Levels</h3><table class="ptable"><tr><th>Level</th><th>Missions</th><th>Word groups known</th><th></th></tr>${R.levels.map(l => `<tr><td><b>${l.id}</b> ${U.esc(FR.typo(l.title))}</td><td>${l.done}/${l.total}</td><td>${Math.round(100 * l.mastery)}% ${bar(l.mastery)}</td><td>${l.validated ? '✓ validé' : l.open ? '' : '🔒'}</td></tr>`).join('')}</table>
      <h3>Skills (first tries)</h3><table class="ptable">${R.bySkill.map(k => `<tr><td>${U.esc(k.label)}</td><td>${pct(k.pct)}</td><td class="muted small">${k.right} right · ${k.wrong} missed</td></tr>`).join('')}</table>
      <h3>Needs work</h3>
      ${R.weakChunks.length ? `<div class="cardlist">${R.weakChunks.map(c => `<div class="fcard-row"><div>${fr(c.fr)} ${say(c.fr, 'mini')}<div class="muted small">${U.esc(c.en)} · ${c.level}</div></div></div>`).join('')}</div><button class="btn" id="pp-weak">🔁 Practise these word groups</button>` : '<p class="muted">No weak word groups right now.</p>'}
      ${R.weakPatterns.length ? `<p><b>Patterns to redo:</b></p><div class="row">${R.weakPatterns.map(p => `<button class="btn small ghost" data-redo="${p.lesson.id}">${U.esc(lessonLabel(p.lesson))} · ${Math.round(100 * p.acc)}%</button>`).join('')}</div>` : ''}
      <p><b>Verb tenses (Verb gym):</b> ${weakT.length ? weakT.map(U.esc).join(', ') : '<span class="muted">nothing flagged</span>'} <button class="btn small ghost" id="pp-gym">Open the verb report</button></p>
      <h3>Solid</h3>
      <p>${R.strongChunks.length ? R.strongChunks.map(c => U.esc(FR.typo(c.fr))).join(' · ') : '<span class="muted">Cards in box 4–5 will show here.</span>'}</p>
      ${R.strongPatterns.length ? `<p class="muted">Patterns: ${R.strongPatterns.map(p => U.esc(lessonLabel(p.lesson))).join(' · ')}</p>` : ''}
      <p class="muted">Deck: ${R.deck} word groups · ${R.due} due for review.</p>
      <button class="btn ghost" id="pp-copy">Copy as text</button></div>`);
    const wk = U.$('#pp-weak'); if (wk) wk.onclick = () => startReview(R.weakChunks.map(c => 'chunk:' + c.id), 'p_progres');
    U.$$('[data-redo]').forEach(b => b.onclick = () => UI.startAdult(b.dataset.redo));
    U.$('#pp-gym').onclick = () => UI.go('myProgress', { from: 'parcours' });
    U.$('#pp-copy').onclick = () => { try { navigator.clipboard.writeText(U.$('.p-report').innerText); W.toast(true, 'Copied'); } catch (e) { W.toast(false, 'Copy not available'); } };
  };

  // ---------- SETTINGS ----------
  UI.screens.p_reglages = function (app) {
    const s = me();
    shell(app, '⚙ Mon parcours settings', '', () => UI.go('p_home'), `
      <label>French voice speed</label><div class="seg wide" id="ps-rate">${[[0.7, 'Slow'], [0.9, 'Normal'], [1.05, 'Natural']].map(([v, l]) => `<button class="${Math.abs(s.adult.rate - v) < 0.01 ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>
      <div class="row"><button class="btn small" id="ps-test">🔊 Test the voice</button><span class="muted small">${AU.available() ? 'Uses your device’s built-in French voice. If it sounds English, install a French voice in your device settings.' : 'This browser has no speech voice.'}</span></div>
      <label>Starting level (opens it and every level before it)</label><div class="seg wide" id="ps-start">${AD.levels.map(l => `<button class="${s.adult.start === l.id ? 'on' : ''}" data-v="${l.id}">${l.id}</button>`).join('')}</div>
      <label class="inline big"><input type="checkbox" id="ps-open" ${s.adult.openAll ? 'checked' : ''}> Open every level and shop cap (explore freely)</label>
      <hr><p class="muted">Mon parcours is your own track: it is saved on this device with the children’s data and included in backups. It never appears on the children’s screens.</p>
      <button class="btn danger" id="ps-reset">Reset Mon parcours…</button>`);
    U.$$('#ps-rate [data-v]').forEach(b => b.onclick = () => { s.adult.rate = +b.dataset.v; AU.rate = s.adult.rate; ST.save(); AU.say('Bonjour ! Je parle à cette vitesse.'); UI.go('p_reglages'); });
    U.$('#ps-test').onclick = () => AU.say('Bonjour ! Je m’appelle Lila. Et vous ?');
    U.$$('#ps-start [data-v]').forEach(b => b.onclick = () => { s.adult.start = b.dataset.v; ST.save(); UI.go('p_reglages'); });
    U.$('#ps-open').onchange = (e) => { s.adult.openAll = e.target.checked; ST.save(); };
    U.$('#ps-reset').onclick = () => UI.confirm('Reset Mon parcours?', 'Your own missions, flashcards, coins and shops in Mon parcours will be erased on this device. The children’s profiles and your Verb gym scores are kept.', 'Reset', () => { AD.reset(); UI.go('p_home'); }, 'reset');
  };
})(typeof window !== 'undefined' ? window : globalThis);
