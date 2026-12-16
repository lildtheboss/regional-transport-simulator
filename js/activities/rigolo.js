/* « MON HISTOIRE RIGOLOTE » — reading with the child in charge of the words. A short story (content/rigolo.js) has
   blanks: a noun (« une chose » / « un nom »), its colour adjective (« une couleur » / « un adjectif ») and a verb
   (« une action » / « un verbe »). The child picks a word card for each blank, sees the story written with their
   words (the noun phrase agrees, the verb is conjugated), and can tap any chosen word to change it. Then they read
   it aloud: a picture of their story, « Dans mon carnet » and « Une autre histoire ».
   Children's side: French only, silent. The drawer explains each choice (gender, agreement, il / ils). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, W = ARA.widgets, ACT = ARA.acts;
  const RG = ARA.rigolo = ARA.rigolo || {};
  const PAGE = 6;

  // ---------------- the engine (pure: also run by tests/content-check.js in Node) ----------------
  RG.level = (t, g) => t.lv[Math.max(0, Math.min(3, g | 0))];
  /* the blanks of a story, in reading order: '1n' (noun of slot 1), '1c' (its colour), '2v' (verb of slot 2) */
  RG.blanks = function (lv) {
    const out = [];
    (lv.text.match(/\{\d(?::le)?\}/g) || []).forEach(tok => {
      if (/:le/.test(tok)) return;
      const i = +tok[1], s = lv.s[i - 1];
      if (s.k === 'v') out.push(i + 'v');
      else { if (!s.fix) out.push(i + 'n'); if (s.c) out.push(i + 'c'); }
    });
    return out;
  };
  /* the noun phrase of a slot. det: the slot's own ('un' | 'des' | 'qty3') or 'le' for a second mention */
  RG.np = function (slot, t, c, det) {
    det = det || slot.det;
    const spec = { t: t };
    if (c) spec.c = c;
    if (det === 'le') {
      if (slot.det === 'qty3') { spec.n = 3; return FR.np(spec, { det: 'le' }); }
      return FR.np(spec, { det: slot.det === 'des' ? 'les' : 'le' });   // un / son → le, des → les
    }
    if (det === 'qty3') { spec.n = 3; return FR.np(spec, { det: 'num' }); }
    return FR.np(spec, { det: det });
  };
  RG.verb = (v, p) => RG.VERBS[v][p === 'ils' ? 1 : 0];
  /* the nouns a blank can take: its pool, singular-only where a singular verb follows, not the special entries */
  /* a noun whose picture changes with the colour (a green cow would not be drawn green: not offered with a colour) */
  let paint = null;
  RG.colourable = function (id) {
    if (!paint) paint = {};
    if (paint[id] == null) { const p = (c) => W.pic(id + ':' + c); try { paint[id] = p('rouge') !== p('bleu') && p('bleu') !== p('vert') && p('vert') !== p('jaune'); } catch (e) { paint[id] = false; } }
    return paint[id];
  };
  RG.pool = function (slot) {
    const N = ARA.lex.nouns, cats = RG.POOLS[slot.pool] || RG.POOLS.any;
    const fits = (id) => N[id] && N[id].pl && !(slot.sg && (N[id].pair || N[id].plOnly)) && (!slot.c || RG.colourable(id));
    if (slot.opts) return slot.opts.filter(fits);
    return Object.keys(N).filter(id => id[0] !== '_' && cats.indexOf(N[id].cat) >= 0 && fits(id));
  };
  /* the verbs a verb blank offers: the ones that fit its sentence (else all thirteen) */
  RG.vpool = (slot) => (slot.opts || Object.keys(RG.VERBS)).filter(v => RG.VERBS[v]);
  RG.plural = (slot, id) => { const nn = ARA.lex.nouns[id] || {}; return slot.det === 'des' || slot.det === 'qty3' || !!nn.pair || !!nn.plOnly; };
  /* the story as pieces: plain text, a chosen word (b = its blank), a second mention, or an empty blank */
  RG.pieces = function (lv, picks) {
    const out = [], re = /\{(\d)(:le)?\}/g;
    let m, last = 0;
    const txt = (s) => { if (s) out.push({ s: s }); };
    while ((m = re.exec(lv.text))) {
      txt(lv.text.slice(last, m.index)); last = re.lastIndex;
      const i = +m[1], slot = lv.s[i - 1], again = !!m[2];
      if (slot.k === 'v') { const v = picks[i + 'v']; out.push(v ? { s: RG.verb(v, slot.p), b: i + 'v', w: 'v' } : { blank: i + 'v', w: 'v' }); continue; }
      const t = slot.fix || picks[i + 'n'], c = picks[i + 'c'];
      if (again) { out.push(t && (!slot.c || c) ? { s: RG.np(slot, t, c, 'le'), echo: true, sl: i } : { ghost: true }); continue; }
      if (!t) { out.push({ blank: i + 'n', w: 'n' }); if (slot.c) out.push({ blank: i + 'c', w: 'c', wait: true }); continue; }
      const bare = RG.np(slot, t, null);
      out.push(slot.fix ? { s: bare, sl: i } : { s: bare, b: i + 'n', w: 'n', sl: i });
      if (slot.c) {
        if (c) { const full = RG.np(slot, t, c); out.push({ s: ' ' }, { s: full.slice(bare.length).trim(), b: i + 'c', w: 'c' }); }
        else { out.push({ s: ' ' }, { blank: i + 'c', w: 'c' }); }
      }
    }
    txt(lv.text.slice(last));
    // a chosen word at the start of a sentence takes a capital
    let before = '';
    out.forEach(p => {
      if (p.s != null && (p.b || p.echo) && /^\s*$|[.!?]\s*$/.test(before)) p.s = FR.cap(p.s);
      before += p.s != null ? p.s : '___';
    });
    return out;
  };
  RG.plain = (lv, picks) => RG.pieces(lv, picks).map(p => p.s != null ? p.s : '___').join('').replace(/\s+/g, ' ').trim();
  RG.complete = (lv, picks) => RG.blanks(lv).every(b => picks[b]);
  /* the cards for a blank: a page of nouns, colours or verbs (seeded, so a page is the same after a reload) */
  RG.options = function (lv, b, picks, seed, page) {
    const i = +b[0], slot = lv.s[i - 1], kind = b[1];
    const rng = U.rng(U.hash(seed + '|' + b));
    let all;
    if (kind === 'n') {
      const used = Object.keys(picks).filter(k => k[1] === 'n' && k !== b).map(k => picks[k]);
      all = rng.shuffle(RG.pool(slot)).filter(id => used.indexOf(id) < 0);
    } else if (kind === 'c') all = rng.shuffle(RG.COLOURS.slice());
    else all = rng.shuffle(RG.vpool(slot));
    const n = kind === 'c' ? 8 : PAGE, k = ((page | 0) * n) % Math.max(1, all.length);
    const pg = all.slice(k, k + n);
    return pg.length < n ? pg.concat(all.slice(0, n - pg.length).filter(x => pg.indexOf(x) < 0)) : pg;
  };
  /* the picture of the story: the place, its character, the chosen things in their colours */
  const SKY = [[360, 40], [520, 110], [680, 30], [840, 100], [440, 190], [760, 200]];
  RG.scene = function (t, lv, picks) {
    const items = [], fixed = [], ch = ARA.characters[t.who] || {}, outfit = (ch.outfit || []).slice();
    let dressed = false;
    lv.s.forEach((slot, j) => {
      if (slot.k !== 'n') return;
      const id = slot.fix || picks[(j + 1) + 'n'];
      if (!id) return;
      const nn = ARA.lex.nouns[id], c = picks[(j + 1) + 'c'];
      // worn by the character (Madame Lila's hat, Inès's umbrella): it takes the place of what they wore there
      if (slot.wear && nn.slot) {
        const at = outfit.findIndex(o => (ARA.lex.nouns[o.split(':')[0]] || {}).slot === nn.slot);
        const w = id + (c ? ':' + c : '');
        if (at >= 0) outfit[at] = w; else outfit.push(w);
        dressed = true; return;
      }
      const many = !(nn.pair || nn.plOnly) && (slot.det === 'qty3' ? 3 : slot.det === 'des' ? 2 : 0);
      const spec = id + (c ? ':' + c : '');
      // where the story puts it: on the character's head, beside them (under the umbrella), falling from the sky
      const at = slot.at || (slot.wear ? 'head' : null);
      if (at === 'sky') { SKY.forEach(([x, y]) => fixed.push({ spec: spec, x: x, y: y, w: 74 })); return; }
      if (at === 'head') { fixed.push(many ? { spec: spec + '#' + many, x: 80, y: 72, w: 220 } : { spec: spec, x: 136, y: nn.cat === 'ani' ? 80 : 92, w: 108 }); return; }
      if (at === 'near') { fixed.push(many ? { spec: spec + '#' + many, x: 290, y: 330, w: 260 } : { spec: spec, x: 300, y: 380, w: 120 }); return; }
      items.push({ spec: spec + (many ? '#' + many : ''), many: many });
    });
    const xs = [[600], [480, 800], [420, 640, 860]][Math.max(0, items.length - 1)] || [500];
    const who = { who: t.who, x: 190, h: 320 };
    if (dressed) who.outfit = outfit;
    return { bg: t.loc, people: [who],
      items: items.map((it, k) => ({ spec: it.spec, x: it.many ? xs[k] - 150 : xs[k], y: it.many ? 300 : 400, w: it.many ? 300 : 160 })).concat(fixed) };
  };
  /* For the quiz after the mission: the child's own story comes back. One question per chosen thing (« Ton histoire :
     Madame Lila met … sur sa tête. Qu’est-ce que tu as choisi ? », their thing among two others that also fit) and per
     chosen colour (the same thing in three colours). */
  RG.quizQs = function (e, rng) {
    const t = RG.byId[e.id], picks = (e && e.picks) || {};
    if (!t) return [];
    const lv = RG.level(t, e.g), out = [];
    if (!RG.complete(lv, picks)) return [];
    const used = Object.keys(picks).filter(k => k[1] === 'n').map(k => picks[k]);
    RG.blanks(lv).forEach(b => {
      if (b[1] === 'v') return;
      const i = +b[0], slot = lv.s[i - 1], t0 = slot.fix || picks[i + 'n'], c = picks[i + 'c'];
      const txt = RG.pieces(lv, picks).map(p => {
        if (p.s == null) return '';
        if (b[1] === 'n') { if (p.b === i + 'n' || (p.echo && p.sl === i)) return '___'; if (p.b === i + 'c') return ''; }
        else { if (p.b === i + 'c') return '___'; if (p.echo && p.sl === i) return FR.cap(RG.np(slot, t0, null, 'le')) + ' ___'; }
        return p.s;
      }).join('').replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim();
      // the sentence with the blank, and the one before it when it needs it to make sense (« Il met ___ dedans. »)
      const sents = txt.match(/[^.!?]+[.!?]+( ?»)?/g) || [], k = sents.findIndex(x => x.indexOf('___') >= 0);
      if (k < 0) return;
      const needs = (x) => /^(Il|Elle|Ils|Elles|On|Mais|Puis|Alors|Et|Après|Dedans|Là|Ça|Ce|Cela|Lui|Eux|Son|Sa|Ses|Leur|Leurs|Le voilà|La voilà)\b/.test(x) || /\b(leur|lui)\b/.test(x) || x.split(/\s+/).length < 5;
      let j = k; while (j > 0 && k - j < 3 && needs(sents[j].trim())) j--;
      const sent = sents.slice(j, k + 1).map(x => x.trim()).join(' ');
      let specs;
      if (b[1] === 'n') {
        const others = rng.shuffle(RG.pool(slot).filter(x => x !== t0 && used.indexOf(x) < 0)).slice(0, 2);
        if (others.length < 2) return;
        specs = [t0].concat(others).map(x => x + (c ? ':' + c : ''));
      } else specs = [c].concat(rng.shuffle(RG.COLOURS.filter(x => x !== c)).slice(0, 2)).map(x => t0 + ':' + x);
      const opts = rng.shuffle(specs.slice());
      out.push({ text: 'Ton histoire : ' + sent.trim() + ' Qu’est-ce que tu as choisi ?', opts: opts, ans: opts.indexOf(specs[0]), key: 'mq:' + e.L + ':rigolo:' + b, say: FR.cap(RG.np(slot, t0, c)) + '.', what: 'rigolo' });
    });
    return out;
  };
  RG.storyFor = function (L, st) {
    const list = RG.forLoc(L && L.loc);
    return list.length ? list[((st.t | 0) % list.length + list.length) % list.length] : RG.stories[0];
  };

  // ---------------- the activity ----------------
  const cardPic = (b, lv, picks, x) => {
    const kind = b[1], slot = lv.s[+b[0] - 1];
    if (kind === 'v') return `<span class="rg-pic">${A.action(x)}</span><span class="rg-lab">${U.esc(FR.typo(RG.verb(x, slot.p)))}</span>`;
    if (kind === 'c') {
      const t = slot.fix || picks[b[0] + 'n'], bare = RG.np(slot, t, null), full = RG.np(slot, t, x);
      return `<span class="rg-pic">${W.pic(t + ':' + x)}</span><span class="rg-lab">${U.esc(full.slice(bare.length).trim())}</span>`;
    }
    return `<span class="rg-pic">${W.pic(x)}</span><span class="rg-lab">${U.esc(FR.typo(RG.np(slot, x, null)))}</span>`;
  };

  ACT.rigolo = {
    free: true,
    init(step, api) {
      const L = ARA.ui.context().lesson;
      const same = ARA.curriculum.lessons.filter(l => l.loc === L.loc);
      return { t: Math.max(0, same.indexOf(L)), g: api.b, picks: {}, cur: null, page: {}, seed: 0, saved: [], made: {} };
    },
    render(el, step, st, api) {
      const L = ARA.ui.context().lesson;
      if (st.g !== api.b) { st.g = api.b; st.picks = {}; st.cur = null; st.page = {}; }
      const t = RG.storyFor(L, st), g = st.g, lv = RG.level(t, g), picks = st.picks;
      const blanks = RG.blanks(lv);
      const ready = (b) => b[1] !== 'c' || !!(lv.s[+b[0] - 1].fix || picks[b[0] + 'n']);
      let cur = st.cur && blanks.indexOf(st.cur) >= 0 && ready(st.cur) ? st.cur : blanks.find(b => !picks[b] && ready(b)) || null;
      const done = !cur && RG.complete(lv, picks);
      const key = t.id + '|' + g + '|' + st.seed;
      const pieces = RG.pieces(lv, picks);
      // a chosen word keeps the punctuation that follows it on its line (« verts. », not « verts » / « . »)
      pieces.forEach((p, k) => { const nx = pieces[k + 1]; if ((p.b || p.blank) && nx && nx.s != null && !nx.b && !nx.echo) { const m = nx.s.match(/^\s*[.,!?;:…]+/); if (m) { p.tail = m[0]; nx.s = nx.s.slice(m[0].length); } } });
      const tail = (p, h) => p.tail ? `<span class="rg-nw">${h}${U.esc(FR.typo('x' + p.tail).slice(1))}</span>` : h;
      const text = pieces.map(p => {
        if (p.blank) return tail(p, `<button class="rg-blank w-${p.w} ${p.blank === cur ? 'cur' : ''} ${p.wait && !ready(p.blank) ? 'wait' : ''}" data-b="${p.blank}">${U.esc(RG.LABEL[p.w][g])}</button>`);
        if (p.ghost) return '<span class="rg-ghost">…</span>';
        if (p.b) return tail(p, `<button class="rg-pick w-${p.w} ${p.b === cur ? 'cur' : ''}" data-b="${p.b}">${U.esc(FR.typo(p.s))}</button>`);
        if (p.echo) return `<span class="rg-echo">${U.esc(FR.typo(p.s))}</span>`;
        return W.words(p.s);
      }).join('');
      let body = '';
      if (cur) {
        const opts = RG.options(lv, cur, picks, key, st.page[cur]);
        body = `<p class="prompt">${W.words(RG.ASK[cur[1]][g])}</p>
          <div class="rg-tiles k-${cur[1]}">${opts.map(x => `<button class="rg-tile ${picks[cur] === x ? 'on' : ''}" data-x="${U.esc(x)}">${cardPic(cur, lv, picks, x)}</button>`).join('')}</div>
          <div class="row center"><button class="btn ghost" id="rg-more">↻ D’autres mots</button></div>`;
      } else if (done) {
        const vb = blanks.find(b => b[1] === 'v');
        body = `<div class="rg-scene">${W.storyScene(RG.scene(t, lv, picks), api.s)}${vb ? `<span class="rg-act">${A.action(picks[vb])}</span>` : ''}</div>
          <p class="prompt">${W.words('Lis ton histoire ! Tu peux toucher un mot pour le changer.')}</p>
          <div class="row center"><button class="btn big" id="rg-save">📋 Dans mon carnet</button><button class="btn ghost" id="rg-other">↻ Une autre histoire</button></div>
          ${st.saved.length ? `<p class="wr-note">📋 ${st.saved.length} histoire${st.saved.length > 1 ? 's' : ''} dans ton carnet.</p>` : ''}`;
      }
      el.innerHTML = `<div class="rigolo" data-story="${t.id}" data-g="${g}" data-done="${done ? 1 : 0}">
        <h3 class="rg-title">${W.words(t.title)}</h3><div class="rg-text">${text}</div>${body}</div>`;
      if (done && !st.made[key]) { st.made[key] = 1; api.save(); api.complete({ creative: true }); }
      // the quiz after the mission asks about the child's own story (the words as they are now)
      if (done && st.logged !== JSON.stringify(picks)) { st.logged = JSON.stringify(picks); ARA.progress.did(api.s, { kind: 'rigolo', id: t.id, g: g, picks: Object.assign({}, picks) }); api.save(); }
      U.$$('.rg-blank, .rg-pick', el).forEach(b => b.onclick = () => { if (!ready(b.dataset.b)) return; st.cur = b.dataset.b; api.save(); api.rerender(); });
      U.$$('.rg-tile', el).forEach(b => b.onclick = () => {
        picks[cur] = b.dataset.x;
        if (cur[1] === 'n' && picks[cur[0] + 'c'] === undefined) delete picks[cur[0] + 'c'];
        st.cur = null; api.save(); api.rerender();
      });
      const more = U.$('#rg-more', el); if (more) more.onclick = () => { st.page[cur] = (st.page[cur] | 0) + 1; st.cur = cur; api.save(); api.rerender(); };
      const sv = U.$('#rg-save', el); if (sv) sv.onclick = () => {
        const story = RG.plain(lv, picks);
        W.saveNote(api.s, { text: story, scene: RG.scene(t, lv, picks), lessonId: L.id, kind: 'rigolo' });
        st.saved.push(story); W.toast(true, 'Dans ton carnet !'); api.save(); api.rerender();
      };
      const ot = U.$('#rg-other', el); if (ot) ot.onclick = () => { st.t = (st.t | 0) + 1; st.seed = (st.seed | 0) + 1; st.picks = {}; st.cur = null; st.page = {}; api.save(); api.rerender(); };
    },
    text(step, st) {
      const L = ARA.ui.context().lesson, t = RG.storyFor(L, st), lv = RG.level(t, st.g | 0);
      return RG.plain(lv, st.picks || {});
    },
    answers(step, st) { return (st.saved || []).slice(-2); },
    tutorInfo(step, st) {
      const L = ARA.ui.context().lesson, t = RG.storyFor(L, st), g = st.g | 0, lv = RG.level(t, g), picks = st.picks || {};
      const N = ARA.lex.nouns, notes = [];
      RG.blanks(lv).forEach(b => {
        const x = picks[b], slot = lv.s[+b[0] - 1];
        if (!x) return;
        if (b[1] === 'n') {
          const nn = N[x];
          notes.push(`<b>${U.esc(RG.np(slot, x, null))}</b>: noun, ${nn.g === 'f' ? 'feminine' : 'masculine'}${nn.pair || nn.plOnly ? ', always plural' : ''} (${U.esc(RG.np({ det: 'un' }, x, null, 'un'))} → ${U.esc(RG.np({ det: 'un' }, x, null, 'le'))}).`);
        } else if (b[1] === 'c') {
          const tn = slot.fix || picks[b[0] + 'n'], nn = N[tn], full = RG.np(slot, tn, x), bare = RG.np(slot, tn, null), form = full.slice(bare.length).trim();
          notes.push(`<b>${U.esc(form)}</b>: colour adjective, after the noun. ${form === x.replace(/_.*/, '') ? (/^(orange|marron)$/.test(x) ? 'Orange and marron never change.' : 'Same form here (masculine singular, or a colour ending in -e).') : `${U.esc(x)} → ${U.esc(form)}: it agrees with « ${U.esc(bare)} » (${nn.g === 'f' ? 'feminine' : 'masculine'}${form.slice(-1) === 's' ? ', plural' : ''}).`}`);
        } else notes.push(`<b>${U.esc(RG.verb(x, slot.p))}</b>: verb « ${U.esc(x)} », ${slot.p === 'ils' ? 'more than one subject → -ent (silent)' : 'one subject → il / elle form'} (il ${U.esc(RG.verb(x, 'il'))} · ils ${U.esc(RG.verb(x, 'ils'))}).`);
      });
      return `<p class="small"><b>${U.esc(t.title)}</b> (${['K', 'Grade 1', 'Grade 2', 'Grade 3'][g]}, by Reading level) · ${RG.blanks(lv).length} blanks.</p>
        <p class="small">« ${U.esc(RG.plain(lv, picks))} »</p>
        ${notes.length ? `<ul class="small">${notes.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}
        <p class="small">Every choice makes correct French; silly is the point. When the story is complete, ask the child to read it aloud${g === 0 ? ' (read it together, pointing; the child reads the word they chose)' : ''}, then « Qu’est-ce qui est rigolo ? » and « Change un mot ! » (tap a chosen word).${g >= 2 ? ' Ask them to name the word class: nom, adjectif, verbe.' : ''}</p>`;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
