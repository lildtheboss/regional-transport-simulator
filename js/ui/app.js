/* App shell: router, home, map, location, rewards, bookshelf, "Mon personnage", summary. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CUR = ARA.curriculum, FR = ARA.fr, W = ARA.widgets, A = ARA.art, L = ARA.lex;
  const UI = ARA.ui = ARA.ui || {};
  UI.screens = UI.screens || {};
  let current = 'home', params = {};

  UI.viewGen = 0;   // bumped on every screen / step change: a delayed « next question » from an older view is ignored
  // another tab took over (ARA.store.claimTab): this one stops saving and says so, in French, with a way back
  U.on('tab-elsewhere', () => {
    if (document.getElementById('tab-lock')) return;
    const d = document.createElement('div'); d.id = 'tab-lock'; d.className = 'tab-lock'; d.setAttribute('role', 'alertdialog');
    d.innerHTML = '<div class="tab-lock-box"><p><b>Le jeu est ouvert dans une autre fenêtre.</b></p><button class="btn primary big" id="tab-here">Jouer ici</button></div>';
    document.body.appendChild(d);
    d.querySelector('#tab-here').onclick = () => location.reload();
  });
  UI.go = function (screen, p) {
    UI.viewGen++;
    current = screen; params = p || {};
    try { sessionStorage.setItem('ara-screen', JSON.stringify({ screen, params })); } catch (e) { /* ignore */ }
    const app = U.$('#app');
    U.$('#focus').classList.add('hidden');
    if (UI.closeWordCard) UI.closeWordCard();
    const vy = U.$('#voy'); if (vy) vy.classList.add('hidden');
    if (screen !== 'lesson') UI.closeDrawer();
    window.scrollTo(0, 0);
    const free = ['welcome', 'tutor', 'profile', 'atelier', 'atelierTopic', 'atelierTables', 'myProgress', 'classProgress'];
    if (!ST.active() && free.indexOf(screen) < 0 && screen.indexOf('p_') !== 0) { screen = 'welcome'; }
    (UI.screens[screen] || UI.screens.home)(app, params);
  };
  UI.modal = function (html, onBind) {
    const m = U.$('#modal');
    m.innerHTML = `<div class="modal-card">${html}</div>`;
    m.classList.remove('hidden');
    const close = () => m.classList.add('hidden');
    if (onBind) onBind(m, close);
    return close;
  };
  UI.confirm = function (title, body, okLabel, onOk, needText) {
    UI.modal(`<h3>${U.esc(title)}</h3><p>${U.esc(body)}</p>${needText ? `<p>Type <b>${U.esc(needText)}</b> to confirm:</p><input id="cf-in" autocomplete="off">` : ''}<div class="row"><button class="btn ghost" id="cf-no">Cancel</button><button class="btn danger" id="cf-yes">${U.esc(okLabel)}</button></div>`, (m, close) => {
      U.$('#cf-no', m).onclick = close;
      U.$('#cf-yes', m).onclick = () => { if (needText && U.$('#cf-in', m).value.trim() !== needText) { U.$('#cf-in', m).classList.add('bad'); return; } close(); onOk(); };
    });
  };

  // the game's name as a hand-lettered wordmark: one colour per letter, inked like the pictures
  const logo = () => { const cols = ['#8b3dd9', '#ff7eb9', '#ff9f1c', '#37b24d', '#4c8df6', '#e5383b']; let k = 0;
    const letters = 'Mon petit quartier'.split('').map(ch => ch === ' ' ? ' ' : `<tspan fill="${cols[k++ % cols.length]}">${ch}</tspan>`).join('');
    const at = 'font-size="44" font-weight="700" textLength="450" lengthAdjust="spacingAndGlyphs" stroke-width="9" stroke-linejoin="round"';
    return `<svg class="logo" viewBox="0 0 470 70" role="img" aria-label="Mon petit quartier"><text x="10" y="53" ${at} fill="#cfc6d8" stroke="#cfc6d8" aria-hidden="true">Mon petit quartier</text><text x="10" y="48" ${at} stroke="#2d2a32" paint-order="stroke">${letters}</text></svg>`; };
  const avatarSvg = (s, vb) => A.person(Object.assign({}, s.profile.avatar, { expr: 'joie' }), { vb: vb || '30 0 140 130' });
  UI.avatarSvg = avatarSvg;
  const roleName = (s) => { const r = ARA.avatarOptions.roles.find(x => x.id === s.profile.role); return r ? r[s.profile.form === 'm' ? 'm' : 'f'] : ''; };
  UI.roleName = roleName;

  // ---------- HOME (simple: one big Jouer button and five picture tiles) ----------
  UI.screens.home = function (app) {
    const s = ST.active();
    if (!s) { UI.go('welcome'); return; }
    const PR = ARA.progress; PR.ensure(s);
    const nextId = CUR.nextLesson(s);
    const nl = CUR.byId[nextId];
    const cur = s.progress.current;
    const resuming = cur && cur.lessonId === nextId && !cur.finished && cur.idx > 0;
    const due = ARA.review.pickKeys(s, null, 6).filter(k => s.items[k] && (s.items[k].due || 0) <= Date.now()).length;
    const pending = PR.pending(s);
    const need = PR.xpNeed(s.level);
    const avail = ST.available(s);
    const tickets = ARA.race.free() ? '' : '🎟 ' + ARA.race.ensure(s).tickets;
    const vp = UI.voyPath(s);   // « Les sons »: the next sound and how many are done
    app.innerHTML = `<div class="home">
      <header class="home-top"><h1>${logo()}</h1><button class="tutor-btn" id="h-tutor">Tutor ⚙</button></header>
      <div class="students">${ST.list().map(st => `<button class="student ${st.id === s.id ? 'on' : ''}" data-id="${st.id}">${avatarSvg(st)}<b>${U.esc(st.profile.name)}</b><span class="muted">Niv. ${st.level || 1}</span></button>`).join('')}<button class="student add" id="h-add"><span class="plus-big">＋</span><b>Nouveau</b><span class="muted">Écris un prénom</span></button></div>
      <div class="home-main">
        <button class="hero hero-home" id="h-hero" aria-label="Mon personnage">${A.home(UI.homeTheme(s), { owned: UI.ownedShown(s), avatar: s.profile.avatar, name: s.profile.name })}<span class="hero-name">${U.esc(s.profile.name)}</span></button>
        <div class="home-actions">
          <div class="home-status"><span class="tc-lvl">Niv. ${s.level}</span><div class="xpbar big"><i style="width:${Math.round(100 * s.xp / need)}%"></i></div><span class="tc-coins">🪙 ${s.coins}</span><span class="tc-stars">⭐ ${avail}</span>${pending ? `<button class="btn small pulse" id="h-collect">Encaisser 🪙 ${pending}</button>` : ''}</div>
          <button class="btn huge" id="h-continue"><span>▶ ${resuming ? 'Continuer' : 'Jouer'}</span><small>${U.esc(nl.title)}${resuming ? ' — étape ' + (cur.idx + 1) : ''}</small></button>
          <div class="home-tiles">
            ${(CUR.adventures || []).filter(l => CUR.inSeason && CUR.inSeason(l)).map(l => `<button class="tile-big season" data-adv="${l.id}"><i>${l.season.icon}</i><b>${U.esc(l.title)}</b>${s.progress.lessons[l.id] && s.progress.lessons[l.id].completedAt ? '<small>✓</small>' : ''}</button>`).join('')}
            <button class="tile-big sons ${vp.next && !vp.today ? 'glow' : ''}" id="h-voy"><i>🔤</i><b>Les sons</b><small>${vp.next ? '« ' + U.esc(ARA.voyelles.byId[vp.next].sp) + ' » · ' : '✓ '}${vp.done}/${vp.path.length}</small></button>
            <button class="tile-big" id="h-map"><i>🗺</i><b>Mon quartier</b></button>
            <button class="tile-big" id="h-me"><i>🪞</i><b>Mon personnage</b>${avail ? `<small>⭐ ${avail}</small>` : ''}</button>
            <button class="tile-big race-btn" id="h-race"><i>${ARA.race.label(s).icon}</i><b>${ARA.race.label(s).name}</b><small>${tickets}</small></button>
            <button class="tile-big" id="h-books"><i>📚</i><b>Mes livres</b></button>
            <button class="tile-big rev" id="h-rev"><i>🔁</i><b>Révision</b>${due ? `<small>${due}</small>` : ''}</button>
          </div>
        </div>
      </div><p class="app-version">Mon petit quartier · version ${U.esc(ARA.VERSION)}</p></div>`;
    U.$$('.student[data-id]').forEach(b => b.onclick = () => { ST.setActive(b.dataset.id); UI.go('home'); });
    U.$('#h-add').onclick = () => UI.go('welcome', { adding: true });
    U.$('#h-tutor').onclick = () => UI.go('tutor');
    U.$('#h-continue').onclick = () => {
      const s2 = ST.active();
      const fresh = !s2.placement.done && !Object.keys(s2.progress.lessons).length;
      if (fresh) UI.go('placement', { then: 'start' });
      else if (UI.recapDue && UI.recapDue(s2)) UI.go('recap');   // a new session: « Où en étions-nous ? » first
      else UI.startLesson(CUR.nextLesson(s2));
    };
    const hc = U.$('#h-collect'); if (hc) hc.onclick = () => { const c = PR.collect(s); UI.coinPop({ coins: c, xp: 0 }, 'Recettes du quartier'); UI.go('home'); };
    U.$('#h-map').onclick = () => UI.go('map');
    U.$$('[data-adv]').forEach(b => b.onclick = () => UI.startLesson(b.dataset.adv));   // a seasonal mini-adventure
    U.$('#h-race').onclick = () => UI.go('course', { restart: true });
    U.$('#h-rev').onclick = () => UI.startReview();
    U.$('#h-voy').onclick = () => UI.openVoyelles();
    U.$('#h-books').onclick = () => UI.go('books');
    U.$('#h-me').onclick = () => UI.go('avatar');
    U.$('#h-hero').onclick = () => UI.go('avatar');
  };

  // ---------- WELCOME: type a name to create a profile ----------
  UI.screens.welcome = function (app, p) {
    const O = ARA.avatarOptions;
    const d = { name: '', grade: 'K', form: 'f', avatar: { skin: O.skin[2], hair: 'curly', hairColor: '#1b1b1b', outfit: ['tshirt:jaune', 'pantalon:bleu', 'chaussures:rouge'] } };
    const draw = () => {
      app.innerHTML = `<div class="welcome"><h1>Bienvenue dans Mon petit quartier !</h1>
        <div class="welcome-card"><div class="wc-pic">${A.person(Object.assign({}, d.avatar, { expr: 'joie' }))}</div>
        <div class="wc-form"><label>Qui joue ? Écris ton prénom</label><input id="w-name" maxlength="24" autocomplete="off" placeholder="Prénom" value="${U.esc(d.name)}">
          <label>Classe</label><div class="seg" data-set="grade">${['K', 'G1', 'G2', 'G3'].map(g => `<button class="${d.grade === g ? 'on' : ''}" data-v="${g}">${{ K: 'Maternelle', G1: '1re', G2: '2e', G3: '3e' }[g]}</button>`).join('')}</div>
          <label>Je dis…</label><div class="seg" data-set="form"><button class="${d.form === 'f' ? 'on' : ''}" data-v="f">elle</button><button class="${d.form === 'm' ? 'on' : ''}" data-v="m">il</button></div>
          <label>Peau</label><div class="chips">${O.skin.map(c => `<button class="chip sw ${d.avatar.skin === c ? 'on' : ''}" data-skin="${c}"><span class="swatch big" style="background:${c}"></span></button>`).join('')}</div>
          <label>Cheveux</label><div class="chips">${O.hair.map(h => `<button class="chip ${d.avatar.hair === h ? 'on' : ''}" data-hair="${h}">${A.person(Object.assign({}, d.avatar, { hair: h, outfit: [] }), { vb: '40 0 120 110' })}</button>`).join('')}</div>
          <label>Couleur des cheveux</label><div class="chips">${O.hairColor.map(c => `<button class="chip sw ${d.avatar.hairColor === c ? 'on' : ''}" data-hc="${c}"><span class="swatch big" style="background:${c}"></span></button>`).join('')}</div>
          <div class="row"><button class="btn big" id="w-go">C’est parti ! ▶</button>${ST.list().length ? '<button class="btn big ghost" id="w-cancel">Annuler</button>' : ''}</div>
          <p class="muted small">Each child gets a private profile on this device: their own levels, coins, shops, progress report and bookshelf.</p></div></div></div>`;
      const inp = U.$('#w-name'); inp.oninput = (e) => { d.name = e.target.value; };
      U.$$('.seg[data-set] button').forEach(b => b.onclick = () => { d[b.parentElement.dataset.set] = b.dataset.v; draw(); U.$('#w-name').focus(); });
      U.$$('[data-skin]').forEach(b => b.onclick = () => { d.avatar.skin = b.dataset.skin; draw(); });
      U.$$('[data-hair]').forEach(b => b.onclick = () => { d.avatar.hair = b.dataset.hair; draw(); });
      U.$$('[data-hc]').forEach(b => b.onclick = () => { d.avatar.hairColor = b.dataset.hc; draw(); });
      const c = U.$('#w-cancel'); if (c) c.onclick = () => UI.go('home');
      U.$('#w-go').onclick = () => {
        const name = (U.$('#w-name').value || '').trim();
        if (!name) { U.$('#w-name').classList.add('bad'); U.$('#w-name').focus(); return; }
        if (ST.list().some(x => x.profile.name.toLowerCase() === name.toLowerCase())) { W.toast(false, 'Ce prénom existe déjà.'); return; }
        const st = ST.add({ name, grade: d.grade, form: d.form, role: 'exploratrice', avatar: d.avatar });
        ST.setActive(st.id);
        UI.go('placement', { then: 'start' });
      };
    };
    draw();
  };

  // ---------- MAP ----------
  UI.screens.map = function (app) {
    const s = ST.active();
    const open = CUR.unlockedUnits(s);
    // a place is locked only when none of its units is open (the story cabin hosts units 6 and 7)
    const locked = U.uniq(CUR.units.map(u => u.loc)).filter(loc => !CUR.units.some(u => u.loc === loc && open.indexOf(u.n) >= 0));
    // how many missions are finished at each place: a place lights up when all of them are
    const lit = {}; U.uniq(CUR.units.map(u => u.loc)).forEach(loc => { const ids = [].concat(...CUR.units.filter(u => u.loc === loc).map(u => u.lessons)); lit[loc] = { done: ids.filter(id => s.progress.lessons[id] && s.progress.lessons[id].completedAt).length, of: ids.length }; });
    const svg = A.map({ locked: locked, lit: lit }); // rewards live in the child's own place (Mon personnage › Mon coin)
    app.innerHTML = `<div class="mapscreen"><header class="topbar"><button class="icon-btn" id="m-home">🏠</button><div class="title"><b>Le quartier</b></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <div class="map-wrap">${svg}${Object.keys(A.mapLocations).map(k => { const Lc = A.mapLocations[k]; const u = CUR.units.find(x => x.loc === k); const lab = u ? u.place : L.places[k].label; const lv = ARA.progress.locLevels(s, k); return `<button class="map-label ${locked.indexOf(k) >= 0 ? 'locked' : ''} ${Lc.x < 300 ? 'al-l' : Lc.x > 700 ? 'al-r' : ''}" style="left:${Lc.x / 10}%;top:${(Lc.y + 70) / 6.4}%" data-loc="${k}">${U.esc(lab)}${lv ? ` <span class="badge-lv">Niv. ${lv}</span>` : ''}${lit[k] && lit[k].done ? ` <span class="badge-done ${lit[k].done === lit[k].of ? 'all' : ''}">★ ${lit[k].done} / ${lit[k].of}</span>` : ''}</button>`; }).join('')}</div>
      <div class="map-list">${Object.keys(A.mapLocations).map(k => { const u = CUR.units.find(x => x.loc === k); const lab = u ? u.place : L.places[k].label; const lt = lit[k]; return `<button class="map-tile ${locked.indexOf(k) >= 0 ? 'locked' : ''} ${lt && lt.of && lt.done >= lt.of ? 'lit' : ''}" data-loc="${k}"><b>${U.esc(lab)}</b>${locked.indexOf(k) >= 0 ? '<span class="mt-lock">🔒</span>' : lt && lt.done ? `<span class="badge-done ${lt.done >= lt.of ? 'all' : ''}">★ ${lt.done} / ${lt.of}</span>` : ''}</button>`; }).join('')}</div>
      ${ST.db().tutor.teachAll ? '<p class="muted center">Teaching mode: every location is open.</p>' : ''}</div>`;
    U.$('#m-home').onclick = () => UI.go('home');
    const goLoc = (k) => {
      if (k === 'cabane' && !CUR.units.find(u => u.loc === 'cabane')) { UI.go('books'); return; }
      if (locked.indexOf(k) >= 0) { W.toast(false, 'Bientôt ! Termine des missions pour ouvrir.'); return; }
      UI.go('location', { loc: k });
    };
    U.$$('.map-label, .map-tile').forEach(b => b.onclick = () => goLoc(b.dataset.loc));
    U.$$('.maploc').forEach(g => g.addEventListener('click', () => goLoc(g.dataset.loc)));
  };

  // ---------- LOCATION (missions of one unit) ----------
  UI.screens.location = function (app, p) {
    const s = ST.active();
    const PR = ARA.progress; PR.ensure(s);
    const openUnits = CUR.unlockedUnits(s);
    const units = CUR.units.filter(u => u.loc === p.loc && openUnits.indexOf(u.n) >= 0);
    const stations = (ARA.tycoon.stations[p.loc] || []);
    const lvls = s.stations[p.loc] || {};
    const maxLv = PR.maxStation(s, p.loc);
    // shop scene: every upgrade adds pictures and customers
    const deco = [];
    stations.forEach((stn, si) => { const n = Math.min(lvls[stn.id] || 0, 10); for (let i = 0; i < n; i++) { const sp = stn.deco[i % stn.deco.length]; deco.push({ spec: sp, x: 40 + ((si * 260 + i * 70) % 920), y: 120 + si * 70 + (i % 2) * 20, w: 64 }); } });
    const total = PR.locLevels(s, p.loc);
    const crowd = ['ines', 'sami', 'lila', 'karim', 'paul', 'leo'].slice(0, Math.min(6, Math.floor(total / 4)));
    const people = (units[0] && units[0].host ? [{ who: units[0].host, x: 500, h: 300 }] : []).concat(crowd.filter(w => !units[0] || w !== units[0].host).map((w, i) => ({ who: w, x: 110 + i * 170, y: 540, h: 200 })));
    const extra = p.loc === 'cabane' ? `<button class="btn big" id="l-books">📚 Ma bibliothèque</button>` : '';
    app.innerHTML = `<div class="locscreen"><header class="topbar"><button class="icon-btn" id="l-back">←</button><div class="title"><b>${U.esc(units[0] ? units[0].place : L.places[p.loc].label)}</b><span class="loc">Niveau du lieu : ${total} · gains ×${PR.multiplier(s, p.loc).toFixed(2)}</span></div><div class="hud">${UI.hudHtml(s)}</div></header>
      <div class="loc-bg">${W.storyScene({ bg: L.places[p.loc] ? L.places[p.loc].bg : p.loc, people: people, items: deco }, s)}</div>
      <h2 class="unit-h">Améliore ce lieu !</h2>
      <div class="stations">${stations.map(stn => { const lv = lvls[stn.id] || 0; const cost = PR.cost(lv); const capped = lv >= maxLv; return `<div class="station"><div class="st-icon">${stn.icon}</div><b>${U.esc(stn.fr)}</b><div class="pips">${Array.from({ length: 10 }, (_, i) => `<i class="${i < lv ? 'on' : i < maxLv ? '' : 'lock'}"></i>`).join('')}</div>
        ${lv >= 10 ? '<span class="muted">Niveau max ★</span>' : capped ? `<span class="muted small">🔒 Termine une mission ici pour monter plus haut</span>` : `<button class="btn small" data-up="${stn.id}" ${s.coins >= cost ? '' : 'disabled'}>Améliorer 🪙 ${cost}</button>`}</div>`; }).join('')}</div>
      ${extra}
      ${units.map(u => `<h2 class="unit-h">${U.esc(u.title)}</h2><div class="missions">${u.lessons.map(id => { const l = CUR.byId[id]; const lp = s.progress.lessons[id]; const curr = (s.progress.current && s.progress.current.lessonId === id && !s.progress.current.finished) || !!(lp && lp.saved); return `<button class="mission ${lp && lp.completedAt ? 'done' : ''} ${curr ? 'cur' : ''}" data-id="${id}"><span class="m-n">${u.n}.${l.n}</span><b>${U.esc(l.title)}</b><span>${U.esc(FR.typo(l.mission.fr))}</span>${lp && lp.completedAt ? '<span class="badge">✓</span>' : curr ? '<span class="badge">▶</span>' : ''}</button>`; }).join('')}</div>`).join('')}</div>`;
    U.$('#l-back').onclick = () => UI.go('map');
    const lb = U.$('#l-books'); if (lb) lb.onclick = () => UI.go('books');
    U.$$('.mission').forEach(b => b.onclick = () => UI.startLesson(b.dataset.id));
    U.$$('[data-up]').forEach(b => b.onclick = () => { if (PR.upgrade(s, p.loc, b.dataset.up)) { W.toast(true, 'Amélioration !'); UI.go('location', p); } });
  };

  // ---------- REWARDS: shared helpers (bought with ⭐; everything shows up in Mon personnage) ----------
  UI.homeTheme = (s) => (s.home && s.home.theme) || 'chateau';
  UI.ownedShown = (s) => s.rewards.unlocked.filter(id => (s.rewards.hidden || []).indexOf(id) < 0);
  UI.rewardStatus = function (s, r) {
    const doneUnits = CUR.units.filter(u => u.lessons.some(id => s.progress.lessons[id] && s.progress.lessons[id].completedAt)).map(u => u.n);
    const have = s.rewards.unlocked.indexOf(r.id) >= 0;
    const open = !r.unit || doneUnits.indexOf(r.unit) >= 0 || ST.db().tutor.teachAll;
    const skillOk = !r.skill || (s.stars.bySkill[r.skill] || 0) >= (r.skillMin || 1);
    return { have, open, skillOk, can: !have && open && skillOk && ST.available(s) >= r.cost };
  };
  UI.buyReward = function (s, id) {
    const r = ARA.rewards.byId[id]; if (!r || !UI.rewardStatus(s, r).can) return false;
    s.stars.spent = (s.stars.spent || 0) + r.cost; s.rewards.unlocked.push(r.id);
    if (r.kind === 'outfit') { // ready to wear: put it on straight away
      const w = A.parse(r.spec), slot = L.nouns[w.t].slot;
      const o = (s.profile.avatar.outfit || []).map(A.parse).filter(x => { const s2 = L.nouns[x.t].slot; return s2 !== slot && !(slot === 'full' && (s2 === 'top' || s2 === 'bottom')) && !(s2 === 'full' && (slot === 'top' || slot === 'bottom')); });
      o.push(w); s.profile.avatar.outfit = o.map(A.key);
    }
    ST.save(); return true;
  };
  const rewardPic = (r) => r.kind === 'improvement' ? `<div class="rew-icon">${r.icon}</div>` : W.pic(r.spec);
  const lockText = (r, st) => !st.open ? `🔒 Mission ${r.unit}` : !st.skillOk ? `🔒 ${U.esc(CUR.skillNames[r.skill])}` : '';
  // tap a ? spot (or a locked card): what it is, and unlock it if there are enough stars
  UI.unlockModal = function (s, id, after) {
    const r = ARA.rewards.byId[id]; if (!r) return;
    const st = UI.rewardStatus(s, r);
    UI.modal(`<div class="unlock-card">${rewardPic(r)}<h3>${U.esc(FR.typo(r.fr.charAt(0).toUpperCase() + r.fr.slice(1)))}</h3>
      ${st.have ? '<p>C’est à toi !</p>' : lockText(r, st) ? `<p class="muted">${lockText(r, st)}</p>` : `<p>⭐ ${r.cost} · tu as ⭐ ${ST.available(s)}</p>`}
      <div class="row center-row">${!st.have && st.can ? `<button class="btn big" id="u-buy">Débloquer ⭐ ${r.cost}</button>` : ''}<button class="btn ghost" id="u-no">${st.can ? 'Plus tard' : 'OK'}</button></div></div>`, (m, close) => {
      U.$('#u-no', m).onclick = close;
      const bb = U.$('#u-buy', m); if (bb) bb.onclick = () => { if (UI.buyReward(s, id)) { close(); W.toast(true, 'Bravo ! C’est à toi.'); (after || (() => {}))(); } };
    });
  };
  UI.screens.rewards = function (app) { UI.screens.avatar(app, { tab: 'unlock' }); };

  // ---------- MON PERSONNAGE: my place (my rewards in their set spots), my clothes, unlocking, choosing my place ----------
  UI.screens.avatar = function (app, p) {
    p = p || {};
    const s = ST.active();
    s.home = s.home || {};
    const tab = p.tab || (s.home.theme ? 'dress' : 'theme');
    const R = ARA.rewards, avail = ST.available(s);
    const theme = UI.homeTheme(s);
    const again = (t) => UI.go('avatar', { tab: t || tab });
    let panel = '';
    if (tab === 'dress') {
      const base = ['tshirt:jaune', 'tshirt:rouge', 'pull:bleu', 'robe:violet', 'robe:rose', 'jupe:vert', 'pantalon:bleu', 'short:orange', 'chaussettes:blanc', 'chaussures:blanc', 'chaussures:rouge', 'bottes:noir', 'chapeau:jaune', 'bonnet:rouge'].map(A.parse);
      const prizes = R.list.filter(r => r.kind === 'outfit');
      const worn = (s.profile.avatar.outfit || []).map(A.parse);
      const on = (w) => worn.some(x => A.key(x) === A.key(w));
      panel = `<div class="wardrobe">${base.map((w, i) => `<button class="card ward ${on(w) ? 'on' : ''}" data-w="${A.key(w)}">${W.pic(w)}</button>`).join('')}
        ${prizes.map(r => { const st = UI.rewardStatus(s, r), w = A.parse(r.spec); return st.have ? `<button class="card ward prize ${on(w) ? 'on' : ''}" data-w="${A.key(w)}">${W.pic(w)}</button>` : `<button class="card ward locked-ward" data-rid="${r.id}">${W.pic(w)}<span class="cost">${st.open && st.skillOk ? '⭐ ' + r.cost : '🔒'}</span></button>`; }).join('')}</div>
        <p class="center">${U.esc(FR.wears(s.profile.name, worn.length ? worn : [{ t: 'tshirt', c: 'blanc' }]))}</p>`;
    } else if (tab === 'unlock') {
      const rc = ARA.race.ensure(s);
      const card = (r) => {
        const st = UI.rewardStatus(s, r);
        const hidden = (s.rewards.hidden || []).indexOf(r.id) >= 0;
        return `<div class="reward ${st.have ? 'have' : ''} ${!st.open || !st.skillOk ? 'locked' : ''}">${rewardPic(r)}<b>${U.esc(FR.typo(r.fr))}</b>
          ${st.have ? (r.kind === 'outfit' ? '<span class="muted">Dans mon armoire ✓</span>' : `<button class="btn small ${hidden ? 'ghost' : ''}" data-show="${r.id}">${hidden ? 'Rangé' : 'Dans mon coin ✓'}</button>`)
            : lockText(r, st) ? `<span class="muted">${lockText(r, st)}</span>` : `<button class="btn small" ${st.can ? '' : 'disabled'} data-buy="${r.id}">⭐ ${r.cost}</button>`}</div>`;
      };
      panel = `<div class="race-card"><div class="rc-left">${ARA.race.label(s).icon} <b>${ARA.race.label(s).full}</b><span class="muted">🎟 ${rc.tickets}${ARA.race.isQuiz(s) ? '' : ' · 🏆 ' + rc.wins}</span><span class="muted small">Une mission terminée = un ticket.</span></div><button class="btn small" id="r-ticket" ${avail >= 1 ? '' : 'disabled'}>🎟 1 ticket = ⭐ 1</button><button class="btn small alt" id="r-race">${ARA.race.label(s).go}</button></div>
        ${['outfit', 'animal', 'improvement', 'sticker'].map(k => `<h3>${{ outfit: '👕 Vêtements', animal: '🐾 Animaux', improvement: '🌈 Décorations', sticker: '🖼 Tableaux' }[k]}</h3><div class="rewards">${R.list.filter(r => r.kind === k).map(card).join('')}</div>`).join('')}`;
    } else {
      panel = `<h2 class="center">${s.home.theme ? 'Change ton coin' : 'Choisis ton coin !'}</h2><div class="theme-pick">${A.homeOrder.map(t => `<button class="theme-card ${s.home.theme === t ? 'on' : ''}" data-theme="${t}">${A.home(t, { owned: UI.ownedShown(s) })}<b>${A.homes[t].icon} ${U.esc(A.homes[t].fr)}</b></button>`).join('')}</div>`;
    }
    app.innerHTML = `<div class="avscreen"><header class="topbar"><button class="icon-btn" id="a-back">🏠</button><div class="title"><b>Mon personnage</b><span class="loc">${A.homes[theme].icon} ${U.esc(A.homes[theme].fr)}</span></div><div class="stars">⭐ ${avail}</div></header>
      <div class="my-place">${A.home(theme, { owned: UI.ownedShown(s), avatar: s.profile.avatar, name: s.profile.name, interactive: true })}</div>
      <div class="av-tabs"><button class="${tab === 'dress' ? 'on' : ''}" data-tab="dress">👕 Habiller</button><button class="${tab === 'unlock' ? 'on' : ''}" data-tab="unlock">⭐ Débloquer</button><button class="${tab === 'theme' ? 'on' : ''}" data-tab="theme">🏠 Mon coin</button></div>
      <div class="av-panel">${panel}</div></div>`;
    U.$('#a-back').onclick = () => UI.go('home');
    U.$$('.av-tabs [data-tab]').forEach(b => b.onclick = () => again(b.dataset.tab));
    // the place: ? spots show what will come; a reward in place says its name
    U.$$('.my-place .home-spot').forEach(g => g.addEventListener('click', () => UI.unlockModal(s, g.dataset.rid, () => again())));
    U.$$('.my-place .home-item').forEach(g => g.addEventListener('click', () => { const r = R.byId[g.dataset.rid]; if (r) W.toast(true, FR.typo(r.fr.charAt(0).toUpperCase() + r.fr.slice(1))); }));
    U.$$('.ward[data-w]').forEach(b => b.onclick = () => {
      const w = A.parse(b.dataset.w); const k = A.key(w);
      let o = (s.profile.avatar.outfit || []).map(A.parse);
      if (o.some(x => A.key(x) === k)) o = o.filter(x => A.key(x) !== k);
      else { const slot = L.nouns[w.t].slot; o = o.filter(x => { const s2 = L.nouns[x.t].slot; return s2 !== slot && !(slot === 'full' && (s2 === 'top' || s2 === 'bottom')) && !(s2 === 'full' && (slot === 'top' || slot === 'bottom')); }); o.push(w); }
      s.profile.avatar.outfit = o.map(A.key); ST.save(); again('dress');
    });
    U.$$('.ward[data-rid]').forEach(b => b.onclick = () => UI.unlockModal(s, b.dataset.rid, () => again('dress')));
    U.$$('[data-buy]').forEach(b => b.onclick = () => { if (UI.buyReward(s, b.dataset.buy)) { W.toast(true, 'Bravo ! C’est à toi.'); again('unlock'); } });
    U.$$('[data-show]').forEach(b => b.onclick = () => { const h = s.rewards.hidden = s.rewards.hidden || []; const i = h.indexOf(b.dataset.show); if (i >= 0) h.splice(i, 1); else h.push(b.dataset.show); ST.save(); again('unlock'); });
    U.$$('[data-theme]').forEach(b => b.onclick = () => { s.home.theme = b.dataset.theme; ST.save(); W.toast(true, A.homes[b.dataset.theme].fr + ' !'); again('dress'); });
    const tk = U.$('#r-ticket'); if (tk) tk.onclick = () => { if (ARA.race.buyTicket(s)) { W.toast(true, 'Un ticket de plus !'); again('unlock'); } };
    const rr = U.$('#r-race'); if (rr) rr.onclick = () => UI.go('course', { restart: true });
  };

  // ---------- BOOKSHELF ----------
  const pagePic = (pg, s) => pg.scene && pg.scene.kind === 'place' ? A.scene(pg.scene).svg : pg.scene ? W.storyScene(pg.scene, s) : pg.item ? `<div class="big-pic">${W.pic(pg.item)}</div>` : pg.person ? `<div class="big-pic person-pic">${A.person(pg.person)}</div>` : pg.basket ? ARA.acts.pack.basketSvg(pg.basket) : '';
  UI.screens.books = function (app) {
    const s = ST.active();
    app.innerHTML = `<div class="books"><header class="topbar"><button class="icon-btn" id="b-back">🏠</button><div class="title"><b>Ma bibliothèque</b></div></header>
      <div class="shelf-wrap">${s.books.length ? s.books.slice().reverse().sort((a, b) => (b.carnet ? 1 : 0) - (a.carnet ? 1 : 0)).map(b => `<button class="book ${b.carnet ? 'carnet' : ''}" data-id="${b.id}">${b.carnet ? `<span class="carnet-tag">📋 ${b.pages.length}</span>` : ''}<div class="book-cover">${pagePic(b.pages[0] || {}, s)}</div><b>${U.esc(b.title)}</b><span class="muted">${U.esc(U.fmtDate(b.created))}</span></button>`).join('') : '<p class="center">Ta bibliothèque est vide. Crée un indice, une liste ou un livre pendant une mission !</p>'}</div></div>`;
    U.$('#b-back').onclick = () => UI.go('home');
    U.$$('.book').forEach(b => b.onclick = () => UI.go('book', { id: b.dataset.id, page: 0 }));
  };
  UI.screens.book = function (app, p) {
    const s = ST.active();
    const b = s.books.find(x => x.id === p.id); if (!b) { UI.go('books'); return; }
    const i = U.clamp(p.page || 0, 0, b.pages.length - 1);
    const pg = b.pages[i];
    app.innerHTML = `<div class="bookview"><header class="topbar"><button class="icon-btn" id="bv-back">←</button><div class="title"><b>${U.esc(b.title)}</b><span class="loc">Page ${i + 1} / ${b.pages.length}</span></div><button class="icon-btn" id="bv-del" title="Delete (tutor)">🗑</button></header>
      <div class="page">${pagePic(pg, s)}<div class="page-text">${W.readText(pg.text, 'big')}</div></div>
      <div class="navbar"><button class="btn" id="bv-prev" ${i === 0 ? 'disabled' : ''}>←</button><button class="btn" id="bv-next" ${i >= b.pages.length - 1 ? 'disabled' : ''}>→</button></div></div>`;
    W.bindReadText(app);
    U.$('#bv-back').onclick = () => UI.go('books');
    U.$('#bv-prev').onclick = () => UI.go('book', { id: b.id, page: i - 1 });
    U.$('#bv-next').onclick = () => UI.go('book', { id: b.id, page: i + 1 });
    U.$('#bv-del').onclick = () => UI.confirm('Delete this creation?', 'This removes “' + b.title + '” from the bookshelf on this device.', 'Delete', () => { s.books = s.books.filter(x => x.id !== b.id); ST.save(); UI.go('books'); });
  };

  // ---------- SESSION SUMMARY (tutor) ----------
  UI.screens.summary = function (app, p) {
    const s = ST.active();
    const sm = CUR.summary(s, p && p.id);
    const list = (arr) => arr.length ? '<ul>' + arr.map(x => `<li>${U.esc(x)}</li>`).join('') + '</ul>' : '<p class="muted">—</p>';
    app.innerHTML = `<div class="tutorscreen"><header class="topbar"><button class="icon-btn" id="s-back">←</button><div class="title"><b>Session summary · ${U.esc(s.profile.name)}</b></div></header>
      ${sm ? `<div class="summary">
        <p class="muted">${U.esc(U.fmtDate(sm.sess.start))} · settings: reading ${ST.effective(s).read}, speaking ${ST.effective(s).speak}, vocabulary ${ST.effective(s).vocab}, numbers to ${ST.effective(s).numMax}</p>
        <h3>What we practised</h3>${list(sm.practiced)}
        <h3>Completed independently</h3>${list(sm.indep)}
        <h3>Needed support</h3>${list(sm.support)}
        ${sm.continued.length ? `<h3>Continued without a speaking mark</h3>${list(sm.continued)}` : ''}
        <h3>Where we stopped</h3><p>${U.esc(sm.stopped)}</p>
        <h3>Suggested start next time</h3><p>${U.esc(sm.suggestion)}</p>
        <p class="muted">On-screen answers and your spoken-French observations are tracked separately.</p>
        <div class="row"><button class="btn" id="s-end">Close session</button><button class="btn ghost" id="s-copy">Copy as text</button></div></div>` : '<p>No session yet.</p>'}
      <h3>Earlier sessions</h3><ul>${s.sessions.slice().reverse().slice(0, 12).map(x => `<li><button class="linkish" data-sid="${x.id}">${U.esc(U.fmtDate(x.start))} · ${x.lessons.map(id => CUR.byId[id] ? CUR.byId[id].title : id).join(', ')}</button></li>`).join('')}</ul></div>`;
    U.$('#s-back').onclick = () => history.length && UI.go(s.progress.current && !s.progress.current.finished ? 'lesson' : 'home');
    const e = U.$('#s-end'); if (e) e.onclick = () => { sm.sess.ended = new Date().toISOString(); ST.save(); UI.go('home'); };
    const cp = U.$('#s-copy'); if (cp) cp.onclick = () => { const t = U.$('.summary').innerText; try { navigator.clipboard.writeText(t); W.toast(true, 'Copied'); } catch (x) { W.toast(false, 'Copy not available'); } };
    U.$$('[data-sid]').forEach(b => b.onclick = () => UI.go('summary', { id: b.dataset.sid }));
  };

  // Android Back button (android/ app): close what is open, otherwise press the screen's own ← button.
  // Returns false on the home screen so Android can leave the app.
  UI.androidBack = function () {
    for (const id of ['#modal', '#focus']) { const el = U.$(id); if (el && !el.classList.contains('hidden')) { el.classList.add('hidden'); return true; } }
    const dr = U.$('#drawer'); if (dr && dr.classList.contains('open')) { UI.closeDrawer(); return true; }
    const pop = document.getElementById('glosspop'); if (pop && pop.classList.contains('show')) { pop.classList.remove('show'); return true; }
    const back = U.$('#app .topbar .icon-btn');
    if (back) { back.click(); return true; }
    if (current !== 'home' && ST.active()) { UI.go('home'); return true; }
    return false;
  };

  // ---------- after an update: “Nouvelle version !” (once) ----------
  UI.newSince = (from) => ARA.CHANGELOG.filter(c => from === 'older' ? c.v === ARA.VERSION : ARA.versionLess(from, c.v) && !ARA.versionLess(ARA.VERSION, c.v));
  UI.showWhatsNew = function (from) {
    const items = UI.newSince(from);
    UI.modal(`<div class="whatsnew"><div class="big">🎉</div><h2>Nouvelle version !</h2>
      <p>Le jeu a été mis à jour. <b>Toute la progression est gardée.</b></p>
      <ul>${items.map(c => c.fr.map(x => `<li>${U.esc(FR.typo(x))}</li>`).join('')).join('')}</ul>
      <p class="muted small">Version ${U.esc(ARA.VERSION)}${from !== 'older' ? ' (avant : ' + U.esc(from) + ')' : ''} · détails pour le tuteur : Tutor ⚙ › Updates</p>
      <button class="btn big" id="wn-ok">Super !</button></div>`, (m, close) => { U.$('#wn-ok', m).onclick = close; });
  };

  // ---------- boot ----------
  UI.boot = function () {
    ST.load();
    let start = { screen: 'home', params: {} };
    try { const v = JSON.parse(sessionStorage.getItem('ara-screen') || 'null'); if (v && UI.screens[v.screen]) start = v; } catch (e) { /* ignore */ }
    const s = ST.active();
    if (!s) start = { screen: 'welcome', params: {} };
    else if (start.screen === 'lesson' && !(s.progress.current || s.progress.side)) start = { screen: 'home', params: {} };
    UI.go(start.screen, start.params);
    if (ST.updatedFrom) { const from = ST.updatedFrom; ST.updatedFrom = null; setTimeout(() => UI.showWhatsNew(from), 300); }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { U.$('#focus').classList.add('hidden'); U.$('#modal').classList.add('hidden'); UI.closeDrawer(); } });
  };
})(typeof window !== 'undefined' ? window : globalThis);
