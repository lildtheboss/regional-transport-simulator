/* PARLER — one recurring speaking lesson in a mission (« Raconte la suite »…), played one prompt at a time from the bank
   (js/engine/parler.js, content/parler.js). ★ prompts are checked on screen (a tap or an order). The others are
   spoken: the tutor listens and marks Independent / With help / Try again in the drawer, and the mark decides the next
   prompt. The child's screen is French only and silent; sample answers, criteria and notes are in the drawer only. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts, P = ARA.parler, ST = ARA.store;

  const itemOf = (st) => st && st.cur && P.byId[st.lesson] ? P.byId[st.lesson].byId[st.cur.id] : null;
  const DOLL = { skin: '#e0ac69', hair: 'bun', hairColor: '#7a4a24', expr: 'sourire' };
  const portrait = (who) => ARA.characters[who] ? `<div class="pl-who">${A.person(ARA.characters[who], { vb: '40 0 120 120' })}</div>` : '';
  const one = (spec, o) => {
    if (spec === '?') return `<div class="card pl-card pl-secret">?</div>`;
    return `<div class="card pl-card ${spec && spec.scene ? 'wide' : ''} ${o.cls || ''}" ${o.attr || ''}>${W.pic(spec)}${o.n ? `<span class="pl-n">${o.n}</span>` : ''}${o.cross ? '<span class="pl-cross" aria-hidden="true"></span>' : ''}</div>`;
  };
  // what is on the screen: acts (with → or +), pictures, a character, the weather, a doll, a strip, a scene
  function block(show, o) {
    show = show || {}; o = o || {};
    if (show.scene) return `<div class="pl-scene">${W.storyScene(show.scene, ST.active())}</div>`;
    if (show.strip) return `<div class="pl-strip">${show.strip.map((pn, i) => (i ? `<span class="pl-join">${show.join === 'avec' ? '+' : '→'}</span>` : '') +
      `<div class="card pl-panel">${o.numbered ? `<span class="pl-n">${i + 1}</span>` : ''}${block(pn, { inner: true })}</div>`).join('')}</div>`;
    let h = '';
    if (show.who) h += portrait(show.who);
    if (show.wx) h += `<div class="pl-wx">${A.wxIcon(show.wx)}</div>`;
    if (show.words) h += show.words.map(w => `<div class="card pl-card pl-word">${W.words(w)}</div>`).join('');
    if (show.acts) h += show.acts.map((a, i) => (i && show.join ? `<span class="pl-join">${show.join === 'avec' ? '+' : '→'}</span>` : '') + `<div class="card pl-card pl-act">${A.action(a)}</div>`).join('');
    if (show.pics) h += show.pics.map((p, i) => one(p, { n: (show.numbered && o.numbered) ? i + 1 : 0, cross: show.cross === i, cls: o.dress && p !== '?' ? 'pl-dress' : '', attr: o.dress && p !== '?' ? `data-w="${U.esc(p)}"` : '' })).join('');
    return o.inner ? `<div class="pl-row inner">${h}</div>` : `<div class="pl-row">${h}</div>`;
  }
  const doll = (worn) => `<div class="pl-doll">${A.person(Object.assign({}, DOLL, { outfit: worn || [] }), { vb: '-6 -8 212 312' })}</div>`;

  /* who says the ★ line on screen: the mission's character, the child (« À qui est-ce que je parle ? ») or nobody
     visible (« Qui parle ? ») */
  const speaker = (step, it) => it.voice === 'anon' || it.voice === 'self' ? it.voice : (step.bridge && ARA.characters[step.bridge.who] ? step.bridge.who : 'lila');
  const face = (who) => who === 'anon' ? '<div class="pl-who pl-anon">?</div>'
    : who === 'self' ? `<div class="pl-who">${A.person(Object.assign({}, (ST.active().profile || {}).avatar || DOLL, { expr: 'sourire' }), { vb: '40 0 120 120' })}</div>` : portrait(who);
  ACT.parler = {
    block: block,   // an answer card (pictures, actions, a character, words), also used by the quiz
    /* the child's instruction; {who} = the name of the character speaking (« Touche ce que Madame Lila cherche. ») */
    prompt(step, it) { const w = speaker(step, it); return it.prompt.replace(/\{who\}/g, ARA.characters[w] ? ARA.characters[w].name : 'mon ami'); },
    /* the mission's character introduces the step; a ★ prompt's line is on screen, said by its speaker: the tutor reads
       it aloud at K, the child reads it from Grade 1 (no hidden instruction) */
    lines(step, it) {
      const br = step.bridge, w = it.line ? speaker(step, it) : null;
      const say = w ? `<p class="pl-say">${W.words(it.say)}</p>` : '';
      if (br && w === br.who) return `<div class="pl-bridge has-say">${portrait(br.who)}<div class="pl-bub"><p class="pl-ctx">${W.words(br.fr)}</p>${say}</div></div>`;
      return (br ? `<div class="pl-bridge">${portrait(br.who)}<p>${W.words(br.fr)}</p></div>` : '') + (w ? `<div class="pl-bridge pl-line">${face(w)}<div class="pl-bub">${say}</div></div>` : '');
    },
    free: true,
    init: (step) => ({ lesson: step.lesson || 'suite', round: null, cur: null, g: null, done: null }),
    /* the next prompt: a new round when there is none (or the Speaking level changed), then P.pick */
    ensure(step, st, api) {
      const g = P.gradeOf(api.s);
      if (!st.round || st.g !== g) { st.g = g; st.round = P.newRound(st.roundLen || P.ROUND); st.cur = null; st.done = null; }
      if (!st.cur && !st.done) {
        const c = P.pick(api.s, st.lesson, g, st.round, { review: !!st.review, ctx: step.ctx });
        if (c) { c.tries = 0; c.seq = []; c.worn = []; c.revealed = false; st.cur = c; }
        else { st.done = st.round.ended; api.complete(); }
        api.save();
      }
    },
    render(el, step, st, api) {
      ACT.parler.ensure(step, st, api);
      const bank = P.byId[st.lesson];
      const dots = st.round ? `<div class="round-dots">${Array.from({ length: st.round.n }, (_, i) => `<span class="${i < st.round.k ? 'on' : i === st.round.k && !st.done ? 'cur' : ''}"></span>`).join('')}</div>` : '';
      if (st.done) {
        const hist = st.round.hist, all = hist.length && hist.every(x => x.res === 'indep');
        const msg = st.done === 'exhausted' ? 'Tu as fait toutes les questions ! On révise ?' : W.endMsg('Bravo ! Tu as raconté la suite.', all);
        el.innerHTML = `<div class="parler">${dots}<div class="done-panel ${all ? 'all-ok' : 'some-miss'}"><p class="rq">${W.words(msg)}</p>
          <div class="row center"><button class="btn" id="pl-again">${st.done === 'exhausted' ? 'On révise' : 'Encore'}</button></div></div></div>`;
        U.$('#pl-again', el).onclick = () => { st.review = st.done === 'exhausted'; st.round = null; st.done = null; api.save(); api.rerender(); };
        return;
      }
      const it = itemOf(st), cur = st.cur;
      if (!it) { el.innerHTML = '<div class="parler"><p class="error">?</p></div>'; return; }
      const sup = cur.support, numbered = sup === 'frame' || sup === 'more';
      const showFrame = it.frame && (sup === 'frame' || sup === 'more');
      let body = '';
      const dress = it.show && it.show.dress;
      if (it.choose) body = (it.show ? block(it.show) : '') + `<div class="opts pl-opts n${it.choose.opts.length}">${it.choose.opts.map((o, i) => `<button class="opt pl-opt" data-i="${i}">${block(Object.assign({ join: 'puis' }, o))}</button>`).join('')}</div>`;
      else if (it.order) {
        const ord = U.rng(U.hash(it.id + '|' + st.round.id)).shuffle(it.order.map((_, i) => i));
        body = `<div class="pl-dollrow">${doll(cur.seq.map(i => it.order[i]))}<div class="pl-row pl-order">${ord.map(i => { const k = cur.seq.indexOf(i);
          return `<button class="card pl-card pl-ord ${k >= 0 ? 'on' : ''}" data-o="${i}">${W.pic(it.order[i])}${k >= 0 ? `<span class="pl-n">${k + 1}</span>` : ''}</button>`; }).join('')}</div></div>`;
      } else if (it.show && it.show.doll) body = `<div class="pl-dollrow">${doll(cur.worn)}${block(it.show, { numbered, dress })}</div>`;
      else body = block(it.show, { numbered });
      const rv = it.reveal && cur.revealed ? `<div class="pl-reveal"><span class="pl-new">Nouveau !</span>${/[A-Za-z]{3,} (the|and|you|it)\b|\(/.test(it.reveal.say) ? '' : `<p class="pl-rvsay">${W.words(it.reveal.say)}</p>`}${block(it.reveal.show, { numbered: true })}</div>` : '';
      const oral = !it.choose && !it.order;
      el.innerHTML = `<div class="parler" data-item="${it.id}" data-step="${it.step}" data-support="${sup}">
        <div class="rd-head"><span class="rd-stars" aria-label="Étape">${P.STARS[it.step]}</span>${dots}</div>
        ${ACT.parler.lines(step, it, api)}
        <p class="prompt">${W.words(ACT.parler.prompt(step, it))}</p>${body}${rv}${showFrame ? W.frame(it.frame) : ''}
        ${oral ? '<p class="speak-note">Parle avec ton tuteur ou ta tutrice.</p>' : ''}</div>`;
      // ★ a tap: right the first time = independent, right after a miss = with help, two misses = the answer is shown
      if (it.choose) {
        const lock = W.roundLock();
        U.$$('.pl-opt', el).forEach(b => b.onclick = () => {
          if (lock.busy()) return;
          const i = +b.dataset.i;
          if (i === it.choose.ans) { lock.done = true; b.classList.add('right'); W.toast(true, W.praise(it.model)); ACT.parler.finish(step, st, api, cur.tries ? 'help' : 'indep', 'tap'); return; }
          lock.hold(); cur.tries++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600);
          if (cur.tries >= W.TRIES) { lock.done = true; W.showAnswer(U.$(`.pl-opt[data-i="${it.choose.ans}"]`, el)); ACT.parler.finish(step, st, api, 'miss', 'tap', 1900); return; }
          api.save(); api.wrong(it.hint.fr);
        });
      }
      if (it.order) {
        const lock = W.roundLock();
        U.$$('.pl-ord', el).forEach(b => b.onclick = () => {
          if (lock.busy()) return;
          const i = +b.dataset.o;
          if (cur.seq.indexOf(i) >= 0) return;
          if (i === cur.seq.length) {
            cur.seq.push(i); api.save();
            if (cur.seq.length === it.order.length) { lock.done = true; W.toast(true, W.praise(it.model)); api.rerender(); ACT.parler.finish(step, st, api, cur.tries ? 'help' : 'indep', 'tap'); }
            else api.rerender();
            return;
          }
          lock.hold(); cur.tries++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600);
          if (cur.tries >= W.TRIES) { lock.done = true; cur.seq = it.order.map((_, k) => k); W._quiet = Date.now() + 2600; W._shownAt = Date.now(); W.toast('info', 'Voici le bon ordre.'); api.save(); api.rerender(); ACT.parler.finish(step, st, api, 'miss', 'tap', 1900); return; }
          api.save(); api.wrong(it.hint.fr);
        });
      }
      // ★★: the tutor follows the child's directions by touching the cards (the doll gets dressed)
      if (dress) U.$$('.pl-dress', el).forEach(b => b.onclick = () => { const w = b.dataset.w, k = cur.worn.indexOf(w); if (k >= 0) cur.worn.splice(k, 1); else cur.worn.push(w); api.save(); api.rerender(); });
    },
    /* one turn is over: record it, then the next prompt */
    finish(step, st, api, res, how, ms) {
      const it = itemOf(st); if (!it) return;
      const out = P.mark(api.s, st.lesson, st.g, st.round, st.cur, res, how);
      const s = api.s, c = ARA.ui.context();
      if (how === 'oral') {
        ST.logObs(s, { session: c && c.cur ? c.cur.sessionId : null, lessonId: c ? c.lesson.id : null, stepId: step.id, title: step.title, mark: res === 'miss' ? 'revisit' : res, speak: st.g,
          parler: { lesson: st.lesson, id: it.id, step: it.step, support: st.cur.support }, review: { kind: 'chunk', fr: it.model } });
      }
      if (res === 'indep' && ST.awardStar(s, 'parler:' + it.id, 'parole') && ARA.ui.starBurst) ARA.ui.starBurst('parole');
      const pay = { indep: [10, 15], help: [5, 8], miss: [2, 3] }[res];
      if (pay && ARA.ui.coinPop) ARA.ui.coinPop(ARA.progress.reward(s, pay[0], pay[1]));
      st.last = { id: it.id, res: res, advanced: out.advanced };
      st.cur = null; api.save();
      api.next(ms || 900);
    },
    /* the tutor's marks for a spoken turn (the drawer shows these instead of the general marks) */
    marks: (step, st) => !st.done,
    mark(step, st, api, mark) {
      const res = { indep: 'indep', help: 'help', revisit: 'miss', miss: 'miss' }[mark], it = itemOf(st);
      if (!res || !it || it.choose || it.order) return false;   // a ★ prompt is checked on the screen
      W.toast(res === 'miss' ? 'info' : true, { indep: 'Bravo !', help: 'Oui ! On continue.', miss: 'On essaie autrement.' }[res]);
      ACT.parler.finish(step, st, api, res, 'oral');
      return true;
    },
    /* the tutor sets the child's step (Start n★): the current prompt is put back and the next one is at that step */
    setStep(step, st, api, n) {
      const g = st.g != null ? st.g : P.gradeOf(api.s);
      P.setStep(api.s, st.lesson, g, n);
      if (st.round) { if (st.cur) st.round.used = st.round.used.filter(id => id !== st.cur.id); st.round.next = null; st.round.ended = null; }
      st.cur = null; st.done = null; st._done = false;
    },
    answers: (step, st) => { const it = itemOf(st); return it ? [it.model].concat(it.alt || []) : []; },
    text: (step, st) => { const it = itemOf(st); return it ? it.prompt : ''; },
    tutorButtons(step, st) {
      const it = itemOf(st), b = [];
      if (it && it.reveal) b.push({ id: 'reveal', label: st.cur.revealed ? 'Hide the new information' : 'Reveal the new information', fn: (x) => { x.cur.revealed = !x.cur.revealed; } });
      b.push({ id: 'len', label: 'Round length: ' + ((st.round && st.round.n) || P.ROUND) + ' → ' + P.ROUNDS[(P.ROUNDS.indexOf((st.round && st.round.n) || P.ROUND) + 1) % P.ROUNDS.length],
        fn: (x) => { const n = P.ROUNDS[(P.ROUNDS.indexOf((x.round && x.round.n) || P.ROUND) + 1) % P.ROUNDS.length]; x.roundLen = n; if (x.round) x.round.n = Math.max(n, x.round.k + (x.cur ? 1 : 0)); } });
      return b;
    },
    tutorInfo(step, st) {
      const it = itemOf(st), s = ST.active(), g = st.g != null ? st.g : P.gradeOf(s), bank = P.byId[st.lesson];
      const R = P.state(s, st.lesson, g), cov = P.coverage(s, st.lesson, g);
      const head = `<p class="small"><b>${U.esc(bank.title)}</b> · ${['K', 'Grade 1', 'Grade 2', 'Grade 3'][g]} (Speaking level) · linking words: ${bank.words[g].map(w => '« ' + w + ' »').join(', ')}</p>
        <p class="small">Child’s step: <b>${P.STARS[R.step]}</b> ${P.STEP_EN[R.step]}${R.top ? ' · top step mastered' : ''} · seen ${cov.seen}/${cov.total} · ${cov.byStep.map(x => P.STARS[x.step].length + '★ ' + x.seen + '/' + x.total).join(' · ')}</p>
        <div class="row">${[1, 2, 3, 4, 5].map(n => `<button class="chip ${R.step === n ? 'on' : ''}" data-plstep="${n}">Start ${n}★</button>`).join('')}</div>`;
      if (!it) return head + (st.done ? `<p>Round over (${st.done === 'exhausted' ? 'no unused prompt left: review offered' : 'all turns played'}).</p>` : '');
      const why = { 'after-help': 'Same step, a different prompt, with LESS help than last time: wait, then point to one picture only.', scaffold: 'Scaffold after a miss: one step lower, frame shown. Model it first.', revisit: 'Revisit: the step missed earlier, in a different context.', adjacent: 'The step’s prompts are used up in this round: a neighbouring step.' }[st.cur.why] || '';
      const br = step.bridge ? `<p class="small"><b>In the story:</b> « ${U.esc(FR.typo(step.bridge.fr))} » <span class="muted">${U.esc(step.bridge.en || '')}</span></p>` : '';
      return head + br + `<div class="say"><span class="lab">${it.line ? (g === 0 ? 'On screen: read the bubble aloud, then the child touches' : 'On screen: the child reads the bubble (help with a word if needed), then touches') : it.choose || it.order ? 'Say (then the child touches)' : 'Say'}</span> ${U.esc(FR.typo(it.say))}</div>
        ${it.reveal ? `<div class="say"><span class="lab">Then reveal (« Reveal » also shows it on screen)</span> ${U.esc(FR.typo(it.reveal.say))}</div>` : ''}
        <p class="small"><b>${P.STARS[it.step]}</b> ${P.STEP_EN[it.step]} · ${U.esc(it.kind)} · ${U.esc(it.id)}${why ? `<br><i>${U.esc(why)}</i>` : ''}</p>
        <p><b>Success:</b> ${U.esc(it.crit)}</p>
        <p><b>Model:</b> « ${U.esc(FR.typo(it.model))} »${(it.alt || []).length ? `<br><span class="muted">Also fine: ${it.alt.map(a => '« ' + U.esc(FR.typo(a)) + ' »').join(' · ')}</span>` : ''}</p>
        <p><b>Hint:</b> « ${U.esc(FR.typo(it.hint.fr))} » <span class="muted">${U.esc(it.hint.en)}</span></p>`;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
