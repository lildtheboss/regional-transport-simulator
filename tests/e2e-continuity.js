// Continuity between sessions (content/continuity.js, js/ui/recap.js, js/ui/parent.js, the map), in a real browser:
//  · « Où en étions-nous ? » opens a NEW session (not the same one, once a day): last time's ending, one question about
//    it (two tries, then the answer; first try counts for Reading comprehension), then the cliffhanger of the next mission
//  · a mission in progress: its goal and the pieces already earned, « On continue la mission »
//  · the map lights up the places whose missions are all finished, and shows how many are done
//  · the parent page: the week, French practised, skills in plain words, the notebook, « Try it at home », next time; prints
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-continuity.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.__printed = 0; window.print = () => { window.__printed++; }; });
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();

  // content: a cliffhanger for every mission, « Try it at home » for every unit
  const cont = await p.evaluate(() => ({ tease: ARA.curriculum.lessons.every(l => { const t = ARA.continuity.tease[l.id]; return t && t.length === 2 && t.every(x => x.length > 5); }),
    home: ARA.curriculum.units.every(u => (ARA.continuity.home[u.n] || []).length >= 2) }));
  ok(cont.tease, 'a cliffhanger (K and Grade 1+) for every mission');
  ok(cont.home, '« Try it at home » questions for every unit');

  // a child who finished « Le grand tri » two days ago
  const make = (g, extra) => p.evaluate(([g, extra]) => {
    const ST = ARA.store; const s = ST.add({ name: 'C' + g, grade: g, form: 'f' }); ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile');
    const old = new Date(Date.now() - 2 * 864e5).toISOString();
    s.progress.lessons.u1l1 = { runs: 1, completedAt: old };
    s.progress.current = { lessonId: 'u1l1', finished: true, idx: 9, stepState: {}, ls: {}, rv: 2 };
    s.sessions.push({ id: 'se-old', start: old, lastAt: old, lessons: ['u1l1'] });
    if (extra === 'inprogress') { s.progress.current = { lessonId: 'u1l2', route: 'full', idx: 3, rv: 2, run: 1, stepState: { commandes: { _done: true } }, ls: {} }; }
    ST.save(); return s.id;
  }, [g, extra]);
  ok(await p.evaluate(() => { const s = ARA.store.add({ name: 'Neuf', grade: 'G1' }); return ARA.ui.recapDue(s) === false; }), 'a brand-new child: no « last time », straight to the mission');

  await make('G1'); await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => ARA.ui.recapDue(ARA.store.active())), 'a new session after a finished mission: « Où en étions-nous ? » is due');
  await p.click('#h-continue'); await p.waitForTimeout(300);
  ok(/Où en étions-nous/.test(await p.textContent('.recap .title')), '▶ Jouer opens « Où en étions-nous ? »');
  ok(/La boutique est ouverte/.test(await p.textContent('.rc-last')) && await p.$('.rc-last svg') && await p.$$eval('.rc-pieces .q-pc.on', e => e.length) === 3, 'La dernière fois: the ending picture, « La boutique est ouverte ! » and every piece');
  const q = await p.evaluate(() => ARA.ui.recapShown.q);
  ok(/Tu te souviens/.test(await p.textContent('.rc-q')) && q && (await p.textContent('.rc-q .q')).replace(/\s+/g, ' ').indexOf(q.q.slice(0, 8)) >= 0, 'Tu te souviens ? a question about that story: « ' + (q && q.q) + ' »');
  // two misses: the answer is shown, then the cliffhanger
  const n = await p.$$eval('.rc-q .opt', e => e.length);
  let shown = false, tries = 0;
  for (let i = 0; i < n && !shown; i++) {
    await p.click('.rc-q .opt[data-i="' + i + '"]'); tries++; await p.waitForTimeout(550);   // a wrong answer holds the choices for 0.45 s
    shown = !!(await p.$('.rc-q .opt.shown')) || !!(await p.$('.rc-q .opt.right'));
  }
  ok(tries <= 2, 'no guessing until it works: at most two taps (' + tries + ')');
  const first = await p.evaluate(() => { const r = ARA.skills.report(ARA.store.active(), { since: ARA.util.today() }).find(x => x.id === 'comprehension'); return [r.n, ARA.store.active().recap.ok]; });
  ok(first[0] === 1, 'the first try counts once for Reading comprehension (' + (first[1] ? 'right' : 'missed') + ')');
  await p.waitForTimeout(2300);
  ok(/Et maintenant/.test(await p.textContent('.recap')) && /téléphone/.test(await p.textContent('.rc-tease')), 'Et maintenant… the cliffhanger of the next mission: ' + (await p.textContent('.rc-tease')).trim());
  await p.click('#rc-go'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => ARA.store.active().progress.current.lessonId === 'u1l2' && !!document.querySelector('.lesson, .stage, #btn-next')), '« On y va ! » starts « La commande de Madame Lila »');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !ARA.ui.recapDue(ARA.store.active())), 'once a day: back home, ▶ goes straight to the mission');

  // a mission in progress (K): the goal and the pieces earned
  await make('K', 'inprogress');
  await p.evaluate(() => ARA.ui.go('recap')); await p.waitForTimeout(300);
  const d = await p.evaluate(() => ARA.ui.recapShown);
  ok(d.mode === 'continue' && d.qFrom === 'u1l1' && /boutique est ouverte/.test(await p.textContent('.rc-last')), 'in progress: « La dernière fois » shows the mission the question is about (« La boutique est ouverte ! », u1l1), not the one still going');
  ok(d.q && d.q.pics, 'K: the question about last time is a picture question');
  for (let i = 0; i < 2; i++) { const el = await p.$('.rc-q .opt:not(.wrong):not([disabled])'); if (!el || await p.$('.rc-q .opt.right')) break; await el.click(); await p.waitForTimeout(550); }
  await p.waitForTimeout(2300);
  ok(/On continue la mission/.test(await p.textContent('.rc-tease')) && await p.$$eval('.rc-next .rc-pieces .q-pc.on', e => e.length) === 1, 'then « On continue la mission ! » with the 1 piece already earned');

  // the map lights up finished places
  await p.evaluate(() => { const s = ARA.store.active(); ['u1l1', 'u1l2', 'u1l3', 'u1l4'].forEach(id => { s.progress.lessons[id] = { runs: 1, completedAt: new Date().toISOString() }; }); s.progress.lessons.u2l1 = { runs: 1, completedAt: new Date().toISOString() }; ARA.store.save(); ARA.ui.go('map'); });
  await p.waitForTimeout(300);
  ok(await p.$('.maploc[data-loc="boutique"].lit') && !(await p.$('.maploc[data-loc="refuge"].lit')), 'the map: La boutique is lit (4 / 4), Le refuge is not yet');
  ok(/4\s*\/\s*4/.test(await p.textContent('.map-label[data-loc="boutique"]')) && /1\s*\/\s*4/.test(await p.textContent('.map-label[data-loc="refuge"]')), 'the labels show the missions done (4 / 4 · 1 / 4)');

  // the parent page
  const sid = await p.evaluate(() => { const s = ARA.store.active(); s.sessions.push({ id: 'se-now', start: new Date(Date.now() - 40 * 60000).toISOString(), lastAt: new Date().toISOString(), lessons: ['u1l2', 'u2l1'] });
    s.books.push({ id: 'carnet', title: 'Mon carnet de reporter', carnet: true, pages: [{ text: 'Inès range les pulls.' }] }); ARA.store.save(); return s.id; });
  await p.evaluate((id) => ARA.ui.go('progress', { id }), sid); await p.waitForTimeout(200);
  await p.click('#p-parent'); await p.waitForTimeout(300);
  const page = (await p.textContent('.parent-page')).replace(/\s+/g, ' ');
  ok(/CK’s French this week/.test(page) && /La commande de Madame Lila/.test(page) && /Les nouveaux pensionnaires/.test(page), 'the week: the missions worked on');
  ok(await p.$$eval('.pp-skills tr', e => e.length) === 6 && /Understanding spoken French/.test(page), 'the five skills in plain words');
  ok(/Inès range les pulls/.test(page), 'what the child wrote, from the notebook');
  ok(await p.$$eval('.pp-home li', e => e.length) >= 4 && /Quel est ton animal préféré/.test(page), '« Try it at home »: French questions with English and a possible answer');
  ok(/Next time/.test(page) && /Notes/.test(page), 'next time, and lines for notes');
  await p.click('#pp-print'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => window.__printed) === 1, '🖨 Print opens the print dialog');
  await p.emulateMedia({ media: 'print' });
  ok(await p.evaluate(() => getComputedStyle(document.querySelector('.parentscreen .topbar')).display === 'none'), 'printed: only the page, without the app’s buttons');
  await p.emulateMedia({ media: 'screen' });

  // phone
  await p.setViewportSize({ width: 390, height: 844 });
  for (const scr of ['parent', 'map', 'recap']) {
    await p.evaluate(([scr, id]) => { ARA.store.active().recap = null; ARA.ui.go(scr, { id }); }, [scr, sid]); await p.waitForTimeout(250);
    ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone ' + scr + ': no sideways scroll');
  }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails}/${checks} checks passed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
