/* MON PARCOURS ACTIVITIES — the tutor's own lesson steps (English help allowed, audio on tap).
   ARA.adultActs[type].render(el, ctx) with ctx = { s, lesson, step, st, save(), done(firstTry), record(key, ok) }.
   Every French word is a tappable <span class="w"> (English gloss pop-up); 🔊 buttons use the browser's French voice. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, FR = ARA.fr, GL = ARA.gloss, AU = ARA.audio, AD = ARA.adult, W = ARA.widgets;
  const ACTS = ARA.adultActs = {};
  const COLORS = ['#ffd21a', '#8fd3ff', '#ff9cc8', '#9be27a', '#c9a7f5', '#ffb36b'];

  const fr = (t, cls) => GL.wrap(FR.typo(t), cls);
  const say = (t, cls) => AU.btn(FR.typo(t), cls);
  // Word-by-word literal line built from the glossary: "je = I · m’ = me · appelle = call"
  const shortGloss = (w) => { const g = GL.lookup(w); if (!g) return '?'; return g.split(/ — | \/ |; |\(|, /)[0].trim(); };
  const literal = (t) => GL.tokens(FR.typo(t)).filter(x => x.w).map(x => `<span class="lit"><b>${U.esc(x.w)}</b> ${U.esc(shortGloss(x.w))}</span>`).join('');
  const literalShort = (t) => GL.tokens(FR.typo(t)).filter(x => x.w).map(x => shortGloss(x.w)).join(' · ');
  const rngFor = (ctx, salt) => U.rng(U.hash(ctx.lesson.id + ':' + ctx.step.id + ':' + salt + ':' + (ctx.st.seed || 0)));
  const doneBar = (ctx, label) => ctx.st._done ? `<div class="a-done">✓ ${U.esc(label || 'Étape réussie')} — continue with <b>Next →</b></div>` : '';
  ACTS._fr = fr; ACTS._literal = literal; ACTS._literalShort = literalShort; ACTS._say = say;

  // ---------- 1. LES BRIQUES: word groups with meaning, word-by-word, example ----------
  ACTS.briques = {
    render(el, ctx) {
      const st = ctx.st; if (st.lit == null) st.lit = true;
      ctx.lesson.chunks.forEach(c => AD.seeChunk(ctx.s, c.id));
      ctx.save();
      el.innerHTML = `<p class="a-intro">These ready-made word groups do most of the work in real conversations. Tap any French word for its meaning, 🔊 to hear it. Each one is added to <b>Mes briques</b> (your flashcards).</p>
        <label class="inline"><input type="checkbox" id="ab-lit" ${st.lit ? 'checked' : ''}> Show word-by-word meaning</label>
        <div class="bricks">${ctx.lesson.chunks.map((c, i) => `<div class="brick-card" style="--c:${COLORS[i % COLORS.length]}">
          <div class="bc-fr">${fr(c.fr)} ${say(c.fr)}</div>
          <div class="bc-en">${U.esc(c.en)}</div>
          ${st.lit ? `<div class="bc-lit">${literal(c.fr)}</div>` : ''}
          <div class="bc-ex">${fr(c.ex[0])} ${say(c.ex[0], 'mini')}<div class="muted">${U.esc(c.ex[1])}</div></div>
          ${c.note ? `<div class="bc-note">💡 ${U.esc(c.note)}</div>` : ''}</div>`).join('')}</div>
        ${st._done ? doneBar(ctx, 'Briques ajoutées') : '<button class="btn big" id="ab-ok">I’ve read them ✓</button>'}`;
      U.$('#ab-lit', el).onchange = (e) => { st.lit = e.target.checked; ctx.save(); ACTS.briques.render(el, ctx); };
      const ok = U.$('#ab-ok', el); if (ok) ok.onclick = () => ctx.done(true);
    }
  };

  // ---------- 2. ASSOCIE: match French word groups to English ----------
  ACTS.associe = {
    render(el, ctx) {
      const st = ctx.st, cs = ctx.lesson.chunks;
      if (!st.fo) { const r = rngFor(ctx, 'm'); st.fo = r.shuffle(cs.map((_, i) => i)); st.eo = r.shuffle(cs.map((_, i) => i)); st.matched = []; st.miss = {}; st.sel = null; }
      el.innerHTML = `<p class="a-intro">Tap a French group, then its English meaning.</p>
        <div class="match"><div class="mcol">${st.fo.map(i => `<button class="mbtn fr-b ${st.matched.indexOf(i) >= 0 ? 'ok' : ''} ${st.sel === i ? 'sel' : ''}" data-f="${i}" ${st.matched.indexOf(i) >= 0 ? 'disabled' : ''}>${U.esc(FR.typo(cs[i].fr))}</button>`).join('')}</div>
        <div class="mcol">${st.eo.map(i => `<button class="mbtn en-b ${st.matched.indexOf(i) >= 0 ? 'ok' : ''}" data-e="${i}" ${st.matched.indexOf(i) >= 0 ? 'disabled' : ''}>${U.esc(cs[i].en)}</button>`).join('')}</div></div>
        ${doneBar(ctx, 'Tout est associé')}`;
      U.$$('[data-f]', el).forEach(b => b.onclick = () => { st.sel = +b.dataset.f; AU.say(FR.typo(cs[st.sel].fr)); ctx.save(); ACTS.associe.render(el, ctx); });
      U.$$('[data-e]', el).forEach(b => b.onclick = () => {
        if (st.sel == null) { W.toast(false, 'Choose a French group first'); return; }
        const e = +b.dataset.e, f = st.sel;
        if (e === f) {
          st.matched.push(f); st.sel = null;
          if (!st.miss[f]) ctx.record('chunk:' + cs[f].id, true);
          W.toast(true);
          if (st.matched.length === cs.length) { ctx.save(); ctx.done(!Object.keys(st.miss).length); return; }
        } else {
          if (!st.miss[f]) ctx.record('chunk:' + cs[f].id, false);
          st.miss[f] = 1; W.toast(false, '« ' + FR.typo(cs[f].fr) + ' » = ' + cs[f].en.split(' / ')[0] + ' — try again');
        }
        ctx.save(); ACTS.associe.render(el, ctx);
      });
    }
  };

  // ---------- 3. EMPILAGE: how the blocks stack (pattern, step-by-step) ----------
  ACTS.empilage = {
    render(el, ctx) {
      const st = ctx.st, P = ctx.lesson.pattern;
      st.shown = st.shown || P.ex.map(() => 1);
      const slotIdx = {}; P.slots.forEach(([id], i) => { slotIdx[id] = i; });
      el.innerHTML = `<h3 class="pat-name">${U.esc(P.name)}</h3><p class="pat-en">${U.esc(P.en)}</p>
        <div class="legend">${P.slots.map(([id, lab], i) => `<span class="leg" style="--c:${COLORS[i % COLORS.length]}">${U.esc(lab)}</span>`).join('')}</div>
        ${P.ex.map((ex, k) => { const n = st.shown[k]; const all = n >= ex.parts.length; const sent = ex.parts.map(p => p[0]).join(' ');
          return `<div class="stackex"><div class="stack-row">${ex.parts.slice(0, n).map(([t, sl], j) => `<div class="sblock ${j === n - 1 ? 'drop' : ''}" style="--c:${COLORS[slotIdx[sl] % COLORS.length]}"><span class="slab">${U.esc((P.slots[slotIdx[sl]] || [])[1] || '')}</span>${fr(t)}<span class="sgl">${U.esc(literalShort(t))}</span></div>`).join('')}
            ${all ? '' : `<button class="btn small" data-more="${k}">+ next block</button>`}</div>
            ${all ? `<div class="stack-full">${fr(sent)} ${say(sent)}<div class="muted">${U.esc(ex.en)}</div></div>` : ''}</div>`; }).join('')}
        ${st._done ? doneBar(ctx, 'Compris') : '<button class="btn big" id="ae-ok">Got it ✓</button>'}`;
      U.$$('[data-more]', el).forEach(b => b.onclick = () => { st.shown[+b.dataset.more]++; ctx.save(); ACTS.empilage.render(el, ctx); });
      const ok = U.$('#ae-ok', el); if (ok) ok.onclick = () => { st.shown = P.ex.map(e => e.parts.length); ctx.done(true); };
    }
  };

  // ---------- 4. EMPILE: build a French sentence from English (tiles + hint ladder) ----------
  function stackGame(el, ctx, items, st, onSolved, rerender) {
    st.i = st.i || 0; st.res = st.res || {};
    const it = items[st.i];
    const tiles = it.tiles, target = AD.join(tiles);
    const r = st.res[st.i] = st.res[st.i] || (() => { const rr = rngFor(ctx, 'stack' + st.i); const pool = tiles.concat(it.distract || []).map((t, j) => ({ t, j })); return { pool: rr.shuffle(pool).map(x => x.t), built: [], hint: 0, miss: 0, solved: false, bad: -1 }; })();
    const usedIdx = r.built;
    const builtTxt = r.built.map(j => r.pool[j]);
    el.innerHTML = `<div class="stk">
      <div class="stk-head"><span class="muted">Sentence ${st.i + 1} / ${items.length}</span><label class="inline small"><input type="checkbox" id="sg-gl" ${st.gl ? 'checked' : ''}> Show word meanings on tiles</label></div>
      <div class="stk-en">🇬🇧 ${U.esc(it.en)}</div>
      ${r.hint >= 1 && !r.solved ? `<div class="skeleton">${tiles.map((t, j) => `<span class="sk ${j < builtTxt.length && builtTxt[j] === t ? 'ok' : ''}">${U.esc(literalShort(t))}</span>`).join('')}</div><p class="muted small">Hint: ${tiles.length} blocks, in this order (English meaning of each).</p>` : ''}
      ${r.hint >= 3 && !r.solved ? `<div class="stk-answer">Answer: ${fr(target)} ${say(target, 'mini')}</div>` : ''}
      <div class="built ${r.solved ? 'solved' : ''}">${builtTxt.length ? builtTxt.map((t, k) => `<button class="tile in ${r.bad >= 0 && k >= r.bad ? 'bad' : ''}" data-rm="${k}" ${r.solved ? 'disabled' : ''}>${U.esc(FR.typo(t))}</button>`).join('') : '<span class="muted">Tap the blocks below to stack your sentence…</span>'}</div>
      ${r.solved ? `<div class="stk-win">✓ ${fr(target)} ${say(target)}<div class="why">💡 ${U.esc(it.why || '')}</div><div class="bc-lit">${literal(target)}</div></div>` :
        `<div class="pool">${r.pool.map((t, j) => usedIdx.indexOf(j) >= 0 ? '' : `<button class="tile" data-add="${j}">${U.esc(FR.typo(t))}${st.gl ? `<small>${U.esc(literalShort(t))}</small>` : ''}</button>`).join('')}</div>
        ${r.miss && r.bad >= 0 ? `<p class="fb">Not quite: ${r.bad ? 'the first ' + r.bad + ' block' + (r.bad > 1 ? 's are' : ' is') + ' right.' : 'look at the first block again.'}</p>` : ''}
        <div class="row"><button class="btn" id="sg-check" ${builtTxt.length ? '' : 'disabled'}>Check ✓</button><button class="btn ghost" id="sg-hint" ${r.hint >= 3 ? 'disabled' : ''}>💡 Hint ${r.hint}/3</button><button class="btn ghost" id="sg-clear">Clear</button></div>`}
      ${r.solved && st.i < items.length - 1 ? '<button class="btn big" id="sg-next">Next sentence →</button>' : ''}</div>`;
    const redraw = () => { ctx.save(); rerender(); };
    U.$('#sg-gl', el).onchange = (e) => { st.gl = e.target.checked; redraw(); };
    U.$$('[data-add]', el).forEach(b => b.onclick = () => { r.built.push(+b.dataset.add); r.bad = -1; AU.say(FR.typo(r.pool[+b.dataset.add])); redraw(); });
    U.$$('[data-rm]', el).forEach(b => b.onclick = () => { r.built.splice(+b.dataset.rm, 1); r.bad = -1; redraw(); });
    const clr = U.$('#sg-clear', el); if (clr) clr.onclick = () => { r.built = []; r.bad = -1; redraw(); };
    const hint = U.$('#sg-hint', el); if (hint) hint.onclick = () => {
      r.hint = Math.min(3, r.hint + 1);
      if (r.hint === 2) { const j = r.pool.indexOf(tiles[0]); r.built = j >= 0 ? [j] : []; r.bad = -1; }
      redraw();
    };
    const chk = U.$('#sg-check', el); if (chk) chk.onclick = () => {
      const got = AD.join(r.built.map(j => r.pool[j]));
      if (AD.sameAnswer(got, target)) {
        r.solved = true; r.bad = -1;
        if (!r.miss) ctx.record('pat:' + ctx.lesson.id, !r.hint); // only the first attempt counts
        AU.say(FR.typo(target)); W.toast(true);
        if (st.i === items.length - 1) onSolved(Object.values(st.res).every(x => !x.miss && !x.hint));
      } else {
        if (!r.miss) ctx.record('pat:' + ctx.lesson.id, false);
        r.miss++;
        const bt = r.built.map(j => r.pool[j]); let k = 0; while (k < bt.length && AD.sameAnswer(bt[k], tiles[k] || '')) k++;
        r.bad = k;
        if (r.miss >= 2 && r.hint < 1) r.hint = 1;
        W.toast(false);
      }
      redraw();
    };
    const nx = U.$('#sg-next', el); if (nx) nx.onclick = () => { st.i++; redraw(); };
  }
  ACTS.empile = {
    render(el, ctx) {
      const items = ctx.lesson.stacks.slice(0, -1);
      const wrap = () => { el.innerHTML = `<p class="a-intro">Read the English, then stack the French blocks in order. Tap a placed block to remove it. Hints: 1) the English of each block, 2) the first block placed for you, 3) the full answer.</p><div id="sg"></div>${doneBar(ctx, 'Toutes les phrases sont empilées')}`; stackGame(U.$('#sg', el), ctx, items, ctx.st, (ft) => ctx.done(ft), wrap); };
      wrap();
    }
  };

  // ---------- 5. DIALOGUE: choose the right reply ----------
  ACTS.dialogue = {
    render(el, ctx) {
      const st = ctx.st, D = ctx.lesson.dialogue, who = ARA.characters[D.with] || {};
      st.li = st.li || 0; st.wrong = st.wrong || {}; st.missAny = st.missAny || false;
      const pic = ARA.art.person(Object.assign({}, who, { expr: 'sourire' }), { vb: '30 0 140 130' });
      const log = D.lines.slice(0, st.li).map((ln, k) => `<div class="bub them">${fr(ln.t)} ${say(ln.t, 'mini')}<div class="muted small">${U.esc(ln.en)}</div></div><div class="bub me">${fr(ln.r.find(x => x[1])[0])}</div>`).join('');
      const ln = D.lines[st.li];
      let cur = '';
      if (ln) {
        const order = rngFor(ctx, 'd' + st.li).shuffle(ln.r.map((_, i) => i));
        const wr = st.wrong[st.li] || [];
        cur = `<div class="bub them now">${fr(ln.t)} ${say(ln.t)}${st.en ? `<div class="muted small">${U.esc(ln.en)}</div>` : ''}</div>
          <label class="inline small"><input type="checkbox" id="ad-en" ${st.en ? 'checked' : ''}> Show English for what they say</label>
          <p class="muted">Your reply:</p>
          <div class="replies">${order.map(i => { const rp = ln.r[i]; const bad = wr.indexOf(i) >= 0; return `<div class="reply ${bad ? 'bad' : ''}">${fr(rp[0])} ${say(rp[0], 'mini')}${bad ? `<div class="why">✗ ${U.esc(rp[2] || '')}</div>` : `<button class="btn small" data-r="${i}">This one</button>`}</div>`; }).join('')}</div>`;
      }
      el.innerHTML = `<div class="dlg"><div class="dlg-who">${pic}<b>${U.esc(who.name || '')}</b></div><div class="dlg-chat">${log}${cur}</div></div>${doneBar(ctx, 'Conversation réussie')}`;
      const en = U.$('#ad-en', el); if (en) en.onchange = (e) => { st.en = e.target.checked; ctx.save(); ACTS.dialogue.render(el, ctx); };
      U.$$('[data-r]', el).forEach(b => b.onclick = () => {
        // the next line's replies are drawn at once under the finger: ignore a quick second tap (double tap)
        if (Date.now() < (ACTS.dialogue._cool || 0)) return;
        const i = +b.dataset.r, wr = st.wrong[st.li] = st.wrong[st.li] || [];
        if (ln.r[i][1]) {
          ACTS.dialogue._cool = Date.now() + 450;
          if (!wr.length) ctx.record('dlg:' + ctx.lesson.id, true);
          AU.say(FR.typo(ln.r[i][0])); W.toast(true);
          st.li++;
          if (st.li >= D.lines.length) { ctx.save(); ctx.done(!st.missAny); return; }
        } else { if (!wr.length) ctx.record('dlg:' + ctx.lesson.id, false); wr.push(i); st.missAny = true; W.toast(false); }
        ctx.save(); ACTS.dialogue.render(el, ctx);
      });
    }
  };

  // ---------- 6. LECTURE: read, then answer questions in English ----------
  ACTS.lecture = {
    render(el, ctx) {
      const st = ctx.st, R = ctx.lesson.read;
      st.ans = st.ans || {}; st.tries = st.tries || {};
      el.innerHTML = `<div class="reading"><h3>${fr(R.title)}</h3><div class="rtext">${fr(R.text)}</div><div class="row">${say(R.text)} <span class="muted small">Listen to the whole text · tap any word for its meaning</span></div></div>
        ${R.qs.map((q, k) => { const order = rngFor(ctx, 'q' + k).shuffle(q.o.map((_, i) => i)); const ok = st.ans[k] === q.a; const tr = st.tries[k] || [];
          return `<div class="rq ${ok ? 'ok' : ''}"><b>${k + 1}. ${U.esc(q.q)}</b><div class="row">${order.map(i => `<button class="btn small ${tr.indexOf(i) >= 0 ? 'danger' : ''} ${ok && i === q.a ? 'okb' : ''}" data-q="${k}" data-o="${i}" ${ok ? 'disabled' : ''}>${U.esc(q.o[i])}</button>`).join('')}</div>${ok || tr.length ? `<div class="why">${ok ? '✓' : '✗'} ${U.esc(q.why)}</div>` : ''}</div>`; }).join('')}
        ${doneBar(ctx, 'Lecture réussie')}`;
      U.$$('[data-q]', el).forEach(b => b.onclick = () => {
        const k = +b.dataset.q, o = +b.dataset.o, q = R.qs[k], tr = st.tries[k] = st.tries[k] || [];
        if (o === q.a) { if (!tr.length) ctx.record('read:' + ctx.lesson.id, true); st.ans[k] = o; W.toast(true); }
        else { if (!tr.length) ctx.record('read:' + ctx.lesson.id, false); tr.push(o); W.toast(false); }
        ctx.save();
        if (R.qs.every((qq, kk) => st.ans[kk] === qq.a)) { ctx.done(Object.values(st.tries).every(t => !t.length)); return; }
        ACTS.lecture.render(el, ctx);
      });
    }
  };

  // ---------- 7. TROUS: fill the gap ----------
  function clozeGame(el, ctx, items, st, onSolved, rerender) {
    st.i = st.i || 0; st.res = st.res || {};
    const c = items[st.i];
    const r = st.res[st.i] = st.res[st.i] || { tries: [], solved: false, en: false };
    const order = rngFor(ctx, 'c' + st.i).shuffle(c.o.map((_, i) => i));
    const full = c.fr.replace('___', c.o[c.a]);
    const parts = c.fr.split('___');
    el.innerHTML = `<div class="cloze"><span class="muted">Sentence ${st.i + 1} / ${items.length}</span>
      <div class="cz-fr">${r.solved ? fr(full) + ' ' + say(full) : fr(parts[0]) + ' <span class="gap">____</span> ' + fr(parts[1] || '')}</div>
      ${r.en || r.solved ? `<div class="muted">🇬🇧 ${U.esc(c.en)}</div>` : '<button class="btn small ghost" id="cz-en">Show the English</button>'}
      ${r.solved ? `<div class="why">💡 ${U.esc(c.why)}</div>` : `<div class="row">${order.map(i => `<button class="btn ${r.tries.indexOf(i) >= 0 ? 'danger' : ''}" data-o="${i}" ${r.tries.indexOf(i) >= 0 ? 'disabled' : ''}>${U.esc(FR.typo(c.o[i]))}</button>`).join('')}</div>${r.tries.length >= 1 ? `<div class="why">💡 ${U.esc(c.why)}</div>` : ''}`}
      ${r.solved && st.i < items.length - 1 ? '<button class="btn big" id="cz-next">Next →</button>' : ''}</div>`;
    const redraw = () => { ctx.save(); rerender(); };
    const en = U.$('#cz-en', el); if (en) en.onclick = () => { r.en = true; redraw(); };
    U.$$('[data-o]', el).forEach(b => b.onclick = () => {
      const o = +b.dataset.o;
      if (o === c.a) { r.solved = true; if (!r.tries.length) ctx.record('pat:' + ctx.lesson.id, true); AU.say(FR.typo(full)); W.toast(true); if (st.i === items.length - 1) { ctx.save(); onSolved(Object.values(st.res).every(x => !x.tries.length)); return; } }
      else { if (!r.tries.length) ctx.record('pat:' + ctx.lesson.id, false); r.tries.push(o); W.toast(false); }
      redraw();
    });
    const nx = U.$('#cz-next', el); if (nx) nx.onclick = () => { st.i++; redraw(); };
  }
  ACTS.trous = {
    render(el, ctx) {
      const items = ctx.lesson.cloze.slice(0, -1);
      const wrap = () => { el.innerHTML = `<p class="a-intro">Choose the missing piece. Tap any word for its meaning.</p><div id="cz"></div>${doneBar(ctx, 'Tous les trous sont remplis')}`; clozeGame(U.$('#cz', el), ctx, items, ctx.st, (ft) => ctx.done(ft), wrap); };
      wrap();
    }
  };

  // ---------- 8. PARLE: say it aloud, reveal the model, rate yourself ----------
  ACTS.parle = {
    render(el, ctx) {
      const st = ctx.st, items = ctx.lesson.speak;
      st.i = st.i || 0; st.rev = st.rev || {}; st.rate = st.rate || {};
      const it = items[st.i];
      el.innerHTML = `<p class="a-intro">Say it <b>out loud</b> in French first, then reveal a model and compare. Nothing is recorded: you rate yourself.</p>
        <div class="speak-card"><span class="muted">Prompt ${st.i + 1} / ${items.length}</span><div class="stk-en">🇬🇧 ${U.esc(it[0])}</div>
        ${st.rev[st.i] ? `<div class="stk-win">${fr(it[1])} ${say(it[1])}<div class="bc-lit">${literal(it[1])}</div></div>
          ${st.rate[st.i] == null ? `<div class="row"><button class="btn" data-g="2">✓ I said it</button><button class="btn ghost" data-g="1">≈ Almost</button><button class="btn ghost" data-g="0">✗ Not yet</button></div>` : `<p class="muted">Rated: ${['✗ not yet', '≈ almost', '✓ said it'][st.rate[st.i]]}</p>`}` :
          '<button class="btn big" id="sp-rev">I said it aloud: show the model</button>'}
        ${st.rate[st.i] != null && st.i < items.length - 1 ? '<button class="btn big" id="sp-next">Next prompt →</button>' : ''}</div>
        ${doneBar(ctx, 'Bravo')}`;
      const rv = U.$('#sp-rev', el); if (rv) rv.onclick = () => { st.rev[st.i] = true; ctx.save(); AU.say(FR.typo(it[1])); ACTS.parle.render(el, ctx); };
      U.$$('[data-g]', el).forEach(b => b.onclick = () => {
        const g = +b.dataset.g; st.rate[st.i] = g;
        AD.rate(ctx.s, 'speak:' + ctx.lesson.id, g);
        ctx.save();
        if (st.i === items.length - 1) { ctx.done(Object.values(st.rate).every(x => x === 2)); return; }
        ACTS.parle.render(el, ctx);
      });
      const nx = U.$('#sp-next', el); if (nx) nx.onclick = () => { st.i++; ctx.save(); ACTS.parle.render(el, ctx); };
    }
  };

  // ---------- 9. DÉFI: one last stack + one last gap, mixing the lesson ----------
  ACTS.defi = {
    render(el, ctx) {
      const st = ctx.st; st.a = st.a || {}; st.b = st.b || {};
      const L = ctx.lesson;
      const draw = () => {
        el.innerHTML = `<p class="a-intro">Final challenge: one sentence to stack and one gap to fill, without the lesson in front of you.</p><h4>1 · Stack it</h4><div id="df-a"></div><h4>2 · Fill the gap</h4><div id="df-b"></div>${doneBar(ctx, 'Mission accomplie')}`;
        stackGame(U.$('#df-a', el), ctx, [L.stacks[L.stacks.length - 1]], st.a, () => finish(), draw);
        clozeGame(U.$('#df-b', el), ctx, [L.cloze[L.cloze.length - 1]], st.b, () => finish(), draw);
      };
      const finish = () => {
        const a = st.a.res && st.a.res[0], b = st.b.res && st.b.res[0];
        if (a && a.solved && b && b.solved && !st._done) { ctx.save(); ctx.done(!a.miss && !a.hint && !b.tries.length); return; }
        ctx.save(); draw();
      };
      draw();
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
