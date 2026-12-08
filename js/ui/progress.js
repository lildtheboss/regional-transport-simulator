/* Progress reports (tutor-facing, English): one child, all children, and the tutor's own Atelier. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CUR = ARA.curriculum, PR = ARA.progress, UI = ARA.ui;

  const pill = (st) => `<span class="pill ${PR.STATUS[st].cls}">${PR.STATUS[st].en}</span>`;
  const pct = (x) => Math.round(100 * (x || 0)) + '%';
  const bar = (acc, st) => `<span class="accbar ${PR.STATUS[st].cls}"><i style="width:${pct(acc)}"></i></span>`;

  // ---------- one child ----------
  UI.screens.progress = function (app, p) {
    const s = (p && p.id && ST.db().students[p.id]) || ST.active();
    PR.ensure(s);
    const rep = PR.studentReport(s);
    const done = CUR.lessons.filter(l => s.progress.lessons[l.id] && s.progress.lessons[l.id].completedAt).length;
    const scr = s.screen.length, first = s.screen.filter(r => r.result === 'first').length;
    const areaRow = (a) => `<tr><td><b>${U.esc(a.en)}</b><br><span class="muted small">${U.esc(a.fr)}</span></td><td>${pill(a.status)}</td><td>${a.n ? bar(a.acc, a.status) + ' ' + pct(a.acc) : '—'}</td><td class="small">${a.n || 0}</td>
      <td class="small">${a.detail ? U.esc(a.detail) : ''}${a.weak && a.weak.length ? '<b>Needs work:</b> ' + a.weak.slice(0, 6).map(i => U.esc(i.label)).join(', ') : ''}${a.strong && a.strong.length ? `${a.weak && a.weak.length ? '<br>' : ''}<span class="muted">Mastered: ${a.strong.slice(0, 6).map(i => U.esc(i.label)).join(', ')}</span>` : ''}</td>
      <td>${a.id !== 'parole' && ARA.review.REVIEWABLE.some(k => Object.keys(s.items).some(x => x.indexOf(k + ':') === 0 && PR.areaOf(x) === a.id)) ? `<button class="btn small" data-rev="${a.id}">Review</button>` : ''}${(a.lessons || []).slice(0, 1).map(id => `<button class="btn small ghost" data-les="${id}">${U.esc(CUR.byId[id].title)}</button>`).join('')}</td></tr>`;
    const need = rep.needs.slice(0, 3);
    app.innerHTML = `<div class="tutorscreen"><header class="topbar"><button class="icon-btn" id="p-back">←</button><div class="title"><b>Progress · ${U.esc(s.profile.name)}</b><span class="loc">Level ${s.level} · 🪙 ${s.coins} · ⭐ ${s.stars.total} · ${done}/${CUR.lessons.length} missions · ${rep.due} items due for review</span></div><button class="btn" id="p-parent">🖨 Parent page</button></header>
      <div class="report">
        <div class="cards3">
          <div class="rcard work"><h3>Needs work</h3>${need.length ? '<ul>' + need.map(a => `<li><b>${U.esc(a.en)}</b> ${pill(a.status)}${a.weak && a.weak.length ? '<br><span class="small">' + a.weak.slice(0, 4).map(i => U.esc(i.label)).join(', ') + '</span>' : ''}</li>`).join('') + '</ul>' : '<p class="muted">Nothing flagged yet. Play a few missions to collect data.</p>'}</div>
          <div class="rcard solid"><h3>Solid</h3>${rep.solid.length ? '<ul>' + rep.solid.map(a => `<li>${U.esc(a.en)} — ${pct(a.acc)}</li>`).join('') + '</ul>' : '<p class="muted">Not yet: an area becomes “solid” at 85%+ first-try accuracy.</p>'}</div>
          <div class="rcard"><h3>Next steps</h3><ol>${need.map(a => `<li>${U.esc(a.en)}: ${a.lessons && a.lessons.length ? 'replay <b>' + U.esc(CUR.byId[a.lessons[0]].title) + '</b>' : 'use more speaking prompts'}${a.weak && a.weak.length ? ', focus on ' + U.esc(a.weak.slice(0, 2).map(i => i.label).join(' and ')) : ''}.</li>`).join('') || '<li>Continue with ' + U.esc(CUR.byId[CUR.nextLesson(s)].title) + '.</li>'}<li>Daily Révision: ${rep.due} item(s) due.</li></ol>
            <button class="btn" id="p-rev">🔁 Start Révision for ${U.esc(s.profile.name)}</button></div>
        </div>
        <p class="muted">On-screen work: ${scr} activities, ${scr ? pct(first / scr) : '—'} right on the first try. Accuracy counts only the <b>first attempt</b> of each question (last 10 attempts per item). Speaking comes only from your marks. Items move up a box when right the first time and back to box 1 after a miss; box 4–5 = mastered.</p>
        <table class="areas"><tr><th>Area</th><th>Status</th><th>First-try accuracy</th><th>Tries</th><th>Details</th><th>Practise</th></tr>${rep.list.slice().sort((a, b) => rep.order.indexOf(a.status) - rep.order.indexOf(b.status)).map(areaRow).join('')}</table>
        ${skillsBlock(s)}
        ${notebookBlock(s)}
        ${readingBlock(s)}
        <h3>Stars by skill</h3><p>${Object.keys(CUR.skillNames).map(k => `${CUR.skillNames[k]} ⭐ ${s.stars.bySkill[k] || 0}`).join(' · ')}</p>
      </div></div>`;
    U.$('#p-back').onclick = () => UI.go('classProgress');
    U.$('#p-parent').onclick = () => UI.go('parent', { id: s.id });
    U.$('#p-rev').onclick = () => { ST.setActive(s.id); UI.startReview(); };
    U.$$('[data-rev]').forEach(b => b.onclick = () => { ST.setActive(s.id); UI.startReview(b.dataset.rev); });
    U.$$('[data-les]').forEach(b => b.onclick = () => { ST.setActive(s.id); UI.startLesson(b.dataset.les); });
  };

  // « Mon carnet de reporter »: what the child wrote (newest first)
  function notebookBlock(s) {
    const b = (s.books || []).find(x => x.carnet); if (!b || !b.pages.length) return '';
    const FR = ARA.fr;
    return `<h3>Writing · « Mon carnet de reporter » <span class="muted small">(${b.pages.length} sentence${b.pages.length > 1 ? 's' : ''})</span></h3><ul class="nb-list">${b.pages.slice(-8).reverse().map(pg => `<li>${U.esc(FR.typo(pg.text))} <span class="muted small">· ${U.esc(pg.lessonId && CUR.byId[pg.lessonId] ? CUR.byId[pg.lessonId].title : '')} · ${U.esc(U.fmtDate(pg.t))}</span></li>`).join('')}</ul>`;
  }
  // the five skill strands, kept apart: decoding, reading comprehension, listening, speaking & writing, math
  function skillsBlock(s) {
    const SK = ARA.skills; if (!SK) return '';
    const all = SK.report(s), wk = SK.report(s, { since: (() => { const d = new Date(Date.now() - 6 * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })() });
    const dots = (r) => `<span class="sk-dots" aria-label="last ${r.recent.length} first tries">${r.recent.map(x => `<i class="${x >= 1 ? 'y' : x > 0 ? 'h' : 'n'}"></i>`).join('')}</span>`;
    const tr = { up: ' ↗ improving', down: ' ↘ slipping', flat: ' → steady' };
    return `<h3 id="sk-report">Skills</h3>
        <p class="muted">Each skill is counted on its own, so a reading difficulty does not hide the math (and the other way round). A math problem read together still counts for math; a wrong math answer that is not a misreading still counts as a correct reading of the problem. With « Read it to me » on, answers count as listening.</p>
        <table class="areas skills-tbl"><tr><th>Skill</th><th>Status</th><th>First-try accuracy</th><th>Tries</th><th>Last 10</th><th>Last 7 days</th></tr>
        ${all.map(r => { const w = wk.find(x => x.id === r.id); return `<tr data-sk="${r.id}"><td><b>${U.esc(r.en)}</b><br><span class="muted small">${U.esc(r.fr)}</span></td><td>${pill(r.status)}</td><td>${r.n ? bar(r.acc, r.status) + ' ' + pct(r.acc) : '—'}</td><td class="small">${r.n}</td>
          <td>${r.recent.length ? dots(r) : '—'}<span class="small muted">${r.trend ? tr[r.trend] : ''}</span></td><td class="small">${w.n ? pct(w.acc) + ' of ' + w.n : '—'}</td></tr>
          <tr class="sk-how"><td colspan="6" class="small muted">${U.esc(r.how)}</td></tr>`; }).join('')}</table>`;
  }

  // the reading ladder: where the child is, what was read alone, and the two kinds of help kept apart
  function readingBlock(s) {
    const RD = ARA.reading; if (!RD) return '';
    const r = RD.report(s), FR = ARA.fr;
    const li = (arr) => arr.length ? '<ul>' + arr.map(e => `<li>${RD.stars(e.rung)} ${U.esc(FR.typo(e.text || e.q || ''))}${e.tutor ? ' <span class="muted">(your mark)</span>' : ''}${e.look && e.look.length ? ` <span class="muted">· looked up: ${U.esc(e.look.join(', '))}</span>` : ''}</li>`).join('') + '</ul>' : '<p class="muted">Nothing yet.</p>';
    return `<h3 id="rd-report">Reading ladder · ${RD.stars(r.saved)} <span class="muted small">${U.esc(RD.GRADES[RD.gradeOf(s)])} · ${U.esc(RD.rungsFor(RD.gradeOf(s))[r.saved].en)}${r.today ? ' · today: ' + RD.stars(r.rung) : ''}</span></h3>
        <p class="muted">${r.n} reading question(s) answered, ${r.indep} read alone on the first try${r.byRung.some(Boolean) ? ' (' + r.byRung.map((n, k) => n ? (k + 1) + '★ × ' + n : '').filter(Boolean).join(', ') + ')' : ''}. Two independent first-try answers in a row move up one rung; two misses ease back one. Supported reading keeps its practice credit and brings a fresh example later. A word looked up is help and never costs anything.</p>
        <div class="cards3">
          <div class="rcard solid"><h3>Read alone</h3>${li(r.readAlone)}</div>
          <div class="rcard work"><h3>Needed help reading the words</h3>${li(r.helpWords)}</div>
          <div class="rcard work"><h3>Read the words, needed help understanding</h3>${li(r.helpSense.concat(r.helpSentence))}</div>
        </div>
        ${r.looked.length ? `<p><b>Words looked up most:</b> ${U.esc(r.looked.join(', '))}</p>` : ''}`;
  }

  // ---------- all children ----------
  UI.screens.classProgress = function (app) {
    const list = ST.list().map(s => { PR.ensure(s); return { s, rep: PR.studentReport(s) }; });
    const areas = Object.keys(ARA.areas);
    app.innerHTML = `<div class="tutorscreen"><header class="topbar"><button class="icon-btn" id="c-back">←</button><div class="title"><b>Progress · all students</b><span class="loc">Tap a name for the full report</span></div></header>
      <div class="report">${list.length ? `<div class="tablewrap"><table class="grid"><tr><th>Student</th><th>Level</th>${ARA.skills ? ARA.skills.ORDER.map((k, i) => `<th class="vert${i ? '' : ' sk-h'}"><span>${U.esc(ARA.skills.STRANDS[k].en)}</span></th>`).join('') : ''}${areas.map(a => `<th class="vert"><span>${U.esc(ARA.areas[a].en)}</span></th>`).join('')}</tr>
        ${list.map(({ s, rep }) => `<tr><td><button class="linkish" data-id="${s.id}"><b>${U.esc(s.profile.name)}</b></button><br><span class="muted small">${U.esc(s.profile.grade)}</span></td><td>${s.level}</td>${ARA.skills ? ARA.skills.report(s).map((r, i) => `<td class="cell-st ${PR.STATUS[r.status].cls}${i ? '' : ' sk-c'}" title="${U.esc(r.en)}: ${PR.STATUS[r.status].en}${r.n ? ' · ' + pct(r.acc) + ' of ' + r.n : ''}">${r.n ? pct(r.acc) : '·'}</td>`).join('') : ''}${areas.map(a => { const r = rep.list.find(x => x.id === a); return `<td class="cell-st ${PR.STATUS[r.status].cls}" title="${U.esc(ARA.areas[a].en)}: ${PR.STATUS[r.status].en}${r.n ? ' ' + pct(r.acc) : ''}">${r.n ? pct(r.acc) : '·'}</td>`; }).join('')}</tr>`).join('')}</table></div>
        <p class="legend">${Object.keys(PR.STATUS).map(k => pill(k)).join(' ')}</p>` : '<p>No students yet.</p>'}
        <h3>Each student’s top needs</h3><ul>${list.map(({ s, rep }) => `<li><b>${U.esc(s.profile.name)}</b>: ${rep.needs.slice(0, 3).map(a => U.esc(a.en)).join(', ') || 'nothing flagged yet'}</li>`).join('')}</ul>
        ${ST.db().tutor.showWorkshop ? '<button class="btn" id="c-me">My own progress (Atelier)</button>' : ''}</div></div>`;
    U.$('#c-back').onclick = () => UI.go('tutor', { tab: 'students' });
    U.$$('[data-id]').forEach(b => b.onclick = () => UI.go('progress', { id: b.dataset.id }));
    const me = U.$('#c-me'); if (me) me.onclick = () => UI.go('myProgress');
  };

  // ---------- the tutor's own grammar progress ----------
  UI.screens.myProgress = function (app, p) {
    const r = PR.tutorReport();
    const rows = Object.keys(ARA.conj.tenses).map(t => { const g = r.tenses['tense:' + t]; return { t, g: g || { n: 0, acc: 0, status: 'new' } }; });
    const order = ['work', 'progress', 'new', 'solid'];
    rows.sort((a, b) => order.indexOf(a.g.status) - order.indexOf(b.g.status));
    const topics = ARA.atelier.topics.map(t => ({ t, g: r.topics['topic:' + t.id] || { n: 0, acc: 0, status: 'new' } }));
    app.innerHTML = `<div class="tutorscreen"><header class="topbar"><button class="icon-btn" id="m-back">←</button><div class="title"><b>My progress · Atelier du tuteur</b><span class="loc">${r.correct}/${r.answered} correct overall · ${r.due} item(s) due</span></div></header>
      <div class="report">
        <div class="cards3"><div class="rcard work"><h3>Needs work</h3><ul>${rows.filter(x => x.g.status === 'work' || x.g.status === 'progress').map(x => `<li>${U.esc(ARA.conj.tenses[x.t].fr)} — ${pct(x.g.acc)}</li>`).join('') || '<li class="muted">Nothing flagged yet</li>'}</ul>${r.weakVerbs.length ? '<p class="small"><b>Verbs to review:</b> ' + r.weakVerbs.slice(0, 12).map(U.esc).join(', ') + '</p>' : ''}</div>
          <div class="rcard solid"><h3>Solid</h3><ul>${rows.filter(x => x.g.status === 'solid').map(x => `<li>${U.esc(ARA.conj.tenses[x.t].fr)} — ${pct(x.g.acc)}</li>`).join('') || '<li class="muted">Not yet (85%+ needed)</li>'}</ul>${r.strongVerbs.length ? '<p class="small muted">Mastered verbs: ' + r.strongVerbs.slice(0, 15).map(U.esc).join(', ') + '</p>' : ''}</div>
          <div class="rcard"><h3>Practise</h3><button class="btn" id="m-smart">🔁 Review my weak spots</button><p class="small muted">Questions are weighted toward tenses below 85% and items that are due, the same spaced-repetition rule the children use.</p></div></div>
        <table class="areas"><tr><th>Tense</th><th>Status</th><th>Accuracy</th><th>Tries</th></tr>${rows.map(x => `<tr><td><b>${U.esc(ARA.conj.tenses[x.t].fr)}</b><br><span class="muted small">${U.esc(ARA.conj.tenses[x.t].en)}</span></td><td>${pill(x.g.status)}</td><td>${x.g.n ? bar(x.g.acc, x.g.status) + ' ' + pct(x.g.acc) : '—'}</td><td>${x.g.n}</td></tr>`).join('')}</table>
        <h3>By topic</h3><table class="areas"><tr><th>Topic</th><th>Status</th><th>Accuracy</th><th></th></tr>${topics.map(x => `<tr><td>${U.esc(x.t.title)}</td><td>${pill(x.g.status)}</td><td>${x.g.n ? pct(x.g.acc) : '—'}</td><td><button class="btn small ghost" data-t="${x.t.id}">Practise</button></td></tr>`).join('')}</table>
      </div></div>`;
    U.$('#m-back').onclick = () => p && p.from === 'parcours' ? UI.go('p_progres') : UI.go('atelier');
    U.$('#m-smart').onclick = () => UI.go('atelierTopic', { id: '_smart' });
    U.$$('[data-t]').forEach(b => b.onclick = () => UI.go('atelierTopic', { id: b.dataset.t }));
  };
})(typeof window !== 'undefined' ? window : globalThis);
