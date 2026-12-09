// « La lune en papier » + reading colours, in a real browser:
// a whole chapter from first read to partner replay, the evidence and quiz steps, sound colours on every reading
// screen, the three colour modes, the focus reader's sound key and word workshop, and silence unless the tutor
// turns read-aloud on. Run: python3 tests/serve.py 8765 &  then  node tests/e2e-lune.js
const { chromium } = require('playwright');
const { solveReading } = require('./lib-reading.js');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  await p.evaluate(() => {
    const s = ARA.store.add({ name: 'Test', grade: 'G2', form: 'f', avatar: { skin: '#8d5a3b', hair: 'puffs', hairColor: '#1b1b1b', outfit: ['robe:violet'] } });
    ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save();
    ARA.ui.startLesson('u8l1', { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.type === 'lirechap'); ARA.ui.jump(i);
  });
  await p.waitForTimeout(300);
  ok(await p.$('.chapitre .ch-para .readtext.rt-off.story-plain') && (await p.$$('.ch-para .tw')).length > 20, 'chapter opens on the whole paragraph in plain text');
  ok(await p.evaluate(() => { const r = document.querySelector('.ch-para .readtext'); const ink = getComputedStyle(r).color; return [...r.querySelectorAll('*')].filter(e => !e.closest('.sent-zoom, .ev-go')).every(e => getComputedStyle(e).color === ink && !getComputedStyle(e).textDecorationLine.includes('line-through')); }), 'no colours and no crossed-out letters in the paragraph');
  ok(await p.$('.ch-scene svg'), 'the stage scene is drawn');
  ok(!(await p.$('#ch-say, [data-say-fr]')), 'no 🔊 on the kids’ side unless the tutor turns read-aloud on');

  // tap a sentence → focused sentence view (plain), the tutor turns on colours / silent letters, taps a word, closes
  await p.evaluate(() => window.scrollTo(0, 120));
  const y0 = await p.evaluate(() => window.scrollY);
  await p.click('.ch-para .sent[data-i="2"] .sent-zoom'); await p.waitForTimeout(150);
  ok(!(await p.$('#focus.hidden')) && await p.$('#focus .focus-line.rt-off'), 'the magnifier beside a sentence opens its focused view, in plain text');
  await p.click('#t-mute'); await p.waitForTimeout(80);
  ok(await p.$('#focus .focus-line.rt-muettes .ph-mute') || await p.$('#focus .focus-line.rt-muettes'), '❌ Lettres muettes: silent letters crossed out in red');
  await p.click('#t-col'); await p.waitForTimeout(80);
  ok(await p.$('#focus .focus-line.rt-sons .ph-c'), '🎨 Couleurs des sons turns the colours on');
  await p.click('#focus .fw'); await p.waitForTimeout(80);
  ok(await p.$('#focus .wk .wk-word'), 'tapping a word gives help (word workshop)');
  await p.click('#t-close'); await p.waitForTimeout(100);
  ok(await p.$('#focus.hidden') && await p.$('.ch-para .sent[data-i="2"].was') && await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id].at; }) === 2, 'back on the paragraph: the sentence just read is marked (place kept)');
  ok(Math.abs((await p.evaluate(() => window.scrollY)) - y0) < 2 && await p.$('.ch-para .readtext.rt-off'), '… same scroll position, paragraph still plain');
  await p.evaluate(() => ARA.ui.renderLessonBody && ARA.ui.renderLessonBody()); await p.waitForTimeout(80);
  ok(await p.$('.ch-para .sent[data-i="2"].was'), 'the mark survives a redraw');

  // play the whole chapter
  ok(!(await p.$('#ch-read')) && await p.$('.lirechap #rd-box .rq') && !(await p.$('.task-card')), 'the reading step is its own step: the paragraph with its first question (no « J’ai lu ! »)');
  await solveReading(p);
  ok(await p.evaluate(() => { const c = ARA.ui.context(); return c.holder.stepState[c.steps[c.cur.idx].id]._done; }), 'answering the question finishes the reading step');
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'chapitre')); }); await p.waitForTimeout(150);
  ok(await p.$('.chapitre .ch-line') && await p.$('.task-card'), 'the activity step starts on sentence 1 with its task');
  const nSent = await p.$$eval('.ch-dots i', x => x.length);
  for (let k = 0; k < nSent; k++) {
    const did = await p.$('#ch-did');
    if (did) await did.click();
    else {
      // a wrong answer first, then the right one (option 0 is always the right one)
      const wrong = await p.$('.ch-opt:not([data-opt="0"])'); if (wrong) { await wrong.click(); await p.waitForTimeout(500); }   // a wrong answer holds the choices for 0.45 s
      await p.click('[data-opt="0"]');
    }
    await p.waitForTimeout(150);
    ok(await p.$('#ch-next'), 'sentence ' + (k + 1) + ': solved, next button shown');
    await p.click('#ch-next', { force: true }); await p.waitForTimeout(150);
  }
  ok(await p.$('#ch-done'), 'partner replay after the last sentence');
  await p.click('#ch-done', { force: true }); await p.waitForTimeout(200);
  ok(await p.evaluate(() => { const b = document.querySelector('#btn-next, .next-btn, [data-act="next"]'); return !b || !b.disabled; }), 'chapter complete: Suivant is open');

  // focus reader: sound key + word workshop
  await p.evaluate(() => ARA.ui.openFocus('Sur la scène, un petit bateau en papier attend.'));
  await p.waitForTimeout(200);
  ok(await p.$('.focus-line .ph-c'), 'focus reader colours the sentence');
  const keys = await p.$$('.key-chip'); ok(keys.length >= 3, 'sound key lists the sounds in the sentence (' + keys.length + ')');
  if (keys.length) { await keys[0].click(); await p.waitForTimeout(100); ok(await p.$('.focus-line .ph-c.chosen'), 'tapping a sound picks out its letters'); }
  const w = await p.$('.focus-line [data-w]') || await p.$('.focus-line .fw');
  if (w) { await w.click(); await p.waitForTimeout(150); ok(await p.$('.focus-support .wk .wk-word .ph-c'), 'tapping a word opens the word workshop'); }
  ok(!(await p.$('#t-say, #t-sayw')), 'focus reader silent without read-aloud');
  await p.click('#t-close');

  // the story paragraph stays plain whatever « Lecture en couleurs » says (other lessons follow the setting)
  for (const mode of ['muettes', 'off', 'sons']) {
    await p.evaluate((m) => { ARA.store.applySettings(ARA.store.active(), { sounds: m }, 'profile'); ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'lirechap')); }, mode);
    await p.waitForTimeout(150);
    ok(await p.$('.chapitre .ch-para .readtext.rt-off'), 'story paragraph plain with « ' + mode + ' »');
    ok(await p.evaluate((m) => { ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); const i = c.steps.findIndex(x => x.type === 'pick' || x.type === 'story'); ARA.ui.jump(i); const z = document.querySelector('#stage .sent-zoom'); if (!z) return !document.querySelector('#stage .readtext'); const plain = !document.querySelector('#stage .readtext.rt-sons, #stage .readtext.rt-muettes'); z.click(); const f = !!document.querySelector('#focus:not(.hidden) .focus-line.rt-' + m); document.querySelector('#t-close').click(); return plain && f; }, mode), 'other lessons: the text is plain, its sentence view opens with « ' + mode + ' »');
  }
  await p.evaluate(() => ARA.store.applySettings(ARA.store.active(), { sounds: 'sons' }, 'profile'));

  // the La lune question steps follow « Sound colours in quizzes » (off by default)
  ok(await p.evaluate(() => { ARA.ui.startLesson('u8l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => /^quiz/.test(x.id))); return !!document.querySelector('.passage .readtext.rt-off'); }), 'story quiz: plain text by default (quiz colour setting)');
  ok(await p.evaluate(() => { ARA.store.applySettings(ARA.store.active(), { quizSounds: true }, 'profile'); ARA.ui.startLesson('u8l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => /^quiz/.test(x.id))); const on = !!document.querySelector('.passage .readtext.rt-sons'); ARA.store.applySettings(ARA.store.active(), { quizSounds: false }, 'profile'); return on; }), 'story quiz: colours when the quiz setting is on');

  // read-aloud on → 🔊 with word tracking (one highlighted word, no colours); 🐢 slowly in the sentence view
  await p.evaluate(() => { window.__spoken = []; if (window.speechSynthesis) { window.speechSynthesis.speak = (u) => window.__spoken.push([u.text, u.rate]); window.speechSynthesis.cancel = () => {}; } ARA.store.applySettings(ARA.store.active(), { voice: true }, 'profile'); ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'lirechap')); });
  await p.waitForTimeout(150);
  const audioOn = await p.evaluate(() => ARA.audio && ARA.audio.available());
  if (audioOn) {
    ok(await p.$('#ch-say'), 'read-aloud on: 🔊 Écouter le paragraphe offered');
    await p.click('#ch-say'); await p.waitForTimeout(150);
    const w1 = await p.evaluate(() => [...document.querySelectorAll('.ch-para .tw-on')].map(e => e.textContent));
    await p.waitForTimeout(900);
    const w2 = await p.evaluate(() => [...document.querySelectorAll('.ch-para .tw-on')].map(e => e.textContent + '@' + e.dataset.c));
    ok(w1.length === 1 && w2.length === 1 && w1[0] !== w2[0].split('@')[0], 'tracking: exactly one word highlighted, moving along (' + w1 + ' → ' + w2 + ')');
    ok(await p.evaluate(() => window.__spoken.length === 1 && window.__spoken[0][1] > 0.8), 'paragraph read at normal speed');
    ok(!(await p.$('.ch-para .ph-c')), 'tracking does not add sound colours');
    await p.click('.ch-para .sent[data-i="0"] .sent-zoom'); await p.waitForTimeout(120);
    ok(await p.$('#t-slow'), '🐢 Lentement offered in the sentence view');
    await p.click('#t-slow'); await p.waitForTimeout(400);
    ok(await p.evaluate(() => window.__spoken.slice(-1)[0][1] < 0.7) && await p.$('#focus .fw.tw-on'), 'slow playback (rate < 0.7) with the word highlighted');
    await p.click('#t-close');
    await p.evaluate(() => ARA.store.applySettings(ARA.store.active(), { voice: false }, 'profile'));
  }

  // voice off: the whole chapter still works (read, tasks, replay) without any sound button
  await p.evaluate(() => { ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'lirechap')); });
  await p.waitForTimeout(120);
  ok(!(await p.$('#ch-say, [data-say-fr]')), 'voice off: no sound buttons');
  await p.click('.ch-para .sent[data-i="0"] .sent-zoom'); await p.waitForTimeout(100);
  ok(!(await p.$('#focus #t-say, #focus #t-slow')) && await p.$('#focus #t-col'), 'voice off: the sentence view still has colours, silent letters and word help');
  await p.click('#t-close');
  await p.evaluate(() => { const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'chapitre')); }); await p.waitForTimeout(100);
  for (let k = 0; k < 4; k++) { const did = await p.$('#ch-did'); if (did) await did.click(); else await p.click('[data-opt="0"]'); await p.waitForTimeout(100); await p.click('#ch-next', { force: true }); await p.waitForTimeout(100); }
  ok(await p.$('#ch-done'), 'voice off: every sentence task can be done');

  // reading levels: the same chapter at K, Gr 1, Gr 2, Gr 3 (Tutor settings › Levels › Reading)
  const atBand = (band, id) => p.evaluate(([band, id]) => {
    ARA.store.applySettings(ARA.store.active(), { read: band }, 'profile');
    ARA.ui.startLesson('u8l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.id === id));
    const step = ARA.ui.context().steps.find(x => x.id === id);
    return { shown: [...document.querySelectorAll('.ch-para .sent, .ch-line .sent')].map(s => s.textContent.replace(/\s+/g, ' ').trim()), lines: step.chapter ? step.chapter[['k', 'g1', 'g2', 'g3'][band]].lines : null };
  }, [band, id]);
  const words = (a) => a.join(' ').split(/\s+/).length;
  const seen = [];
  for (let band = 0; band < 4; band++) {
    const r = await atBand(band, 'lire3'); seen.push(r);
    ok(r.shown.length === r.lines.length && r.shown.every((s, i) => s.replace(/[  ]/g, ' ') === r.lines[i].replace(/[  ]/g, ' ')), 'level ' + band + ': the reading step shows that level’s text (' + r.shown.length + ' sentences)');
  }
  ok(seen[0].lines.length === 3 && seen.slice(1).every(r => r.lines.length === 4), 'K reads three short sentences, Gr 1–3 read four');
  ok(words(seen[0].lines) < words(seen[1].lines) && words(seen[1].lines) < words(seen[2].lines) && words(seen[2].lines) <= words(seen[3].lines), 'the text gets longer level by level (' + seen.map(r => words(r.lines)).join(' < ') + ' words)');
  ok(/porte/.test(seen[1].lines.join(' ')) && /transporte/.test(seen[3].lines.join(' ')) && !/transporte/.test(seen[1].lines.join(' ')), 'simpler verbs at lower levels (porte → transporte)');
  ok(seen[3].lines[0] === 'Dans les coulisses, un garçon transporte un grand panier.', 'Gr 3 keeps the original text');
  // K: picture answers in the activity step and in the quiz
  await atBand(0, 'ch1');
  await p.evaluate(() => { const c = ARA.ui.context(); c.holder.stepState.ch1.s = 1; ARA.ui.renderLessonBody(); }); await p.waitForTimeout(100);
  ok((await p.$$('.ch-opt.pic-opt .ch-pic svg')).length === 3, 'K: the answers are pictures with their word');
  await p.click('.ch-opt[data-opt="0"]'); await p.waitForTimeout(120);
  ok(await p.$('#ch-next'), 'K: the picture answer is accepted');
  await atBand(0, 'quiz1'); await p.waitForTimeout(100);
  ok((await p.$$('.qbox .opt .ch-pic svg')).length === 3 && await p.evaluate(() => [...document.querySelectorAll('.qbox .opt .who')].every(w => w.textContent.split(' ').length <= 3)), 'K quiz: picture answers, each with a short label');
  // Gr 1–3: every answer on screen is short
  for (const band of [1, 2, 3]) {
    await atBand(band, 'quiz1'); await p.waitForTimeout(60);
    ok(await p.evaluate(() => [...document.querySelectorAll('.qbox .opt')].every(o => o.textContent.trim().split(/\s+/).length <= 7)), 'level ' + band + ' quiz: short answers');
  }
  // the tutor lowers the level for today in the middle of a reading step → the text changes at once; a finished step keeps its text
  await atBand(3, 'lire1');
  const before = await p.$$eval('.ch-para .sent', x => x.length);
  await p.evaluate(() => { ARA.store.applySettings(ARA.store.active(), { read: 0 }, 'today'); ARA.ui.renderLessonBody(); }); await p.waitForTimeout(100);
  const after = await p.$$eval('.ch-para .sent', x => x.length);
  ok(before === 4 && after === 3, 'level changed for today: the unfinished reading step switches to the K text (' + before + ' → ' + after + ')');
  await solveReading(p);
  await p.evaluate(() => { ARA.store.applySettings(ARA.store.active(), { read: 3 }, 'today'); ARA.ui.renderLessonBody(); }); await p.waitForTimeout(100);
  ok((await p.$$eval('.ch-para .sent', x => x.length)) === 3 && await p.$('.rd-bravo'), 'a finished reading step keeps the text it was read with');
  // saved by 1.8.0 (the old « read first » phase, no level) → an unfinished chapter starts at sentence 1 at the child's level
  await p.evaluate(() => { ARA.store.applySettings(ARA.store.active(), { read: 1 }, 'profile'); ARA.ui.startLesson('u8l1', { fresh: true, noReview: true }); const c = ARA.ui.context();
    ARA.ui.jump(c.steps.findIndex(x => x.id === 'ch2'));
    const sig = c.holder.stepState.ch2._sig;   // same settings as when it was saved: only the 1.9.0 upgrade can reset it
    c.holder.stepState.ch2 = { phase: 'read', s: 0, solved: {}, tries: {}, order: [[0, 1, 2], [0, 1, 2], [0, 1, 2], []], _sig: sig, _done: false, _tries: 0 };
    ARA.ui.renderLessonBody(); });
  await p.waitForTimeout(120);
  ok(await p.$('.task-card') && await p.evaluate(() => ARA.ui.context().holder.stepState.ch2.lv === 'g1' && ARA.ui.context().holder.stepState.ch2.phase === 'sent'), 'a chapter saved by 1.8.0 reopens on sentence 1 at the child’s level');
  await p.evaluate(() => { const c = ARA.ui.context(); const sig = c.holder.stepState.ch2._sig; c.holder.stepState.ch2 = { phase: 'replay', s: 3, solved: { 0: true, 1: true, 2: true, 3: true }, tries: {}, order: [], _sig: sig, _done: true }; ARA.ui.renderLessonBody(); });
  await p.waitForTimeout(100);
  ok(await p.$('.saved-badge') && await p.evaluate(() => ARA.ui.context().holder.stepState.ch2.lv === 'g3'), 'a chapter finished in 1.8.0 stays finished, with the original text');
  await p.evaluate(() => ARA.store.applySettings(ARA.store.active(), { read: 2 }, 'profile'));

  // every step of both missions renders, the quiz and evidence steps included
  for (const id of ['u8l1', 'u8l2']) {
    await p.evaluate((id) => ARA.ui.startLesson(id, { fresh: true, noReview: true }), id);
    const n = await p.evaluate(() => ARA.ui.context().steps.length);
    for (let i = 0; i < n; i++) {
      await p.evaluate((i) => ARA.ui.jump(i), i); await p.waitForTimeout(60);
      const empty = await p.evaluate(() => { const m = document.querySelector('#stage, .stage, main'); return !m || m.textContent.trim().length < 10; });
      ok(!empty, id + ' step ' + i + ' renders');
    }
  }
  // phone: no sideways scroll on a chapter
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate(() => { ARA.ui.startLesson('u8l2', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'lirechap')); });
  await p.waitForTimeout(200);
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), 'phone: no sideways scroll');

  ok(errs.length === 0, 'no page errors: ' + errs.join(' | '));
  console.log(`${checks} checks, ${fails} failures`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
