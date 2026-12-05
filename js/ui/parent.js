/* PARENT PAGE (Phase 6, adult-facing, English with the French to try): one printable page about the child's week.
   Reached from the child's Progress report (« 🖨 Parent page »). Prints with the browser, or with Android's print
   service inside the app (« Save as PDF » works there too). Nothing leaves the device. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CUR = ARA.curriculum, FR = ARA.fr;
  const UI = ARA.ui = ARA.ui || {};
  const DAY = 864e5;

  const PLAIN = {
    decodage: 'Reading French words',
    comprehension: 'Understanding what they read',
    ecoute: 'Understanding spoken French',
    expression: 'Speaking and writing in French',
    maths: 'Math (taught in French)'
  };
  const STATUS = { new: 'Just starting', work: 'Practising', progress: 'Growing', solid: 'Strong' };

  /* The week in data (the tests read it). Falls back to the most recent work when nothing happened this week. */
  UI.parentData = function (s, now) {
    now = now || Date.now();
    const since = now - 7 * DAY, sinceDay = new Date(since).toISOString().slice(0, 10);
    let sess = s.sessions.filter(x => new Date(x.lastAt || x.start).getTime() >= since);
    const recent = !sess.length;
    if (recent) sess = s.sessions.slice(-2);
    const ids = U.uniq([].concat(...sess.map(x => x.lessons || []))).filter(id => CUR.byId[id]);
    const minutes = Math.round(sess.reduce((a, x) => a + Math.max(0, Math.min(150, (new Date(x.lastAt || x.start) - new Date(x.start)) / 60000)), 0));
    const lessons = ids.map(id => { const L = CUR.byId[id], lp = s.progress.lessons[id] || {}; return { id, title: L.title, place: (CUR.units.find(u => u.n === L.unit) || {}).place, en: L.mission.en, done: !!lp.completedAt, featured: L.featured, newWords: L.newWords || [], unit: L.unit }; });
    const skills = ARA.skills ? ARA.skills.report(s).map(r => {
      const wk = ARA.skills.report(s, { since: sinceDay }).find(x => x.id === r.id);
      return { id: r.id, label: PLAIN[r.id], status: STATUS[r.status] || r.status, cls: r.status, week: wk ? { right: wk.right, n: wk.n } : { right: 0, n: 0 } };
    }) : [];
    const book = (s.books || []).find(b => b.carnet);
    const wrote = book ? book.pages.slice(-6).map(p => p.text) : [];
    const units = U.uniq(lessons.map(l => l.unit)).slice(-2);
    const home = [].concat(...units.map(n => (ARA.continuity && ARA.continuity.home[n]) || []));
    const nextId = CUR.nextLesson(s), NL = CUR.byId[nextId];
    return { name: s.profile.name, grade: s.profile.grade, from: new Date(since), to: new Date(now), recent, sessions: sess.length, minutes, lessons, skills, wrote, home,
      next: { id: nextId, title: NL.title, goal: NL.quest ? NL.quest.goal[1] : '', en: NL.mission.en } };
  };

  UI.printPage = function () {
    if (window.AndroidBridge && window.AndroidBridge.printPage) { window.AndroidBridge.printPage(); return; }
    window.print();
  };

  UI.screens.parent = function (app, p) {
    const s = (p && p.id && ST.db().students[p.id]) || ST.active();
    const d = UI.parentData(s);
    const e = (t) => U.esc(FR.typo(String(t == null ? '' : t)));
    const fmt = (dt) => dt.toLocaleDateString('en-CA', { month: 'long', day: 'numeric' });
    const gradeName = { K: 'Kindergarten', G1: 'Grade 1', G2: 'Grade 2', G3: 'Grade 3' }[d.grade] || '';
    app.innerHTML = `<div class="tutorscreen parentscreen"><header class="topbar no-print"><button class="icon-btn" id="pp-back">←</button><div class="title"><b>Parent page · ${e(d.name)}</b><span class="loc">One page to print or save as PDF</span></div><button class="btn" id="pp-print">🖨 Print</button></header>
      <article class="parent-page">
        <header class="pp-head"><div><h1>${e(d.name)}’s French ${d.recent ? 'lately' : 'this week'}</h1><p class="muted">${e(gradeName)} · Mon petit quartier · ${d.recent ? 'most recent sessions' : fmt(d.from) + ' – ' + fmt(d.to)}</p></div>
          <div class="pp-stat"><b>${d.sessions}</b> session${d.sessions === 1 ? '' : 's'}${d.minutes ? `<br><b>${d.minutes}</b> min` : ''}</div></header>

        <section><h2>What we did</h2>${d.lessons.length ? `<ul class="pp-lessons">${d.lessons.map(l => `<li><b>${e(l.title)}</b> <span class="muted">· ${e(l.place)}</span> ${l.done ? '<span class="pp-done">✓ finished</span>' : '<span class="pp-cont">in progress</span>'}<br><span class="small">${e(l.en)}</span></li>`).join('')}</ul>` : '<p class="muted">No missions yet.</p>'}</section>

        ${d.lessons.length ? `<section><h2>French we practised</h2><table class="pp-tbl"><tr><th>French</th><th>English</th></tr>${d.lessons.filter(l => l.featured).map(l => `<tr><td lang="fr">${e(l.featured.fr)}</td><td>${e(l.featured.en)}</td></tr>`).join('')}</table>
          <p class="small"><b>New words:</b> <span lang="fr">${e(U.uniq([].concat(...d.lessons.map(l => l.newWords))).join(' · '))}</span></p></section>` : ''}

        <section><h2>How ${e(d.name)} is doing</h2><table class="pp-tbl pp-skills"><tr><th>Skill</th><th>Where things are</th><th>${d.recent ? 'Recently' : 'This week'}</th></tr>${d.skills.map(k => `<tr><td>${e(k.label)}</td><td><span class="pp-st ${k.cls}">${e(k.status)}</span></td><td>${k.week.n ? Math.round(k.week.right * 10) / 10 + ' / ' + k.week.n + ' right the first time' : '—'}</td></tr>`).join('')}</table></section>

        ${d.wrote.length ? `<section><h2>${e(d.name)} wrote</h2><ul class="pp-wrote" lang="fr">${d.wrote.map(t => `<li>« ${e(t)} »</li>`).join('')}</ul><p class="small muted">From « Mon carnet de reporter », the notebook in the app’s bookshelf.</p></section>` : ''}

        ${d.home.length ? `<section><h2>Try it at home</h2><p class="small">Ask in French. One word back is a great answer; French and English mixed is fine. No need to correct, just say it back the right way.</p>
          <ul class="pp-home">${d.home.map(h => `<li><b lang="fr">« ${e(h.fr)} »</b><br><span class="small">${e(h.en)}</span>${h.say ? `<br><span class="small">A possible answer: <i lang="fr">${e(h.say)}</i></span>` : ''}</li>`).join('')}</ul></section>` : ''}

        <section><h2>Next time</h2><p><b>${e(d.next.title)}</b>${d.next.goal ? ` · <i lang="fr">${e(d.next.goal)}</i>` : ''}<br><span class="small">${e(d.next.en)}</span></p></section>

        <section class="pp-notes"><h2>Notes</h2><div class="pp-line"></div><div class="pp-line"></div><div class="pp-line"></div></section>
      </article></div>`;
    U.$('#pp-back').onclick = () => UI.go('progress', { id: s.id });
    U.$('#pp-print').onclick = () => UI.printPage();
  };
})(typeof window !== 'undefined' ? window : globalThis);
