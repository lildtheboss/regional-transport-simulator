/* Tutor area (English): students, levels, curriculum preview, "Where shall we begin?", backup. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CUR = ARA.curriculum, FR = ARA.fr, W = ARA.widgets, A = ARA.art, L = ARA.lex;
  const UI = ARA.ui;
  const PURPOSE = { discover: 'Discover & sort', task: 'Use language to do a task', read: 'Read to solve a problem', create: 'Create or explain', math: 'Math in the neighbourhood' };
  UI.PURPOSE = PURPOSE;

  const seg = (name, vals, cur, labels) => `<div class="seg wide" data-set="${name}">${vals.map((v, i) => `<button class="${String(v) === String(cur) ? 'on' : ''}" data-v="${v}">${U.esc(labels ? labels[i] : v)}</button>`).join('')}</div>`;

  UI.screens.tutor = function (app, p) {
    const tab = (p && p.tab) || 'students';
    const db = ST.db();
    const tabs = [['students', 'Students'], ['progress', 'Progress'], ['levels', 'Levels'], ['curriculum', 'Curriculum'], ['placement', 'Where shall we begin?'], ['sessions', 'Sessions'], ['backup', 'Backup'], ['updates', 'Updates · v' + ARA.VERSION]];
    if (db.tutor.showWorkshop) tabs.push(['atelier', 'Atelier (for me)']);
    app.innerHTML = `<div class="tutorscreen"><header class="topbar"><button class="icon-btn" id="t-home">🏠</button><div class="title"><b>Tutor settings</b><span class="loc">Active student: ${ST.active() ? U.esc(ST.active().profile.name) : '—'}</span></div></header>
      <button class="btn big parcours-entry" id="t-parcours">🎓 Mon parcours (A1–C2)<small>My own French game: word groups, how they stack, tap any word for English, 🔊 audio</small></button>
      <nav class="tabs">${tabs.map(([k, l]) => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</nav><div id="tabbody"></div></div>`;
    U.$('#t-home').onclick = () => UI.go('home');
    U.$('#t-parcours').onclick = () => UI.go('p_home');
    U.$$('[data-tab]').forEach(b => b.onclick = () => {
      if (b.dataset.tab === 'progress') UI.go('classProgress'); else if (b.dataset.tab === 'placement') UI.go('placement'); else if (b.dataset.tab === 'sessions') UI.go('summary'); else if (b.dataset.tab === 'atelier') UI.go('atelier'); else UI.go('tutor', { tab: b.dataset.tab });
    });
    const body = U.$('#tabbody');
    ({ students: tabStudents, levels: tabLevels, curriculum: tabCurriculum, backup: tabBackup, updates: tabUpdates }[tab] || tabStudents)(body, p || {});
  };

  // ---------- students ----------
  function tabStudents(el) {
    const act = ST.active();
    el.innerHTML = `<div class="cards">${ST.list().map(s => `<div class="stcard ${s.id === act.id ? 'on' : ''}">${UI.avatarSvg(s)}<div><b>${U.esc(s.profile.name)}</b><br><span class="muted">${U.esc(s.profile.grade)} · ${U.esc(UI.roleName(s))} · Level ${s.level || 1} · 🪙 ${s.coins || 0} · ⭐ ${s.stars.total} · ${Object.values(s.progress.lessons).filter(x => x.completedAt).length} missions done</span></div>
      <div class="row"><button class="btn small" data-sel="${s.id}">${s.id === act.id ? 'Active ✓' : 'Select'}</button><button class="btn small" data-prog="${s.id}">Progress report</button><button class="btn small" data-edit="${s.id}">Edit</button><button class="btn small ghost" data-reset="${s.id}">Reset progress</button><button class="btn small danger" data-del="${s.id}">Delete</button></div></div>`).join('')}</div>
      <button class="btn big" id="st-add">+ Add a student</button>`;
    U.$$('[data-sel]', el).forEach(b => b.onclick = () => { ST.setActive(b.dataset.sel); UI.go('tutor', { tab: 'students' }); });
    U.$$('[data-edit]', el).forEach(b => b.onclick = () => UI.go('profile', { id: b.dataset.edit }));
    U.$$('[data-prog]', el).forEach(b => b.onclick = () => UI.go('progress', { id: b.dataset.prog }));
    U.$$('[data-reset]', el).forEach(b => b.onclick = () => { const s = ST.db().students[b.dataset.reset]; UI.confirm('Clear ' + s.profile.name + '’s progress?', 'Lesson positions, observations, stars, rewards and bookshelf for this student will be erased on this device. Profile and levels are kept. Consider exporting a backup first.', 'Clear progress', () => { ST.resetProgress(s.id); UI.go('tutor', { tab: 'students' }); }, s.profile.name); });
    U.$$('[data-del]', el).forEach(b => b.onclick = () => { const s = ST.db().students[b.dataset.del]; UI.confirm('Delete ' + s.profile.name + '?', 'The whole profile and all progress will be removed from this device.', 'Delete student', () => { ST.remove(s.id); if (!ST.list().length) ST.load(); UI.go('tutor', { tab: 'students' }); }, s.profile.name); });
    U.$('#st-add').onclick = () => UI.go('welcome', { adding: true });
  }

  UI.screens.profile = function (app, p) {
    const existing = p.id ? ST.db().students[p.id] : null;
    const d = U.clone(existing ? existing.profile : { name: '', grade: 'G1', form: 'f', role: 'exploratrice', avatar: { skin: '#8d5a3b', hair: 'curly', hairColor: '#1b1b1b', outfit: ['tshirt:vert', 'pantalon:bleu', 'chaussures:rouge'] } });
    const O = ARA.avatarOptions;
    const draw = () => {
      app.innerHTML = `<div class="tutorscreen"><header class="topbar"><button class="icon-btn" id="p-back">←</button><div class="title"><b>${existing ? 'Edit student' : 'New student'}</b></div></header>
      <div class="profile-ed"><div class="pe-preview">${A.person(Object.assign({}, d.avatar, { expr: 'joie' }))}</div><div class="pe-fields">
        <label>Displayed name</label><input id="pe-name" value="${U.esc(d.name)}" maxlength="24">
        <label>French forms for this student</label>${seg('form', ['f', 'm'], d.form, ['elle (exploratrice…)', 'il (explorateur…)'])}
        <label>Grade (sets starting levels; adjust any time)</label>${seg('grade', ['K', 'G1', 'G2', 'G3'], d.grade, ['Kindergarten', 'Grade 1', 'Grade 2', 'Grade 3'])}
        ${existing ? '<label class="inline"><input type="checkbox" id="pe-apply"> Also reset levels to this grade’s preset</label>' : ''}
        <label>Role in the neighbourhood</label>${seg('role', O.roles.map(r => r.id), d.role, O.roles.map(r => r[d.form === 'm' ? 'm' : 'f'] + ' (' + r.en + ')'))}
        <label>Skin</label><div class="chips">${O.skin.map(c => `<button class="chip sw ${d.avatar.skin === c ? 'on' : ''}" data-skin="${c}"><span class="swatch big" style="background:${c}"></span></button>`).join('')}</div>
        <label>Hair</label><div class="chips">${O.hair.map(h => `<button class="chip ${d.avatar.hair === h ? 'on' : ''}" data-hair="${h}">${A.person(Object.assign({}, d.avatar, { hair: h, outfit: [] }), { vb: '40 0 120 110' })}</button>`).join('')}</div>
        <label>Hair colour</label><div class="chips">${O.hairColor.map(c => `<button class="chip sw ${d.avatar.hairColor === c ? 'on' : ''}" data-hc="${c}"><span class="swatch big" style="background:${c}"></span></button>`).join('')}</div>
        <div class="row"><button class="btn big" id="pe-save">Save</button></div></div></div></div>`;
      U.$('#p-back').onclick = () => UI.go('tutor', { tab: 'students' });
      U.$('#pe-name').oninput = (e) => { d.name = e.target.value; };
      U.$$('.seg[data-set] button').forEach(b => b.onclick = () => { d[b.parentElement.dataset.set] = b.dataset.v; draw(); });
      U.$$('[data-skin]').forEach(b => b.onclick = () => { d.avatar.skin = b.dataset.skin; draw(); });
      U.$$('[data-hair]').forEach(b => b.onclick = () => { d.avatar.hair = b.dataset.hair; draw(); });
      U.$$('[data-hc]').forEach(b => b.onclick = () => { d.avatar.hairColor = b.dataset.hc; draw(); });
      U.$('#pe-save').onclick = () => {
        d.name = (U.$('#pe-name').value || '').trim() || 'Élève';
        if (existing) {
          const apply = U.$('#pe-apply') && U.$('#pe-apply').checked;
          existing.profile = d;
          if (apply) Object.assign(existing.settings, ST.presets[d.grade]);
          ST.save();
        } else { const s = ST.add(d); ST.setActive(s.id); }
        UI.go('tutor', { tab: 'students' });
      };
    };
    draw();
  };

  // ---------- levels ----------
  function tabLevels(el) {
    const s = ST.active(); const db = ST.db();
    const set = ST.effective(s);
    const today = s.progress.current && s.progress.current.today && s.progress.current.today.date === U.today();
    el.innerHTML = `<div class="levels">
      <p>${today ? '<b>Today-only settings are active</b> for ' + U.esc(s.profile.name) + '. <button class="btn small" id="lv-clear">Return to profile settings</button>' : 'Showing ' + U.esc(s.profile.name) + '’s profile settings.'}</p>
      <label>Grade preset</label><div class="row">${Object.keys(ST.presets).map(k => `<button class="chip" data-preset="${k}">${ST.presets[k].label}</button>`).join('')}</div>
      <label>Reading</label>${seg('read', [0, 1, 2, 3], set.read, ST.readLabels)}
      <label>Speaking</label>${seg('speak', [0, 1, 2, 3], set.speak, ST.speakLabels)}
      <label>Vocabulary familiarity</label>${seg('vocab', [0, 1, 2], set.vocab, ST.vocabLabels)}
      <label>Number range: up to</label>${seg('numMax', ST.numRanges, set.numMax)}
      <label>Lecture en couleurs (the sentence view: the magnifier beside a sentence. The text itself stays plain.)</label><div class="seg wide" data-sounds>${[['sons', 'Couleurs des sons + lettres muettes'], ['muettes', 'Lettres muettes seulement'], ['off', 'Sans couleurs']].map(([v, l]) => `<button class="${(set.sounds || 'sons') === v ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>
      <label class="inline"><input type="checkbox" id="lv-voice" ${set.voice ? 'checked' : ''}> 🔊 Read-aloud in stories (« La lune en papier »): lets the child hear a sentence with the device’s French voice. Off = silent.</label>
      <label>La course (the reward game after missions)</label><div class="seg wide" data-racestyle>${[['course', '🏁 Car race with two neighbours'], ['quiz', '🧠 Just a quiz (no cars, no racing)']].map(([v, l]) => `<button class="${(set.raceStyle || 'course') === v ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>
      <p class="muted small">Quiz: same tickets, questions, ★ levels and prizes; the medal follows first-try answers (🥇 80 %+, 🥈 50 %+, 🥉 otherwise). A quiz doesn’t change the race neighbours’ speed.</p>
      <p class="muted small" id="lv-quizplan"><b>What the next race / quiz asks about</b> (exactly what this child just did in the last mission, asked again as it was there: its story questions, every activity round they answered (picture choices, counting, sorting, lists, sentence blocks, outfits, places; what they missed first), their own silly story, its speaking prompts; then only other things they answered in that mission, never words they only saw; once all of it was asked, the same questions come back. Without a recent mission: their lessons, what was missed first; random questions only with no history yet): ${(() => { const pv = ARA.race.preview(s, 10); return pv.length ? pv.map(x => U.esc(x.label) + (x.missed ? ' <b>(missed)</b>' : '') + (x.recent ? ' · last mission' : '')).join(' — ') : 'nothing yet: finish a mission first.'; })()}${(() => { const e = ARA.race.ensure(s).log.slice(-1)[0]; return e && e.n ? ` Last one: ${e.fromLessons}/${e.n} questions from the lessons.` : ''; })()}</p>
      <label class="inline"><input type="checkbox" id="lv-quizsounds" ${set.quizSounds ? 'checked' : ''}> 🎨 Sound colours in quizzes (the La course / Le grand quiz questions). Off by default: plain black text, so the child reads the question without the colour layer. In lessons the text is plain too; the colours are in the sentence view.</label>
      <div class="row"><label class="inline"><input type="radio" name="scope" value="today"> Just for today</label><label class="inline"><input type="radio" name="scope" value="profile" checked> Save to profile</label></div>
      <hr><label class="inline big"><input type="checkbox" id="lv-teach" ${db.tutor.teachAll ? 'checked' : ''}> Teaching override: open every location and activity</label>
      <label class="inline big"><input type="checkbox" id="lv-recap" ${db.tutor.noRecap ? '' : 'checked'}> « Où en étions-nous ? » at the start of each new session (last time, one question about it, then what comes next)</label>
      <label class="inline big"><input type="checkbox" id="lv-ws" ${db.tutor.showWorkshop ? 'checked' : ''}> Show the Atelier du tuteur (my own grammar practice)</label></div>`;
    const scope = () => (U.$('input[name=scope]:checked', el) || {}).value || 'profile';
    U.$$('.seg[data-set] button', el).forEach(b => b.onclick = () => { ST.applySettings(s, { [b.parentElement.dataset.set]: +b.dataset.v }, scope()); UI.go('tutor', { tab: 'levels' }); });
    U.$$('[data-sounds] button', el).forEach(b => b.onclick = () => { ST.applySettings(s, { sounds: b.dataset.v }, scope()); UI.go('tutor', { tab: 'levels' }); });
    U.$$('[data-racestyle] button', el).forEach(b => b.onclick = () => { ST.applySettings(s, { raceStyle: b.dataset.v }, scope()); UI.go('tutor', { tab: 'levels' }); });
    U.$('#lv-quizsounds', el).onchange = (e) => { ST.applySettings(s, { quizSounds: e.target.checked }, scope()); };
    U.$('#lv-voice', el).onchange = (e) => { ST.applySettings(s, { voice: e.target.checked }, 'profile'); };
    U.$$('[data-preset]', el).forEach(b => b.onclick = () => { const p = ST.presets[b.dataset.preset]; ST.applySettings(s, { read: p.read, speak: p.speak, vocab: p.vocab, numMax: p.numMax }, scope()); UI.go('tutor', { tab: 'levels' }); });
    const c = U.$('#lv-clear', el); if (c) c.onclick = () => { s.progress.current.today = null; ST.save(); UI.go('tutor', { tab: 'levels' }); };
    U.$('#lv-teach', el).onchange = (e) => { db.tutor.teachAll = e.target.checked; ST.save(); };
    U.$('#lv-recap', el).onchange = (e) => { db.tutor.noRecap = !e.target.checked; ST.save(); };
    U.$('#lv-ws', el).onchange = (e) => { db.tutor.showWorkshop = e.target.checked; ST.save(); UI.go('tutor', { tab: 'levels' }); };
  }

  // ---------- curriculum preview ----------
  function bandTexts(step) {
    // collect the reading material of a step for each band (for preview)
    const out = {};
    const grab = (obj, f) => { if (!obj) return; ['k', 'g1', 'g2', 'g3'].forEach(b => { if (obj[b] == null) return; const v = obj[b]; const arr = Array.isArray(v) ? v : [v]; out[b] = (out[b] || []).concat(arr.map(f).flat().filter(Boolean)); }); };
    grab(step.cap, x => typeof x === 'string' ? x : null);
    grab(step.texts, x => x.text);
    grab(step.clues, x => x.text);
    grab(step.routes, x => x.text);
    grab(step.rounds, x => Array.isArray(x) ? x.map(r => r.text) : x.text);
    grab(step.sentences, x => x.tiles ? x.tiles.join(' ') : null);
    grab(step.events, x => Array.isArray(x) ? x.map(e => e.cap).join(' / ') : x.cap);
    return out;
  }
  UI.bandTexts = bandTexts;
  function tabCurriculum(el) {
    const s = ST.active();
    // PGCPS K–3 course codes (elementary course guide). District expectations are the reference; nothing here is
    // attributed to one school's own unit sequence.
    const MAP = [['Kindergarten', '15400', '15300', '98030', 'Listening, shared reading, pictures, letters and sounds; point, act, name, a short phrase.', 'Count objects, numerals, compare groups, join and separate small sets, shapes and positions, compare attributes.'],
      ['Grade 1', '15410', '15310', '30100', 'Short captions, notes, directions, stories and simple information texts; letter–sound knowledge; a short message.', 'Addition and subtraction strategies, tens and ones, measuring with equal units, composing shapes.'],
      ['Grade 2', '15420', '15320', '30200', 'Decode new words, connected text, pronouns, sequence, simple causes, retell or write what happened.', 'Base ten, add/subtract fluency, standard units, data, shapes, time and money.'],
      ['Grade 3', '15430', '15330', '30300', 'Character actions and motives, word choice, text structure, connect clues, explain with details, short written answers.', 'Multiplication and division within 100, equal groups and arrays, area, fractions from equal parts, 2-D shapes, choosing the operation.']];
    el.innerHTML = `<p>Every lesson is ready to teach: press <b>Teach</b> to start or continue, <b>Repeat fresh</b> for new examples and the next text version, or open any single activity. Lessons can be taught in any order.</p>` +
      `<details class="unit"><summary><b>Curriculum map · PGCPS course codes</b> <span class="muted">French Reading · French Oral &amp; Written · Mathematics</span></summary>
        <table class="cmap"><tr><th>Grade</th><th>Reading</th><th>Oral &amp; Written</th><th>Math</th></tr>${MAP.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr><tr><td></td><td colspan="2" class="muted">${U.esc(r[4])}</td><td class="muted">${U.esc(r[5])}</td></tr>`).join('')}</table>
        <p class="muted">Source: PGCPS elementary course guide (math p. 17, French immersion literacy pp. 61–62). These are district expectations, not a school-specific weekly sequence. Math standard codes shown with each problem are the Maryland (MCCRS) codes from 2010; Maryland’s revised math standards (adopted July 2025, in classrooms from 2026–27) keep the same K–3 content under new codes, so match by topic when comparing with a school document.</p></details>` +
      CUR.units.map(u => `<details class="unit" ${u.n === (CUR.byId[CUR.nextLesson(s)] || {}).unit ? 'open' : ''}><summary><b>Unit ${u.n} · ${U.esc(u.title)}</b> <span class="muted">${U.esc(u.place)} · ${U.esc(u.en)}</span></summary>
        <p class="muted">${U.esc(u.goal)}</p>${u.school ? `<p class="school"><b>School links (PGCPS French immersion):</b> ${U.esc(u.school)}</p>` : ''}
        ${u.lessons.map(id => lessonCard(CUR.byId[id], s)).join('')}</details>`).join('') +
      CUR.sideUnits.map(u => `<details class="unit"><summary><b>${U.esc(u.en)}</b> <span class="muted">${U.esc(u.title)} · outside the mission path, any time</span></summary>
        <p class="muted">Short stories for special days (about 20 minutes). In season, the child also sees them as a tile on the home screen: ${u.lessons.map(id => { const l = CUR.byId[id]; return U.esc(l.title) + ' (' + l.season.from + ' → ' + l.season.to + ')'; }).join(' · ')}. They never change the mission path.</p>
        ${u.lessons.map(id => lessonCard(CUR.byId[id], s)).join('')}</details>`).join('');
    U.$$('[data-teach]', el).forEach(b => b.onclick = () => UI.startLesson(b.dataset.teach));
    U.$$('[data-fresh]', el).forEach(b => b.onclick = () => UI.startLesson(b.dataset.fresh, { fresh: true }));
    U.$$('[data-short]', el).forEach(b => b.onclick = () => UI.startLesson(b.dataset.short, { fresh: true, route: 'short' }));
    U.$$('[data-one]', el).forEach(b => { const [lid, sid] = b.dataset.one.split('|'); b.onclick = () => UI.startLesson(lid, { single: sid }); });
  }
  function lessonCard(l, s) {
    const lp = s.progress.lessons[l.id];
    const bt = {};
    l.steps.concat(l.extensions).forEach(st => { const t = bandTexts(st); Object.keys(t).forEach(b => { bt[b] = (bt[b] || []).concat(t[b].map(x => '[' + st.title + '] ' + x)); }); });
    return `<details class="lesson-card"><summary><b>${l.unit}.${l.n} ${U.esc(l.title)}</b> <span class="tag">${PURPOSE[l.purpose]}</span> ${lp && lp.completedAt ? '<span class="tag ok">done · end check ' + U.esc(lp.endCheck || '') + '</span>' : ''}</summary>
      <div class="row"><button class="btn small" data-teach="${l.id}">Teach</button><button class="btn small" data-fresh="${l.id}">Repeat fresh</button><button class="btn small ghost" data-short="${l.id}">Short route (~${CUR.minutes(l, l.short)} min)</button></div>
      <dl class="meta">
        <dt>Mission</dt><dd>${U.esc(l.mission.en)}<br><i>${U.esc(FR.typo(l.mission.fr))}</i></dd>
        <dt>Story</dt><dd>Beginning: ${U.esc(l.story.start)}<br>Problem: ${U.esc(l.story.problem)}<br>Outcome: ${U.esc(l.story.outcome)}</dd>
        <dt>Speaking goal</dt><dd>${U.esc(l.speaking.en)} — <i>${U.esc(l.speaking.frames.map(FR.typo).join(' | '))}</i></dd>
        <dt>Reading goal</dt><dd>${U.esc(l.reading)}</dd>
        <dt>Featured</dt><dd><b>${U.esc(FR.typo(l.featured.fr))}</b> — ${U.esc(l.featured.en)}</dd>
        <dt>New words</dt><dd>${U.esc(l.newWords.join(', '))}</dd>
        <dt>Review targets</dt><dd>${U.esc(l.review.join(', '))}</dd>
        <dt>End check</dt><dd>${U.esc(l.endCheck)}</dd>
        ${l.school ? `<dt>School links</dt><dd>${U.esc(l.school)}</dd>` : ''}
        ${l.hands ? `<dt>Hands-on</dt><dd>${U.esc(l.hands)}</dd>` : ''}
      </dl>
      <h4>Plan (~${CUR.minutes(l)} min full · ~${CUR.minutes(l, l.short)} min short)</h4>
      <table class="plan"><tr><th>Step</th><th>Activity</th><th>Min</th><th>Short</th><th></th></tr>${l.steps.map(st => `<tr><td>${U.esc(st.title)}</td><td>${st.type}${st.goal ? ' — ' + U.esc(st.goal) : ''}</td><td>${st.min}</td><td>${l.short.indexOf(st.id) >= 0 ? '✓' : ''}</td><td><button class="btn small ghost" data-one="${l.id}|${st.id}">Open alone</button></td></tr>`).join('')}</table>
      <h4>Extra challenges</h4><ul>${l.extensions.map(x => `<li>${U.esc(x.title)} (${x.type}) <button class="btn small ghost" data-one="${l.id}|${x.id}">Open</button></li>`).join('')}</ul>
      <h4>Reading material by band</h4>${['k', 'g1', 'g2', 'g3'].map(b => bt[b] ? `<details><summary>${{ k: 'Kindergarten', g1: 'Grade 1', g2: 'Grade 2', g3: 'Grade 3' }[b]} (${bt[b].length})</summary><ul class="texts">${bt[b].map(t => `<li>${U.esc(FR.typo(t))}</li>`).join('')}</ul></details>` : '').join('')}
      <p class="muted small">Generated activities (sorting, counting, positions, scene search, graphs) build fresh examples from the word bank at the current level each time.</p></details>`;
  }

  // ---------- updates ----------
  function tabUpdates(el) {
    const sc = ST.safety(), db = ST.db();
    const newer = db.appVersion && ARA.versionLess(ARA.VERSION, db.appVersion);
    el.innerHTML = `<div class="updates">
      <h3>Version ${U.esc(ARA.VERSION)} <span class="muted">· released ${U.esc(ARA.RELEASED)}</span></h3>
      ${newer ? `<p class="warn-box">⚠ This copy of the game (version ${U.esc(ARA.VERSION)}) is older than the progress saved on this device (version ${U.esc(db.appVersion)}). Open the newest version you have.</p>` : ''}
      <h3>How to update (progress is kept)</h3>
      <ul>
        <li><b>Phone / tablet app (APK):</b> copy the new <code>mon-petit-quartier.apk</code> to the device and tap it. Android says <i>“Do you want to install an update to this app?”</i> → <b>Install</b>. Everything stays: children, coins, missions, your Mon parcours. <b>Don’t uninstall first</b> — uninstalling deletes the app’s data.</li>
        <li><b>Laptop (single file):</b> open the new <code>mon-petit-quartier.html</code> in the <b>same browser</b> as before (Chrome or Edge). It finds the progress already saved in that browser, even if the new file is in another folder. To be extra safe, or with Firefox / Safari: <i>before</i> updating, export a backup (Backup tab), then restore it in the new version.</li>
        <li>After an update, the game shows « Nouvelle version ! » once, and keeps a safety copy of everything as it was just before the update (below).</li>
        <li>Phone and laptop each keep their own progress. To move children from one to the other: Backup → export on one, restore (merge) on the other.</li>
      </ul>
      <h3>Safety copy from the last update</h3>
      ${sc ? `<p>Saved ${U.esc(U.fmtDate(sc.at))}, when version ${U.esc(sc.to)} first opened data from ${U.esc(sc.from || 'an older version')}.</p><button class="btn ghost" id="up-restore">Restore that copy…</button>` : '<p class="muted">None yet: a copy is made automatically the first time a new version opens your data.</p>'}
      <button class="btn ghost" id="up-backup">Export a backup now</button>
      <h3>What’s new</h3>
      ${ARA.CHANGELOG.map(c => `<details ${c.v === ARA.VERSION ? 'open' : ''}><summary><b>${U.esc(c.v)}</b> <span class="muted">· ${U.esc(c.date)}</span></summary><ul>${c.en.map(x => `<li>${U.esc(FR.typo(x))}</li>`).join('')}</ul></details>`).join('')}
    </div>`;
    const r = U.$('#up-restore', el);
    if (r) r.onclick = () => UI.confirm('Restore the safety copy?', 'Everything on this device goes back to how it was just before the update on ' + U.fmtDate(sc.at) + '. Anything done since then is lost. Export a backup first if unsure.', 'Restore', () => { ST.restoreSafety(); W.toast(true, 'Restored'); UI.go('tutor', { tab: 'updates' }); }, 'restore');
    U.$('#up-backup', el).onclick = () => UI.go('tutor', { tab: 'backup' });
  }

  // ---------- backup ----------
  function download(name, text) {
    if (window.AndroidBridge) { window.AndroidBridge.saveFile(name, text); return; } // Android app: system “save as” dialog
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  UI.download = download;
  function tabBackup(el) {
    const s = ST.active();
    el.innerHTML = `<div class="backup">
      <p>Everything is saved on this device only (no account, no internet). Export a backup file to keep it safe or move it to another device.</p>
      <div class="row"><button class="btn" id="bk-all">Export all students</button><button class="btn" id="bk-one">Export ${U.esc(s.profile.name)} only</button></div>
      <h3>Restore</h3><input type="file" id="bk-file" accept="application/json,.json">
      <div class="row"><label class="inline"><input type="radio" name="imode" value="merge" checked> Add / update these students (keep others)</label><label class="inline"><input type="radio" name="imode" value="replace"> Replace everything on this device</label></div>
      <button class="btn" id="bk-import">Import backup</button><p id="bk-msg" class="muted"></p>
      <h3>Clear progress</h3><button class="btn danger" id="bk-clear">Clear ${U.esc(s.profile.name)}’s progress…</button></div>`;
    const stamp = () => new Date().toISOString().slice(0, 10);
    U.$('#bk-all').onclick = () => download('petit-monde-backup-' + stamp() + '.json', ST.exportJSON());
    U.$('#bk-one').onclick = () => download('petit-monde-' + s.profile.name.replace(/\W+/g, '_') + '-' + stamp() + '.json', ST.exportJSON(s.id));
    U.$('#bk-import').onclick = () => {
      const f = U.$('#bk-file').files[0]; const msg = U.$('#bk-msg');
      if (!f) { msg.textContent = 'Choose a backup file first.'; return; }
      const mode = U.$('input[name=imode]:checked').value;
      const rd = new FileReader();
      rd.onload = () => {
        let d; try { d = ST.validateImport(rd.result); } catch (e) { msg.textContent = 'Could not import: ' + e.message; return; }
        const names = d.order.map(id => d.students[id].profile.name).join(', ');
        UI.confirm(mode === 'replace' ? 'Replace everything?' : 'Import students?', (mode === 'replace' ? 'All students on this device will be replaced by: ' : 'These students will be added or updated: ') + names, 'Import', () => { ST.importData(d, mode); msg.textContent = 'Imported: ' + names; W.toast(true, 'Import OK'); UI.go('tutor', { tab: 'students' }); });
      };
      rd.readAsText(f);
    };
    U.$('#bk-clear').onclick = () => UI.confirm('Clear ' + s.profile.name + '’s progress?', 'This erases lesson positions, observations, stars, rewards and books for this student on this device.', 'Clear progress', () => { ST.resetProgress(s.id); UI.go('tutor', { tab: 'backup' }); }, s.profile.name);
  }

  // ---------- "Où commence-t-on ?" placement ----------
  UI.screens.placement = function (app, p) {
    const s = ST.active();
    const P = ARA.placement;
    const st = { i: 0, res: { read: null, numMax: null, speak: null, vocab: null }, named: [], familiar: (s.placement.familiar || []).slice() };
    const steps = ['intro', 'read', 'numbers', 'speak', 'vocab', 'familiar', 'result'];
    const draw = () => {
      const k = steps[st.i];
      let h = '';
      if (k === 'intro') h = `<h2>Où commence-t-on ?</h2><p>A 5-minute check to choose ${U.esc(s.profile.name)}’s starting levels. Try a few examples together; tap what the student can do comfortably. Skip any part.</p><div class="row"><button class="btn big" data-go="1">Start</button><button class="btn big ghost" id="pl-skipall">Skip — use the ${U.esc(ST.presets[s.profile.grade].label)} preset</button></div>`;
      if (k === 'read') h = `<h2>Lecture</h2><p class="muted">Student view below. Ask: « Lis avec moi. » Tap the hardest card the student reads comfortably (help with one word is fine).</p><div class="pl-cards">${P.read.map((r, i) => `<button class="pl-card ${st.res.read === i ? 'on' : ''}" data-read="${i}">${r.pic ? `<div class="pl-pic">${W.pic(r.pic)}</div>` : ''}<div class="readtext">${U.esc(FR.typo(r.text))}</div><span class="muted">${U.esc(r.en)}</span></button>`).join('')}</div>`;
      if (k === 'numbers') h = `<h2>Nombres</h2><p class="muted">Ask the student to count, then show and read a number: « Compte jusqu’à… », « Montre-moi dix-sept. » Tap the highest range handled comfortably.</p><div class="pl-cards">${P.numbers.map(n => `<button class="pl-card ${st.res.numMax === n.max ? 'on' : ''}" data-num="${n.max}"><div class="pl-pic">${A.item({ t: 'pomme', n: Math.min(n.show, 100) })}</div><b class="big-num">${n.show}</b><span class="muted">${U.esc(n.en)}</span></button>`).join('')}</div>`;
      if (k === 'speak') h = `<h2>Parole</h2><p class="muted">Ask: « Qu’est-ce que tu vois ? Qu’est-ce que le chat fait ? » Tap the description closest to what the student said unaided.</p><div class="pl-scene">${A.scene({ bg: 'parc', landmarks: [{ id: 'L0', t: 'banc', c: 'vert', x: 360 }, { id: 'L1', t: 'arbre', x: 700 }], objects: [{ id: 'a', spec: 'chat:noir+collier:rouge', pos: 'sous', land: 'L0' }, { id: 'b', spec: 'oiseau:jaune', pos: 'dans', land: 'L1' }] }).svg}</div><div class="pl-cards">${P.speak.map((sp, i) => `<button class="pl-card ${st.res.speak === i ? 'on' : ''}" data-speak="${i}"><b>${U.esc(sp.en)}</b><i>${U.esc(FR.typo(sp.ex))}</i></button>`).join('')}</div>`;
      if (k === 'vocab') h = `<h2>Vocabulaire</h2><p class="muted">Point to each picture: « Qu’est-ce que c’est ? » Tap the ones the student names in French.</p><div class="pl-grid">${P.vocab.map((v, i) => `<button class="pl-card ${st.named.indexOf(i) >= 0 ? 'on' : ''}" data-voc="${i}">${W.pic(v.spec)}<span class="muted">${U.esc(v.word)}</span></button>`).join('')}</div>`;
      if (k === 'familiar') h = `<h2>Familiar work</h2><p class="muted">Tick lessons that would be pure review so they are skipped (they stay available in the curriculum).</p><div class="pl-fam">${CUR.lessons.map(l => `<label class="inline"><input type="checkbox" data-fam="${l.id}" ${st.familiar.indexOf(l.id) >= 0 ? 'checked' : ''}> ${l.unit}.${l.n} ${U.esc(l.title)} <span class="muted">— ${U.esc(l.mission.en.slice(0, 70))}…</span></label>`).join('')}</div>`;
      if (k === 'result') {
        const r = result();
        h = `<h2>Starting settings</h2><ul><li>Reading: <b>${U.esc(ST.readLabels[r.read])}</b></li><li>Speaking: <b>${U.esc(ST.speakLabels[r.speak])}</b></li><li>Vocabulary: <b>${U.esc(ST.vocabLabels[r.vocab])}</b></li><li>Numbers up to: <b>${r.numMax}</b></li><li>Skipping: ${st.familiar.length ? U.esc(st.familiar.map(id => CUR.byId[id].title).join(', ')) : 'nothing'}</li><li>First mission: <b>${U.esc(CUR.byId[r.start].title)}</b></li></ul>
          <p class="muted">These are starting points; change them any time from the tutor drawer.</p><div class="row"><button class="btn big" id="pl-save">Save and start</button><button class="btn big ghost" id="pl-saveonly">Save only</button></div>`;
      }
      app.innerHTML = `<div class="tutorscreen placement"><header class="topbar"><button class="icon-btn" id="pl-x">✕</button><div class="title"><b>Where shall we begin?</b><span class="loc">${U.esc(s.profile.name)} · ${st.i}/${steps.length - 1}</span></div></header><div class="pl-body">${h}</div>
        ${k !== 'intro' ? `<footer class="navbar"><button class="btn ghost" data-go="-1">←</button>${k !== 'result' ? '<button class="btn ghost" data-go="1">Skip this part</button><button class="btn" data-go="1">Next →</button>' : ''}</footer>` : ''}</div>`;
      U.$('#pl-x').onclick = () => UI.go('home');
      U.$$('[data-go]').forEach(b => b.onclick = () => { st.i = U.clamp(st.i + +b.dataset.go, 0, steps.length - 1); draw(); });
      U.$$('[data-read]').forEach(b => b.onclick = () => { st.res.read = +b.dataset.read; draw(); });
      U.$$('[data-num]').forEach(b => b.onclick = () => { st.res.numMax = +b.dataset.num; draw(); });
      U.$$('[data-speak]').forEach(b => b.onclick = () => { st.res.speak = +b.dataset.speak; draw(); });
      U.$$('[data-voc]').forEach(b => b.onclick = () => { const i = +b.dataset.voc; const k2 = st.named.indexOf(i); if (k2 >= 0) st.named.splice(k2, 1); else st.named.push(i); draw(); });
      U.$$('[data-fam]').forEach(b => b.onchange = () => { const id = b.dataset.fam; const k2 = st.familiar.indexOf(id); if (b.checked && k2 < 0) st.familiar.push(id); if (!b.checked && k2 >= 0) st.familiar.splice(k2, 1); });
      const sk = U.$('#pl-skipall'); if (sk) sk.onclick = () => { s.placement.done = true; ST.save(); if (p && p.then === 'start') UI.startLesson(CUR.nextLesson(s)); else UI.go('home'); };
      const sv = U.$('#pl-save'); if (sv) sv.onclick = () => save(true);
      const so = U.$('#pl-saveonly'); if (so) so.onclick = () => save(false);
    };
    function result() {
      const pre = ST.presets[s.profile.grade];
      let vocab = pre.vocab;
      if (st.named.length) {
        const t1 = P.vocab.filter((v, i) => v.tier === 1 && st.named.indexOf(i) >= 0).length, t1n = P.vocab.filter(v => v.tier === 1).length;
        const t2 = P.vocab.filter((v, i) => v.tier === 2 && st.named.indexOf(i) >= 0).length, t2n = P.vocab.filter(v => v.tier === 2).length;
        vocab = t2 >= t2n / 2 ? 2 : t1 >= t1n / 2 ? 1 : 0;
      }
      const r = { read: st.res.read != null ? st.res.read : pre.read, speak: st.res.speak != null ? st.res.speak : pre.speak, vocab: vocab, numMax: st.res.numMax || pre.numMax };
      r.start = (CUR.lessons.find(l => st.familiar.indexOf(l.id) < 0 && !(s.progress.lessons[l.id] && s.progress.lessons[l.id].completedAt)) || CUR.lessons[0]).id;
      return r;
    }
    function save(start) {
      const r = result();
      Object.assign(s.settings, { read: r.read, speak: r.speak, vocab: r.vocab, numMax: r.numMax });
      s.placement = { done: true, familiar: st.familiar, at: new Date().toISOString() };
      ST.save();
      if (start) UI.startLesson(r.start, { noReview: true }); else UI.go('home');
    }
    draw();
  };
})(typeof window !== 'undefined' ? window : globalThis);
