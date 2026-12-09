// Fairness + reliability checks from the 1.7.2 review, in a real browser:
//   double taps never skip a question or give double credit (and an old timer never moves a newer screen),
//   the tutor drills accept every answer the question allows (checked option by option with an independent answer key),
//   and a tutor's real session on Galaxy S24+ and Galaxy Tab S7 sizes: kindergarten picture question, story sentence
//   open/close, plural agreement question, tutor drill, reload and resume the saved profile.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-fair.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓', m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  await p.evaluate(() => { const s = ARA.store.add({ name: 'Ara', grade: 'K', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); });
  const openPick = () => p.evaluate(() => { ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'lire')); });
  const st = () => p.evaluate(() => { const c = ARA.ui.context(); const s = c.holder.stepState[c.steps[c.cur.idx].id]; return JSON.parse(JSON.stringify({ i: s.i, trk: Object.keys(s._trk || {}), tries: s._tries || 0, done: !!s._done, step: c.steps[c.cur.idx].id, n: s.rounds ? s.rounds.length : 0 })); });
  const rightIdx = () => p.evaluate(() => { const c = ARA.ui.context(); const s = c.holder.stepState[c.steps[c.cur.idx].id]; return s.rounds[s.i].ans; });

  console.log('1. Double taps (Le grand tri › Lis la couleur)');
  await openPick(); await p.waitForTimeout(150);
  let k = await rightIdx();
  await p.$eval(`.pick .opt[data-i="${k}"]`, el => { el.click(); el.click(); });           // same picture, twice, at once
  await p.waitForTimeout(900);
  let s1 = await st();
  ok(s1.i === 1 && s1.trk.length === 1 && s1.trk[0] === 'r0', 'same right picture tapped twice: the very next question (round 2), credit for one answer');
  ok(await p.$('.round-dots span.cur:nth-child(2)'), '… and the screen shows question 2');
  k = await rightIdx();
  const other = (k + 1) % (await p.$$('.pick .opt')).length;
  await p.$eval(`.pick .opt[data-i="${k}"]`, (el, o) => { el.click(); document.querySelector(`.pick .opt[data-i="${o}"]`).click(); }, other);   // right, then a different picture
  await p.waitForTimeout(900);
  s1 = await st();
  ok(s1.i === 2 && s1.trk.length === 2 && s1.tries === 0, 'right picture then another picture: next question, one answer recorded, no wrong answer counted');
  // a wrong answer still allows the retry
  k = await rightIdx();
  await p.click(`.pick .opt[data-i="${(k + 1) % (await p.$$('.pick .opt')).length}"]`); await p.waitForTimeout(550);   // a wrong answer holds the choices for 0.45 s
  s1 = await st();
  ok(s1.i === 2 && s1.tries === 1, 'a wrong answer keeps the question for a retry');
  const logBefore = await p.evaluate(() => ARA.store.active().screen.length);
  const coins0 = await p.evaluate(() => ARA.store.active().coins);
  await p.$eval(`.pick .opt[data-i="${k}"]`, el => { el.click(); el.click(); el.click(); });
  await p.waitForTimeout(900);
  s1 = await st();
  ok(s1.done && (await p.evaluate(() => ARA.store.active().screen.length)) === logBefore + 1, 'last question tapped three times: the activity is recorded once');
  const gained = (await p.evaluate(() => ARA.store.active().coins)) - coins0;
  ok(gained > 0 && gained < 60, 'reward given once (+' + gained + ' coins)');

  // leaving during the feedback animation: the old timer must not redraw the new screen
  await openPick(); await p.waitForTimeout(150);
  k = await rightIdx();
  await p.click(`.pick .opt[data-i="${k}"]`);
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'speak')); });
  const stepAfter = (await st()).step;
  await p.waitForTimeout(900);
  ok((await st()).step === stepAfter && await p.$('.stage.act-speak'), 'left during the animation: the old timer does not move the new screen');
  await openPick(); await p.waitForTimeout(150);
  ok((await st()).i === 0 || (await st()).i === 1, 'coming back: the activity is where the child left it');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(800);
  ok(await p.$('#h-continue') && !(await p.$('.stage')), 'went home during the animation: home stays on screen');

  // La course / Le grand quiz
  await p.evaluate(() => { const s = ARA.store.active(); s.race = s.race || {}; ARA.race.ensure(s).tickets = 3; ARA.store.applySettings(s, { raceStyle: 'quiz' }, 'profile'); ARA.ui.go('course', { restart: true }); });
  await p.click('#c-start'); await p.waitForTimeout(150);
  k = await p.evaluate(() => ARA.ui.raceState().q.ans);
  await p.$eval(`#race-q .opt[data-i="${k}"]`, el => { el.click(); el.click(); });
  await p.waitForTimeout(600);
  ok(await p.evaluate(() => { const R = ARA.ui.raceState(); return R.right === 1 && R.asked === 1; }), 'quiz: a double tap counts one right answer and asks the next question');
  await p.evaluate(() => { ARA.store.applySettings(ARA.store.active(), { raceStyle: 'course' }, 'profile'); ARA.ui.go('home'); });

  console.log('2. Tutor drills: every answer the question allows is accepted (independent answer key)');
  await p.evaluate(() => { ARA.store.db().tutor.showWorkshop = true; ARA.store.save(); });
  const audit = await p.evaluate(() => {
    const CJ = ARA.conj, U = ARA.util, rng = U.rng(4242), topics = ARA.atelier.topics.map(t => t).concat([{ id: '_mix', title: 'Mixed', tenses: Object.keys(CJ.tenses), verbs: null, drills: ['conj', 'identify'] }]);
    const out = { n: 0, bad: [], ambiguous: 0, vousOpen: 0, vousNamed: 0, aux: 0, identifyAlt: 0 };
    const norm = CJ.norm;
    const PRON = { je: 0, 'j’': 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
    // independent key for a conjugation prompt « inf · subject (who) · tense »
    const validConj = (q) => {
      const [inf, subjRaw, tfr] = q.prompt.split(' · ');
      const tense = Object.keys(CJ.tenses).find(t => CJ.tenses[t].fr === tfr);
      const subj = subjRaw.replace(/ \(.*$/, ''), who = (subjRaw.match(/\((.*)\)/) || [])[1] || '';
      if (/impératif/.test(subjRaw)) { const f = CJ.form(inf, tense, PRON[subj.trim()], 'm'); return new Set([f.text, f.text.replace(/ !$/, '')].map(norm)); }
      const i = PRON[subj];
      const base = CJ.form(inf, tense, i, /^elles?$/.test(subj) ? 'f' : 'm');
      const v = CJ.verbs[inf];
      const compound = /passé composé|plus-que-parfait|futur antérieur|conditionnel passé/.test(tfr);
      const set = new Set(compound && v.aux === 'etre' ? [] : [norm(base.text)]);
      if (compound && v.aux === 'etre') {
        const pp = CJ.pp(v), words = base.text.split(' '), head = words.slice(0, -1).join(' ');
        const agr = (g, pl) => pp + (g === 'f' ? 'e' : '') + (pl && !/s$/.test(pp) ? 's' : '');
        let combos;
        if (i === 4) combos = /one woman/.test(who) ? [['f', 0]] : /one man/.test(who) ? [['m', 0]] : /two girls/.test(who) ? [['f', 1]] : /a boy and a girl/.test(who) ? [['m', 1]] : [['m', 0], ['f', 0], ['m', 1], ['f', 1]];
        else if (i === 2 || i === 5) combos = [[/^elles?$/.test(subj) ? 'f' : 'm', i === 5 ? 1 : 0]];
        else combos = [['m', i === 3 ? 1 : 0], ['f', i === 3 ? 1 : 0]];
        combos.forEach(([g, pl]) => set.add(norm(head + ' ' + agr(g, pl))));
        if (['monter', 'descendre', 'sortir', 'rentrer', 'passer'].indexOf(inf) >= 0) { const A = CJ.verbs.avoir; const av = { 'passé composé': CJ.present(A), 'plus-que-parfait': CJ.imparfait(A), 'futur antérieur': CJ.futur(A), 'conditionnel passé': CJ.conditionnel(A) }[tfr][i]; set.add(norm(CJ.withSubject(i, av + ' ' + pp, subj))); }
      }
      return set;
    };
    const validTenses = (q) => {
      const form = q.prompt.match(/« (.*) »/)[1], inf = q.meta.verb, ok = new Set();
      Object.keys(CJ.tenses).forEach(t => [0, 1, 2, 3, 4, 5].forEach(i => ['m', 'f'].forEach(g => { const f = CJ.form(inf, t, i, g); if (f && [f.text].concat(f.alts || []).some(x => norm(x) === norm(form))) ok.add(CJ.tenses[t].fr); })));
      return ok;
    };
    for (const t of topics) for (let n = 0; n < 400; n++) {
      const q = ARA.ui.atelierQuestion(t, rng); out.n++;
      const accepted = q.options.map(o => CJ.check(o, q.answer));
      if (q.kind === 'identify') {
        const valid = validTenses(q); if (valid.size > 1) out.ambiguous++; if (q.answer.alts.length) out.identifyAlt++;
        q.options.forEach((o, k) => { if (accepted[k] !== valid.has(o)) out.bad.push(['identify', q.prompt, o, accepted[k], [...valid].join('/')]); });
        if (!accepted.some(Boolean)) out.bad.push(['identify-none', q.prompt]);
      } else if (q.kind === 'conj') {
        const valid = validConj(q);
        if (/ · vous/.test(q.prompt) && CJ.verbs[q.meta.verb].aux === 'etre' && /composé|parfait|antérieur|passé$/.test(q.prompt)) { if (/\(to /.test(q.prompt)) out.vousNamed++; else out.vousOpen++; }
        q.options.forEach((o, k) => { if (accepted[k] !== valid.has(norm(o))) out.bad.push(['conj', q.prompt, o, accepted[k]]); });
        [...valid].forEach(v => { if (!CJ.check(v, q.answer)) out.bad.push(['conj-typed', q.prompt, v]); });
      } else if (q.kind === 'aux') {
        out.aux++;
        if (!/___/.test(q.prompt) || accepted.filter(Boolean).length !== 1) out.bad.push(['aux', q.prompt, accepted]);
      } else if (accepted.filter(Boolean).length !== 1) out.bad.push([q.kind, q.prompt, accepted]);
    }
    // the four named cases
    const fx = (inf, tense, i, g, vous) => CJ.form(inf, tense, i, g, vous);
    out.cases = {
      ilDit: CJ.tensesOf('dire', 'il dit', 2, 'm'), jeFinis: CJ.tensesOf('finir', 'je finis', 0, 'm'),
      vousOpen: ['vous êtes allé', 'vous êtes allée', 'vous êtes allés', 'vous êtes allées'].every(x => CJ.check(x, fx('aller', 'passe_compose', 4, 'm'))),
      vousWoman: CJ.check('vous êtes allée', fx('aller', 'passe_compose', 4, 'f', 'sg')) && !CJ.check('vous êtes allés', fx('aller', 'passe_compose', 4, 'f', 'sg')),
      sortir: ARA.atelier.auxSentences.filter(x => x.v === 'sortir').map(x => x.s + ' → ' + x.a),
      dual: ['monter', 'descendre', 'rentrer', 'passer'].every(v => { const xs = ARA.atelier.auxSentences.filter(x => x.v === v); return xs.length === 2 && xs[0].a !== xs[1].a; }),
      reflexive: ARA.atelier.choose.reflexive.map(x => x.s.replace('___', x.a)),
      explain: ARA.atelier.topics.find(t => t.id === 'pc_etre').how.join(' ')
    };
    return out;
  });
  ok(audit.bad.length === 0, audit.n + ' generated drill questions: every option judged right exactly when it is right' + (audit.bad.length ? ' — ' + JSON.stringify(audit.bad.slice(0, 4)) : ''));
  ok(audit.cases.ilDit.join() === 'present,passe_simple' && audit.cases.jeFinis.join() === 'present,passe_simple', '« il dit » and « je finis » are known to be présent or passé simple');
  ok(audit.ambiguous === audit.identifyAlt, '« Which tense? »: an ambiguous form is avoided, and if one appears every valid tense is accepted (' + audit.ambiguous + ' of them)');
  ok(audit.cases.vousOpen && audit.vousOpen > 0, 'open « vous »: allé / allée / allés / allées all accepted (' + audit.vousOpen + ' open prompts)');
  ok(audit.cases.vousWoman && audit.vousNamed > 0, 'named addressee (one woman): only « allée » (' + audit.vousNamed + ' named prompts)');
  ok(audit.aux > 0 && audit.cases.sortir.join(' | ') === 'Hier, elle ___ sortie à huit heures. → est | Hier, elle ___ sorti le chien. → a', 'auxiliary asked in a sentence: ' + audit.cases.sortir.join(' | '));
  ok(audit.cases.dual, 'monter, descendre, rentrer, passer: one être sentence and one avoir sentence each');
  ok(audit.cases.reflexive.some(x => /s’est lavée\./.test(x)) && audit.cases.reflexive.some(x => /s’est lavé les mains/.test(x)) && /comes AFTER the verb/.test(audit.cases.explain), 'reflexive: elle s’est lavée beside elle s’est lavé les mains, explained in plain English, one practice item each');

  // a tutor drill through the real screen
  await p.evaluate(() => ARA.ui.go('atelierTopic', { id: 'pc_etre' })); await p.waitForTimeout(150);
  for (let n = 0; n < 6; n++) {
    const opt = await p.$('.drill .opt'); if (!opt) { const m = await p.$('#a-mode'); if (m) { await m.click(); await p.waitForTimeout(80); continue; } }
    const right = await p.evaluate(() => { const qs = [...document.querySelectorAll('.drill .opt-text')].map(x => x.textContent); return qs; });
    await p.click('.drill .opt'); await p.waitForTimeout(80);
    ok(await p.$('.drill .rv-body'), 'tutor drill: answered, feedback shown (' + right.length + ' choices)');
    await p.click('#a-next'); await p.waitForTimeout(80);
    break;
  }

  console.log('3. A tutor’s session on Galaxy S24+ and Galaxy Tab S7 sizes, then reload and resume');
  for (const sz of [{ name: 'Galaxy S24+', w: 384, h: 832 }, { name: 'Galaxy S24+ landscape', w: 832, h: 384 }, { name: 'Galaxy Tab S7', w: 800, h: 1280 }, { name: 'Galaxy Tab S7 landscape', w: 1280, h: 800 }]) {
    const ctx = await b.newContext({ viewport: { width: sz.w, height: sz.h }, hasTouch: true, isMobile: sz.w < 900 });
    const q = await ctx.newPage(); const e2 = []; q.on('pageerror', e => e2.push(e.message));
    await q.goto(URL); await q.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await q.reload();
    await q.evaluate(() => { const s = ARA.store.add({ name: 'Ara', grade: 'K', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); ARA.ui.go('home'); });
    const noScroll = () => q.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
    // kindergarten picture question
    await q.click('#h-continue'); await q.waitForTimeout(200);
    await q.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === 'lire')); }); await q.waitForTimeout(150);
    const a = await q.evaluate(() => { const c = ARA.ui.context(); const s = c.holder.stepState[c.steps[c.cur.idx].id]; return s.rounds[s.i].ans; });
    await q.tap(`.pick .opt[data-i="${a}"]`); await q.waitForTimeout(800);
    const i1 = await q.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id].i; });
    ok(i1 === 1 && await noScroll(), sz.name + ': kindergarten picture question answered (tap), next question, no sideways scroll');
    // story sentence open / close
    await q.evaluate(() => { ARA.ui.startLesson('u8l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'lirechap')); }); await q.waitForTimeout(200);
    await q.tap('.ch-para .sent[data-i="1"] .sent-zoom'); await q.waitForTimeout(150);
    const fOpen = await q.evaluate(() => !document.querySelector('#focus').classList.contains('hidden'));
    const fFit = await q.evaluate(() => { const r = document.querySelector('#focus .focus-card').getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1; });
    await q.tap('#t-close'); await q.waitForTimeout(120);
    ok(fOpen && fFit && await q.$('.ch-para .sent[data-i="1"].was') && await noScroll(), sz.name + ': story sentence opened (fits the screen) and closed, place kept');
    // plural agreement question
    await q.evaluate(() => { ARA.store.active().profile.grade = 'G2'; ARA.store.applySettings(ARA.store.active(), { read: 2 }, 'profile'); ARA.ui.startLesson('u6l1', { fresh: true, noReview: true }); });
    const agree = await q.evaluate(() => {
      const L = ARA.curriculum.lessons.find(l => (l.extensions || []).some(s => s.gen === 'pickAgree'));
      const ext = L.extensions.find(s => s.gen === 'pickAgree');
      ARA.ui.startLesson(L.id, { single: ext.id, from: 'extension' }); const c = ARA.ui.context();
      const s = c.holder.stepState[c.steps[c.idx].id];
      const k = s.rounds.findIndex(r => /^Des /.test(r.text)); if (k < 0) return null;
      s.i = k; ARA.ui.renderLessonBody(); const r = s.rounds[k];
      return { text: r.text, right: r.right, n: r.pic.n, ans: r.ans };
    });
    if (agree) {
      const groups = await q.evaluate(() => document.querySelectorAll('.agree-pic svg g[transform], .agree-pic svg > svg').length);
      await q.tap(`.pick .opt[data-i="${agree.ans}"]`); await q.waitForTimeout(150);
      ok(agree.n >= 2 && await q.$('.pick .opt.right') && await noScroll(), sz.name + ': plural agreement « ' + agree.text.replace('___', agree.right) + ' » with ' + agree.n + ' in the picture, answered');
    } else ok(true, sz.name + ': (no plural round drawn this time)');
    // tutor drill
    await q.evaluate(() => { ARA.store.db().tutor.showWorkshop = true; ARA.store.save(); ARA.ui.go('atelierTopic', { id: 'pc_etre' }); }); await q.waitForTimeout(150);
    const m = await q.$('#a-mode'); if (m && !(await q.$('.drill .opt'))) { await m.tap(); await q.waitForTimeout(80); }
    await q.tap('.drill .opt'); await q.waitForTimeout(100);
    ok(await q.$('.drill .rv-body') && await noScroll(), sz.name + ': tutor drill completed');
    // resume the saved profile after a reload
    const before = await q.evaluate(() => { const s = ARA.store.active(); return JSON.stringify({ id: s.id, coins: s.coins, xp: s.xp, stars: s.stars, items: Object.keys(s.items).length, set: s.settings }); });
    await q.evaluate(() => ARA.ui.go('home'));
    await q.reload(); await q.waitForTimeout(300);
    const after = await q.evaluate(() => { const s = ARA.store.active(); return JSON.stringify({ id: s.id, coins: s.coins, xp: s.xp, stars: s.stars, items: Object.keys(s.items).length, set: s.settings }); });
    ok(before === after && await q.$('#h-continue'), sz.name + ': reload → the same student resumes with progress, rewards and settings intact');
    ok(e2.length === 0, sz.name + ': no page errors ' + e2.join(' | '));
    await ctx.close();
  }

  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails} passed, ${fails} failed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
