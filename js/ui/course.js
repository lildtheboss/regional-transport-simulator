/* LA COURSE DU QUARTIER (children's side, French only, silent) — see js/engine/race.js.
   garage (read the colour words, pick a car) → 3, 2, 1, Partez ! → race (each right answer = a boost) → podium.
   Quiz style (Tutor › Levels): choose a difficulty → the same questions and ★ ladder with a progress bar → medal. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, FR = ARA.fr, W = ARA.widgets, A = ARA.art, PR = ARA.progress, RC = ARA.race;
  const UI = ARA.ui;
  const HEX = { rouge: '#e53935', bleu: '#1f5fd6', jaune: '#ffd21a', vert: '#2e9e44', violet: '#8a3fd1', orange: '#ff8a00' };
  let R = null;      // the race in progress (not saved: a refresh returns home)
  let raf = null;
  UI.raceState = () => R; // read-only peek for tests

  // A small racing car seen from the side, with the driver's head (skin + hair colour)
  function car(color, who, num) {
    const c = HEX[color] || color, skin = who.skin || '#c68c5a', hair = who.hairColor || '#1b1b1b';
    return `<path d="M8,48 L8,34 Q10,26 24,24 L44,22 L58,6 L92,6 Q104,8 108,22 L128,26 Q140,30 140,40 L140,48 Z" fill="${c}" stroke="${A.OL}" stroke-width="3"/>
      <path d="M62,10 L90,10 Q98,12 100,22 L56,22 Z" fill="#bfe6ff" stroke="${A.OL}" stroke-width="2"/>
      <circle cx="76" cy="17" r="8" fill="${skin}" stroke="${A.OL}" stroke-width="2"/><path d="M68,14 Q76,4 84,14" fill="${hair}" stroke="${A.OL}" stroke-width="1.5"/>
      <circle cx="34" cy="50" r="12" fill="#2d2a32"/><circle cx="34" cy="50" r="5" fill="#ccc"/><circle cx="114" cy="50" r="12" fill="#2d2a32"/><circle cx="114" cy="50" r="5" fill="#ccc"/>
      <circle cx="122" cy="36" r="9" fill="#fff" stroke="${A.OL}" stroke-width="2"/><text x="122" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="${A.OL}">${num}</text>`;
  }
  const LANE_Y = [20, 110, 200], START = 30, END = 820;
  function trackSvg(drivers) {
    let s = `<rect width="1000" height="300" fill="#7cc35a"/><rect x="0" y="10" width="1000" height="280" fill="#6b6b74"/>`;
    [100, 190].forEach(y => { for (let x = 0; x < 1000; x += 60) s += `<rect x="${x}" y="${y - 3}" width="34" height="6" fill="#fff" opacity=".8"/>`; });
    s += `<rect x="${START + 150}" y="10" width="6" height="280" fill="#fff"/>`;
    for (let r = 0; r < 14; r++) for (let k = 0; k < 2; k++) s += `<rect x="${960 + k * 14}" y="${10 + r * 20}" width="14" height="20" fill="${(r + k) % 2 ? '#fff' : '#2d2a32'}"/>`;
    drivers.forEach((d, i) => { s += `<g class="racer" id="racer${i}" transform="translate(${START} ${LANE_Y[i] + 12})">${car(d.color, d.who, i + 1)}</g><text x="10" y="${LANE_Y[i] + 82}" font-size="16" font-weight="700" fill="#fff">${U.esc(d.name)}</text>`; });
    return `<svg viewBox="0 0 1000 300" class="track" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  }

  UI.screens.course = function (app, p) {
    const s = ST.active(); if (!s) { UI.go('home'); return; }
    RC.ensure(s); PR.ensure(s);
    stopLoop();
    if (!R || p.restart) R = { phase: 'garage' };
    if (R.phase === 'garage') return RC.isQuiz(s) ? quizStart(app, s) : garage(app, s);
    if (R.phase === 'end') return R.quiz ? quizEnd(app, s) : podium(app, s);
    return R.quiz ? quizPlay(app, s) : race(app, s);
  };

  // ---------- garage ----------
  function garage(app, s) {
    const r = RC.ensure(s), b = ST.effective(s).read;
    const can = RC.canRace(s);
    app.innerHTML = `<div class="race-screen"><header class="topbar"><button class="icon-btn" id="c-home">🏠</button><div class="title"><b>La course du quartier</b><span class="loc">${RC.free() ? 'Courses libres' : '🎟 ' + r.tickets + ' ticket' + (r.tickets > 1 ? 's' : '')} · 🏆 ${r.wins}</span></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <div class="garage"><h2 class="center">${b === 0 ? 'Choisis ta voiture !' : 'Lis bien et choisis ta voiture !'}</h2>
        <div class="cars">${RC.CARS.map(c => `<button class="car-pick ${r.car === c ? 'on' : ''}" data-car="${c}" ${can ? '' : 'disabled'}><svg viewBox="0 0 150 66">${car(c, s.profile.avatar, '')}</svg><span>${b === 0 ? `<i class="swatch" style="background:${HEX[c]}"></i> ` : ''}la voiture ${U.esc(FR.color(c, 'f'))}</span></button>`).join('')}</div>
        ${can ? `<h3 class="center">Ta course</h3><div class="modes">${RC.MODES.map((m, i) => `<button class="mode-pick ${r.mode === i ? 'on' : ''}" data-mode="${i}"><span class="mode-icon">${m.icon}</span><b>${U.esc(m.fr)}</b><span class="small">🪙 ×${String(m.bonus).replace('.', ',')}</span>${r.bestBy[i] ? `<span class="small muted">record ${r.bestBy[i]} s</span>` : ''}</button>`).join('')}</div>
          <p class="center muted">Réponds juste pour aller plus vite ! Plus tu as juste, plus les questions deviennent difficiles ★. ${RC.QUESTIONS[b]} bonnes réponses pour arriver.${RC.mode(s).harder ? ' Attention : on commence avec des phrases plus longues !' : ''}</p>` :
          `<div class="center no-ticket"><p>Tu n’as plus de ticket 🎟.</p><p>Termine une mission pour gagner un ticket, ou échange une étoile ⭐ dans tes récompenses.</p><button class="btn big" id="c-rew">⭐ Mes récompenses</button></div>`}
      </div></div>`;
    U.$('#c-home').onclick = () => { R = null; UI.go('home'); };
    const rw = U.$('#c-rew'); if (rw) rw.onclick = () => UI.go('rewards');
    U.$$('[data-mode]').forEach(bt => bt.onclick = () => { r.mode = +bt.dataset.mode; ST.save(); UI.go('course'); });
    U.$$('[data-car]').forEach(bt => bt.onclick = () => {
      if (!RC.useTicket(s)) { UI.go('course', { restart: true }); return; }
      r.car = bt.dataset.car; ST.save();
      start(s);
      UI.go('course');
    });
  }

  function start(s) {
    const set = ST.effective(s), b = set.read;
    const rng = U.rng(Date.now() % 1e9);
    const mi = RC.ensure(s).mode, M = RC.MODES[mi];
    const ctx = { rng, set, band: ST.bands[b], b, tier: set.vocab, numMax: set.numMax, opt: {}, harder: M.harder };
    const rivals = rng.sample(RC.RIVALS, 2);
    const colors = rng.sample(RC.CARS.filter(c => c !== s.race.car), 2);
    const need = RC.QUESTIONS[b];
    R = {
      phase: 'count', b, need, mi, catchUp: M.catchUp, right: 0, asked: 0, recent: [], q: null, tries: 0, set,
      step: RC.startStep(b, mi), startStep: RC.startStep(b, mi), maxStep: RC.startStep(b, mi), streak: 0, missesHere: 0, rng,
      drivers: [{ who: s.profile.avatar, name: s.profile.name, color: s.race.car, me: true }].concat(rivals.map((id, i) => ({ who: ARA.characters[id], name: ARA.characters[id].name, color: colors[i], pace: i ? 1.12 : 1 }))),
      pos: [0, 0, 0], shown: [0, 0, 0], done: [null, null, null], elapsed: 0, last: null, paused: false, count: 3, total: RC.rivalSeconds(s, b, mi),
      quiz: RC.isQuiz(s), first: 0
    };
    if (R.quiz) R.phase = 'race';
  }

  // ---------- quiz style: no cars, no neighbours ----------
  function quizStart(app, s) {
    const r = RC.ensure(s), b = ST.effective(s).read, can = RC.canRace(s);
    app.innerHTML = `<div class="race-screen quiz-screen"><header class="topbar"><button class="icon-btn" id="c-home">🏠</button><div class="title"><b>Le grand quiz</b><span class="loc">${RC.free() ? 'Quiz libres' : '🎟 ' + r.tickets + ' ticket' + (r.tickets > 1 ? 's' : '')}${r.quizGold ? ' · 🥇 ' + r.quizGold : ''}</span></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <div class="garage"><h2 class="center">🧠 Le grand quiz</h2>
        ${can ? `<h3 class="center">Ton quiz</h3><div class="modes">${RC.MODES.map((m, i) => `<button class="mode-pick ${r.mode === i ? 'on' : ''}" data-mode="${i}"><b>${U.esc(m.fr)}</b><span class="small">🪙 ×${String(m.bonus).replace('.', ',')}</span></button>`).join('')}</div>
          <p class="center muted">Réponds à ${RC.QUESTIONS[b]} questions. Plus tu as juste du premier coup, plus les questions deviennent difficiles ★.${RC.mode(s).harder ? ' On commence avec des phrases plus longues !' : ''}</p>
          <div class="center"><button class="btn huge" id="c-start">▶ Commencer le quiz</button></div>` :
          `<div class="center no-ticket"><p>Tu n’as plus de ticket 🎟.</p><p>Termine une mission pour gagner un ticket, ou échange une étoile ⭐ dans tes récompenses.</p><button class="btn big" id="c-rew">⭐ Mes récompenses</button></div>`}
      </div></div>`;
    U.$('#c-home').onclick = () => { R = null; UI.go('home'); };
    const rw = U.$('#c-rew'); if (rw) rw.onclick = () => UI.go('rewards');
    U.$$('[data-mode]').forEach(bt => bt.onclick = () => { r.mode = +bt.dataset.mode; ST.save(); UI.go('course'); });
    const go = U.$('#c-start'); if (go) go.onclick = () => {
      if (!RC.useTicket(s)) { UI.go('course', { restart: true }); return; }
      start(s);
      UI.go('course');
    };
  }
  const bar = () => `<div class="quiz-bar"><i style="width:${Math.round(100 * R.right / R.need)}%"></i></div>`;
  function quizPlay(app, s) {
    app.innerHTML = `<div class="race-screen quiz-screen"><header class="topbar"><button class="icon-btn" id="c-home">🏠</button><div class="title"><b>Le grand quiz</b><span class="loc"><span id="c-score">${R.right} / ${R.need}</span> · <span id="c-level" class="lvl-stars">${stars(R.step)}</span></span></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <div class="quiz-head track-wrap" id="quiz-head">${bar()}</div>
      <div class="race-q" id="race-q"></div></div>`;
    U.$('#c-home').onclick = () => { R = null; UI.go('home'); };
    renderQ(s);
  }
  function quizDone(s) {
    R.prize = RC.finishQuiz(s, R.elapsed, R.first, R.asked, R.mi); RC.noteCovered(s, R.recent);
    R.place = R.prize.place;
    R.phase = 'end';
    ST.save();
    UI.go('course');
  }
  function quizEnd(app, s) {
    const r = RC.ensure(s);
    const medal = ['🥇', '🥈', '🥉'][R.place - 1];
    const title = R.place === 1 ? 'Bravo ! Médaille d’or !' : R.place === 2 ? 'Bravo ! Médaille d’argent !' : 'Bien joué ! Tu as fini le quiz !';
    app.innerHTML = `<div class="race-screen quiz-screen"><header class="topbar"><button class="icon-btn" id="c-home">🏠</button><div class="title"><b>Le grand quiz</b><span class="loc">${r.quizzes} quiz${r.quizGold ? ' · 🥇 ' + r.quizGold : ''}</span></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <h2 class="center">${title}</h2>
      <div class="quiz-medal center" id="c-medal"><span>${medal}</span></div>
      <p class="center">Juste du premier coup : <b>${R.first} / ${R.asked}</b></p>
      <p class="center">Niveau atteint : <b class="lvl-stars">${stars(R.maxStep)}</b></p>
      <p class="center race-prize">${U.esc(RC.MODES[R.mi].fr)} · +${R.prize.coins} 🪙 · +${R.prize.xp} XP</p>
      <div class="row center-row"><button class="btn big" id="c-again">🧠 Encore un quiz ${RC.free() ? '' : '(🎟 ' + r.tickets + ')'}</button><button class="btn big ghost" id="c-done">🏠 Maison</button></div></div>`;
    if (!R.popped) { R.popped = true; UI.coinPop(R.prize); }
    U.$('#c-home').onclick = U.$('#c-done').onclick = () => { R = null; UI.go('home'); };
    U.$('#c-again').onclick = () => { R = null; UI.go('course', { restart: true }); };
  }

  // ---------- race ----------
  function race(app, s) {
    app.innerHTML = `<div class="race-screen"><header class="topbar"><button class="icon-btn" id="c-home">🏠</button><div class="title"><b>La course du quartier</b><span class="loc"><span id="c-score">${R.right} / ${R.need}</span> · <span id="c-level" class="lvl-stars">${stars(R.step)}</span></span></div><button class="icon-btn" id="c-pause" aria-label="pause">⏸</button></header>
      <div class="track-wrap">${trackSvg(R.drivers)}${R.phase === 'count' ? `<div class="countdown" id="c-count">${R.count}</div>` : ''}${R.paused ? '<div class="countdown paused">Pause</div>' : ''}</div>
      <div class="race-q" id="race-q"></div></div>`;
    U.$('#c-home').onclick = () => { R = null; stopLoop(); UI.go('home'); };
    U.$('#c-pause').onclick = () => { R.paused = !R.paused; R.last = null; UI.go('course'); };
    placeCars();
    if (R.phase === 'count') countdown(s);
    else { renderQ(s); loop(s); }
  }
  function countdown(s) {
    const el = U.$('#c-count');
    const tick = () => {
      if (!R || R.phase !== 'count' || !el.isConnected) return;
      R.count--;
      if (R.count > 0) { el.textContent = R.count; setTimeout(tick, 700); }
      else { el.textContent = 'Partez !'; el.classList.add('go'); setTimeout(() => { if (!R) return; R.phase = 'race'; el.remove(); renderQ(s); loop(s); }, 600); }
    };
    setTimeout(tick, 700);
  }
  const stars = (n) => '★'.repeat(n + 1) + '☆'.repeat(RC.LADDER.length - n - 1);
  function renderQ(s) {
    const box = U.$('#race-q'); if (!box || !R) return;
    if (!R.q) { R.q = RC.makeQ(s, R.step, R.rng, R.set, R.recent); R.recent.push({ type: R.q.type, text: R.q.text, key: R.q.key || null, covered: !!R.q.covered }); }
    const q = R.q;
    const opts = q.textOpts ? (q.pic ? `<div class="agree-pic">${W.pic(q.pic)}</div>` : '') + W.options(q.textOpts, 'text') : W.options(q.opts);
    box.innerHTML = `<div class="readtext-wrap">${W.readText(q.text, 'big', 'quiz')}</div>${opts}`;
    R.qStart = Date.now();
    U.$$('.opt', box).forEach(bt => bt.addEventListener('click', () => answer(s, q, +bt.dataset.i, bt)));
    const lv = U.$('#c-level'); if (lv) lv.textContent = stars(R.step);
  }
  function banner(text) {
    const wrap = U.$('.track-wrap'); if (!wrap) return;
    const el = U.h(`<div class="level-banner">${U.esc(text)}</div>`); wrap.appendChild(el); setTimeout(() => el.remove(), 1400);
  }
  function answer(s, q, i, bt) {
    if (!R || R.phase !== 'race' || R.paused || q !== R.q) return;   // q !== R.q: this question was already answered
    if (Date.now() < (R.hold || 0)) return;                           // a rapid double tap on a wrong answer is one miss
    const ok = i === q.ans;
    if (R.tries === 0) {
      R.asked++; if (ok) R.first++; (q.keys || []).forEach(k => PR.record(s.items, k, ok));
      const move = RC.climb(R, ok);
      if (move > 0) banner('Plus difficile ! ' + stars(R.step));
      if (move < 0) banner('On souffle un peu… ' + stars(R.step));
    }
    if (!ok) {
      R.tries++; R.hold = Date.now() + 450; bt.classList.add('wrong'); setTimeout(() => bt.classList.remove('wrong'), 500); W.toast(false);
      if (R.tries >= W.TRIES) {     // two tries: the answer is shown, the next question comes, no point
        const rb = bt.parentElement && bt.parentElement.querySelector('.opt[data-i="' + q.ans + '"]');
        if (bt.parentElement) bt.parentElement.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
        W.showAnswer(rb); R.tries = 0; R.q = null; ST.save();
        setTimeout(() => { if (R && R.phase === 'race') { W.clearToast(); renderQ(s); } }, 1500);
      }
      return;
    }
    bt.classList.add('right');
    R.right++; R.tries = 0; R.q = null;
    if (R.quiz) {
      R.elapsed += Math.min(60, (Date.now() - (R.qStart || Date.now())) / 1000); // time on task, capped per question
      const sc = U.$('#c-score'); if (sc) sc.textContent = R.right + ' / ' + R.need;
      const qb = U.$('#quiz-head .quiz-bar i'); if (qb) qb.style.width = Math.round(100 * R.right / R.need) + '%';
      W.toast(true, ['Bravo !', 'Super !', 'Oui !', 'Très bien !'][R.right % 4]);
      ST.save();
      if (R.right >= R.need) { setTimeout(() => { if (R && R.quiz && R.phase === 'race') quizDone(s); }, 500); return; }
      setTimeout(() => renderQ(s), 350);
      return;
    }
    R.pos[0] = R.right / R.need;
    const sc = U.$('#c-score'); if (sc) sc.textContent = R.right + ' / ' + R.need;
    const me = U.$('#racer0'); if (me) { me.classList.remove('boost'); void me.getBBox(); me.classList.add('boost'); }
    W.toast(true, ['Vroum !', 'Bravo !', 'Plus vite !', 'Super !'][R.right % 4]);
    ST.save();
    if (R.right >= R.need) { R.done[0] = R.elapsed; return; }
    setTimeout(() => renderQ(s), 350);
  }
  function placeCars() {
    if (!R) return;
    R.drivers.forEach((d, i) => { const g = document.getElementById('racer' + i); if (g) g.setAttribute('transform', `translate(${START + R.shown[i] * (END - START)} ${LANE_Y[i] + 12})`); });
  }
  function loop(s) {
    stopLoop();
    const stepFn = (t) => {
      if (!R || R.phase !== 'race' || !document.getElementById('racer0')) { raf = null; return; }
      const blocked = R.paused || document.hidden || !U.$('#modal').classList.contains('hidden') || (UI.drawerOpen && UI.drawerOpen());
      const dt = R.last != null && !blocked ? Math.min(0.1, (t - R.last) / 1000) : 0;
      R.elapsed += dt;
      R.last = t;
      for (let i = 1; i < 3; i++) {
        if (R.pos[i] >= 1) continue;
        // a neighbour who falls behind the child speeds up (catch-up), one who is far ahead eases off a little
        const gap = R.pos[0] - R.pos[i];
        const boost = gap > 0 ? 1 + R.catchUp * gap : 1 - Math.min(0.25, 0.4 * -gap) * (R.catchUp ? 1 : 0);
        R.pos[i] = Math.min(1, R.pos[i] + dt / (R.total * R.drivers[i].pace) * boost);
        if (R.pos[i] >= 1 && R.done[i] == null) R.done[i] = R.elapsed;
      }
      // smooth movement toward the real position
      for (let i = 0; i < 3; i++) R.shown[i] += (R.pos[i] - R.shown[i]) * (i === 0 ? 0.12 : 1);
      placeCars();
      if (R.done[0] != null && R.shown[0] > 0.995) { finish(s); return; }
      raf = requestAnimationFrame(stepFn);
    };
    raf = requestAnimationFrame(stepFn);
  }
  function stopLoop() { if (raf) cancelAnimationFrame(raf); raf = null; }
  function finish(s) {
    stopLoop();
    const place = 1 + [1, 2].filter(i => R.done[i] != null && R.done[i] < R.done[0]).length;
    R.place = place;
    R.prize = RC.finish(s, place, R.done[0], R.right, R.asked, R.mi, R.total); RC.noteCovered(s, R.recent);
    R.phase = 'end';
    ST.save();
    UI.go('course');
  }

  // ---------- podium ----------
  function podium(app, s) {
    const r = RC.ensure(s), masc = s.profile.form === 'm';
    const order = [0, 1, 2].sort((a, b) => (R.done[a] == null ? 1e9 : R.done[a]) - (R.done[b] == null ? 1e9 : R.done[b]));
    // the child keeps the place earned at the finish line; the neighbours fill the other places in arrival order
    const places = { 0: R.place }; let k = 1; order.filter(i => i !== 0).forEach(i => { if (k === R.place) k++; places[i] = k++; });
    const H = { 1: 150, 2: 110, 3: 80 };
    const title = R.place === 1 ? 'Bravo ! Tu as gagné !' : R.place === 2 ? 'Bravo ! Tu es deuxième !' : 'Bien joué ! Tu es ' + (masc ? 'arrivé' : 'arrivée') + ' jusqu’au bout !';
    const ordinal = (n) => n === 1 ? (masc ? '1er' : '1re') : n + 'e';
    const sorted = [2, 1, 3].map(pl => Object.keys(places).find(i => places[i] === pl)).map(Number);
    app.innerHTML = `<div class="race-screen"><header class="topbar"><button class="icon-btn" id="c-home">🏠</button><div class="title"><b>La course du quartier</b><span class="loc">🏆 ${r.wins} · ${r.races} course${r.races > 1 ? 's' : ''}</span></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <h2 class="center">${title}</h2>
      <div class="podium">${sorted.map(i => { const d = R.drivers[i], pl = places[i]; return `<div class="pod ${d.me ? 'me' : ''}"><div class="pod-who">${A.person(Object.assign({}, d.who, { expr: pl === 1 ? 'joie' : 'sourire' }), { vb: '30 0 140 130' })}<b>${U.esc(d.name)}</b></div><div class="pod-step" style="height:${H[pl]}px"><span>${ordinal(pl)}</span></div></div>`; }).join('')}</div>
      <p class="center">Bonnes réponses : <b>${R.right}</b> · questions : ${R.asked} · temps : ${Math.round(R.done[0])} s${r.best && R.place === 1 ? ' · record : ' + r.best + ' s' : ''}</p>
      <p class="center">Niveau atteint : <b class="lvl-stars">${stars(R.maxStep)}</b></p>
      <p class="center race-prize">${RC.MODES[R.mi].icon} ${U.esc(RC.MODES[R.mi].fr)} · +${R.prize.coins} 🪙 · +${R.prize.xp} XP</p>
      <div class="row center-row"><button class="btn big" id="c-again">🏁 Encore une course ${RC.free() ? '' : '(🎟 ' + r.tickets + ')'}</button><button class="btn big ghost" id="c-done">🏠 Maison</button></div></div>`;
    if (!R.popped) { R.popped = true; UI.coinPop(R.prize); }
    U.$('#c-home').onclick = U.$('#c-done').onclick = () => { R = null; UI.go('home'); };
    U.$('#c-again').onclick = () => { R = null; UI.go('course', { restart: true }); };
  }
})(typeof window !== 'undefined' ? window : globalThis);
