/* CREATE — the student builds a clue, outfit card, shopping list, postcard, caption or mini-book.
   Every sentence is assembled from verified phrases and the picture is drawn from the same
   choices, so any combination the student makes is a correct, matching page. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const U = ARA.util, A = ARA.art, FR = ARA.fr, L = ARA.lex, W = ARA.widgets, ACT = ARA.acts;
  const C = ARA.creators = {};

  const chips = (name, list, cur, render) => `<div class="chips" data-field="${name}">${list.map(v => `<button class="chip ${String(cur) === String(v) ? 'on' : ''}" data-v="${U.esc(String(v))}">${render(v)}</button>`).join('')}</div>`;
  const swatch = (c) => `<span class="swatch big" style="background:${L.colors[c].hex}"></span><span class="chip-lab">${U.esc(L.colors[c].m)}</span>`;
  const picChip = (spec, lab) => `${W.pic(spec)}${lab ? `<span class="chip-lab">${U.esc(lab)}</span>` : ''}`;

  // ---- animal clue ("Devine mon animal") ----
  C.clue = {
    defaults: (step, api) => ({ t: (step.species || ['chat'])[0], c: null, acc: 'aucun', ac: 'rouge', part: null }),
    fields(step, api, f) {
      const unlocked = (api.student.rewards.unlocked || []).map(id => (ARA.rewards.byId[id] || {})).filter(r => r.kind === 'animal').map(r => A.parse(r.spec).t);
      const species = U.uniq((step.species || ['chat', 'chien', 'lapin', 'oiseau', 'cheval', 'mouton', 'poule', 'souris', 'herisson', 'hibou', 'tortue', 'grenouille', 'renard']).concat(unlocked)).filter(t => L.nouns[t].tier <= Math.max(1, api.ctx.tier) || unlocked.indexOf(t) >= 0);
      const nn = L.nouns[f.t];
      let h = `<label>Animal</label>` + chips('t', species, f.t, (t) => picChip({ t: t, c: L.nouns[t].colors ? L.nouns[t].colors[0] : undefined }, L.nouns[t].sg));
      if (nn.colors) h += `<label>Couleur</label>` + chips('c', ARA.gen.colorsFor(Object.assign({}, api.ctx, { tier: Math.max(1, api.ctx.tier) }), f.t), f.c, swatch);
      if (L.nouns[f.t].legs >= 2 && ['oiseau', 'poule', 'canard', 'hibou', 'perroquet', 'poisson', 'tortue', 'grenouille', 'herisson'].indexOf(f.t) < 0) {
        h += `<label>Accessoire</label>` + chips('acc', ['aucun', 'ruban', 'collier'], f.acc, (v) => v === 'aucun' ? '<span class="chip-lab">aucun</span>' : picChip({ t: v, c: f.ac }, L.nouns[v].sg));
        if (f.acc !== 'aucun') h += `<label>Couleur de l’accessoire</label>` + chips('ac', ['rouge', 'bleu', 'jaune', 'vert', 'violet', 'rose', 'orange'], f.ac, swatch);
      }
      if (api.b >= 2) h += `<label>Un détail</label>` + chips('part', [null].concat(nn.parts || []), f.part, (p) => `<span class="chip-lab">${p ? U.esc(L.parts[p]) : 'aucun'}</span>`);
      return h;
    },
    spec(f) { const nn = L.nouns[f.t]; const s = { t: f.t }; if (nn.colors && f.c) s.c = f.c; if (f.acc && f.acc !== 'aucun') s.acc = [{ t: f.acc, c: f.ac }]; return s; },
    text(f, api) {
      const s = C.clue.spec(f); const nn = L.nouns[f.t];
      const P = 'Il'; // the subject is always "mon animal" (masculine)
      if (api.b === 0) return FR.cap(FR.animal(s, 'un')) + '.';
      let t = 'Mon animal est ' + (s.c ? FR.np({ t: f.t, c: s.c }, { det: 'un' }) : FR.np({ t: f.t }, { det: 'un' })) + '.';
      if (api.b >= 2) t = 'Mon animal ' + (s.c ? 'est ' + FR.color(s.c, 'm') + '.' : 'habite ' + (L.habitats[nn.hab[0]].fr) + '.') + ' ' + P + ' a ' + (nn.legs ? FR.num(nn.legs, 'f') + ' pattes' : 'des nageoires') + '.';
      if (s.acc) t += ' ' + P + ' porte ' + FR.np(s.acc[0], { det: 'un' }) + '.';
      if (f.part && api.b >= 2) t += ' ' + P + ' a ' + L.parts[f.part] + '.';
      if (api.b >= 2) t += ' Qui est-ce ?';
      return t;
    },
    pic(f) { return { item: C.clue.spec(f) }; }
  };

  // ---- outfit card ----
  C.outfit = {
    slots: ['top', 'bottom', 'full', 'feet', 'head', 'neck', 'outer'],
    defaults: (step) => ({ who: step.who || 'sami', items: {} }),
    fields(step, api, f) {
      const people = step.people || ['sami', 'ines', 'lila', 'karim', 'self'];
      let h = `<label>Pour qui ?</label>` + chips('who', people, f.who, (w) => { const p = w === 'self' ? api.student.profile.avatar : ARA.characters[w]; return `${A.person(Object.assign({}, p, { outfit: [] }), { vb: '40 10 120 110' })}<span class="chip-lab">${U.esc(w === 'self' ? api.student.profile.name : ARA.characters[w].name)}</span>`; });
      const garments = (step.garments || ['tshirt', 'pull', 'chemise', 'robe', 'jupe', 'pantalon', 'short', 'chaussures', 'bottes', 'sandales', 'chapeau', 'bonnet', 'casquette', 'echarpe', 'manteau', 'impermeable']).filter(t => L.nouns[t].tier <= Math.max(1, api.ctx.tier));
      const unlocked = (api.student.rewards.unlocked || []).map(id => ARA.rewards.byId[id]).filter(r => r && r.kind === 'outfit').map(r => A.parse(r.spec));
      h += `<label>Vêtement</label>` + chips('pick', garments, f.pick, (t) => picChip({ t: t, c: f.items[t] || 'gris' }, L.nouns[t].sg));
      if (f.pick) {
        h += `<label>Couleur : ${U.esc(L.nouns[f.pick].sg)}</label>` + chips('col', ['aucun'].concat(ARA.gen.colorsFor(api.ctx, f.pick)), f.items[f.pick] || 'aucun', (c) => c === 'aucun' ? '<span class="chip-lab">enlever</span>' : swatch(c));
      }
      if (unlocked.length) h += `<label>Mes récompenses</label>` + chips('rew', unlocked.map(A.key), '', (k) => picChip(A.parse(k)));
      return h;
    },
    onChip(f, field, v) {
      if (field === 'pick') { f.pick = v; return; }
      if (field === 'col') { if (v === 'aucun') delete f.items[f.pick]; else { const slot = L.nouns[f.pick].slot; Object.keys(f.items).forEach(t => { const s2 = L.nouns[t].slot; if (t !== f.pick && (s2 === slot || (slot === 'full' && (s2 === 'top' || s2 === 'bottom')) || (s2 === 'full' && (slot === 'top' || slot === 'bottom')))) delete f.items[t]; }); f.items[f.pick] = v; } return; }
      if (field === 'rew') { const s = A.parse(v); f.items[s.t] = s.c; return; }
      f[field] = v;
    },
    list: (f) => Object.keys(f.items).map(t => ({ t: t, c: f.items[t] })),
    text(f, api) {
      const items = C.outfit.list(f);
      const name = f.who === 'self' ? api.student.profile.name : ARA.characters[f.who].name;
      if (!items.length) return '';
      if (api.b === 0) return FR.cap(FR.list(items.map(i => FR.np(i, { det: 'un' })))) + '.';
      return FR.wears(name, items);
    },
    pic(f, api) { const p = f.who === 'self' ? api.student.profile.avatar : ARA.characters[f.who]; return { person: Object.assign({}, p, { outfit: C.outfit.list(f), expr: 'joie' }) }; }
  };

  // ---- shopping list / market stall ----
  C.list = {
    defaults: () => ({ lines: {} , pick: null }),
    fields(step, api, f) {
      const items = (step.items || ['pomme', 'banane', 'carotte', 'fraise', 'tomate', 'poire', 'citron', 'oeuf', 'baguette', 'crayon', 'livre', 'ballon']).filter(t => L.nouns[t].tier <= Math.max(1, api.ctx.tier));
      let h = `<label>Choisis un article</label>` + chips('pick', items, f.pick, (t) => picChip({ t: t }, L.nouns[t].sg));
      if (f.pick) {
        const max = Math.min(api.ctx.numMax, step.max || 100);
        h += `<label>Combien ?</label><div class="stepper"><button class="btn small" data-step="-10">−10</button><button class="btn small" data-step="-1">−1</button><span class="big-num">${f.lines[f.pick] || 0}</span><button class="btn small" data-step="1">+1</button>${max > 20 ? '<button class="btn small" data-step="10">+10</button>' : ''}</div><p class="hint">Maximum : ${max}</p>`;
      }
      return h;
    },
    onStep(f, k, api, step) { const max = Math.min(api.ctx.numMax, step.max || 100); const v = U.clamp((f.lines[f.pick] || 0) + k, 0, max); if (v) f.lines[f.pick] = v; else delete f.lines[f.pick]; },
    lines: (f) => Object.keys(f.lines).map(t => ({ t: t, n: f.lines[t] })),
    text(f, api) { const ls = C.list.lines(f); if (!ls.length) return ''; return (api.b >= 2 ? 'Je voudrais ' : '') + ls.map(l => api.b === 0 ? l.n + ' ' + (l.n > 1 ? L.nouns[l.t].pl : L.nouns[l.t].sg) : FR.qty(l.n, l.t)).join(api.b >= 2 ? ', ' : ' ; ') + (api.b >= 2 ? ', s’il vous plaît.' : ''); },
    pic(f) { return { basket: C.list.lines(f) }; }
  };

  // ---- weather postcard ----
  C.postcard = {
    defaults: () => ({ w: 'pluie', place: 'parc', items: {} }),
    fields(step, api, f) {
      let h = `<label>Le temps</label>` + chips('w', ['chaud', 'froid', 'pluie', 'neige', 'soleil'], f.w, (w) => `<span class="chip-lab">${U.esc(L.weather[w].label)}</span>`);
      h += `<label>Où vas-tu ?</label>` + chips('place', Object.keys(L.places), f.place, (p) => `<span class="chip-lab">${U.esc(L.places[p].label)}</span>`);
      const sub = C.outfit.fields(Object.assign({}, step, { people: ['self'] }), api, Object.assign({}, f, { who: 'self' }));
      h += sub.slice(sub.indexOf('<label>Vêtement</label>'));
      return h;
    },
    onChip(f, field, v) { if (field === 'w' || field === 'place') f[field] = v; else C.outfit.onChip(f, field, v); },
    text(f, api) {
      const items = C.outfit.list(f);
      let t = L.weather[f.w].fr;
      if (items.length) t += ' Je porte ' + FR.list(items.map(i => FR.np(i, { det: 'un' }))) + '.';
      t += ' Je vais ' + L.places[f.place].at + '.';
      if (api.b >= 3 && items.length) t += ' Je préfère ' + FR.np(items[0], { det: 'le' }) + ' parce qu’' + (f.w === 'pluie' ? 'il pleut.' : f.w === 'neige' ? 'il neige.' : f.w === 'froid' ? 'il fait froid.' : f.w === 'chaud' ? 'il fait chaud.' : 'il fait beau.');
      return t;
    },
    pic(f, api) { return { scene: { bg: L.places[f.place].bg, weather: f.w, people: [{ who: 'self', outfit: C.outfit.list(f), expr: 'joie', x: 500 }] } }; }
  };

  // ---- mini-book (several pages) and single caption ----
  const SUBJECTS = ['self', 'ines', 'sami', 'lila', 'karim', 'paul', 'mamiejo', 'pompon', 'moustache', 'biscuit'];
  C.book = {
    defaults: (step) => ({ page: 0, pages: Array.from({ length: step.pages || 4 }, () => ({ who: null, act: null, place: step.place || 'place', obj: null })), title: 0 }),
    subjName(w, api) { if (w === 'self') return api.student.profile.name; if (ARA.characters[w]) return ARA.characters[w].name; return ARA.pets[w].name; },
    fields(step, api, f) {
      const p = f.pages[f.page];
      let h = `<div class="page-tabs">${f.pages.map((pg, i) => `<button class="chip ${i === f.page ? 'on' : ''}" data-page="${i}">Page ${i + 1}${pg.who && pg.act ? ' ✓' : ''}</button>`).join('')}</div>`;
      if (step.titles) h += `<label>Titre</label>` + chips('title', step.titles.map((_, i) => i), f.title, (i) => `<span class="chip-lab">${U.esc(step.titles[i])}</span>`);
      h += `<label>Qui ?</label>` + chips('who', step.subjects || SUBJECTS, p.who, (w) => ARA.pets[w] ? picChip(ARA.pets[w].spec, ARA.pets[w].name) : `${A.person(Object.assign({}, w === 'self' ? api.student.profile.avatar : ARA.characters[w]), { vb: '40 10 120 110' })}<span class="chip-lab">${U.esc(C.book.subjName(w, api))}</span>`);
      h += `<label>Fait quoi ?</label>` + chips('act', (step.acts || []).map((_, i) => i), p.act, (i) => `<span class="chip-lab">${U.esc(step.acts[i].fr)}</span>`);
      h += `<label>Où ?</label>` + chips('place', Object.keys(L.places), p.place, (pl) => `<span class="chip-lab">${U.esc(L.places[pl].label)}</span>`);
      const stickers = (api.student.rewards.unlocked || []).map(id => ARA.rewards.byId[id]).filter(r => r && (r.kind === 'sticker' || r.kind === 'animal')).map(r => r.spec);
      if (stickers.length) h += `<label>Autocollant</label>` + chips('obj', [null].concat(stickers), p.obj, (s) => s ? picChip(s) : '<span class="chip-lab">aucun</span>');
      return h;
    },
    onChip(f, field, v, step) {
      if (field === 'title') { f.title = +v; return; }
      const p = f.pages[f.page];
      if (field === 'act') p.act = +v; else if (field === 'obj') p.obj = v === 'null' ? null : v; else p[field] = v;
    },
    pageText(p, i, n, api, step) {
      if (!p.who || p.act == null) return '';
      const act = step.acts[p.act];
      const starter = api.b === 0 ? '' : i === 0 ? 'D’abord, ' : i === n - 1 ? 'Enfin, ' : (i === 1 ? 'Puis, ' : 'Ensuite, ');
      const name = C.book.subjName(p.who, api);
      let s = starter + name + ' ' + act.fr + ' ' + L.places[p.place].at;
      if (api.b >= 3 && act.why) s += ' parce qu’' + act.why;
      return s + '.';
    },
    text(f, api, step) { return f.pages.map((p, i) => C.book.pageText(p, i, f.pages.length, api, step)).filter(Boolean).join(' '); },
    pageScene(p, api, step) {
      const people = []; const items = [];
      if (p.who) { if (ARA.pets[p.who]) items.push({ spec: ARA.pets[p.who].spec, x: 420, y: 330, w: 170 }); else people.push({ who: p.who, x: 420, expr: 'joie' }); }
      const act = p.act != null ? step.acts[p.act] : null;
      if (act && act.with) { if (ARA.characters[act.with]) people.push({ who: act.with, x: 700 }); else items.push({ spec: act.with, x: 640, y: 330, w: 150 }); }
      if (p.obj) items.push({ spec: p.obj, x: 120, y: 360, w: 120 });
      return { bg: L.places[p.place].bg, people, items };
    },
    pic(f, api, step) { return { scene: C.book.pageScene(f.pages[f.page], api, step) }; }
  };

  ACT.create = {
    init(step, api) { return { f: (C[step.kind].defaults(step, api)), saved: false }; },
    render(el, step, st, api) {
      const K = C[step.kind]; const f = st.f;
      const text = step.kind === 'book' ? K.pageText(f.pages[f.page], f.page, f.pages.length, api, step) : K.text(f, api, step);
      const p = K.pic(f, api, step);
      let pic = '';
      if (p.item) pic = `<div class="big-pic">${W.pic(p.item)}</div>`;
      else if (p.person) pic = `<div class="big-pic person-pic">${A.person(p.person)}</div>`;
      else if (p.basket) pic = ACT.pack.basketSvg(p.basket);
      else if (p.scene) pic = W.storyScene(p.scene, api.student, api.ls);
      const allText = K.text(f, api, step);
      el.innerHTML = `<div class="create"><div class="create-prompt">${W.readText(api.byBand(step.prompt) || 'Crée !')}</div>` +
        `<div class="create-main"><div class="create-preview">${pic}<div class="create-text">${text ? W.readText(text, 'big') : '<span class="ph">Fais tes choix…</span>'}</div></div>` +
        `<div class="create-fields">${K.fields(step, api, f)}</div></div>` +
        `<div class="actions">${st.saved ? '<span class="saved-badge">Dans ma bibliothèque ✓</span>' : ''}<button class="btn check" ${allText ? '' : 'disabled'}>${st.saved ? 'Enregistrer encore' : 'Enregistrer dans ma bibliothèque'}</button></div></div>`;
      W.bindReadText(el);
      U.$$('.chips .chip', el).forEach(b => b.addEventListener('click', () => {
        const field = b.parentElement.dataset.field; const v = b.dataset.v;
        if (K.onChip) K.onChip(f, field, v, step); else f[field] = (v === 'null' ? null : v);
        api.save(); api.rerender();
      }));
      U.$$('[data-page]', el).forEach(b => b.addEventListener('click', () => { f.page = +b.dataset.page; api.rerender(); }));
      U.$$('[data-step]', el).forEach(b => b.addEventListener('click', () => { K.onStep(f, +b.dataset.step, api, step); api.save(); api.rerender(); }));
      U.$('.check', el).addEventListener('click', () => {
        if (!allText) return;
        let pages;
        if (step.kind === 'book') pages = f.pages.filter(pg => pg.who && pg.act != null).map((pg, i) => ({ text: K.pageText(pg, f.pages.indexOf(pg), f.pages.length, api, step), scene: K.pageScene(pg, api, step) }));
        else pages = [{ text: allText, scene: p.scene, item: p.item, person: p.person, basket: p.basket }];
        if (step.kind === 'book' && pages.length < Math.min(2, f.pages.length)) { W.toast(false, 'Fais au moins deux pages.'); return; }
        const title = step.titles ? step.titles[f.title || 0] : (api.byBand(step.bookTitle) || step.bookTitle || 'Ma création');
        api.saveCreation({ type: step.kind, title: title, pages: pages });
        if (step.save) api.setLs(step.save, step.kind === 'outfit' ? C.outfit.list(f) : step.kind === 'list' ? C.list.lines(f) : step.kind === 'clue' ? C.clue.spec(f) : allText);
        W.track(api, st, 'create', ['create'], true);
        st.saved = true; W.toast(true, 'Enregistré !'); api.complete({ creative: true }); api.rerender();
      });
    },
    answers: (step, st, api) => { const t = C[step.kind].text(st.f, api, step); return t ? [t] : []; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
