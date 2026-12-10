// End-to-end: the tutor's own game "Mon parcours" (A1 → C2).
// Plays a whole mission by tapping, checks tap-for-English, 🔊 (tutor side only), flashcards, shops,
// level opening, progress report, and renders every step of every mission without errors.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-parcours.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const OUT = process.env.SHOTS || '/tmp/claude-0';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const MONITOR = () => {
  window.__media = [];
  const log = (n) => function () { window.__media.push(n); };
  try { if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = log('getUserMedia'); } catch (e) {}
  try { if (window.speechSynthesis) { window.speechSynthesis.speak = log('speechSynthesis.speak'); window.speechSynthesis.cancel = function () {}; } } catch (e) {}
  try { HTMLMediaElement.prototype.play = log('media.play'); } catch (e) {}
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, hasTouch: true });
  await ctx.addInitScript(MONITOR);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const media = () => p.evaluate(() => window.__media.length);
  const lesson = () => p.evaluate(() => { const s = ARA.adult.learner(); return s.adult.current; });
  // level-up / validation pop-ups are expected along the way: close them
  const dismiss = async () => { await p.waitForTimeout(700); if (await p.locator('#modal:not(.hidden) #lv-ok').count()) await p.click('#lv-ok'); };
  const nextStep = async () => { await dismiss(); await p.click('#pn-next', { force: true }); await p.waitForTimeout(120); };
  const stepTitle = async () => (await p.locator('.topbar .loc').innerText());

  console.log('1. Entry: Tutor settings → 🎓 Mon parcours (works even before any child profile exists)');
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  await p.evaluate(() => ARA.ui.go('tutor'));
  ok(await p.locator('#t-parcours').count() === 1, 'the tutor screen shows the Mon parcours button');
  await p.click('#t-parcours');
  ok(await p.locator('.cefr-card').count() === 6, 'six CEFR levels A1–C2 are listed');
  ok(await p.locator('.cefr-card.locked').count() === 5, 'only A1 is open at the start');
  await p.screenshot({ path: OUT + '/pc-home.png' });

  console.log('2. Play mission A1.1 by tapping');
  await p.evaluate(() => ARA.ui.startAdult('a1l1'));
  ok((await stepTitle()).includes('Les briques'), 'step 1: word groups');
  ok(await p.locator('.brick-card').count() === 6, 'six word-group cards');
  ok(await p.locator('.bc-lit .lit').count() > 6, 'word-by-word English line is shown');
  await p.locator('.brick-card .w').first().click();
  ok(await p.locator('#glosspop.show').count() === 1 && /hello/i.test(await p.locator('#glosspop').innerText()), 'tapping a French word shows its English meaning');
  const m0 = await media();
  await p.locator('.brick-card .sayb').first().click();
  ok(await media() === m0 + 1, '🔊 speaks the French (tutor side)');
  await p.click('#ab-ok');
  ok(await p.locator('.a-done').count() === 1, 'step marked done');
  ok(await p.evaluate(() => ARA.adult.deck(ARA.adult.learner()).length) === 6, 'the six word groups joined the flashcard deck');
  await nextStep();

  ok((await stepTitle()).includes('Associe'), 'step 2: matching');
  for (let i = 0; i < 6; i++) { await p.click(`[data-f="${i}"]`); await p.click(`[data-e="${i}"]`); }
  ok(await p.locator('.a-done').count() === 1, 'all pairs matched');
  await nextStep();

  ok((await stepTitle()).includes('empile'), 'step 3: how the blocks stack');
  const before = await p.locator('.sblock').count();
  await p.locator('[data-more]').first().click();
  ok(await p.locator('.sblock').count() === before + 1, '“+ next block” adds a block to the stack');
  await p.click('#ae-ok'); await nextStep();

  console.log('3. Sentence stacking: a wrong order, the hint ladder, then correct');
  ok((await stepTitle()).includes('Empile'), 'step 4: build sentences from English');
  const stacks = await p.evaluate(() => { const L = ARA.adult.byId[ARA.adult.learner().adult.current.lessonId]; return L.stacks.slice(0, -1).map(s => s.tiles.map(t => ARA.fr.typo(t))); });
  const clickTile = async (t) => { await p.evaluate((t) => { const bt = [...document.querySelectorAll('[data-add]')].find(x => x.firstChild.textContent === t); bt.click(); }, t); };
  // first sentence: wrong order once
  await clickTile(stacks[0][1]); await clickTile(stacks[0][0]); await p.click('#sg-check');
  ok(await p.locator('.tile.bad').count() > 0 && await p.locator('.fb').count() === 1, 'a wrong order is flagged from the first wrong block');
  await p.click('#sg-clear'); await p.click('#sg-hint');
  ok(await p.locator('.skeleton .sk').count() === stacks[0].length, 'hint 1 shows the English of each block');
  await p.click('#sg-hint');
  ok(await p.locator('.built .tile').count() === 1, 'hint 2 places the first block');
  for (const t of stacks[0].slice(1)) await clickTile(t);
  await p.click('#sg-check');
  ok(await p.locator('.stk-win').count() === 1, 'the stacked sentence is accepted, with the “why”');
  for (let k = 1; k < stacks.length; k++) { await p.click('#sg-next'); for (const t of stacks[k]) await clickTile(t); await p.click('#sg-check'); }
  ok(await p.locator('.a-done').count() === 1, 'all sentences stacked');
  await p.screenshot({ path: OUT + '/pc-stack.png' });
  await nextStep();

  console.log('4. Conversation, reading, gaps, speaking, final challenge');
  const L = await p.evaluate(() => { const L = ARA.adult.byId[ARA.adult.learner().adult.current.lessonId]; const T = ARA.fr.typo; return { lines: L.dialogue.lines.map(l => ({ right: T(l.r.find(r => r[1])[0]), wrong: T(l.r.find(r => !r[1])[0]) })), qs: L.read.qs.map(q => q.a), cloze: L.cloze.map(c => c.a), speak: L.speak.length, last: L.stacks[L.stacks.length - 1].tiles.map(T) }; });
  const pickReply = (txt) => p.evaluate((txt) => { const r = [...document.querySelectorAll('.reply')].find(x => x.querySelector('.fr').textContent.trim() === txt); r.querySelector('[data-r]').click(); }, txt);
  await pickReply(L.lines[0].wrong);
  ok(await p.locator('.reply.bad .why').count() === 1, 'a wrong reply explains why in English');
  for (const ln of L.lines) { await pickReply(ln.right); await p.waitForTimeout(500); }   // a person, not a double tap
  ok(await p.locator('.a-done').count() === 1, 'conversation finished');
  await nextStep();
  for (let k = 0; k < L.qs.length; k++) await p.click(`[data-q="${k}"][data-o="${L.qs[k]}"]`);
  ok(await p.locator('.a-done').count() === 1, 'reading questions answered');
  await nextStep();
  for (let k = 0; k < L.cloze.length - 1; k++) { await p.click('#cz-en').catch(() => {}); await p.click(`#cz [data-o="${L.cloze[k]}"]`); if (k < L.cloze.length - 2) await p.click('#cz-next'); }
  ok(await p.locator('.a-done').count() === 1, 'gaps filled');
  await nextStep();
  for (let k = 0; k < L.speak; k++) { await p.click('#sp-rev'); await p.click('[data-g="2"]'); if (k < L.speak - 1) await p.click('#sp-next'); }
  ok(await p.locator('.a-done').count() === 1, 'speaking prompts self-rated');
  await nextStep();
  for (const t of L.last) await clickTile(t);
  await p.click('#df-a #sg-check');
  await p.click(`#df-b [data-o="${L.cloze[L.cloze.length - 1]}"]`);
  await dismiss(); await dismiss();
  ok(await p.locator('.finish-box').count() === 1, 'Mission accomplie !');
  const s1 = await p.evaluate(() => { const s = ARA.adult.learner(); return { done: !!s.adult.done.a1l1, coins: s.coins, xp: s.xp, level: s.level, pat: s.items['pat:a1l1'], kids: ARA.store.list().length }; });
  ok(s1.done, 'mission recorded as done');
  ok(s1.coins > 50 && (s1.xp > 0 || s1.level > 1), 'coins and XP earned (' + s1.coins + ' coins, level ' + s1.level + ')');
  ok(s1.pat && s1.pat.wrong === 1, 'the stacking pattern records the first-try miss');
  ok(s1.kids === 0, 'the tutor-learner never appears in the children’s list');
  await p.screenshot({ path: OUT + '/pc-finish.png' });

  console.log('5. Flashcards (spaced repetition)');
  await p.evaluate(() => ARA.ui.go('p_briques'));
  ok(await p.locator('.fcard-row').count() === 6, 'deck lists the word groups');
  await p.evaluate(() => { const s = ARA.adult.learner(); ARA.adult.deck(s).forEach(k => { s.items[k].due = 0; }); ARA.store.save(); ARA.ui.go('p_briques'); });
  await p.click('#pb-due');
  ok(await p.locator('.fl-front').count() === 1, 'a card shows its front');
  await p.click('#fl-flip');
  ok(await p.locator('.fl-back .w').count() > 0, 'the back shows the tappable French and an example');
  const k0 = await p.evaluate(() => ARA.adult.dueCards(ARA.adult.learner())[0]);
  const box0 = await p.evaluate((k) => ARA.adult.learner().items[k].box, k0);
  await p.click('[data-g="2"]'); await dismiss();
  ok(await p.evaluate((k) => ARA.adult.learner().items[k].box, k0) === box0 + 1, '“I knew it” moves the card up a box');
  await p.click('#fl-flip'); await p.click('[data-g="0"]'); await dismiss();
  ok(await p.evaluate(() => Object.values(ARA.adult.learner().items).some(it => it.box === 1 && it.wrong)), '“I didn’t know” sends a card back to box 1');

  console.log('6. Shops, town, progress, settings');
  await p.evaluate(() => ARA.ui.go('p_lieu', { loc: 'cafe' }));
  const coins = await p.evaluate(() => ARA.adult.learner().coins);
  await p.locator('[data-up]').first().click();
  ok(await p.evaluate(() => ARA.adult.learner().coins) < coins, 'a shop upgrade spends coins');
  ok(await p.evaluate(() => ARA.progress.maxStation(ARA.adult.learner(), 'cafe')) === 5, 'upgrade cap rises with missions done in that place');
  await p.evaluate(() => ARA.ui.go('p_progres'));
  ok((await p.locator('.p-report').innerText()).includes('Needs work'), 'progress report: needs work / solid');
  await p.evaluate(() => ARA.ui.go('p_reglages'));
  await p.click('#ps-start [data-v="B1"]');
  ok(await p.evaluate(() => ['A1', 'A2', 'B1', 'B2'].map(l => ARA.adult.isOpen(ARA.adult.learner(), l)).join()) === 'true,true,true,false', 'choosing a starting level opens it and the levels before it');
  await p.evaluate(() => ARA.ui.go('p_ville'));
  ok(await p.locator('.place-card').count() === 6 && await p.locator('.place-card.locked').count() === 3, 'the town shows six places, three locked');

  console.log('7. Every step of every mission renders, and every French word has an English gloss');
  const sweep = await p.evaluate(() => {
    const out = { screens: 0, words: 0, missing: [] };
    const s = ARA.adult.learner(); s.adult.openAll = true;
    ARA.adult.lessons.forEach(l => {
      s.adult.current = { lessonId: l.id, idx: 0, st: {}, seed: 7 };
      ARA.adult.STEPS.forEach((st, i) => {
        s.adult.current.idx = i; ARA.ui.go('p_lecon'); out.screens++;
        document.querySelectorAll('#app .w').forEach(w => { out.words++; if (!ARA.gloss.lookup(w.dataset.w)) out.missing.push(w.dataset.w); });
      });
    });
    return out;
  });
  ok(sweep.screens === 24 * 9, sweep.screens + ' lesson screens rendered');
  ok(sweep.missing.length === 0, sweep.words + ' tappable words, missing glosses: ' + (sweep.missing.slice(0, 10).join(', ') || 'none'));

  console.log('8. Phone size');
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate(() => { const s = ARA.adult.learner(); s.adult.current = { lessonId: 'b2l1', idx: 3, st: {}, seed: 3 }; ARA.ui.go('p_lecon'); });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'no horizontal overflow on a phone (stacking step)');
  await p.screenshot({ path: OUT + '/pc-phone.png' });
  await p.evaluate(() => { const s = ARA.adult.learner(); s.adult.current.idx = 4; ARA.ui.go('p_lecon'); });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'no horizontal overflow on a phone (conversation)');

  console.log('9. Children’s side stays silent and French-only');
  await p.setViewportSize({ width: 1280, height: 800 });
  await p.evaluate(() => { window.__media = []; ARA.store.add({ name: 'Zoé', grade: 'G1' }); ARA.store.setActive(ARA.store.list()[0].id); ARA.ui.go('home'); });
  await p.click('#h-map'); await p.waitForTimeout(200);
  ok(await p.locator('#app .w, #app .sayb').count() === 0, 'no tap-for-English or 🔊 on the children’s screens');
  ok(await media() === 0, 'no audio on the children’s screens');

  console.log('10. « Ce qu’on veut dire »: a whole lesson for the tutor, then the children’s mission');
  await p.evaluate(() => ARA.ui.go('p_home'));
  ok(await p.locator('.dire-card').count() === 6, 'the home screen leads with the six “what we want to say” lessons');
  await p.click('#ph-go');
  ok(await p.locator('.can-grid').count() === 1 && (await p.locator('#dire-body').innerText()).includes('Help me find it'), 'lesson 1 opens on its plan: what the children and I will be able to say');
  await p.click('#dp-next');
  ok(await p.locator('.focus-card').count() === 2, 'the French behind it: porter / mettre and son / sa / ses');
  await p.locator('.swaps .w').first().click();
  ok(await p.locator('#glosspop.show').count() === 1, 'every French word in the explanation is tappable for English');
  await p.click('#df-ok'); await dismiss();
  const answer = async (txt) => { await p.fill('#dq-in', txt); await p.click('#dq-check'); await dismiss(); return p.locator('.dfb').innerText(); };
  let fb = await answer('Elle met c’est bottes');
  ok(/met — the action/.test(fb) && /c’est \/ ces \/ ses/.test(fb), 'my real answer gets the right praise (met) and the homophone fix (c’est / ses)');
  ok(await p.locator('.fb-list.ways li').count() >= 4, 'every version that works is listed with what it means');
  fb = await answer('Elle met ses bottes.');
  ok(/natural French/.test(fb), 'a second try is recognised as natural French');
  ok(await p.evaluate(() => { const a = ARA.dire.les(ARA.adult.learner(), 'd1').ans['d1-q1']; return a.firstOk === false && a.tries === 2; }), 'only the first try counts; retries are kept');
  await p.click('#dq-next', { force: true }); await p.waitForTimeout(100);
  fb = await answer('Dans cette photo, sammy porte une écharpe vert et des gants');
  ok(/verte/.test(fb) && /sur la photo/.test(fb), 'agreement fix and the “sur la photo” note');
  await p.click('#dq-next', { force: true }); await p.waitForTimeout(100);
  await p.click('[data-c="0"]'); await dismiss();
  ok(await p.locator('.choice .why').count() === 3, 'a multiple-choice question explains every option');
  await p.click('#dq-next', { force: true }); await p.waitForTimeout(100);
  fb = await answer('Ma voisine porte un chapeau rouge. Le matin, je mets mes bottes.');
  ok(/You used porter/.test(fb) && /You used mettre/.test(fb), 'my own sentences are checked for both patterns');
  await p.click('#dq-next', { force: true }); await p.waitForTimeout(100);
  fb = await answer('Non c’est son manteau');
  ok(/Non/.test(fb) && await p.locator('.fb-list.ways li').count() === 3, 'responding to a child: a note about « Non » and three ways to answer');
  await p.click('#dq-next', { force: true }); await p.waitForTimeout(100);
  fb = await answer('Porter et pour s’habiller et mettre c’est pour des objets');
  ok(/objects/.test(fb) && /GET dressed/.test(fb) && /A model explanation/.test(fb), 'explaining in my own words: the misconception is caught and a model is shown');
  await p.click('#dq-next', { force: true }); await p.waitForTimeout(100); await dismiss();
  ok(await p.locator('.sess-step').count() === 12 && /60/.test(await p.locator('.sess-step .sess-time').last().textContent()), 'finishing the practice opens the 60-minute session plan (7 steps + the two reading moments + the speaking lesson + « Mon histoire rigolote » + the story ending, still 60 minutes)');
  const sess = await p.locator('.session').innerText();
  ok(/Word bank/.test(sess) && /Easier:/.test(sess) && /If a child asks/.test(sess) && await p.locator('.reading-all').count() === 2, 'session: word bank, easier / harder, “why?” answers, reading at every level (the reading text and the story ending)');
  await p.screenshot({ path: OUT + '/pc-dire-session.png' });
  await p.evaluate(() => { window.__media = []; });
  await p.locator('[data-teach]').first().click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => ARA.ui.context() && ARA.ui.context().lesson.id === 'u7l1'), '“Teach it now” opens the children’s mission (unit 7)');
  ok(await p.evaluate(() => [...document.querySelectorAll('#app .w, #app .sayb')].filter(e => !e.closest('.quest')).length) === 0 && await media() === 0, 'the children’s mission stays French-only and silent (apart from the goal bar’s words, which open the usual word cards)');
  await p.evaluate(() => ARA.ui.go('p_dire', { id: 'd2', tab: 'revient' }));
  fb = await answer('Mets ton bonnet et tes gants !');
  ok(/Mets — mettre keeps its s/.test(fb), 'lesson 2 brings porter / mettre back on a new topic');
  await p.evaluate(() => ARA.ui.go('p_motifs'));
  ok((await p.locator('.pat-table').innerText()).includes('It stuck'), 'My patterns: porter / mettre “stuck” after coming back right');
  const sweep2 = await p.evaluate(() => {
    const out = { screens: 0, words: 0, missing: [] };
    const s = ARA.adult.learner();
    ARA.dire.lessons.forEach(l => {
      ['plan', 'francais', 'seance'].forEach(tab => { ARA.ui.go('p_dire', { id: l.id, tab }); out.screens++; document.querySelectorAll('#app .w').forEach(w => { out.words++; if (!ARA.gloss.lookup(w.dataset.w)) out.missing.push(w.dataset.w); }); });
      [['essaie', 'pi', l.practice], ['revient', 'ri', l.recall]].forEach(([tab, k, items]) => items.forEach((it, i) => { ARA.dire.les(s, l.id)[k] = i; ARA.ui.go('p_dire', { id: l.id, tab }); out.screens++; document.querySelectorAll('#app .w').forEach(w => { out.words++; if (!ARA.gloss.lookup(w.dataset.w)) out.missing.push(w.dataset.w); }); }));
    });
    return out;
  });
  ok(sweep2.screens >= 60, sweep2.screens + ' tutor-lesson screens rendered');
  ok(sweep2.missing.length === 0, sweep2.words + ' tappable words on the six lessons, missing glosses: ' + (sweep2.missing.slice(0, 10).join(', ') || 'none'));
  await p.setViewportSize({ width: 390, height: 844 });
  for (const tab of ['plan', 'francais', 'essaie', 'seance']) {
    await p.evaluate((tab) => ARA.ui.go('p_dire', { id: 'd4', tab }), tab);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'no horizontal overflow on a phone: lesson 4 · ' + tab);
  }
  await p.screenshot({ path: OUT + '/pc-dire-phone.png' });
  await p.setViewportSize({ width: 1280, height: 800 });
  ok(await p.evaluate(() => ARA.store.list().length) === 1, 'the tutor-learner is still not in the children’s list');

  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
