/* Hands-on activities: sorting, dressing, packing/counting, placing, routes, scene search, bar graphs. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, L = ARA.lex, W = ARA.widgets, ACT = ARA.acts;

  const SORT_TEST = {
    color: (it, k) => it.c === k,
    hab: (it, k) => L.nouns[it.t].hab.indexOf(k) >= 0,
    weather: (it, k) => (L.nouns[it.t].weather || []).indexOf(k) >= 0,
    group: (it, k) => L.nouns[it.t].group === k,
    accord: (it, k) => it.g + (it.pl ? 'p' : 's') === k,
    type: (it, k) => it.t === k,
    legs: (it, k) => String(L.nouns[it.t].legs) === k,
    cat: (it, k) => L.nouns[it.t].cat === k
  };
  ARA.sortTest = SORT_TEST;

  // ---------- SORT ----------
  ACT.sort = {
    init(step, api) {
      const g = step.gen ? api.gen(step.gen, step.opt) : { bins: step.bins, items: step.items.map(A.parse) };
      return { bins: g.bins, items: g.items.map((it, i) => Object.assign({ id: i }, it)), textCards: !!g.textCards, placed: {} };
    },
    render(el, step, st, api) {
      const card = (it) => st.textCards ? `<span class="np">${U.esc(it.text)}</span>${A.item({ t: it.t, c: it.c, n: it.n })}` : W.pic(it);
      el.innerHTML = `<div class="sort">` +
        (step.instr ? `<div class="instr">${W.readText(api.byBand(step.instr))}</div>` : '') +
        `<div class="pile">${st.items.filter(it => st.placed[it.id] == null).map(it => `<div class="card item" data-id="${it.id}">${card(it)}</div>`).join('') || '<span class="ph">Bravo, tout est rangé !</span>'}</div>` +
        `<div class="bins n${st.bins.length}">${st.bins.map(b => `<div class="bin" data-key="${b.key}"><div class="bin-label">${b.swatch ? `<span class="swatch" style="background:${b.swatch}"></span>` : ''}${U.esc(b.label)}</div><div class="bin-items">${st.items.filter(it => st.placed[it.id] === b.key).map(it => `<div class="mini">${card(it)}</div>`).join('')}</div></div>`).join('')}</div></div>`;
      W.bindReadText(el);
      W.dragTap(U.$('.sort', el), {
        itemSel: '.pile .item', dropSel: '.bin',
        onDrop: (itEl, bin) => {
          const it = st.items[+itEl.dataset.id]; const b = st.bins.find(x => x.key === bin.dataset.key);
          if (!it || st.placed[it.id] != null) return;     // already shelved (double tap)
          const home = st.bins.find(x => SORT_TEST[x.kind](it, x.key)) || b;
          const k = { color: 'c:' + it.c, hab: 'hab:' + home.key, weather: 'meteo:' + home.key, group: 'n:' + it.t, accord: 'acc:' + it.g + (it.pl ? 'p' : 's'), legs: 'n:' + it.t, type: 'n:' + it.t, cat: 'n:' + it.t }[b.kind];
          W.track(api, st, 'i' + it.id, [k], SORT_TEST[b.kind](it, b.key));
          if (st.bins.length >= 2 && st.bins.length <= 4 && st.bins.filter(x => SORT_TEST[x.kind](it, x.key)).length === 1) W.played(api, step, 'i' + it.id, { text: st.textCards ? '« ' + it.text + ' » : où est-ce que ça va ?' : 'Où est-ce que ça va ?', pic: { t: it.t, c: it.c, n: it.n }, textOpts: st.bins.map(x => x.label), right: home.label, keys: [k] }, W.missesOf(st, 'i' + it.id) > 0 || !SORT_TEST[b.kind](it, b.key));
          if (SORT_TEST[b.kind](it, b.key)) {
            st.placed[it.id] = b.key; api.save();
            if (Object.keys(st.placed).length === st.items.length) { W.toast(true); api.complete(); } else W.toast(true);
            api.rerender();
          } else {
            itEl.classList.add('wrong'); setTimeout(() => itEl.classList.remove('wrong'), 600); api.wrong(st.textCards ? 'Regarde le petit mot et la fin du mot.' : 'Regarde encore.');
            if (W.spent(st, 'i' + it.id)) { st.placed[it.id] = home.key; api.save(); W.showAnswer(null, 'Voici sa place : ' + home.label + '.'); if (Object.keys(st.placed).length === st.items.length) api.complete(); api.later(() => api.rerender(), 900); }
          }
        }
      });
    },
    answers: (step, st) => st.items.slice(0, 3).map(it => st.textCards ? it.text : FR.cap('c’est ' + FR.np(it, { det: 'un' }) + '.'))
  };

  // ---------- DRESS (read a clue, dress the character) ----------
  ACT.dress = {
    init(step, api) {
      const v = api.byBand(step.clues);
      const clue = Array.isArray(v) ? v[api.ver % v.length] : v;
      const need = (clue.need || []).map(A.parse);
      let wardrobe = (clue.wardrobe || step.wardrobe || []).map(A.parse);
      if (!wardrobe.length || step.autoWardrobe) {
        const r = api.rng;
        const seen = new Set(); const add = (s) => { const k = A.key(s); if (!seen.has(k)) { seen.add(k); wardrobe.push(s); } };
        need.forEach(n => add(n));
        need.forEach(n => {
          const pal = ARA.gen.colorsFor(api.ctx, n.t).filter(c => c !== n.c && !/_/.test(c) || (n.c && /_/.test(n.c) && c.split('_')[0] === n.c.split('_')[0] && c !== n.c));
          if (n.c) add({ t: n.t, c: r.pick(pal) || 'rouge' });
          const slot = L.nouns[n.t].slot;
          const sib = Object.keys(L.nouns).filter(id => L.nouns[id].slot === slot && id !== n.t && L.nouns[id].tier <= Math.max(1, api.ctx.tier));
          if (sib.length && n.c) add({ t: r.pick(sib), c: n.c });
        });
        (clue.extra || []).forEach(e => add(A.parse(e)));
        wardrobe = r.shuffle(wardrobe).slice(0, api.support ? Math.max(need.length * 2, 4) : 10);
        need.forEach(n => { if (!wardrobe.some(w => A.key(w) === A.key(n))) wardrobe.push(n); });
      }
      return { clue: clue, need: need, wardrobe: wardrobe, worn: [] };
    },
    render(el, step, st, api) {
      const who = step.who === 'self' || !step.who ? Object.assign({}, api.student.profile.avatar) : Object.assign({}, ARA.characters[step.who]);
      who.outfit = st.worn.length ? st.worn : (step.base || []);
      who.expr = st.ok ? 'joie' : 'sourire';
      el.innerHTML = `<div class="dress">` +
        `<div class="dress-clue ${step.note ? 'note-card' : ''}">${W.readText(st.clue.text)}</div>` +
        `<div class="dress-main"><div class="model" data-drop="model">${A.person(who)}</div>` +
        `<div class="wardrobe">${st.wardrobe.map((w, i) => { const on = st.worn.some(x => A.key(x) === A.key(w)); return `<button class="card ward ${on ? 'on' : ''}" data-i="${i}">${W.pic(w)}</button>`; }).join('')}</div></div>` +
        `<div class="actions"><button class="btn check">J’ai fini !</button></div></div>`;
      W.bindReadText(el);
      const toggle = (i) => {
        const w = st.wardrobe[i]; const k = A.key(w);
        if (st.worn.some(x => A.key(x) === k)) st.worn = st.worn.filter(x => A.key(x) !== k);
        else {
          const slot = L.nouns[w.t].slot;
          st.worn = st.worn.filter(x => { const s2 = L.nouns[x.t].slot; return s2 !== slot && !(slot === 'full' && (s2 === 'top' || s2 === 'bottom')) && !(s2 === 'full' && (slot === 'top' || slot === 'bottom')); });
          st.worn.push(w);
        }
        st.ok = false; api.save(); api.rerender();
      };
      U.$$('.ward', el).forEach(b => {
        b.addEventListener('click', () => toggle(+b.dataset.i));
      });
      U.$('.check', el).addEventListener('click', () => {
        const res = ACT.dress.check(st);
        W.track(api, st, 'dress', ['det:outfit'].concat(st.need.map(n => 'n:' + n.t)).concat(st.need.filter(n => n.c).map(n => 'c:' + n.c)), res.ok);
        if (!st._kept && st.need.length && !st.clue.any && !st.clue.avoid && !st.clue.min) { st._kept = 1; ACT.dress.keep(step, st, api, !res.ok); }
        if (res.ok) { st.ok = true; if (step.save) api.setLs(step.save, st.worn.slice()); W.toast(true, res.msg || 'Bravo !'); api.complete(); api.rerender(); }
        else {
          api.wrong(res.msg);
          if (W.spent(st, 'dress')) {
            const c = st.clue, worn = st.need.slice();
            (c.any || []).forEach(grp => { if (!worn.some(w => grp.some(g => A.matches(w, g)))) { const g = A.parse(grp[0]); worn.push(st.wardrobe.find(w => A.matches(w, g)) || g); } });
            st.worn = worn; st.ok = true; st.shown = true; if (step.save) api.setLs(step.save, st.worn.slice());
            W.showAnswer(null, 'Voici une bonne tenue. Relis l’indice.'); api.complete(); api.later(() => api.rerender(), 300);
          }
        }
      });
    },
    // for the quiz: the clue, the outfit it asks for, and the same outfit with one thing of the clue changed
    keep(step, st, api, miss) {
      const who = step.who && step.who !== 'self' ? step.who : 'self', base = st.need.slice(), r = api.rng, alts = [];
      st.need.forEach((n, k) => {
        const other = st.wardrobe.find(w => w.t === n.t && w.c !== n.c && !alts.some(a => A.key(a[k]) === A.key(w))) || st.wardrobe.find(w => w.t !== n.t && L.nouns[w.t].slot === L.nouns[n.t].slot && !st.need.some(x => x.t === w.t));
        if (other && alts.length < 2) alts.push(base.map((x, j) => j === k ? other : x));
      });
      if (alts.length < 2) return;
      const opts = r.shuffle([base].concat(alts)).map(o => ({ person: who, outfit: o }));
      W.played(api, step, 'dress', { text: st.clue.text, opts, ans: opts.findIndex(o => o.outfit === base), keys: ['det:outfit'].concat(st.need.map(n => 'n:' + n.t)) }, miss);
    },
    check(st) {
      const c = st.clue;
      for (const n of st.need) {
        if (!st.worn.some(w => A.matches(w, n))) {
          const sameType = st.worn.find(w => w.t === n.t);
          return { ok: false, msg: sameType ? 'Regarde la couleur.' : 'Relis l’indice : il manque quelque chose.' };
        }
      }
      for (const grp of (c.any || [])) { if (!st.worn.some(w => grp.some(g => A.matches(w, g)))) return { ok: false, msg: c.anyMsg || 'Relis : quel temps fait-il ?' }; }
      for (const av of (c.avoid || [])) { if (st.worn.some(w => A.matches(w, av))) return { ok: false, msg: c.avoidMsg || 'Hum… est-ce une bonne idée aujourd’hui ?' }; }
      if (c.min && st.worn.length < c.min) return { ok: false, msg: 'Choisis encore un vêtement.' };
      if (c.exact && st.worn.length !== st.need.length) return { ok: false, msg: 'Relis l’indice : seulement ces vêtements.' };
      return { ok: true };
    },
    answers: (step, st) => [st.worn.length ? FR.wears(step.who && step.who !== 'self' ? ARA.characters[step.who].name : (st.form === 'm' ? 'il' : 'elle'), st.worn) : (st.need.length ? FR.wears('elle', st.need) : '')]
  };

  // ---------- PACK / COUNT / MISSING / COMPARE ----------
  ACT.pack = {
    init(step, api) {
      const mode = step.mode || 'list';
      let d;
      if (mode === 'list') {
        if (step.lists) { const v = U.pickBand(step.lists, api.band); const l = Array.isArray(v[0]) ? v[api.ver % v.length] : v; d = { list: l.map(x => { const p = A.parse(x); return ARA.gen.listLine(api.ctx, p.t, Math.min(p.n, api.ctx.numMax), p.c); }), shelf: null, pictureList: api.b === 0 }; d.shelf = api.rng.shuffle(d.list.map(x => x.k).concat(step.extraShelf || [])); d.bundles = d.list.some(x => x.n > 20); }
        else d = api.gen('shopList', step.opt);
        return { mode, d, basket: {} };
      }
      if (mode === 'count') return { mode, d: api.gen('countRound', step.opt), i: 0 };
      if (mode === 'missing') return { mode, d: api.gen('missingRound', step.opt), pickT: null };
      if (mode === 'compare') return { mode, d: api.gen('compareRound', step.opt), i: 0 };
      return { mode };
    },
    basketSvg(items) {
      // items: [{t, c, n}] drawn as readable groups (bundles of ten above ten)
      let x = 10, out = '', H = 0;
      const parts = items.filter(i => i.n > 0).map(i => { const sp = A.parse(i.k || i.t); const g = A.groupInner({ t: sp.t, c: i.c || sp.c, n: i.n }); return g; });
      parts.forEach(g => { const sc = Math.min(1.4, 150 / Math.max(g.h, 40)); out += `<g transform="translate(${x} 12) scale(${sc})">${g.svg}</g>`; x += g.w * sc + 18; H = Math.max(H, g.h * sc); });
      const W2 = Math.max(x, 220);
      return `<svg viewBox="0 0 ${W2} ${H + 70}" class="basket-svg"><path d="M4,${H + 6} L${W2 - 4},${H + 6} L${W2 - 20},${H + 66} L20,${H + 66} Z" fill="#c8935a" stroke="${A.OL}" stroke-width="3"/><path d="M10,${H + 26} L${W2 - 10},${H + 26} M14,${H + 46} L${W2 - 14},${H + 46}" stroke="#8d5a2b" stroke-width="3"/>${out}</svg>`;
    },
    render(el, step, st, api) {
      const d = st.d;
      if (st.mode === 'list') {
        const listHtml = `<div class="shoplist note-card"><h3>${U.esc(api.byBand(step.listTitle) || 'Ma liste')}</h3>${d.list.map(l => `<div class="line-item">${d.pictureList || api.support ? `<span class="li-pic">${W.pic(l.k || { t: l.t })}</span>` : ''}<span class="sent rt-${W.soundMode()}" data-sent="${U.esc(l.words)}">${W.soundLine(l.text)}</span></div>`).join('')}</div>`;
        const items = Object.keys(st.basket).map(k => ({ k, n: st.basket[k] }));
        const name = (t) => U.esc(L.nouns[A.parse(t).t].sg);
        // Drag a fruit into the basket (tap works too); a box of ten when the list needs big numbers;
        // drag a fruit back out of the basket (or tap it) to take one out.
        el.innerHTML = `<div class="pack">${listHtml}<div class="pack-play">
          <div class="shelf" data-zone="shelf"><p class="pack-hint">Glisse dans le panier ⤵</p>${d.shelf.map(t => `<div class="src"><button class="card add" data-t="${t}" aria-label="${name(t)} : dans le panier">${W.pic(t)}</button>${d.bundles ? `<button class="card add10" data-t="${t}" aria-label="dix : dans le panier">${W.pic(t + '#10')}<span class="ten">10</span></button>` : ''}</div>`).join('')}</div>
          <div class="basket ${st._plop ? 'plop' : ''}" data-zone="basket">${ACT.pack.basketSvg(items)}
            ${items.length ? `<div class="bk-items">${items.map(i => `<button class="card bk-take" data-t="${i.k}" aria-label="enlever : ${name(i.k)}">${W.pic(i.k)}</button>${i.n >= 10 && d.bundles ? `<button class="card bk-take10" data-t="${i.k}" aria-label="enlever dix">${W.pic(i.k + '#10')}<span class="ten">10</span></button>` : ''}`).join('')}</div><p class="pack-hint">Pour enlever, glisse hors du panier.</p>` : ''}
          </div></div>` +
          `<button class="btn check">C’est prêt !</button></div>`;
        st._plop = false;
        U.$$('.shoplist .sent', el).forEach(s => s.addEventListener('click', () => ARA.ui.openFocus(s.dataset.sent)));
        const ch = (t, k) => { st.basket[t] = Math.max(0, (st.basket[t] || 0) + k); if (!st.basket[t]) delete st.basket[t]; if (k > 0) st._plop = true; api.save(); api.rerender(); };
        const inBasket = (u) => u && u.closest('[data-zone="basket"]');
        U.$$('.add, .add10', el).forEach(b => W.dragItem(b, { onTap: () => ch(b.dataset.t, b.classList.contains('add10') ? 10 : 1), onDrop: (u) => { if (inBasket(u)) ch(b.dataset.t, b.classList.contains('add10') ? 10 : 1); } }));
        U.$$('.bk-take, .bk-take10', el).forEach(b => W.dragItem(b, { onTap: () => ch(b.dataset.t, b.classList.contains('bk-take10') ? -10 : -1), onDrop: (u) => { if (!inBasket(u)) ch(b.dataset.t, b.classList.contains('bk-take10') ? -10 : -1); } }));
        U.$('.check', el).addEventListener('click', () => {
          const key = (l) => l.k || l.t;
          const ok = d.list.every(l => (st.basket[key(l)] || 0) === l.n) && Object.keys(st.basket).every(t => d.list.some(l => key(l) === t));
          d.list.forEach((l, li) => W.track(api, st, 'l' + li, ['num:' + ARA.progress.numBucket(l.n), 'n:' + l.t].concat(l.c ? ['c:' + l.c] : []), (st.basket[key(l)] || 0) === l.n));
          d.list.forEach((l, li) => { if (l.n > 12) return; const ns = [l.n].concat(api.rng.shuffle([l.n - 2, l.n - 1, l.n + 1, l.n + 2].filter(n => n >= 1 && n <= 12)).slice(0, 2)), opts = api.rng.shuffle(ns).map(n => Object.assign({ t: l.t, n }, l.c ? { c: l.c } : {}));
            W.played(api, step, 'l' + li, { text: FR.cap(l.words) + '.', opts, ans: opts.findIndex(o => o.n === l.n), keys: ['num:' + ARA.progress.numBucket(l.n), 'n:' + l.t].concat(l.c ? ['c:' + l.c] : []), say: FR.cap(l.words) + '.' }, W.missesOf(st, 'list') > 0 || (st.basket[key(l)] || 0) !== l.n); });
          if (ok) { if (step.save) api.setLs(step.save, d.list.map(l => Object.assign({ t: l.t, n: l.n }, l.c ? { c: l.c } : {}))); W.toast(true); api.complete(); }
          else {
            const extra = Object.keys(st.basket).find(t => !d.list.some(l => key(l) === t));
            const wrong = d.list.find(l => (st.basket[key(l)] || 0) !== l.n);
            api.wrong(extra ? 'Est-ce que c’est sur la liste ?' : wrong && (st.basket[key(wrong)] || 0) > wrong.n ? 'Il y en a trop. Compte encore.' : 'Il en manque. Compte encore.');
            if (W.spent(st, 'list')) { st.basket = {}; d.list.forEach(l => { st.basket[key(l)] = l.n; }); st.shown = true; if (step.save) api.setLs(step.save, d.list.map(l => Object.assign({ t: l.t, n: l.n }, l.c ? { c: l.c } : {}))); W.showAnswer(null, 'Voici le bon panier. Compte avec ton tuteur.'); api.complete(); api.later(() => api.rerender(), 300); }
          }
        });
        return;
      }
      if (st.mode === 'count') {
        const r = d.rounds[st.i];
        if (!r) { el.innerHTML = `<div class="done-panel">${W.pic(d.rounds[d.rounds.length - 1].spec)}</div>`; return; }
        el.innerHTML = `<div class="count"><p class="prompt">${U.esc(FR.typo(api.byBand(step.prompt) || 'Combien ?'))}</p><div class="count-pic">${A.item(r.spec)}</div>` +
          `<div class="round-dots">${d.rounds.map((_, i) => `<span class="${i < st.i ? 'on' : i === st.i ? 'cur' : ''}"></span>`).join('')}</div>` + W.options(r.labels, 'text') + `</div>`;
        const lock = W.roundLock(), round = st.i;
        U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
          if (lock.busy() || st.i !== round) return;
          W.track(api, st, 'c' + st.i, ['num:' + ARA.progress.numBucket(r.spec.n), 'n:' + r.spec.t], +b.dataset.i === r.ans);
          W.played(api, step, 'c' + round, { text: FR.typo(api.byBand(step.prompt) || 'Combien ?'), pic: r.spec, textOpts: r.labels, right: r.labels[r.ans], keys: ['num:' + ARA.progress.numBucket(r.spec.n), 'n:' + r.spec.t], say: r.say }, W.missesOf(st, 'c' + round) > 0 || +b.dataset.i !== r.ans);
          if (+b.dataset.i === r.ans) { lock.done = true; b.classList.add('right'); W.toast(true, W.praise(String(r.spec.n))); st.i++; api.save(); if (st.i >= d.rounds.length) api.complete(); api.next(900); }
          else {
            lock.hold(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong('Compte encore. Touche chaque objet avec ton doigt.');
            if (W.spent(st, 'c' + st.i)) { lock.done = true; U.$$('.opt', el).forEach(x => { x.disabled = true; }); W.showAnswer(U.$('.opt[data-i="' + r.ans + '"]', el)); st.i++; api.save(); if (st.i >= d.rounds.length) api.complete(); api.later(() => api.rerender(), 1900); }
          }
        }));
        return;
      }
      if (st.mode === 'missing') {
        el.innerHTML = `<div class="missing"><div class="shoplist note-card"><h3>${U.esc(api.byBand(step.listTitle) || 'La liste')}</h3>${d.list.map(l => `<div class="line-item">${api.b === 0 || api.support ? `<span class="li-pic">${W.pic({ t: l.t })}</span>` : ''}<span class="sent rt-${W.soundMode()}" data-sent="${U.esc(l.words)}">${W.soundLine(l.text)}</span></div>`).join('')}</div>` +
          `<div class="basket">${ACT.pack.basketSvg(d.basket)}</div>` +
          `<p class="prompt">${st.pickT ? 'Combien ?' : U.esc(FR.typo(api.byBand(step.prompt) || 'Qu’est-ce qui manque ?'))}</p>` +
          (st.pickT ? W.options(d.nOpts.map(n => G2(api, n, st.pickT)), 'text') : W.options(d.itemOpts.map(t => ({ t })))) + `</div>`;
        U.$$('.shoplist .sent', el).forEach(s => s.addEventListener('click', () => ARA.ui.openFocus(s.dataset.sent)));
        const lockM = W.roundLock(), stage = st.pickT;
        U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
          if (lockM.busy() || st.pickT !== stage || st._done) return;
          const i = +b.dataset.i;
          if (!st.pickT ? d.itemOpts[i] === d.miss : d.nOpts[i] === d.missingN) lockM.done = true;
          if (!st.pickT) W.track(api, st, 'mi', ['n:' + d.miss, 'det:compare'], d.itemOpts[i] === d.miss);
          else W.track(api, st, 'mn', ['num:' + ARA.progress.numBucket(d.missingN)], d.nOpts[i] === d.missingN);
          if (!st.pickT) {
            if (d.itemOpts[i] === d.miss) { st.pickT = d.miss; W.toast(true, 'Oui ! Combien ?'); api.save(); api.rerender(); }
            else { lockM.hold(); api.wrong('Compare la liste et le panier.'); if (W.spent(st, 'mi')) { lockM.done = true; W.showAnswer(U.$('.opt[data-i="' + d.itemOpts.indexOf(d.miss) + '"]', el)); st.pickT = d.miss; api.save(); api.later(() => api.rerender(), 1900); } }
          }
          else {
            if (d.nOpts[i] === d.missingN) { W.toast(true, FR.cap(d.say)); api.complete(); api.rerender(); }
            else { lockM.hold(); api.wrong('Compte encore.'); if (W.spent(st, 'mn')) { lockM.done = true; W.showAnswer(U.$('.opt[data-i="' + d.nOpts.indexOf(d.missingN) + '"]', el), FR.cap(d.say)); api.complete(); } }
          }
        }));
        return;
      }
      if (st.mode === 'compare') {
        const who = d.who.map(w => ARA.characters[w]);
        el.innerHTML = `<div class="compare"><div class="readtext big rt-${W.soundMode()}"><span class="sent" data-sent="${U.esc(d.q)}">${W.soundLine(d.q)}</span></div><div class="opts n2">` +
          [0, 1].map(k => `<button class="opt cmp" data-i="${k}"><div class="cmp-who">${A.person(Object.assign({}, who[k]), { vb: '20 0 160 130' })}<b>${U.esc(who[k].name)}</b></div>${ACT.pack.basketSvg([{ t: d.t, n: k ? d.b : d.a }])}</button>`).join('') + `</div></div>`;
        W.bindReadText(el);
        const lock = W.roundLock();
        U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
          if (lock.done || st._done) return;
          W.track(api, st, 'cmp', ['graph', 'num:' + ARA.progress.numBucket(Math.max(d.a, d.b))], +b.dataset.i === d.ans);
          if (+b.dataset.i === d.ans) { lock.done = true; b.classList.add('right'); W.toast(true); api.complete(); }
          else {
            b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong('Compte les deux paniers.');
            if (W.spent(st, 'cmp')) { lock.done = true; U.$$('.opt', el).forEach(x => { x.disabled = true; }); W.showAnswer(U.$('.opt[data-i="' + d.ans + '"]', el), FR.cap(d.say)); api.complete(); }
          }
        }));
      }
    },
    answers: (step, st) => {
      const d = st.d;
      if (st.mode === 'list') return [FR.cap('je voudrais ' + FR.list(d.list.map(l => l.words)) + ', s’il vous plaît.')];
      if (st.mode === 'count') { const r = d.rounds[Math.min(st.i, d.rounds.length - 1)]; return [r.say, 'J’en ai ' + FR.num(r.spec.n, L.nouns[r.spec.t].g) + '.']; }
      if (st.mode === 'missing') return [d.say, 'Il manque ' + FR.qty(d.missingN, d.miss) + '.'];
      if (st.mode === 'compare') return [d.say];
      return [];
    }
  };
  function G2(api, n, t) { return ARA.gen.numLabel(api.ctx, n, t); }

  // ---------- PLACE (read a position clue and move the object) ----------
  ACT.place = {
    init(step, api) {
      let d;
      if (step.gen) d = api.gen('placeRound', step.opt);
      else {
        const v = api.byBand(step.rounds); d = U.clone(Array.isArray(v) ? v[api.ver % v.length] : v);
        d.objects = d.objects.map(o => Object.assign({}, o, { spec: A.parse(o.spec) }));
      }
      if (api.support && d.tasks.length > 1) { d.tasks = d.tasks.slice(0, 1); }
      return { d: d, pos: {}, sel: null, mode: step.mode || 'follow' };
    },
    render(el, step, st, api) {
      const d = st.d;
      const placed = d.objects.filter(o => st.pos[o.id]).map(o => Object.assign({}, o, st.pos[o.id]));
      const sc = A.scene({ bg: step.bg || d.bg || 'parc', landmarks: d.landmarks, objects: placed, zones: st.sel != null, pairs: d.pairs || [] });
      const free = d.objects.filter(o => !st.pos[o.id]);
      let sentence = '';
      if (st.mode === 'hide') {
        const o = d.objects[0]; const p = st.pos[o.id];
        if (p) { const lm = (id) => { const l = d.landmarks.find(x => x.id === id); return { t: l.t, c: l.c }; }; sentence = FR.cap(FR.np(o.spec, { det: 'le' })) + ' est ' + FR.pos(p.pos, lm(p.land), p.land2 ? lm(p.land2) : null) + '.'; st.sentence = sentence; }
      }
      el.innerHTML = `<div class="place">${st.mode === 'hide' ? `<p class="prompt">${U.esc(FR.typo(api.byBand(step.prompt) || 'Cache l’animal. Où est-il ?'))}</p>` : W.readText(d.text, 'big')}` +
        `<div class="scene-wrap">${sc.svg}</div>` +
        `<div class="tray">${free.map(o => `<button class="card movable ${st.sel === o.id ? 'selected' : ''}" data-obj="${o.id}">${W.pic(o.spec)}</button>`).join('')}${free.length ? '' : '<span class="ph">Touche un animal dans la scène pour le déplacer.</span>'}</div>` +
        (st.mode === 'hide' ? `<div class="hide-sentence">${sentence ? W.readText(sentence, 'big') : ''}</div><button class="btn check">${sentence ? 'Enregistrer mon indice' : 'Cache l’animal'}</button>` : `<button class="btn check">Vérifie</button>`) + `</div>`;
      W.bindReadText(el);
      const svg = U.$('.scene', el);
      const select = (id) => { st.sel = st.sel === id ? null : id; api.rerender(); };
      U.$$('.movable', el).forEach(b => b.addEventListener('click', () => select(b.dataset.obj)));
      U.$$('.sobj', el).forEach(g => g.addEventListener('click', (e) => { e.stopPropagation(); select(g.dataset.obj); }));
      const moveTo = (clientX, clientY) => {
        if (st.sel == null) return;
        const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        let best = null, bd = 1e9;
        sc.layout.anchors.forEach(a => { const dd = Math.hypot(a.x - p.x, a.y - 20 - p.y); if (dd < bd) { bd = dd; best = a; } });
        if (best && bd < 140) {
          // only one object per spot
          Object.keys(st.pos).forEach(k => { const q = st.pos[k]; if (k !== st.sel && q.pos === best.pos && q.land === best.land && (q.land2 || '') === (best.land2 || '')) delete st.pos[k]; });
          st.pos[st.sel] = { pos: best.pos, land: best.land, land2: best.land2 || undefined };
          st.sel = null; api.save(); api.rerender();
        }
      };
      svg.addEventListener('click', (e) => moveTo(e.clientX, e.clientY));
      // drag from tray onto the scene
      U.$$('.movable', el).forEach(b => b.addEventListener('pointerdown', (e) => {
        const sx = e.clientX, sy = e.clientY; let g = null;
        const mv = (ev) => { if (!g && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 10) { g = b.cloneNode(true); g.classList.add('drag-ghost'); document.body.appendChild(g); st.sel = b.dataset.obj; } if (g) { g.style.left = (ev.clientX - 40) + 'px'; g.style.top = (ev.clientY - 40) + 'px'; } };
        const up = (ev) => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); if (g) { g.remove(); const u = document.elementFromPoint(ev.clientX, ev.clientY); if (u && u.closest('.scene')) moveTo(ev.clientX, ev.clientY); else { st.sel = null; } } };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
      }));
      U.$('.check', el).addEventListener('click', () => {
        if (st.mode === 'hide') {
          if (!st.sentence) { W.toast(false, 'Cache l’animal dans la scène.'); return; }
          api.saveCreation({ type: 'cachette', title: 'Mon indice du parc', pages: [{ text: st.sentence, scene: { kind: 'place', bg: step.bg || 'parc', landmarks: d.landmarks, objects: [Object.assign({}, d.objects[0], st.pos[d.objects[0].id])] } }] });
          W.toast(true, 'Indice enregistré !'); api.complete(); return;
        }
        const bad = (t) => { const p = st.pos[t.obj]; return !p || p.pos !== t.pos || p.land !== t.land || (t.land2 && p.land2 !== t.land2); };
        d.tasks.forEach((t, ti) => { if (st.pos[t.obj]) W.track(api, st, 't' + ti, ['pos:' + t.pos].concat(d.tasks.length > 1 ? ['route'] : []), !bad(t)); });
        if (!st._kept && d.text && st.mode !== 'hide') { st._kept = 1; ACT.place.keep(step, st, api, bad); }
        const wrong = d.tasks.find(bad);
        if (!wrong) { W.toast(true); api.complete(); return; }
        const p = st.pos[wrong.obj];
        if (!p) { api.wrong('Déplace ' + FR.np(d.objects.find(o => o.id === wrong.obj).spec, { det: 'le' }) + '.'); return; }
        if (W.spent(st, 'place')) {
          d.tasks.forEach(t => { st.pos[t.obj] = Object.assign({}, st.pos[t.obj] || {}, { pos: t.pos, land: t.land, land2: t.land2 }); });
          st.shown = true; api.wrong('Relis l’indice !'); W.showAnswer(null, 'Voici la bonne place. Relis l’indice avec ton tuteur.'); api.complete(); api.later(() => api.rerender(), 300); return;
        }
        const lm = (id) => { const l = d.landmarks.find(x => x.id === id); return { t: l.t, c: l.c }; };
        api.wrong(FR.cap(FR.pron(d.objects.find(o => o.id === wrong.obj).spec.t)) + ' est ' + FR.pos(p.pos, lm(p.land), p.land2 ? lm(p.land2) : null) + '. Relis l’indice !');
      });
    },
    answers: (step, st) => st.mode === 'hide' ? [st.sentence || ''] : (st.d.say || []),
    // for the quiz: the clue that was read, and for each animal three pictures of where it could be (the others where
    // the clue puts them)
    keep(step, st, api, bad) {
      const d = st.d, r = api.rng, at = (t) => ({ pos: t.pos, land: t.land, land2: t.land2 });
      const home = d.tasks.map(t => Object.assign({}, d.objects.find(o => o.id === t.obj), at(t))).filter(o => o.spec);
      d.tasks.forEach((t, ti) => {
        if (t.land2 || ti > 2) return;
        const lm = d.landmarks.find(x => x.id === t.land), o = d.objects.find(x => x.id === t.obj), P = lm && A.landmarks[lm.t] ? Object.keys(A.landmarks[lm.t].pos) : [];
        if (!o || P.indexOf(t.pos) < 0) return;
        const free = P.filter(x => x !== t.pos && !home.some(h => h.id !== o.id && h.land === t.land && h.pos === x && !h.land2));
        if (free.length < 2) return;
        const poss = r.shuffle([t.pos].concat(r.sample(free, 2)));
        const opts = poss.map(x => ({ scene: { bg: step.bg || d.bg || 'parc', landmarks: d.landmarks, objects: home.map(h => h.id === o.id ? Object.assign({}, h, { pos: x, land: t.land, land2: undefined }) : h) } }));
        W.played(api, step, 't' + ti, { text: d.tasks.length > 1 ? d.text + ' Où est ' + FR.np(o.spec, { det: 'le' }) + ' ?' : d.text, opts, ans: poss.indexOf(t.pos), keys: ['pos:' + t.pos] }, bad(t));
      });
    }
  };

  // ---------- ROUTE (follow linked clues through the park) ----------
  ACT.route = {
    init(step, api) {
      const v = api.byBand(step.routes);
      const r = Array.isArray(v) ? v[api.ver % v.length] : v;
      return { r: r, at: 'start', visited: [], found: false };
    },
    render(el, step, st, api) {
      const nodes = step.nodes;
      const r = st.r;
      const next = r.path[st.visited.length];
      let s = A.background('parc');
      s += `<path d="${['start'].concat(st.visited).map((id, i) => { const n = id === 'start' ? step.start : nodes.find(x => x.id === id); return (i ? 'L' : 'M') + n.x + ',' + (n.y + 10); }).join(' ')}" stroke="#ff7eb9" stroke-width="10" stroke-dasharray="4 14" stroke-linecap="round" fill="none"/>`;
      nodes.forEach(n => { s += `<g class="node" data-id="${n.id}"><circle cx="${n.x}" cy="${n.y - 20}" r="70" fill="#fff" opacity=".001"/>${A.place({ t: n.t, c: n.c }, n.x - 55, n.y - 85, 110)}</g>`; });
      const cur = st.at === 'start' ? step.start : nodes.find(x => x.id === st.at);
      if (st.found) { const fn = nodes.find(x => x.id === r.path[r.path.length - 1]); s += A.place(r.find, fn.x + 10, fn.y - 40, 70); }
      s += `<svg x="${cur.x - 40}" y="${cur.y - 120}" width="80" height="120" viewBox="-6 -8 212 312">${A.person(Object.assign({}, api.student.profile.avatar, { expr: st.found ? 'joie' : 'sourire' }), { raw: true })}</svg>`;
      el.innerHTML = `<div class="route"><div class="note-card">${W.readText(r.text)}</div><div class="scene-wrap"><svg viewBox="0 0 1000 560" class="scene">${s}</svg></div></div>`;
      W.bindReadText(el);
      U.$$('.node', el).forEach(g => g.addEventListener('click', () => {
        if (st.found) return;
        W.track(api, st, 'n' + st.visited.length, st.visited.length === 0 ? ['route'] : [], g.dataset.id === next);
        if (g.dataset.id === next) {
          st.visited.push(next); st.at = next; W.toast(true);
          if (st.visited.length === r.path.length) { st.found = true; if (step.save) api.setLs(step.save, r.find); api.complete(); W.toast(true, r.foundMsg || 'Tu as trouvé !'); }
          api.save(); api.rerender();
        } else {
          api.wrong('Relis l’indice. Où vas-tu ensuite ?');
          if (W.spent(st, 'n' + st.visited.length)) {
            st.visited.push(next); st.at = next; W.showAnswer(null, 'Voici le bon chemin.');
            if (st.visited.length === r.path.length) { st.found = true; if (step.save) api.setLs(step.save, r.find); api.complete(); }
            api.save(); api.later(() => api.rerender(), 300);
          }
        }
      }));
    },
    answers: (step, st) => [st.r.say || '']
  };

  // ---------- SEARCH (find every matching item in a busy scene) ----------
  ACT.search = {
    init(step, api) { const d = api.gen('searchRound', step.opt); return { d: d, found: [] }; },
    render(el, step, st, api) {
      const d = st.d;
      const cols = 5, cw = 1000 / cols;
      let s = A.background(step.bg || 'parc');
      d.items.forEach((it, i) => {
        const x = (i % cols) * cw + 20 + ((i * 37) % 30), y = 140 + Math.floor(i / cols) * 150 + ((i * 53) % 30);
        const f = st.found.indexOf(i) >= 0;
        s += `<g class="sitem ${f ? 'found' : ''}" data-i="${i}">${f ? `<circle cx="${x + 70}" cy="${y + 55}" r="72" fill="#fff" stroke="#2e9e44" stroke-width="8"/>` : ''}${A.place(it, x + 10, y, 120)}<rect x="${x}" y="${y - 10}" width="140" height="130" fill="#fff" opacity=".001"/></g>`;
      });
      el.innerHTML = `<div class="search">${W.readText(d.text, 'big')}<p class="counter">${st.found.length} / ${d.count}</p><div class="scene-wrap"><svg viewBox="0 0 1000 560" class="scene">${s}</svg></div></div>`;
      W.bindReadText(el);
      U.$$('.sitem', el).forEach(g => g.addEventListener('click', () => {
        const i = +g.dataset.i; if (st.found.indexOf(i) >= 0) return;
        W.track(api, st, 'f' + st.found.length, ['n:' + d.clue.t, 'c:' + d.clue.c, 'det:search'], !!d.items[i].target);
        if (d.items[i].target) { st.found.push(i); W.toast(true); api.save(); if (st.found.length === d.count) api.complete(); api.rerender(); }
        else {
          api.wrong('Regarde : l’animal et la couleur.');
          if (W.spent(st, 'f' + st.found.length)) { const k = d.items.findIndex((x, j) => x.target && st.found.indexOf(j) < 0); if (k >= 0) { st.found.push(k); W.showAnswer(null, 'En voici un.'); api.save(); if (st.found.length === d.count) api.complete(); api.later(() => api.rerender(), 300); } }
        }
      }));
    },
    answers: (step, st) => ['J’en ai trouvé ' + FR.num(st.d.count, L.nouns[st.d.clue.t].g) + '.']
  };

  // ---------- GRAPH (count, build a bar graph, answer a question) ----------
  ACT.graph = {
    init(step, api) { const d = api.gen('graphRound', step.opt); return { d: d, bars: d.cats.map(() => 0), phase: 'build' }; },
    render(el, step, st, api) {
      const d = st.d;
      // scattered picture of everything to count
      let pic = '';
      const all = []; d.cats.forEach((t, k) => { for (let i = 0; i < d.counts[k]; i++) all.push(t); });
      const order = api.rng ? all : all;
      order.forEach((t, i) => { const x = 20 + (i * 83) % 940, y = 20 + Math.floor((i * 83) / 940) * 70 + ((i * 29) % 20); pic += A.place({ t }, x, y, 58); });
      const ph = 40 + Math.ceil((all.length * 83) / 940) * 70 + 40;
      const grid = `<div class="bars">${d.cats.map((t, k) => `<div class="bar-col" data-k="${k}">${Array.from({ length: d.max }, (_, j) => d.max - j).map(h => `<button class="cell ${st.bars[k] >= h ? 'on' : ''}" data-k="${k}" data-h="${h}" aria-label="${h}"></button>`).join('')}<div class="bar-lab">${W.pic({ t })}</div></div>`).join('')}<div class="bar-axis">${Array.from({ length: d.max }, (_, j) => `<span>${d.max - j}</span>`).join('')}<span class="ax-sp"></span></div></div>`;
      let q = '';
      if (st.phase === 'ask') q = `<div class="qbox"><p class="q">${U.esc(FR.typo(d.q))}</p>${api.b === 0 ? W.options(d.opts) : W.options(d.opts.map(String), 'text')}</div>`;
      el.innerHTML = `<div class="graph"><p class="prompt">${st.phase === 'build' ? 'Compte et colorie le diagramme à bandes.' : 'Lis le diagramme.'}</p><div class="graph-pic"><svg viewBox="0 0 1000 ${ph}" class="scene">${pic}</svg></div>${grid}${st.phase === 'build' ? '<button class="btn check">Vérifie</button>' : ''}${q}</div>`;
      U.$$('.cell', el).forEach(c => c.addEventListener('click', () => { if (st.phase !== 'build') return; const k = +c.dataset.k, h = +c.dataset.h; st.bars[k] = st.bars[k] === h ? h - 1 : h; api.save(); api.rerender(); }));
      const chk = U.$('.check', el);
      if (chk) chk.addEventListener('click', () => {
        W.track(api, st, 'bars', ['graph'], st.bars.every((b, k) => b === d.counts[k]));
        if (st.bars.every((b, k) => b === d.counts[k])) { st.phase = 'ask'; W.toast(true, 'Bravo ! Maintenant, la question.'); api.save(); api.rerender(); }
        else {
          api.wrong('Compte encore une colonne.');
          if (W.spent(st, 'bars')) { st.bars = d.counts.slice(); st.phase = 'ask'; W.showAnswer(null, 'Voici le bon diagramme. Maintenant, la question.'); api.save(); api.later(() => api.rerender(), 300); }
        }
      });
      U.$$('.qbox .opt', el).forEach(b => b.addEventListener('click', () => {
        if (st._done) return;
        W.track(api, st, 'gq', ['graph'], +b.dataset.i === d.ans);
        if (+b.dataset.i === d.ans) { b.classList.add('right'); W.toast(true); api.complete(); }
        else {
          b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong('Compare les bandes.');
          if (W.spent(st, 'gq')) { U.$$('.qbox .opt', el).forEach(x => { x.disabled = true; }); W.showAnswer(U.$('.qbox .opt[data-i="' + d.ans + '"]', el)); api.complete(); }
        }
      }));
    },
    answers: (step, st) => [st.d.q + ' → ' + st.d.opts[st.d.ans]]
  };
})(typeof window !== 'undefined' ? window : globalThis);
