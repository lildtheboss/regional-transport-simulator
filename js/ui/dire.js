/* « CE QU’ON VEUT DIRE » screens (Mon parcours): p_dire (one lesson: plan · the French behind it · practice ·
   it comes back · the 60-minute session) and p_motifs (did each pattern stick?).
   Practice asks ONE question at a time; feedback explains what you got right, what to fix, and what every
   other natural version would mean. Tutor side only: tap-for-English and 🔊 are allowed here. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, FR = ARA.fr, W = ARA.widgets, AD = ARA.adult, DI = ARA.dire, PR = ARA.progress, CUR = ARA.curriculum;
  const UI = ARA.ui;
  const fr = (t, c) => UI.pFr(t, c), say = (t, c) => UI.pSay(t, c);
  const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', 'ù', 'ë', '’', '«', '»'];
  const KIND = { write: 'Say it in French', choose: 'Which one?', react: 'A child surprises you', explain: 'Explain it in your own words' };
  const BAND = { k: 'K', g1: 'Gr 1', g2: 'Gr 2', g3: 'Gr 3', all: 'All' };
  let draft = null; // { key, text, res, chosen }

  const me = () => AD.learner();
  const tabsOf = (l) => [['plan', '1 · The plan'], ['francais', '2 · The French behind it'], ['essaie', '3 · Your practice']].concat(l.recall.length ? [['revient', '4 · It comes back']] : []).concat([['seance', (l.recall.length ? '5' : '4') + ' · The session']]);

  UI.screens.p_dire = function (app, p) {
    const s = me(), l = DI.byId[p.id];
    if (!l) { UI.go('p_home'); return; }
    const st = DI.les(s, l.id);
    const tab = p.tab || st.tab || 'plan';
    st.tab = tab; ST.save();
    const body = { plan: planTab, francais: frenchTab, essaie: (x) => practiceTab(x, 'practice'), revient: (x) => practiceTab(x, 'recall'), seance: sessionTab }[tab] || planTab;
    const rootEl = UI.pShell(app, `${l.n} · ${U.esc(l.say)}`, `${U.esc(FR.typo(l.title))} — you and your students`, () => UI.go('p_home'),
      `<nav class="tabs dire-tabs">${tabsOf(l).map(([k, lab]) => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${lab}</button>`).join('')}</nav><div id="dire-body"></div>`);
    U.$$('[data-tab]', rootEl).forEach(b => b.onclick = () => { draft = null; UI.go('p_dire', { id: l.id, tab: b.dataset.tab }); });
    body({ el: U.$('#dire-body', rootEl), s, l, st });
  };

  // ---------- 1. the plan ----------
  function planTab({ el, s, l, st }) {
    const K = CUR.byId[l.kids], S = DI.status(s, l.id), who = DI.taughtTo(l.id);
    const tick = (b) => b ? '✓' : '○';
    el.innerHTML = `<div class="dire-plan">
      <div class="loc-bg">${W.storyScene(K.outcome.scene, s)}</div>
      <h2>${U.esc(l.say)} <span class="muted">· ${fr(l.title)}</span></h2>
      <div class="can-grid"><div class="can kids"><b>👧 The children will be able to…</b><p>${U.esc(l.can.kids)}</p><p class="muted small">Mission: ${U.esc(K.mission.en)}</p></div>
        <div class="can me"><b>🎓 You will be able to…</b><p>${U.esc(l.can.me)}</p></div></div>
      <p class="links">🔗 ${U.esc(l.links)}</p>
      <h3>Before the session</h3>
      <ol class="checklist">
        <li>${tick(S.read)} <button class="linkish" data-go="francais">Read the French behind it</button> (${l.focus.map(f => U.esc(f.title)).join(' · ')})</li>
        <li>${tick(S.done >= S.total)} <button class="linkish" data-go="essaie">Your practice</button> — ${S.done}/${S.total} questions</li>
        ${l.recall.length ? `<li>${tick(S.recallDone >= S.recallTotal)} <button class="linkish" data-go="revient">It comes back</button> — earlier patterns on this topic: ${S.recallDone}/${S.recallTotal}</li>` : ''}
        <li>${tick(S.taught)} <button class="linkish" data-go="seance">Teach the session</button> (60 min)${who.length ? ` — taught to ${who.map(U.esc).join(', ')}` : ''}</li></ol>
      <button class="btn big" id="dp-next">${!S.read ? 'Start: the French behind it →' : S.done < S.total ? 'Continue your practice →' : S.recallDone < S.recallTotal ? 'It comes back →' : 'Open the session plan →'}</button>
      ${shopsHtml(s, l)}</div>`;
    bindShops(el, s, l);
    U.$$('[data-go]', el).forEach(b => b.onclick = () => UI.go('p_dire', { id: l.id, tab: b.dataset.go }));
    U.$('#dp-next', el).onclick = () => UI.go('p_dire', { id: l.id, tab: !S.read ? 'francais' : S.done < S.total ? 'essaie' : S.recallDone < S.recallTotal ? 'revient' : 'seance' });
  }

  // Shops of this lesson's place: reading, practising and teaching raise how far they can be upgraded
  const PLACE = { boutique: 'La boutique', parc: 'Le parc', marche: 'Le marché', refuge: 'Le refuge', maison: 'La maison', place: 'La place' };
  function shopsHtml(s, l) {
    const stations = ARA.tycoon.stations[l.place] || [];
    const lv = s.stations[l.place] || {}, max = PR.maxStation(s, l.place);
    return `<h3>Upgrade ${U.esc(PLACE[l.place] || l.place)} <span class="muted small">· earnings ×${PR.multiplier(s, l.place).toFixed(2)}</span></h3>
      <div class="stations">${stations.map(stn => { const n = lv[stn.id] || 0, cost = PR.cost(n); return `<div class="station"><div class="st-icon">${stn.icon}</div><b>${fr(stn.fr)}</b><div class="pips">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? 'on' : i < max ? '' : 'lock'}"></i>`).join('')}</div>
        ${n >= 10 ? '<span class="muted">Max ★</span>' : n >= max ? '<span class="muted small">🔒 Read, practise and teach this lesson to go higher</span>' : `<button class="btn small" data-up="${stn.id}" ${s.coins >= cost ? '' : 'disabled'}>Upgrade 🪙 ${cost}</button>`}</div>`; }).join('')}</div>`;
  }
  function bindShops(el, s, l) {
    U.$$('[data-up]', el).forEach(b => b.onclick = () => { if (PR.upgrade(s, l.place, b.dataset.up)) { W.toast(true, 'Upgraded!'); UI.go('p_dire', { id: l.id, tab: 'plan' }); } });
  }

  // ---------- 2. the French behind it ----------
  function focusCard(f) {
    return `<article class="focus-card"><h3>${U.esc(FR.typo(f.title))}</h3>
      ${f.says.map(x => `<p>${U.esc(FR.typo(x))}</p>`).join('')}
      <h4>What changes if you swap a word</h4><table class="swaps">${f.swaps.map(([a, b]) => `<tr><td>${fr(a)} ${say(a, 'mini')}</td><td>${U.esc(FR.typo(b))}</td></tr>`).join('')}</table>
      <h4>Reusable frame${f.frames.length > 1 ? 's' : ''}</h4>${f.frames.map(x => `<div class="frame-line">${fr(x)}</div>`).join('')}
      <h4>Likely English-speaker mistake${f.mistakes.length > 1 ? 's' : ''}</h4>${f.mistakes.map(([a, b]) => `<p class="mistake"><span class="wrong">✗ ${U.esc(FR.typo(a))}</span> — ${U.esc(FR.typo(b))}</p>`).join('')}
      <h4>Say it to a child</h4><div class="child-line">${fr(f.child.fr)} ${say(f.child.fr)}<div class="muted">${U.esc(FR.typo(f.child.en))}</div></div>
      <div class="honest">🤝 <b>Honestly:</b> ${U.esc(FR.typo(f.honest))}</div></article>`;
  }
  function frenchTab({ el, s, l, st }) {
    el.innerHTML = `<p class="a-intro">One or two language choices from the children’s activity, explained in plain English. Tap any French word for its meaning, 🔊 to hear it.</p>
      ${l.focus.map(focusCard).join('')}
      ${st.read ? '<div class="a-done">✓ Read — on to your practice.</div>' : ''}
      <button class="btn big" id="df-ok">${st.read ? 'Go to your practice →' : 'I’ve read it ✓ — now practise'}</button>`;
    U.$('#df-ok', el).onclick = () => {
      if (!st.read) { st.read = true; ST.save(); UI.pPop(PR.reward(s, 20, 15), 'Read'); }
      UI.go('p_dire', { id: l.id, tab: 'essaie' });
    };
  }

  // ---------- 3 & 4. practice, one question at a time ----------
  function practiceTab({ el, s, l, st }, which) {
    const items = which === 'recall' ? l.recall : l.practice;
    const ik = which === 'recall' ? 'ri' : 'pi';
    st[ik] = U.clamp(st[ik] || 0, 0, items.length - 1);
    const it = items[st[ik]];
    const key = l.id + ':' + it.id;
    if (!draft || draft.key !== key) draft = { key, text: '', res: null, chosen: null };
    const a = st.ans[it.id];
    const from = it.from ? DI.byId[it.from] : null;
    const dots = `<div class="qdots">${items.map((x, i) => { const r = st.ans[x.id]; return `<button class="qdot ${i === st[ik] ? 'on' : ''} ${r ? (r.firstOk ? 'ok' : 'miss') : ''}" data-q="${i}" title="${KIND[x.kind]}">${i + 1}</button>`; }).join('')}</div>`;
    const head = `${which === 'recall' ? `<p class="a-intro">These patterns were taught in an earlier lesson. Here they come back on a new topic, so you can see whether they stuck.</p>` : '<p class="a-intro">Try first, then compare. Only your first try counts toward “did it stick?”; you can always try again.</p>'}
      ${dots}<div class="qcard"><div class="qkind">${KIND[it.kind]}${from ? ` · comes back from lesson ${from.n}: ${U.esc(from.say)}` : ''}</div>
      <div class="qtext">${U.esc(FR.typo(it.q))}</div>${it.quote ? `<div class="quote">${it.quoteEn ? U.esc(FR.typo(it.quote)) : fr(it.quote) + ' ' + say(it.quote, 'mini')}</div>` : ''}${it.child ? `<div class="child-says">🧒 « ${fr(it.child)} » ${say(it.child, 'mini')}</div>` : ''}`;
    if (it.kind === 'choose') {
      const ch = draft.chosen != null ? draft.chosen : (a ? a.last : null);
      el.innerHTML = head + `<div class="choices">${it.options.map((o, i) => `<div class="choice ${ch != null ? (o.ok ? 'ok' : i === ch ? 'bad' : '') : ''}"><button class="btn ${ch === i ? '' : 'ghost'}" data-c="${i}" ${ch != null ? 'disabled' : ''}>${it.en || o.en ? U.esc(FR.typo(o.t)) : fr(o.t)}</button>${ch != null ? `<div class="why">${o.ok ? '✓' : '✗'} ${U.esc(FR.typo(o.why))}</div>` : ''}</div>`).join('')}</div></div>` + navRow(items, st[ik], a);
      U.$$('[data-c]', el).forEach(b => b.onclick = () => {
        const i = +b.dataset.c; draft.chosen = i;
        const ok = !!it.options[i].ok;
        if (DI.answer(s, it, i, ok)) UI.pPop(PR.rewardActivity(s, 'dire:' + it.id, l.place, ok, 0));
        else { st.ans[it.id].last = i; }
        ST.save(); W.toast(ok, ok ? 'Oui !' : 'Pas tout à fait'); rerender();
      });
    } else {
      const res = draft.res;
      el.innerHTML = head + `<textarea id="dq-in" class="dq-in" rows="${it.kind === 'explain' || it.open ? 4 : 2}" placeholder="${it.kind === 'explain' ? 'French, English or a mix…' : 'Écris en français…'}">${U.esc(draft.text)}</textarea>
        <div class="accents">${ACCENTS.map(c => `<button class="chip" data-acc="${c}">${c}</button>`).join('')}</div>
        <div class="row"><button class="btn" id="dq-check">Check ✓</button>${a && !res ? `<span class="muted small">Your first try: « ${U.esc(a.first)} » ${a.firstOk ? '✓' : '✎'}</span>` : ''}</div>
        ${res ? feedback(it, draft.text, res) : ''}</div>` + navRow(items, st[ik], a);
      const inp = U.$('#dq-in', el);
      inp.oninput = () => { draft.text = inp.value; };
      U.$$('[data-acc]', el).forEach(b => b.onclick = () => { const p = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p) + b.dataset.acc + inp.value.slice(inp.selectionEnd || p); draft.text = inp.value; inp.focus(); inp.selectionStart = inp.selectionEnd = p + 1; });
      U.$('#dq-check', el).onclick = () => {
        draft.text = inp.value.trim();
        if (!draft.text) { inp.classList.add('bad'); return; }
        draft.res = DI.check(it, draft.text);
        if (DI.answer(s, it, draft.text, draft.res.ok)) UI.pPop(PR.rewardActivity(s, 'dire:' + it.id, l.place, draft.res.ok, 0));
        ST.save(); rerender();
      };
    }
    U.$$('[data-q]', el).forEach(b => b.onclick = () => { st[ik] = +b.dataset.q; draft = null; ST.save(); rerender(); });
    const nx = U.$('#dq-next', el); if (nx) nx.onclick = () => { draft = null; if (st[ik] < items.length - 1) { st[ik]++; ST.save(); rerender(); } else finishBlock(s, l, which); };
    const pv = U.$('#dq-prev', el); if (pv) pv.onclick = () => { draft = null; st[ik]--; ST.save(); rerender(); };
    function rerender() { UI.go('p_dire', { id: l.id, tab: which === 'recall' ? 'revient' : 'essaie' }); }
  }
  function navRow(items, i, a) {
    return `<div class="navbar"><button class="btn ghost" id="dq-prev" ${i === 0 ? 'disabled' : ''}>← Back</button><button class="btn next ${a ? 'pulse' : ''}" id="dq-next" ${a ? '' : 'disabled'}>${i < items.length - 1 ? 'Next question →' : 'Finish →'}</button></div>`;
  }
  function feedback(it, text, res) {
    const li = (arr, cls, icon) => arr.length ? `<ul class="fb-list ${cls}">${arr.map(x => `<li>${icon} ${U.esc(FR.typo(x))}</li>`).join('')}</ul>` : '';
    const accepts = (it.accept || []).map(x => `<li>${fr(x.fr)} ${say(x.fr, 'mini')}<div class="muted small">${U.esc(FR.typo(x.means))}</div></li>`).concat((it.others || []).map(([f, m]) => `<li>${fr(f)} ${say(f, 'mini')}<div class="muted small">${U.esc(FR.typo(m))}</div></li>`));
    let html = `<div class="dfb ${res.ok ? 'ok' : 'fix'}"><div class="you">You wrote: « ${U.esc(text)} »</div>`;
    if (res.exact) html += `<p class="fb-head">✓ That’s natural French. ${U.esc(FR.typo(res.exact.means))}</p>`;
    else if (it.kind === 'write' && !it.open) html += `<p class="fb-head">${res.ok ? '✓ The key choices are right.' : 'Close: here is what to change.'}</p>`;
    if (res.good.length) html += `<h4>What you got right</h4>` + li(res.good, 'good', '✓');
    if (res.fix.length) html += `<h4>${it.kind === 'explain' ? 'To make it clearer (or right)' : 'Fixes'}</h4>` + li(res.fix, 'fix', '✎');
    if (res.notes.length) html += `<h4>Notes</h4>` + li(res.notes, 'notes', '💡');
    if (accepts.length) html += `<h4>${res.exact ? 'Other versions that work, and what each means' : 'Versions that work, and what each means'}</h4><ul class="fb-list ways">${accepts.join('')}</ul>`;
    if (it.ways) html += `<h4>Three ways to answer, depending on the child</h4><ul class="fb-list ways">${it.ways.map(([lab, f, why]) => `<li><b>${U.esc(lab)}:</b> ${fr(f)} ${say(f, 'mini')}<div class="muted small">${U.esc(FR.typo(why))}</div></li>`).join('')}</ul>`;
    if (it.model) html += `<h4>${it.kind === 'explain' ? 'A model explanation' : 'Model sentences'}</h4><ul class="fb-list ways">${it.model.map(m => `<li>${/^English/.test(m) ? U.esc(FR.typo(m)) : fr(m) + ' ' + say(m, 'mini')}</li>`).join('')}</ul>`;
    if (it.selfCheck) html += `<h4>Check yourself</h4><ul class="fb-list">${it.selfCheck.map(c => `<li>☐ ${U.esc(FR.typo(c))}</li>`).join('')}</ul>`;
    if (it.after) html += `<p class="after">➜ ${U.esc(FR.typo(it.after))}</p>`;
    return html + `<p class="muted small">Want another go? Edit your answer and press Check again (only the first try is scored).</p></div>`;
  }
  function finishBlock(s, l, which) {
    const st = DI.les(s, l.id), S = DI.status(s, l.id);
    if (S.prepared && !st.paid) { st.paid = true; ST.save(); UI.pPop(PR.reward(s, PR.rates.lesson, PR.rates.xpLesson), 'Ready to teach!'); }
    UI.go('p_dire', { id: l.id, tab: which === 'practice' && l.recall.length && S.recallDone < S.recallTotal ? 'revient' : 'seance' });
  }

  // ---------- 5. the 60-minute session (built from the paired children's lesson) ----------
  function sessionTab({ el, s, l, st }) {
    const K = CUR.byId[l.kids];
    const who = DI.taughtTo(l.id);
    let t = 0;
    const rows = K.steps.map(stp => {
      const T = stp.tutor || {};
      const a = t; t += stp.min;
      const reading = stp.type === 'questions' || stp.type === 'histoire' ? readingBlock(stp) : '';
      return `<div class="sess-step"><div class="sess-time">${a}–${t}<small>min</small></div><div class="sess-body">
        <b>${fr(stp.title)}</b> <span class="muted small">· ${U.esc(stp.type)}${stp.core ? '' : ' · optional'}</span>
        ${stp.goal ? `<div class="muted small">${U.esc(stp.goal)}</div>` : ''}
        ${T.fr ? `<div class="ask"><span class="lab">Ask</span> ${fr(T.fr)} ${say(T.fr, 'mini')}</div>` : ''}
        ${T.en ? `<p>${U.esc(FR.typo(T.en))}</p>` : ''}
        ${T.follow ? `<div class="ask follow"><span class="lab">Follow-up</span> ${fr(T.follow)}</div>` : ''}
        ${T.answers && T.answers.length ? `<div class="small"><b>Sample answers:</b> ${T.answers.map(x => fr(x)).join(' · ')}</div>` : ''}
        ${T.hands ? `<div class="small">🧺 ${U.esc(FR.typo(T.hands))}</div>` : ''}
        ${T.easier || T.harder ? `<div class="ezh">${T.easier ? `<div><b>Easier:</b> ${U.esc(FR.typo(T.easier))}</div>` : ''}${T.harder ? `<div><b>Harder:</b> ${U.esc(FR.typo(T.harder))}</div>` : ''}</div>` : ''}
        ${T.why ? `<div class="why">💬 <b>If a child asks “why?”:</b> ${U.esc(FR.typo(T.why))}</div>` : ''}
        ${reading}</div></div>`;
    }).join('');
    const kids = ST.list();
    el.innerHTML = `<div class="session">
      <p><b>${U.esc(K.mission.en)}</b></p>
      <p class="muted">${t} minutes · materials: ${U.esc(FR.typo(K.hands))} · the children’s mission is « ${fr(K.title)} » (unit 7). The tutor drawer in the mission shows the same questions, plus Easier / harder and “Why do we say it that way?”.</p>
      <div class="teach-box"><b>Teach it now with:</b> ${kids.length ? kids.map(k => `<button class="btn small" data-teach="${k.id}">▶ ${U.esc(k.profile.name)}</button>`).join(' ') : '<button class="btn small" id="ds-add">+ Add a child first</button>'}
        <label class="inline"><input type="checkbox" id="ds-taught" ${st.taught || who.length ? 'checked' : ''} ${who.length ? 'disabled' : ''}> Taught${who.length ? ` (mission completed by ${who.map(U.esc).join(', ')})` : ''}</label></div>
      ${K.wordBank ? `<h3>Word bank</h3><table class="swaps">${K.wordBank.map(w => `<tr><td>${fr(w.fr)} ${say(w.fr, 'mini')}</td><td>${U.esc(FR.typo(w.en))}</td></tr>`).join('')}</table>` : ''}
      <h3>Speaking frames by level</h3><ol class="frames-lv">${K.speaking.frames.map((f, i) => `<li><span class="muted small">${['Beginning', 'Developing', 'Expanding', 'Bridging'][i]}:</span> ${fr(f)}</li>`).join('')}</ol>
      <h3>The session, step by step</h3>${rows}
      <h3>Before you start</h3><p>Do your practice for this lesson (tab 3) — it uses the same French the children will hear.</p></div>`;
    U.$$('[data-teach]', el).forEach(b => b.onclick = () => { ST.setActive(b.dataset.teach); UI.startLesson(K.id); });
    const add = U.$('#ds-add', el); if (add) add.onclick = () => UI.go('welcome', { adding: true });
    const tk = U.$('#ds-taught', el);
    tk.onchange = () => {
      st.taught = tk.checked ? new Date().toISOString() : null;
      if (tk.checked && !st.taughtPaid) { st.taughtPaid = true; UI.pPop(PR.reward(s, 80, 100), 'Taught!'); }
      ST.save();
    };
  }
  function readingBlock(stp) {
    const bands = Object.keys(stp.texts);
    return `<details class="reading-all"><summary>Reading passages at every level (${bands.map(b => BAND[b]).join(' · ')})</summary>${bands.map(b => (Array.isArray(stp.texts[b]) ? stp.texts[b] : [stp.texts[b]]).map(tx => `<div class="rp"><b>${BAND[b]}${tx.title ? ' · ' + U.esc(FR.typo(tx.title)) : ''}</b><div class="rtext">${fr(tx.text)} ${say(tx.text, 'mini')}</div><ul class="small">${tx.qs.map(q => `<li>${fr(q.q)} → <i>${U.esc(FR.typo(answerOf(q, tx.text)))}</i></li>`).join('')}</ul></div>`).join('')).join('')}</details>`;
  }
  function answerOf(q, text) {
    if (q.kind === 'vf') return q.ans ? 'Vrai' : 'Faux';
    if (q.kind === 'evidence') return 'sentence: « ' + (ARA.phonics.sentences(text)[q.ev] || '') + ' »';
    if (q.opts) return q.opts[q.ans];
    if (q.pics) { const p = q.pics[q.ans]; if (/^i:/.test(p)) return 'the picture of a ' + p.slice(2); return ARA.characters[p] ? ARA.characters[p].name : FR.animalOrNP ? FR.animalOrNP(p) : p; }
    return '';
  }

  // ---------- did it stick? ----------
  UI.screens.p_motifs = function (app) {
    const s = me();
    const rows = DI.patterns(s);
    const lab = { new: ['Not practised yet', ''], notback: ['Practised · not back yet', 'mid'], stuck: ['✓ It stuck', 'ok'], again: ['Needs another look', 'warn'] };
    const pct = (x) => x == null ? '—' : Math.round(100 * x) + '%';
    UI.pShell(app, '🧩 My patterns', 'Each pattern is practised once, then comes back in a later lesson on a new topic', () => UI.go('p_home'), `
      <table class="ptable pat-table"><tr><th>Pattern</th><th>Learned in</th><th>First practice</th><th>Comes back in</th><th>Status</th></tr>
      ${rows.map(r => `<tr><td><button class="linkish" data-open="${r.lesson.id}">${U.esc(FR.typo(r.focus.title))}</button></td><td>${r.lesson.n} · ${U.esc(r.lesson.say)}</td><td>${pct(r.first)}</td><td>${r.backIn.length ? r.backIn.map(id => DI.byId[id].n).join(', ') : '<span class="muted">—</span>'}</td><td><span class="stat ${lab[r.status][1]}">${lab[r.status][0]}</span></td></tr>`).join('')}</table>
      <p class="muted">“It stuck” = you got the pattern right on the first try when it came back on a different topic. “Needs another look” = review that lesson’s French before teaching it again.</p>`);
    U.$$('[data-open]').forEach(b => b.onclick = () => UI.go('p_dire', { id: b.dataset.open, tab: 'francais' }));
  };
})(typeof window !== 'undefined' ? window : globalThis);
