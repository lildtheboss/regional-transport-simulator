/* Atelier du tuteur — the tutor's own grammar practice (hidden unless enabled in Tutor settings → Levels). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, ST = ARA.store, CJ = ARA.conj, UI = ARA.ui;
  const AT = () => ARA.atelier;
  const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'ë', '’'];

  function stats() { const w = ST.db().tutor.workshop; w.byTopic = w.byTopic || {}; return w; }

  let atelierFrom = null;
  UI.screens.atelier = function (app, p) {
    if (p && p.from) atelierFrom = p.from;
    const w = stats();
    app.innerHTML = `<div class="tutorscreen atelier"><header class="topbar"><button class="icon-btn" id="a-back">←</button><div class="title"><b>Atelier du tuteur</b><span class="loc">Your own practice · ${w.correct}/${w.answered} correct overall</span></div></header>
      <div style="max-width:1000px;margin:0 auto">
      <p>Short explanations in English with French examples, a verb-table explorer and endless generated practice. Your scores are kept on this device (and in backups). Students never see this area.</p>
      <div class="row"><button class="btn" id="a-me">📊 My progress</button><button class="btn" id="a-smart">🔁 Review my weak spots</button><button class="btn ghost" id="a-mix">Mixed review (all tenses)</button><button class="btn ghost" id="a-tables">Verb tables</button></div>
      ${AT().topics.map(t => { const s = w.byTopic[t.id] || { a: 0, c: 0 }; return `<button class="topic btn block ghost" data-t="${t.id}"><b>${U.esc(t.title)}</b> <span class="muted">— ${U.esc(t.intro.slice(0, 90))}… ${s.a ? `· ${s.c}/${s.a}` : ''}</span></button>`; }).join('')}
      </div></div>`;
    U.$('#a-back').onclick = () => atelierFrom === 'parcours' ? UI.go('p_home') : UI.go('tutor', { tab: 'levels' });
    U.$$('[data-t]').forEach(b => b.onclick = () => UI.go('atelierTopic', { id: b.dataset.t }));
    U.$('#a-mix').onclick = () => UI.go('atelierTopic', { id: '_mix' });
    U.$('#a-tables').onclick = () => UI.go('atelierTables', {});
    U.$('#a-me').onclick = () => UI.go('myProgress');
    U.$('#a-smart').onclick = () => UI.go('atelierTopic', { id: '_smart' });
  };

  UI.screens.atelierTables = function (app, p) {
    const verbs = Object.keys(CJ.verbs).sort((a, b) => a.localeCompare(b, 'fr'));
    const inf = p.verb || 'aller';
    const g = p.g || 'm';
    const v = CJ.verbs[inf];
    const rows = Object.keys(CJ.tenses).map(t => { const tab = CJ.table(inf, t, g); return `<tr><th>${U.esc(CJ.tenses[t].fr)}<br><span class="muted small">${U.esc(CJ.tenses[t].en)}</span></th><td>${tab.map(f => f ? U.esc(f.text) : '<span class="muted">—</span>').join('<br>')}</td></tr>`; }).join('');
    app.innerHTML = `<div class="tutorscreen atelier"><header class="topbar"><button class="icon-btn" id="a-back">←</button><div class="title"><b>Verb tables</b><span class="loc">${U.esc(inf)} — ${U.esc(v.en)} · auxiliary: ${CJ.aux(v)} · participle: ${U.esc(CJ.pp(v))} · present participle: ${U.esc(CJ.participePresent(v))}</span></div></header>
      <div style="max-width:1000px;margin:0 auto"><label>Verb</label><select id="a-verb">${verbs.map(x => `<option ${x === inf ? 'selected' : ''}>${U.esc(x)}</option>`).join('')}</select>
      <label class="inline"><input type="checkbox" id="a-fem" ${g === 'f' ? 'checked' : ''}> Feminine subject (elle / elles, agreement with être)</label>
      <table>${rows}</table></div></div>`;
    U.$('#a-back').onclick = () => UI.go('atelier');
    U.$('#a-verb').onchange = (e) => UI.go('atelierTables', { verb: e.target.value, g: g });
    U.$('#a-fem').onchange = (e) => UI.go('atelierTables', { verb: inf, g: e.target.checked ? 'f' : 'm' });
  };

  // ----- question generation -----
  function pickWeighted(rng, items, weight) { const ws = items.map(weight); const tot = ws.reduce((a, b) => a + b, 0); let x = rng() * tot; for (let i = 0; i < items.length; i++) { x -= ws[i]; if (x <= 0) return items[i]; } return items[items.length - 1]; }
  // "Review my weak spots": favour tenses below 85% and due verbs
  function smartTopic(rng) {
    const w = stats(); w.items = w.items || {};
    const all = Object.keys(CJ.tenses);
    const tense = pickWeighted(rng, all, t => { const it = w.items['tense:' + t]; if (!it) return 2; const acc = it.hist.reduce((a, b) => a + b, 0) / Math.max(1, it.hist.length); return 0.5 + 5 * (1 - acc) + ((it.due || 0) <= Date.now() ? 1 : 0); });
    const weakVerbs = Object.keys(w.items).filter(k => k.indexOf('verb:') === 0 && w.items[k].box <= 2).map(k => k.slice(5)).filter(v => CJ.verbs[v]);
    return { id: '_smart', title: 'Review my weak spots', tenses: [tense], verbs: weakVerbs.length && rng() < 0.5 ? weakVerbs : null, drills: ['conj', 'conj', 'identify'] };
  }
  function makeQuestion(topic0, rng) {
    const topic = topic0.id === '_smart' ? smartTopic(rng) : topic0;
    const q = makeQ(topic, rng);
    q.topic = topic0.id;
    return q;
  }
  function makeQ(topic, rng) {
    const drills = topic.drills || ['conj', 'identify'];
    const kind = rng.pick(drills);
    const verbs = (topic.verbs || Object.keys(CJ.verbs)).filter(x => CJ.verbs[x]);
    if (kind === 'choose') {
      const it = rng.pick(AT().choose[topic.chooseSet]);
      return { kind, prompt: it.s, answer: { text: it.a, alts: [] }, options: rng.shuffle(it.o), why: it.why || '' };
    }
    if (kind === 'aux') {
      /* Always a full sentence: monter, descendre, sortir, rentrer and passer take être when they mean movement of the
         subject and avoir when they have a direct object (Hier, elle est sortie / Hier, elle a sorti le chien). */
      const it = rng.pick(AT().auxSentences);
      return { kind, meta: { tense: 'passe_compose', verb: it.v }, prompt: it.s, answer: { text: it.a, alts: [] }, options: it.o.slice(), why: it.why };
    }
    if (kind === 'ppr') {
      const inf = rng.pick(verbs);
      const f = CJ.participePresent(CJ.verbs[inf]);
      const opts = U.uniq([f, inf.replace(/(er|ir|re|oir)$/, 'ant'), 'en ' + f, CJ.pp(CJ.verbs[inf])]).slice(0, 4);
      return { kind, prompt: 'Participe présent of « ' + inf + ' »', answer: { text: f, alts: [] }, options: rng.shuffle(opts), why: 'Nous form of the present minus -ons, plus -ant (except étant, ayant, sachant).' };
    }
    const tenses = topic.tenses.length ? topic.tenses : ['present'];
    let tense = rng.pick(tenses), inf, i, f, g = 'm', guard = 0;
    do {
      inf = rng.pick(verbs); i = tense === 'imperatif' ? rng.pick([1, 3, 4]) : rng.int(0, 5);
      g = (CJ.verbs[inf].aux === 'etre' && (i === 2 || i === 5) && rng() < 0.5) ? 'f' : 'm';
      f = CJ.form(inf, tense, i, g);
    } while (!f && guard++ < 30);
    if (kind === 'identify') {
      // Prefer a form that belongs to one tense only (il dit and je finis are both présent and passé simple).
      let valid = CJ.tensesOf(inf, f.text, i, g), tries = 0;
      while (valid.length > 1 && tries++ < 25) {
        const inf2 = rng.pick(verbs), i2 = rng.int(0, 5), g2 = (CJ.verbs[inf2].aux === 'etre' && (i2 === 2 || i2 === 5) && rng() < 0.5) ? 'f' : 'm', f2 = CJ.form(inf2, tense, i2, g2);
        if (!f2) continue;
        const v2 = CJ.tensesOf(inf2, f2.text, i2, g2);
        if (v2.length === 1) { inf = inf2; i = i2; g = g2; f = f2; valid = v2; }
      }
      const all = Object.keys(CJ.tenses).filter(t => t !== 'imperatif');
      // If the isolated form is still ambiguous, every tense it can be is accepted (and said so).
      const opts = rng.shuffle(U.uniq([tense].concat(rng.sample(all.filter(t => valid.indexOf(t) < 0), 3)))).map(t => CJ.tenses[t].fr);
      const alts = valid.filter(t => t !== tense).map(t => CJ.tenses[t].fr);
      return { kind, prompt: 'Which tense is « ' + f.text + ' » ?', answer: { text: CJ.tenses[tense].fr, alts }, options: opts,
        why: '« ' + inf + ' » (' + CJ.verbs[inf].en + '), ' + valid.map(t => CJ.tenses[t].fr).join(' or ') + (valid.length > 1 ? ' — on its own this form can be either, so both are right.' : '.'), meta: { tense, verb: inf } };
    }
    // vous + être: either say who « vous » is (then one agreement is right) or leave it open (all four are right)
    let who = '';
    if (i === 4 && CJ.verbs[inf].aux === 'etre' && /passe_compose|plus_que_parfait|futur_anterieur|conditionnel_passe/.test(tense) && rng() < 0.6) {
      const A = rng.pick(AT().vousAddressees); g = A.g; f = CJ.form(inf, tense, 4, A.g, A.n); who = ' (' + A.label + ')';
    }
    // conj: build distractors from other tenses / persons (never another form that is also right)
    const right = [f.text].concat(f.alts || []).map(CJ.norm);
    const others = U.uniq(Object.keys(CJ.tenses).map(t => CJ.form(inf, t, i, g)).filter(Boolean).map(x => x.text).filter(x => right.indexOf(CJ.norm(x)) < 0));
    if (who) { const wrongAgr = ['m', 'f'].map(g2 => ['sg', 'pl'].map(n2 => CJ.form(inf, tense, 4, g2, n2).text)).flat().filter(x => right.indexOf(CJ.norm(x)) < 0); others.unshift.apply(others, wrongAgr.slice(0, 2)); }
    const subj = tense === 'imperatif' ? ['', 'tu', '', 'nous', 'vous', ''][i] + ' (impératif)' : (g === 'f' && i === 2 ? 'elle' : g === 'f' && i === 5 ? 'elles' : CJ.subjects[i]) + who;
    const distract = who ? others.slice(0, 2).concat(rng.sample(others.slice(2), 1)) : rng.sample(others, 3);
    return { kind, meta: { tense, verb: inf }, prompt: inf + ' · ' + subj + ' · ' + CJ.tenses[tense].fr, answer: f, options: rng.shuffle([f.text].concat(distract)), why: (who ? 'Agreement follows who « vous » is' + who + '. ' : (i === 4 && f.alts && f.alts.length > 1 ? 'Nothing says who « vous » is, so allé / allée / allés / allées-type agreements are all right. ' : '')) + CJ.table(inf, tense, g).filter(Boolean).map(x => x.text).join(' · ') };
  }

  UI.screens.atelierTopic = function (app, p) {
    const topic = p.id === '_mix' ? { id: '_mix', title: 'Mixed review', tenses: Object.keys(CJ.tenses), verbs: null, drills: ['conj', 'identify'], intro: 'Questions from every tense.', how: [], uses: [], examples: [] }
      : p.id === '_smart' ? { id: '_smart', title: 'Review my weak spots', tenses: [], intro: 'Questions weighted toward the tenses and verbs you miss most, plus anything due for spaced review.', how: [], uses: [], examples: [] }
      : AT().topics.find(t => t.id === p.id);
    const rng = U.rng(Date.now() % 100000);
    const st = { q: makeQuestion(topic, rng), mode: 'type', feedback: null, n: 0, ok: 0, showInfo: p.id !== '_mix' };
    const draw = () => {
      const q = st.q;
      const typed = st.mode === 'type' && q.kind === 'conj';
      app.innerHTML = `<div class="tutorscreen atelier"><header class="topbar"><button class="icon-btn" id="a-back">←</button><div class="title"><b>${U.esc(topic.title)}</b><span class="loc">This round: ${st.ok}/${st.n}</span></div></header>
        <div style="max-width:1000px;margin:0 auto">
        <button class="btn small ghost" id="a-info">${st.showInfo ? 'Hide explanation' : 'Show explanation'}</button>
        ${st.showInfo ? `<div class="topic"><p>${U.esc(topic.intro)}</p>${topic.how.length ? '<h4>How to form it</h4><ul>' + topic.how.map(h => `<li>${U.esc(h)}</li>`).join('') + '</ul>' : ''}${topic.uses.length ? '<h4>When to use it</h4><ul>' + topic.uses.map(h => `<li>${U.esc(h)}</li>`).join('') + '</ul>' : ''}${topic.examples.length ? '<h4>Examples</h4><ul>' + topic.examples.map(e => `<li><b>${U.esc(e[0])}</b> — ${U.esc(e[1])}</li>`).join('') + '</ul>' : ''}</div>` : ''}
        <div class="drill"><p class="muted small">${q.kind === 'conj' ? 'Conjugate (verb · subject · tense)' : q.kind === 'identify' ? 'Identify the tense' : q.kind === 'aux' ? 'Choose the auxiliary' : q.kind === 'ppr' ? 'Present participle' : 'Choose the right form'}</p>
          <p class="qtext">${U.esc(q.prompt)}</p>
          ${typed ? `<input id="a-in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. nous mangions"><div class="chips">${ACCENTS.map(a => `<button class="chip" data-acc="${a}">${a}</button>`).join('')}</div><div class="row"><button class="btn" id="a-check">Check</button><button class="btn small ghost" id="a-mode">Show choices instead</button></div>`
            : `<div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="opt-text">${U.esc(o)}</span></button>`).join('')}</div>${q.kind === 'conj' ? '<button class="btn small ghost" id="a-mode">Type the answer instead</button>' : ''}`}
          ${st.feedback ? `<div class="rv-body ${st.feedback.ok ? '' : 'warn'}"><b>${st.feedback.ok ? '✓ Correct' : '✗ Answer: ' + U.esc(q.answer.text)}</b>${q.answer.alts && q.answer.alts.length && q.kind === 'conj' ? `<br><span class="muted small">Also accepted: ${U.esc(q.answer.alts.join(' / '))}</span>` : ''}<br><span class="small">${U.esc(q.why || '')}</span></div><button class="btn" id="a-next">Next question →</button>` : ''}
        </div></div></div>`;
      U.$('#a-back').onclick = () => UI.go('atelier');
      U.$('#a-info').onclick = () => { st.showInfo = !st.showInfo; draw(); };
      const mode = U.$('#a-mode'); if (mode) mode.onclick = () => { st.mode = st.mode === 'type' ? 'choose' : 'type'; draw(); };
      const inp = U.$('#a-in');
      if (inp) {
        inp.focus();
        U.$$('[data-acc]').forEach(b => b.onclick = () => { const s0 = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, s0) + b.dataset.acc + inp.value.slice(s0); inp.focus(); inp.selectionStart = inp.selectionEnd = s0 + 1; });
        const go = () => { if (st.feedback) return; answer(CJ.check(inp.value, q.answer)); };
        U.$('#a-check').onclick = go;
        inp.onkeydown = (e) => { if (e.key === 'Enter') { if (st.feedback) next(); else go(); } };
      }
      U.$$('.opt').forEach(b => b.onclick = () => { if (st.feedback) return; const o = q.options[+b.dataset.k]; answer(CJ.check(o, q.answer)); });
      const nx = U.$('#a-next'); if (nx) nx.onclick = next;
    };
    const answer = (ok) => {
      st.feedback = { ok }; st.n++; if (ok) st.ok++;
      const w = stats(); w.answered++; if (ok) w.correct++;
      const bt = w.byTopic[topic.id] = w.byTopic[topic.id] || { a: 0, c: 0 }; bt.a++; if (ok) bt.c++;
      w.items = w.items || {};
      const q0 = st.q;
      if (topic.id.charAt(0) !== '_') ARA.progress.record(w.items, 'topic:' + topic.id, ok);
      if (q0.meta && q0.meta.tense) ARA.progress.record(w.items, 'tense:' + q0.meta.tense, ok);
      if (q0.meta && q0.meta.verb) ARA.progress.record(w.items, 'verb:' + q0.meta.verb, ok);
      ST.save(); draw();
    };
    const next = () => { st.q = makeQuestion(topic, rng); st.feedback = null; draw(); };
    draw();
  };
  UI.atelierQuestion = makeQuestion; // exposed for tests
})(typeof window !== 'undefined' ? window : globalThis);
