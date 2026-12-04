/* Story cards, off-screen pauses, speaking, read-and-pick, comprehension, sequencing, sentence building. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts;

  // ---------- STORY ----------
  ACT.story = {
    free: true,
    init: () => ({}),
    render(el, step, st, api) {
      const cap = api.byBand(step.cap);
      el.innerHTML = `<div class="story">${W.storyScene(api.resolveScene(step.scene), api.student, api.ls)}` +
        (cap ? `<div class="caption">${W.readText(cap)}</div>` : '') + `</div>`;
      W.bindReadText(el);
    }
  };

  // ---------- OFF-SCREEN (physical activity, game paused) ----------
  ACT.offscreen = {
    free: true,
    init: () => ({}),
    render(el, step, st, api) {
      const icon = step.icon || 'cartes';
      const icons = { cartes: '🃏', bouge: '🤸', dessin: '✏️', jeu: '🎲', objets: '🧺' };
      el.innerHTML = `<div class="offscreen"><div class="off-icon" aria-hidden="true">${icons[icon] || '🃏'}</div>` +
        `<h2>${U.esc(FR.typo(step.title || 'Pause cartes !'))}</h2>` +
        `<p class="off-sub">${U.esc(FR.typo(step.student || 'On joue avec les cartes. L’écran attend.'))}</p>` +
        (step.pics ? `<div class="off-pics">${step.pics.map(p => `<div class="card">${W.pic(p)}</div>`).join('')}</div>` : '') +
        `<p class="return">On revient ici ensuite.</p></div>`;
    }
  };

  // ---------- SPEAK (tutor listens and marks; nothing is recorded) ----------
  ACT.speak = {
    free: true,
    init(step, api) {
      const st = {};
      if (step.gen) Object.assign(st, api.gen(step.gen, step.opt));
      if (step.guess) { const g = step.guess; st.cards = ((g.k || g.g1 || g.g2 || g.g3) ? U.pickBand(g, api.band) : g.all).slice(); st.secret = api.rng.int(0, st.cards.length - 1); st.revealed = false; }
      return st;
    },
    render(el, step, st, api) {
      const lvl = api.set.speak;
      const frames = step.frames || {};
      const frame = frames[lvl] || frames[Math.min(lvl, 3)] || frames.all || '';
      let pic = '';
      if (step.scene) pic = W.storyScene(api.resolveScene(step.scene), api.student, api.ls);
      else if (st.cards) pic = `<div class="guess-cards">` + st.cards.map((c, i) => `<div class="card ${st.revealed && i === st.secret ? 'secret' : ''}">${W.pic(c)}</div>`).join('') + `</div>`;
      else if (step.from && api.ls[step.from]) { const v = api.ls[step.from]; pic = Array.isArray(v) ? `<div class="row-pics">${v.map(x => `<div class="card">${W.pic(x)}</div>`).join('')}</div>` : `<div class="big-pic">${W.pic(v)}</div>`; }
      else if (step.pics) pic = `<div class="row-pics">${step.pics.map(p => `<div class="card">${W.pic(p)}</div>`).join('')}</div>`;
      else if (st.landmarks) pic = A.scene({ bg: 'parc', landmarks: st.landmarks, objects: st.tasks.map(t => Object.assign({}, st.objects.find(o => o.id === t.obj), { pos: t.pos, land: t.land, land2: t.land2 })) }).svg;
      const bank = (lvl === 0 || st.visual || api.support) && step.bank ? `<div class="bank">${ARA.gen.bank(step.bank).map(b => `<div class="bank-item">${W.pic(b.spec)}<span>${U.esc(b.word)}</span></div>`).join('')}</div>` : '';
      el.innerHTML = `<div class="speak">${pic}${frame ? W.frame(frame) : ''}${bank}<p class="speak-note">Parle avec ton tuteur ou ta tutrice.</p></div>`;
    },
    answers: (step, st) => st.say || [],
    tutorButtons: (step, st) => st.cards ? [{ id: 'reveal', label: st.revealed ? 'Hide secret card' : 'Reveal the secret card', fn: (s) => { s.revealed = !s.revealed; } }] : [],
    tutorInfo: (step, st) => { if (!st.cards) return ''; const c = st.cards[st.secret]; const d = c.person ? FR.wears(c.person === 'self' ? 'elle' : ARA.characters[c.person].name, c.outfit.map(A.parse)) : FR.np(A.parse(c), { det: 'le' }); return `<p><b>Your secret card:</b> ${U.esc(d)}</p>`; }
  };

  // ---------- PICK (read, then choose the matching picture) ----------
  ACT.pick = {
    init(step, api) {
      let rounds, textMode = false;
      if (step.gen) { const g = api.gen(step.gen, step.opt); rounds = g.rounds; textMode = !!g.textMode; }
      else {
        const v = api.byBand(step.rounds);
        rounds = (Array.isArray(v[0]) ? v[api.ver % v.length] : (Array.isArray(v) ? v : [v])).map(r => Object.assign({}, r, { opts: r.opts.map(o => (o && (o.person || o.scene)) ? o : A.parse(o)) }));
        // shuffle option order but keep the answer
        rounds = rounds.map(r => { const ord = api.rng.shuffle(r.opts.map((_, i) => i)); return Object.assign({}, r, { opts: ord.map(i => r.opts[i]), ans: ord.indexOf(r.ans) }); });
      }
      if (api.support) rounds = rounds.map(r => ACT.pick.simplify(r));
      return { rounds: rounds, i: 0, chosen: [], textMode: textMode };
    },
    simplify(r) {
      // Simpler version: keep the answer and one distractor
      if (r.textOpts) return r;
      if (r.opts.length <= 2) return r;
      const keep = [r.ans, (r.ans + 1) % r.opts.length].sort();
      return Object.assign({}, r, { opts: keep.map(i => r.opts[i]), ans: keep.indexOf(r.ans) });
    },
    render(el, step, st, api) {
      if (st.i >= st.rounds.length) { el.innerHTML = `<div class="done-panel">${st.chosen.map(c => `<div class="card won">${W.pic(c)}</div>`).join('')}</div>`; return; }
      const r = st.rounds[st.i];
      const prompt = step.prompt ? `<p class="prompt">${U.esc(FR.typo(api.byBand(step.prompt) || ''))}</p>` : '';
      const head = (step.note ? `<div class="note-card">${W.readText(r.text)}</div>` : W.readText(r.text, 'big'));
      const opts = r.textOpts ? `<div class="agree-pic">${W.pic(r.pic)}</div>` + W.options(r.textOpts, 'text') : W.options(r.opts);
      el.innerHTML = `<div class="pick">${prompt}${head}<div class="round-dots">${st.rounds.map((_, i) => `<span class="${i < st.i ? 'on' : i === st.i ? 'cur' : ''}"></span>`).join('')}</div>${opts}</div>`;
      W.bindReadText(el);
      const keys = ACT.pick.keys(step, r);
      U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i;
        W.track(api, st, 'r' + st.i, keys, i === r.ans);
        if (i === r.ans) {
          b.classList.add('right');
          st.chosen.push(r.textOpts ? Object.assign({}, r.pic) : r.opts[i]);
          if (step.save) api.setLs(step.save, r.opts ? r.opts[i] : r.pic);
          st.i++;
          W.toast(true);
          api.save();
          setTimeout(() => { if (st.i >= st.rounds.length) api.complete(); api.rerender(); }, 650);
        } else { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong(r.textOpts ? 'Regarde le nom : masculin ou féminin ? un ou plusieurs ?' : 'Relis l’indice.'); }
      }));
    },
    keys(step, r) {
      if (r.akey) return [r.akey];
      if (r.keys) return r.keys;
      if (step.gen === 'pickColor') return ['c:' + r.clue.c, 'n:' + r.clue.t];
      if (step.gen === 'pickAnimal') return ['n:' + r.clue.t, 'det:animal'];
      const t = r.opts && r.opts[r.ans];
      if (!t) return [];
      if (t.scene) return t.scene.objects.map(o => 'pos:' + o.pos).concat(t.scene.objects.length > 1 ? ['det:scene'] : []);
      if (t.person) return ['det:outfit'];
      const sp = A.parse(t);
      return ['n:' + sp.t].concat(sp.acc ? ['det:animal'] : []);
    },
    answers: (step, st) => { const r = st.rounds[Math.min(st.i, st.rounds.length - 1)]; if (!r) return []; return [r.say || (r.textOpts ? r.text.replace('___', r.right) : 'C’est ' + FR.animalOrNP(r.opts[r.ans]) + '.')]; }
  };
  FR.animalOrNP = (s) => { s = A.parse(s); return s.acc ? FR.animal(s, 'le') : FR.np(s, { det: 'le' }); };

  // ---------- QUESTIONS (comprehension: literal, inference, evidence, vrai/faux, qui ?) ----------
  ACT.questions = {
    init(step, api) {
      const v = api.byBand(step.texts);
      const t = Array.isArray(v) ? v[api.ver % v.length] : v;
      return { t: t, i: 0, showText: true };
    },
    render(el, step, st, api) {
      const t = st.t;
      const q = t.qs[st.i];
      let qhtml = '';
      if (q) {
        if (q.kind === 'evidence') qhtml = `<p class="q">${U.esc(FR.typo(q.q))}</p><p class="hint">Touche la phrase dans le texte.</p>`;
        else if (q.pics) qhtml = `<p class="q">${U.esc(FR.typo(q.q))}</p>` + W.options(q.pics.map(p => (typeof p === 'string' && ARA.characters[p]) ? { html: A.person(ARA.characters[p]) + `<span class="who">${U.esc(ARA.characters[p].name)}</span>` } : A.parse(p)));
        else qhtml = `<p class="q">${U.esc(FR.typo(q.q))}</p>` + W.options(q.kind === 'vf' ? ['Vrai', 'Faux'] : q.opts, 'text');
      } else qhtml = `<p class="q">Bravo ! Tu as répondu à toutes les questions.</p>`;
      const sents = ARA.phonics.sentences(t.text);
      const passage = `<div class="passage ${st.showText ? '' : 'collapsed'}">${t.title ? `<h3>${U.esc(t.title)}</h3>` : ''}<div class="readtext rt-${W.soundMode()}">${sents.map((s, i) => `<span class="sent ${q && q.kind === 'evidence' ? 'ev' : ''}" data-i="${i}" data-sent="${U.esc(s)}">${W.soundLine(s)}</span>`).join(' ')}</div></div>`;
      el.innerHTML = `<div class="questions">${t.pic ? `<div class="q-pic">${W.storyScene(api.resolveScene(t.pic), api.student, api.ls)}</div>` : ''}` +
        `<button class="toggle-text small">${st.showText ? 'Cacher le texte' : 'Relire le texte'}</button>${passage}` +
        `<div class="qbox"><div class="round-dots">${t.qs.map((_, i) => `<span class="${i < st.i ? 'on' : i === st.i ? 'cur' : ''}"></span>`).join('')}</div>${qhtml}</div></div>`;
      U.$('.toggle-text', el).addEventListener('click', () => { st.showText = !st.showText; api.rerender(); });
      const qkey = q ? (q.kind === 'evidence' ? 'q:ev' : q.kind === 'inference' ? 'q:inf' : 'q:lit') : null;
      U.$$('.sent', el).forEach(s => s.addEventListener('click', () => {
        if (q && q.kind === 'evidence') {
          const good = (Array.isArray(q.ev) ? q.ev : [q.ev]).indexOf(+s.dataset.i) >= 0;
          W.track(api, st, 'q' + st.i, [qkey], good);
          if (good) { s.classList.add('right'); next(); }
          else { s.classList.add('wrong'); setTimeout(() => s.classList.remove('wrong'), 600); api.wrong('Relis le texte.'); }
        } else ARA.ui.openFocus(s.dataset.sent);
      }));
      const next = () => { W.toast(true); st.i++; api.save(); setTimeout(() => { if (st.i >= t.qs.length) api.complete(); api.rerender(); }, 600); };
      U.$$('.opt', el).forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i;
        const ok = q.kind === 'vf' ? (i === 0) === !!q.ans : (Array.isArray(q.ans) ? q.ans.indexOf(i) >= 0 : i === q.ans);
        W.track(api, st, 'q' + st.i, [qkey], ok);
        if (ok) { b.classList.add('right'); next(); } else { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); api.wrong('Relis le texte.'); }
      }));
    },
    answers: (step, st) => { const q = st.t.qs[st.i]; return q && q.say ? [q.say] : []; },
    text: (step, st) => st.t.text
  };

  // ---------- SEQUENCE (put events in order) ----------
  ACT.sequence = {
    init(step, api) {
      const v = api.byBand(step.events);
      const ev = Array.isArray(v[0]) ? v[api.ver % v.length] : v;
      const order = api.rng.shuffle(ev.map((_, i) => i));
      if (order.every((x, i) => x === i)) order.reverse();
      return { ev: ev, order: order, slots: ev.map(() => null) };
    },
    render(el, step, st, api) {
      const card = (i) => { const e = st.ev[i]; return `<div class="seq-pic">${e.scene ? W.storyScene(api.resolveScene(e.scene), api.student, api.ls) : W.pic(e.pic)}</div>${api.b > 0 || !e.scene ? `<div class="seq-cap rt-${W.soundMode()}">${W.soundLine(e.cap)}</div>` : ''}`; };
      el.innerHTML = `<div class="sequence"><div class="slots">${st.slots.map((s, k) => `<div class="slot" data-k="${k}"><span class="num">${k + 1}</span>${s != null ? `<div class="seq-card placed" data-i="${s}">${card(s)}</div>` : ''}</div>`).join('')}</div>` +
        `<div class="seq-bank">${st.order.filter(i => st.slots.indexOf(i) < 0).map(i => `<div class="seq-card" data-i="${i}">${card(i)}</div>`).join('')}</div>` +
        `<button class="btn check">Vérifie</button></div>`;
      const box = U.$('.sequence', el);
      W.dragTap(box, { itemSel: '.seq-bank .seq-card', dropSel: '.slot', onDrop: (it, slot) => { st.slots[+slot.dataset.k] = +it.dataset.i; api.save(); api.rerender(); } });
      U.$$('.slot .seq-card', el).forEach(c => c.addEventListener('click', (e) => { e.stopPropagation(); const k = st.slots.indexOf(+c.dataset.i); st.slots[k] = null; api.save(); api.rerender(); }));
      U.$$('.seq-bank .seq-card', el).forEach(c => c.addEventListener('dblclick', () => { const k = st.slots.indexOf(null); if (k >= 0) { st.slots[k] = +c.dataset.i; api.rerender(); } }));
      U.$('.check', el).addEventListener('click', () => {
        if (st.slots.some(s => s == null)) { W.toast(false, 'Place toutes les cartes.'); return; }
        W.track(api, st, 'seq', ['seq'], st.slots.every((s, k) => s === k));
        if (st.slots.every((s, k) => s === k)) { W.toast(true); api.complete(); }
        else { st.slots = st.slots.map((s, k) => s === k ? s : null); api.wrong('Regarde l’ordre de l’histoire.'); api.rerender(); }
      });
    },
    answers: (step, st) => st.ev.map((e, i) => (i === 0 ? 'D’abord, ' : i === st.ev.length - 1 ? 'Enfin, ' : 'Puis, ') + e.cap.charAt(0).toLowerCase() + e.cap.slice(1))
  };

  // ---------- BUILD (rebuild a sentence from movable word groups) ----------
  ACT.build = {
    init(step, api) {
      let s;
      if (step.gen) s = api.gen(step.gen, step.opt);
      else { const v = api.byBand(step.sentences); s = Array.isArray(v) ? v[api.ver % v.length] : v; }
      const tiles = s.tiles.map((t, i) => ({ t: t, i: i }));
      const extra = (s.distract && api.b >= 2 && !api.support) ? s.distract.map((t, k) => ({ t: t, i: 100 + k })) : [];
      return { s: s, bank: api.rng.shuffle(tiles.concat(extra)), line: [] };
    },
    render(el, step, st, api) {
      const s = st.s;
      let pic = '';
      if (s.pic && s.pic.scene) pic = A.scene({ bg: s.pic.bg || 'parc', landmarks: s.pic.landmarks, objects: s.pic.objects }).svg;
      else if (s.pic && s.pic.item) pic = `<div class="big-pic">${W.pic(s.pic.item)}</div>`;
      else if (s.scene) pic = W.storyScene(api.resolveScene(s.scene), api.student, api.ls);
      el.innerHTML = `<div class="build">${pic ? `<div class="build-pic">${pic}</div>` : ''}` +
        `<div class="line" data-drop="line">${st.line.length ? st.line.map(id => { const t = st.bank.find(x => x.i === id); return `<button class="tile placed" data-i="${id}">${U.esc(FR.typo(t.t))}</button>`; }).join('') : '<span class="ph">Touche les mots dans l’ordre.</span>'}</div>` +
        `<div class="tiles">${st.bank.filter(t => st.line.indexOf(t.i) < 0).map(t => `<button class="tile" data-i="${t.i}">${U.esc(FR.typo(t.t))}</button>`).join('')}</div>` +
        `<button class="btn check">Vérifie</button></div>`;
      const add = (id) => { st.line.push(id); api.save(); api.rerender(); };
      U.$$('.tiles .tile', el).forEach(b => b.addEventListener('click', () => add(+b.dataset.i)));
      U.$$('.line .tile', el).forEach(b => b.addEventListener('click', () => { st.line = st.line.filter(x => x !== +b.dataset.i); api.save(); api.rerender(); }));
      // drag support: drag a tile onto the sentence line
      U.$$('.tiles .tile', el).forEach(b => {
        b.addEventListener('pointerdown', (e) => {
          const sx = e.clientX, sy = e.clientY; let g = null;
          const mv = (ev) => {
            if (!g && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 10) { g = b.cloneNode(true); g.classList.add('drag-ghost'); document.body.appendChild(g); }
            if (g) { g.style.left = (ev.clientX - 30) + 'px'; g.style.top = (ev.clientY - 20) + 'px'; }
          };
          const up = (ev) => {
            window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
            if (g) { g.remove(); const u = document.elementFromPoint(ev.clientX, ev.clientY); if (u && u.closest('.line')) add(+b.dataset.i); b.dataset.dragged = '1'; setTimeout(() => { delete b.dataset.dragged; }, 50); }
          };
          window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        });
      });
      U.$('.check', el).addEventListener('click', () => {
        const words = st.line.map(id => st.bank.find(x => x.i === id).t);
        const goods = [s.tiles].concat(s.alt || []);
        const good = goods.some(g => g.length === words.length && g.every((w, k) => w === words[k]));
        W.track(api, st, 'build', ['build'], good);
        if (good) { W.toast(true); api.setLs(step.save || '_built', words.join(' ')); api.complete(); }
        else { api.wrong('Relis ta phrase. Est-ce qu’elle a du sens ?'); }
      });
    },
    answers: (step, st) => [st.s.tiles.join(' ')]
  };
})(typeof window !== 'undefined' ? window : globalThis);
