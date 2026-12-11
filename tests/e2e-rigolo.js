// « Mon histoire rigolote » in a real browser (content/rigolo.js + js/activities/rigolo.js):
//  · in every mission, before the story recall; the story belongs to the mission's place
//  · K: one blank, picture cards; Grade 2–3: nouns, colour adjectives that agree, verbs that agree with their subject
//  · the child picks every missing word, can change any of them, sees a picture of the story, saves it to the carnet
//  · « D’autres mots », « Une autre histoire », a reload keeps the story; the child's screen is French only
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-rigolo.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓ ' + m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); }); await p.reload();
  const start = (g, les) => p.evaluate(([g, les]) => {
    const ST = ARA.store; const s = ST.add({ name: 'R' + g, grade: g, form: 'f' });
    ST.setActive(s.id); s.placement.done = true; ST.applySettings(s, ST.presets[g], 'profile'); ST.save();
    ARA.ui.startLesson(les, { fresh: true, noReview: true });
    const i = ARA.ui.context().steps.findIndex(x => x.type === 'rigolo'); ARA.ui.jump(i); return i;
  }, [g, les]);
  const scr = () => p.evaluate(() => { const e = document.querySelector('.rigolo'); return e ? { story: e.dataset.story, g: +e.dataset.g, done: e.dataset.done === '1', text: e.querySelector('.rg-text').innerText.replace(/\s+/g, ' ').trim(), all: e.innerText,
    blanks: e.querySelectorAll('.rg-blank').length, tiles: [...e.querySelectorAll('.rg-tile')].map(t => t.innerText.trim()), pics: e.querySelectorAll('.rg-tile .rg-pic svg').length, scene: !!e.querySelector('.rg-scene .scene') } : null; });
  const tap = async (n) => { await p.locator('.rg-tile').nth(n || 0).click(); await p.waitForTimeout(150); };

  // ---- placement in the missions ----
  const plan = await p.evaluate(() => ARA.curriculum.lessons.map(l => ({ id: l.id, i: l.steps.findIndex(x => x.type === 'rigolo'), h: l.steps.findIndex(x => x.id === 'histoire'), loc: l.loc, min: ARA.curriculum.minutes(l) })));
  ok(plan.every(l => l.i > 0 && (l.h < 0 || l.i === l.h - 1) && l.min >= 45 && l.min <= 75), 'every mission: one « Mon histoire rigolote » before the story recall, 45–75 minutes');

  // ---- K: one blank, pictures ----
  await start('K', 'u1l1'); await p.waitForTimeout(250);
  let s = await scr();
  ok(s && /^boutique-/.test(s.story) && s.g === 0 && s.blanks === 1, 'K, a boutique mission: a boutique story with one blank (' + (s && s.story) + ')');
  ok(s.tiles.length === 6 && s.pics === 6 && /une chose/.test(s.text), 'K: six word cards with pictures; the blank says « une chose »');
  const k0 = s.tiles[1];
  await tap(1); s = await scr();
  ok(s.done && s.text.indexOf(k0) >= 0 && s.scene, 'K: the chosen word is in the story (« ' + k0 + ' ») and the picture appears');
  ok((await p.$eval('#btn-next', e => e.disabled)) === false, 'Continue is open (a bonus step; never a gate)');
  ok(!/\b(the|and|you|choose|word)\b/i.test(s.all), 'the child\'s screen is French only');

  // ---- Grade 2: noun → colour (agrees) → verb (agrees) ----
  await start('G2', 'u2l1'); await p.waitForTimeout(250);
  s = await scr();
  ok(s.g === 2 && /un nom/.test(s.text) && /un adjectif/.test(s.text) && /un verbe/.test(s.text), 'Grade 2: the blanks are named by word class (nom, adjectif, verbe)');
  const story2 = await p.evaluate(() => document.querySelector('.rigolo').dataset.story);
  // pick a feminine noun if one is offered, to see the agreement
  const fem = await p.evaluate(() => { const L = ARA.lex.nouns; return [...document.querySelectorAll('.rg-tile .rg-lab')].findIndex(e => /^une /.test(e.innerText.trim())); });
  await tap(fem >= 0 ? fem : 0); s = await scr();
  const col = s.tiles;
  ok(col.length === 8 && await p.locator('.rg-tiles.k-c').count() === 1, 'then the colour: eight colour cards (' + col.join(', ') + ')');
  const want = await p.evaluate(() => { const RG = ARA.rigolo, st = ARA.ui.context().holder.stepState.rigolo, lv = RG.level(RG.storyFor(ARA.ui.context().lesson, st), st.g);
    const b = RG.blanks(lv).find(x => x[1] === 'c' && !st.picks[x]), sl = lv.s[+b[0] - 1], t = sl.fix || st.picks[b[0] + 'n'];
    return [...document.querySelectorAll('.rg-tile')].map(e => ARA.fr.color(e.dataset.x, ARA.lex.nouns[t].g, RG.plural(sl, t))); });
  ok(want.length === 8 && want.every((w, k) => col[k] === w), 'the colour cards agree with their noun (' + col.slice(0, 3).join(', ') + ')');
  await tap(0);
  for (let i = 0; i < 4 && !(await p.locator('.rg-tiles.k-v').count()); i++) await tap(0);   // any other blanks before the verb
  s = await scr();
  ok(s.tiles.length === 6 && await p.locator('.rg-tiles.k-v .rg-pic svg').count() === 6, 'then the verb: six action cards with pictograms');
  const verbs = await p.evaluate(() => { const st = ARA.ui.context().holder.stepState.rigolo, t = ARA.rigolo.storyFor(ARA.ui.context().lesson, st), lv = ARA.rigolo.level(t, st.g); const b = ARA.rigolo.blanks(lv).find(x => x[1] === 'v'); return lv.s[+b[0] - 1].p; });
  ok(s.tiles.every(t => verbs === 'ils' ? /ent\b/.test(t) : !/ent\b/.test(t)), 'the verbs agree with their subject (' + verbs + ': ' + s.tiles.slice(0, 3).join(', ') + ')');
  const v0 = s.tiles[2];
  await tap(2); s = await scr();
  ok(s.done && s.text.indexOf(v0) >= 0 && s.scene && await p.locator('.rg-act svg').count() === 1, 'complete: the verb is in the story, the picture shows the action');
  ok(/^[A-ZÀ-Ý]/.test(s.text) && !/[.!?]\s+[a-zà-ÿ]/.test(s.text) && !/undefined|___/.test(s.text), 'capitals and no gaps: « ' + s.text.slice(0, 70) + '… »');
  // change a word: tap the chosen colour
  const before = s.text;
  await p.locator('.rg-pick.w-c').first().click(); await p.waitForTimeout(150);
  ok(await p.locator('.rg-tiles.k-c').count() === 1, 'tapping a chosen word lets the child change it');
  await tap(5); s = await scr();
  ok(s.done && s.text !== before, 'the story is rewritten with the new word');
  // more words
  await p.locator('.rg-pick.w-n').first().click(); await p.waitForTimeout(150);
  const t1 = (await scr()).tiles.join('|');
  await p.click('#rg-more'); await p.waitForTimeout(150);
  ok((await scr()).tiles.join('|') !== t1, '« D’autres mots » shows other cards');
  await tap(0);
  s = await scr();
  ok(s.done, 'a new noun keeps the colour and verb: the story stays complete');
  // the carnet
  await p.click('#rg-save'); await p.waitForTimeout(200);
  const page = await p.evaluate(() => { const bk = (ARA.store.active().books || []).find(x => x.carnet); return bk && bk.pages.slice(-1)[0]; });
  ok(page && page.kind === 'rigolo' && page.text === s.text.replace(/\s+/g, ' ') && page.scene && page.scene.items.length >= 1, 'saved in « Mon carnet de reporter » with its picture');
  // reload keeps the story
  await p.reload(); await p.waitForTimeout(400);
  const s2 = await scr();
  ok(s2 && s2.done && s2.text === s.text, 'reload: the same story, the same words');
  // the drawer explains each choice
  await p.click('#btn-tutor'); await p.waitForTimeout(150);
  const dr = await p.textContent('#drawer');
  ok(/colour adjective/.test(dr) && /verb « /.test(dr) && /noun, (feminine|masculine)/.test(dr) && /read it aloud/.test(dr), 'drawer: noun gender, colour agreement, verb form, « read it aloud »');
  await p.evaluate(() => ARA.ui.closeDrawer()); await p.waitForTimeout(100);
  // another story
  await p.click('#rg-other'); await p.waitForTimeout(200);
  s = await scr();
  ok(s.story !== story2 && !s.done && s.blanks >= 3, '« Une autre histoire »: the other story of this place, blanks empty (' + s.story + ')');

  // ---- Grade 3: trois… + plural verb ----
  await start('G3', 'u5l1'); await p.waitForTimeout(250);
  for (let i = 0; i < 8 && await p.locator('.rg-tile').count(); i++) await tap(i % 4);
  s = await scr();
  ok(s.done && /trois /i.test(s.text) && /\b\w+(ent)\b/.test(s.text), 'Grade 3: « trois… » and a plural verb (« ' + s.text.slice(0, 80) + '… »)');

  // ---- phone: no sideways scroll ----
  await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(200);
  await p.click('#rg-other'); await p.waitForTimeout(200);
  const wide = await p.evaluate(() => [...document.querySelectorAll('.rigolo, .rigolo *')].filter(e => e.getBoundingClientRect().right > window.innerWidth + 1).map(e => e.className).slice(0, 4));
  ok(!wide.length, 'phone width: the story fits the screen ' + wide.join(' / '));

  ok(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${checks} checks, ${fails} failures`);
  process.exit(fails ? 1 : 0);
})();
