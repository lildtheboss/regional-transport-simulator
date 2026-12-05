/* Curriculum registry, step defaults, retrieval ("Rappel") generation, session summaries. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util, ST = ARA.store;
  const CUR = ARA.curriculum = { units: [], lessons: [], byId: {}, sideUnits: [], adventures: [] };

  const SKILL = { pick: 'lecture', questions: 'lecture', build: 'lecture', sequence: 'lecture', dress: 'lecture', place: 'lecture', route: 'lecture',
    lire: 'lecture', voy: 'lecture', speak: 'parole', pack: 'nombres', graph: 'nombres', sort: 'observation', search: 'observation', create: 'creation', story: 'lecture', offscreen: 'mouvement', math: 'nombres' };
  CUR.skillNames = { lecture: 'Lecture', parole: 'Parole', nombres: 'Nombres', observation: 'Observation', creation: 'Création', mouvement: 'Mouvement' };
  const TUTOR = {
    story: { fr: 'Regarde l’image. Qu’est-ce que tu vois ?', en: 'Read the caption with the student (you read, the student points or echoes). Ask what they notice before moving on.', follow: 'Qu’est-ce qui va se passer ?', answers: ['Je vois…', 'Il y a…'] },
    pick: { fr: 'Lis avec moi. Lequel est-ce ? Montre-moi.', en: 'Let the student read as much as they can; help with tricky words, then they choose. If they guess, point back to the words.', follow: 'Comment le sais-tu ? Montre-moi le mot.', answers: [] },
    sort: { fr: 'Où va celui-ci ? Pourquoi ?', en: 'The student moves each card (drag, or tap card then tap the box). Ask them to name each item while placing it.', follow: 'Qu’est-ce que c’est ?', answers: ['C’est un pull rouge.', 'Il va ici.'] },
    dress: { fr: 'Lis l’indice. Qu’est-ce qu’il faut porter ?', en: 'The student reads the clue (with your help) and taps clothes to dress the character, then says what the character wears.', follow: 'Qu’est-ce qu’elle porte ?', answers: [] },
    pack: { fr: 'Compte avec moi. Combien en faut-il ?', en: 'The student counts aloud while tapping. Over 20, use the +10 bundles and count by tens.', follow: 'Tu en as combien ?', answers: [] },
    place: { fr: 'Lis la phrase. Où va l’animal ?', en: 'The student taps the animal, then the place in the scene (or drags it). If wrong, the scene says where it is now — have them re-read.', follow: 'Où est-il maintenant ?', answers: [] },
    route: { fr: 'Lis l’indice. Où va-t-on d’abord ?', en: 'The student reads one clue at a time and taps the landmark. Get up and walk the route around the room if you like.', follow: 'Et puis ?', answers: [] },
    search: { fr: 'Cherche bien ! Combien en vois-tu ?', en: 'The student finds every matching item. Distractors share only one detail.', follow: 'Pourquoi pas celui-là ?', answers: [] },
    graph: { fr: 'Compte chaque fruit et colorie les bandes.', en: 'Count each kind, colour the bar graph, then answer the comparison question (as in the math homework).', follow: 'Lequel a le plus ?', answers: [] },
    questions: { fr: 'Lisons le texte ensemble. Puis, réponds aux questions.', en: 'Read the passage together first. The text can be re-opened at any time. Evidence questions: the student taps the sentence that proves it.', follow: 'Où est-ce écrit ?', answers: [] },
    sequence: { fr: 'Qu’est-ce qui arrive d’abord ? Et puis ?', en: 'The student orders the cards, then retells using d’abord… puis… enfin.', follow: 'Raconte-moi l’histoire.', answers: [] },
    build: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'Tap or drag word groups into the line. The student reads the finished sentence aloud.', follow: 'Est-ce que ta phrase a du sens ?', answers: [] },
    create: { fr: 'À toi ! Qu’est-ce que tu choisis ?', en: 'Open task: every combination is a correct, matching page. Let the student choose freely, then read the creation back to you.', follow: 'Pourquoi as-tu choisi ça ?', answers: [] },
    speak: { fr: 'Dis-moi…', en: 'You listen and decide. Mark Independent / With help / Revisit, or just continue (continuing does not count as independent).', follow: '', answers: [] },
    math: { fr: 'Lis le problème avec moi. Qu’est-ce qu’on cherche ?', en: 'Read the problem together (reading it to the child is fine: this step records math, not reading). The child can work on the picture first. A wrong tile shows a hint aimed at that mistake: let the child read it and try again. From Grade 1, the child then picks how they know; you can accept a spoken explanation.', follow: 'Comment le sais-tu ?', answers: [] },
    offscreen: { fr: '', en: 'The game is paused. Use the cards/objects; come back to this screen when done.', follow: '', answers: [] }
  };

  CUR.addUnit = function (unit, lessons) {
    unit.lessons = [];
    lessons.forEach((l, i) => {
      l.unit = unit.n; l.n = i + 1; l.loc = l.loc || unit.loc;
      if (ARA.reading && ARA.reading.weave) ARA.reading.weave(l);   // reading questions in the warm-up, the middle and the exit check
      l.steps.forEach(s => {
        s.skill = s.skill || SKILL[s.type] || 'lecture';
        s.tutor = Object.assign({}, TUTOR[s.type] || {}, s.tutor || {});
        if (!s.min) s.min = 8;
      });
      l.short = l.short || l.steps.filter(s => s.core).map(s => s.id);
      l.extensions = l.extensions || [];
      l.extensions.forEach(s => { s.skill = s.skill || SKILL[s.type] || 'lecture'; s.tutor = Object.assign({}, TUTOR[s.type] || {}, s.tutor || {}); s.min = s.min || 8; s.extra = true; });
      unit.lessons.push(l.id);
      CUR.lessons.push(l); CUR.byId[l.id] = l;
    });
    CUR.units.push(unit);
    CUR.units.sort((a, b) => a.n - b.n);
    CUR.lessons.sort((a, b) => a.unit - b.unit || a.n - b.n);
  };
  /* Side stories (the seasonal mini-adventures): played like a mission, but outside the mission path (never in
     CUR.lessons, so « Jouer », the map, unlocking and the 45–75 minute rule are untouched). No reading weave. */
  CUR.addAdventures = function (unit, lessons) {
    unit.lessons = []; unit.side = true;
    lessons.forEach((l, i) => {
      l.unit = unit.n; l.n = i + 1; l.loc = l.loc || unit.loc; l.adventure = true;
      l.steps.forEach(s => { s.skill = s.skill || SKILL[s.type] || 'lecture'; s.tutor = Object.assign({}, TUTOR[s.type] || {}, s.tutor || {}); if (!s.min) s.min = 5; });
      l.short = l.short || l.steps.filter(s => s.core).map(s => s.id);
      l.extensions = l.extensions || [];
      unit.lessons.push(l.id); CUR.adventures.push(l); CUR.byId[l.id] = l;
    });
    CUR.sideUnits.push(unit);
  };
  CUR.unit = (n) => CUR.units.find(u => u.n === n) || CUR.sideUnits.find(u => u.n === n);
  CUR.step = (lesson, id) => lesson.steps.find(s => s.id === id) || lesson.extensions.find(s => s.id === id);
  CUR.minutes = (lesson, ids) => (ids ? ids.map(id => CUR.step(lesson, id)) : lesson.steps).reduce((a, s) => a + (s ? s.min : 0), 0);

  // Which locations are open (tutor override opens everything)
  CUR.unlockedUnits = function (s) {
    if (ST.db().tutor.teachAll) return CUR.units.map(u => u.n);
    const open = [1].concat(CUR.units.filter(u => u.open).map(u => u.n)); // units marked open: available from the start
    CUR.units.forEach(u => {
      const done = u.lessons.filter(id => s.progress.lessons[id] && s.progress.lessons[id].completedAt).length + u.lessons.filter(id => (s.placement.familiar || []).indexOf(id) >= 0).length;
      if (done >= 2 && open.indexOf(u.n + 1) < 0) open.push(u.n + 1);
    });
    return open;
  };

  CUR.nextLesson = function (s) {
    const cur = s.progress.current;
    if (cur && cur.lessonId && !cur.finished) return cur.lessonId;
    for (const l of CUR.lessons) {
      const p = s.progress.lessons[l.id];
      if ((!p || !p.completedAt) && (s.placement.familiar || []).indexOf(l.id) < 0) return l.id;
    }
    return CUR.lessons[0].id;
  };

  /* Retrieval: find something the student recently did WITH HELP and bring it back
     in a different context. */
  CUR.reviewCandidate = function (s, lessonId) {
    const recs = s.screen.filter(r => r.review && (r.result === 'retry' || r.result === 'support')).map(r => ({ r, t: r.t }))
      .concat(s.obs.filter(o => o.review && (o.mark === 'help' || o.mark === 'revisit')).map(o => ({ r: o, t: o.t })));
    recs.sort((a, b) => (a.t < b.t ? 1 : -1));
    const today = U.today();
    const hit = recs.find(x => x.r.date !== today || x.r.lessonId !== lessonId);
    return hit ? hit.r : null;
  };
  CUR.makeReview = function (rec) {
    const rv = rec.review; const from = CUR.byId[rec.lessonId];
    const loc = from ? from.loc : 'boutique';
    const other = { boutique: 'parc', refuge: 'marche', marche: 'refuge', place: 'parc', parc: 'boutique', cabane: 'place' }[loc] || 'parc';
    const intro = 'Rappel : last time (' + (from ? from.title : '') + ') this needed help. Same skill, new place.';
    const base = { id: '_review', title: 'Rappel', min: 5, review: rv, tutor: { en: intro } };
    if (rv.kind === 'pos') return Object.assign(base, { type: 'place', gen: true, bg: other === 'boutique' ? 'boutique' : 'parc', opt: { landmarks: loc === 'parc' ? ['table', 'chaise', 'panier'] : ['banc', 'arbre', 'boite'] }, skill: 'lecture', tutor: { en: intro, fr: 'Où va l’animal ? Lis avec moi.', follow: 'Il est où maintenant ?' } });
    if (rv.kind === 'color') return Object.assign(base, { type: 'pick', gen: 'pickColor', opt: { rounds: 2, shades: rv.shades, nouns: loc === 'boutique' ? ['ballon', 'crayon', 'livre', 'balle'] : ['pull', 'robe', 'chapeau', 'bonnet'] }, skill: 'lecture', tutor: { en: intro, fr: 'Je cherche… Lis le mot de la couleur.' } });
    if (rv.kind === 'num') return Object.assign(base, { type: 'pack', mode: 'count', opt: { rounds: 2, items: loc === 'marche' ? ['os', 'carotte', 'balle', 'noisette'] : ['pomme', 'crayon', 'fleur', 'ballon'] }, skill: 'nombres', tutor: { en: intro, fr: 'Combien y en a-t-il ? Compte avec ton doigt.' } });
    if (rv.kind === 'math' && rv.spec) return Object.assign(base, { type: 'math', problems: { all: [rv.spec] }, skill: 'nombres', tutor: { en: intro + ' A fresh problem of the same kind.', fr: 'Lis le problème avec moi. Qu’est-ce qu’on cherche ?' } });
    if (rv.kind === 'read') return Object.assign(base, { type: 'pick', gen: 'pickAnimal', opt: { rounds: 2 }, skill: 'lecture', tutor: { en: intro, fr: 'Lis le petit mot. Quel animal est-ce ?' } });
    if (rv.kind === 'sort') return Object.assign(base, { type: 'search', opt: {}, bg: other, skill: 'observation', tutor: { en: intro, fr: 'Cherche bien !' } });
    if (rv.kind === 'chunk') return Object.assign(base, { type: 'speak', scene: { bg: other, people: [{ who: 'self', x: 330 }, { who: rv.with || 'sami', x: 680 }] }, frames: { all: rv.fr }, skill: 'parole', tutor: { en: intro + ' Use the chunk in this new place.', fr: rv.prompt || 'Dis-moi avec « ' + rv.fr + ' ».', answers: rv.answers || [] } });
    return null;
  };

  // ---- session summary for the tutor ----
  CUR.summary = function (s, sessionId) {
    const sess = s.sessions.find(x => x.id === sessionId) || s.sessions[s.sessions.length - 1];
    if (!sess) return null;
    const scr = s.screen.filter(r => r.session === sess.id);
    const obs = s.obs.filter(o => o.session === sess.id);
    const name = (r) => { const l = CUR.byId[r.lessonId]; const st = l && (CUR.step(l, r.stepId)) ; return (l ? l.title : r.lessonId) + ' › ' + (r.title || (st && st.title) || r.stepId); };
    const practiced = U.uniq(scr.map(name).concat(obs.map(name)));
    const indep = scr.filter(r => r.result === 'first').map(r => name(r) + ' (on-screen, first try)').concat(obs.filter(o => o.mark === 'indep').map(o => name(o) + ' (spoken, independent)'));
    const support = scr.filter(r => r.result !== 'first').map(r => name(r) + ' (on-screen: ' + (r.result === 'support' ? 'simpler version / support used' : r.tries + ' tries') + ')')
      .concat(obs.filter(o => o.mark === 'help' || o.mark === 'revisit').map(o => name(o) + ' (spoken: ' + (o.mark === 'help' ? 'with help' : 'revisit') + ')'));
    const continued = obs.filter(o => o.mark === 'cont').map(name);
    const cur = s.progress.current;
    let stopped = '—';
    if (cur && cur.lessonId) { const l = CUR.byId[cur.lessonId]; const steps = CUR.routeSteps(l, cur); const st = steps[Math.min(cur.idx || 0, steps.length - 1)]; stopped = l.title + (cur.finished ? ' (finished)' : ' › step ' + ((cur.idx || 0) + 1) + ' of ' + steps.length + ': ' + (st ? st.title : '')); }
    const rec = CUR.reviewCandidate(s, null);
    const nextId = CUR.nextLesson(s);
    const suggestion = (rec ? 'Start with a Rappel: ' + name(rec) + ' in a new context. Then ' : 'Then ') + (cur && !cur.finished && cur.lessonId ? 'continue ' + CUR.byId[cur.lessonId].title + '.' : 'start ' + CUR.byId[nextId].title + '.');
    return { sess, practiced, indep, support, continued, stopped, suggestion, stars: s.stars.log.filter(l => l.date === (sess.start || '').slice(0, 10)).length };
  };

  CUR.routeSteps = function (lesson, cur) {
    let ids = cur && cur.route === 'short' ? lesson.short : lesson.steps.map(s => s.id);
    const steps = ids.map(id => CUR.step(lesson, id)).filter(Boolean);
    if (cur && cur.review) steps.unshift(cur.review);
    return steps;
  };
})(typeof window !== 'undefined' ? window : globalThis);
