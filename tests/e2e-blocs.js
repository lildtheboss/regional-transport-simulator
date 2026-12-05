// Sentence blocks (« Blocs de phrases » principles) in a real browser: coloured slots by job, the first block given at 🌱,
// a wrong extra block bounces back with a French hint and costs a heart, drag a block onto a slot, two misses show the
// sentence (no credit), block size by grade (K one word / one sound, Grade 1 small groups), levels climb after first-try successes, 📖 numbered order with subject and verb split, phone layout.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-blocs.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.log('FAIL', m); } else console.log('  ✓', m); };

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1180, height: 860 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload();
  await p.evaluate(() => { const s = ARA.store.add({ name: 'Test', grade: 'G2', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); });
  const open = (tier, lesson) => p.evaluate(([tier, lesson]) => {
    const s = ARA.store.active(); s.progress.blocs = { tier, run: tier === 3 ? 3 : 0, cool: 0 }; ARA.store.save();
    ARA.ui.startLesson(lesson || 'u1l1', { fresh: true, noReview: true }); const c = ARA.ui.context(); ARA.ui.jump(c.steps.findIndex(x => x.type === 'build'));
  }, [tier, lesson]);
  const state = () => p.evaluate(() => { const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id]; return JSON.parse(JSON.stringify(st)); });
  const tapText = async (t) => { const el = await p.$(`.bl-tile:text-is("${t}")`); if (el) await el.click(); return !!el; };

  // 🌱: first block given, coloured slots, no extra block
  await open(0); await p.waitForTimeout(200);
  let st = await state();
  ok(st.tier === 0 && await p.$('.bl-slot.fixed') && (await p.$$('.bl-slot.col')).length === st.answer.length, '🌱 first block given, one coloured slot per block');
  ok(!st.bank.some(x => x.extra), '🌱 no extra block');
  // tap the blocks in a scrambled order: each one jumps to the slot of its colour
  for (const a of st.answer.slice(1).reverse()) await tapText(a);
  st = await state();
  ok(st.picked.every((id, k) => id < 0 || st.bank.find(x => x.i === id).t === st.answer[k]), 'coloured levels: a block lands in the slot of its job, whatever the tapping order');
  await p.click('.check'); await p.waitForTimeout(250);
  ok(await p.$('.bl-said .ph-c'), 'finished sentence shown in sound colours');
  ok((await p.evaluate(() => ARA.store.active().progress.blocs.tier)) === 1, 'first-try success: next level 🌼');

  // 🌟: the extra block costs a heart and comes back with a French hint
  await open(2); await p.waitForTimeout(200);
  st = await state();
  const extra = st.bank.find(x => x.extra);
  ok(!!extra, '🌟 extra block in the bank');
  if (extra) {
    for (let k = 0; k < st.answer.length; k++) {
      const t = st.roles[k] === extra.role && !st._usedExtra ? extra.t : st.answer[k];
      if (t === extra.t) st._usedExtra = true;
      await tapText(t);
    }
    await p.click('.check'); await p.waitForTimeout(200);
    const s2 = await state();
    ok(s2.missed === 1 && s2.retry >= 0 && (await p.textContent('.bl-hearts')).includes('♡'), 'a wrong block costs one heart and is marked');
    ok(/ne va pas ici|désordre/.test(await p.textContent('#toast, .toast, body')), 'French hint on the wrong block');
    ok(!s2.picked.includes(extra.i), 'the wrong block goes back to the bank');
    // drag the right block onto the empty slot
    const k = s2.retry, right = s2.answer[k];
    const src = await p.$(`.bl-tile:text-is("${right}")`), dst = await p.$(`.bl-slot[data-slot="${k}"]`);
    const sb = await src.boundingBox(), db = await dst.boundingBox();
    await p.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2); await p.mouse.down();
    await p.mouse.move(sb.x + 40, sb.y - 30, { steps: 4 }); await p.mouse.move(db.x + db.width / 2, db.y + db.height / 2, { steps: 6 }); await p.mouse.up();
    await p.waitForTimeout(200);
    const s3 = await state();
    ok(s3.bank.find(x => x.i === s3.picked[k]).t === right, 'drag a block onto a slot');
    await p.click('.check'); await p.waitForTimeout(200);
    ok((await state()).out === 'win' && (await p.evaluate(() => ARA.store.active().progress.blocs.tier)) === 1, 'success after a miss: one level down next time');
  }

  // two misses show the sentence
  await open(2); await p.waitForTimeout(200);
  for (let round = 0; round < 4; round++) {
    const can = await p.evaluate(() => {
      const c = ARA.ui.context(); const st = c.holder.stepState[c.steps[c.cur.idx].id];
      const ex = st.bank.find(x => x.extra); if (!ex || st.out) return false;
      st.picked = st.answer.map((t, k) => { if (st.roles[k] === ex.role && !st.picked.__x) { st.picked.__x = 1; return ex.i; } const y = st.bank.find(x => x.t === t && !x.extra); return y ? y.i : -1 - k; });
      ARA.ui.renderLessonBody(); return true;
    });
    if (!can) break;
    await p.click('.check'); await p.waitForTimeout(150);
  }
  st = await state();
  ok(st.out === 'reveal' && st.missed === 2 && await p.$('.bl-said'), 'two misses: the sentence is shown');
  ok(st.bank.every(x => !st.picked.includes(x.i)) && /Voici la phrase/.test(await p.textContent('body')), 'the shown sentence is the right one, no guessing on');
  ok((await p.evaluate(() => ARA.store.active().progress.blocs.cool)) === 2, 'after a shown sentence, 📖 rests for two sentences');

  // 📖: numbered slots, subject and verb separate, order matters
  await open(3, 'u4l4'); await p.waitForTimeout(200);
  st = await state();
  ok(st.tier === 3 && await p.$('.bl-slot.ord') && !(await p.$('.bl-tile.col')), '📖 numbered slots, plain blocks');
  ok(st.answer.some(t => /^(Je|je|Il|il|Elle|elle|On|on|Tu|tu|Vous|vous)$/.test(t)) || st.answer.length >= 3, '📖 subject and verb as separate blocks');
  const rev = st.answer.slice().reverse();
  for (const a of rev) await tapText(a);
  await p.click('.check'); await p.waitForTimeout(150);
  ok((await state()).missed === 1 && /Commence par|ordre/.test(await p.textContent('body')), '📖 wrong order: « Commence par … » hint');

  // block size by grade, in Node-free form: the same helper the activity uses
  const cuts = await p.evaluate(() => {
    const B = ARA.blocks;
    return {
      k1: B.pieces(['J’aime', 'la robe rose.'], 0), k2: B.pieces(['Trois pommes,', 's’il te plaît !'], 0), k3: B.pieces(['Il y a', 'un chat', 'à côté du banc.'], 0),
      k4: B.pieces(['Madame Lila', 'range', 'le pull.'], 0), k5: B.pieces(['Est-ce que', 'tu viens ?'], 0), k6: B.pieces(['Il fait', 'chaud !'], 0),
      g1: B.pieces(['La robe violette', 'est', 'sur l’étagère.'], 1), g1b: B.pieces(['Le chat', 'a sauté', 'sur la table.'], 1), g1c: B.pieces(['Inès', 'se lève', 'à sept heures.'], 1),
      g2: B.pieces(['Madame Lila', 'range', 'le pull gris', 'sur l’étagère.'], 2),
      r: B.chunk(['Je mange', 'une pomme.'], 0).roles
    };
  });
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  ok(eq(cuts.k1, ['J’aime', 'la', 'robe', 'rose.']), 'K: one word per block, « J’aime » stays one block ' + cuts.k1.join('|'));
  ok(eq(cuts.k2, ['Trois', 'pommes,', 's’il te plaît !']), 'K: « s’il te plaît » is one block ' + cuts.k2.join('|'));
  ok(eq(cuts.k3, ['Il y a', 'un', 'chat', 'à côté du', 'banc.']), 'K: « il y a » and « à côté du » stay together ' + cuts.k3.join('|'));
  ok(eq(cuts.k4, ['Madame Lila', 'range', 'le', 'pull.']), 'K: a name like « Madame Lila » is one block ' + cuts.k4.join('|'));
  ok(eq(cuts.k5, ['Est-ce que', 'tu', 'viens ?']), 'K: « est-ce que » is one block ' + cuts.k5.join('|'));
  ok(eq(cuts.k6, ['Il', 'fait', 'chaud !']), 'K: the « ! » stays with its word ' + cuts.k6.join('|'));
  ok(eq(cuts.g1, ['La robe', 'violette', 'est', 'sur', 'l’étagère.']), 'Grade 1: a little word rides with the next one ' + cuts.g1.join('|'));
  ok(eq(cuts.g1b, ['Le chat', 'a sauté', 'sur', 'la table.']) && eq(cuts.g1c, ['Inès', 'se lève', 'à', 'sept heures.']), 'Grade 1: « a sauté », « se lève », « sept heures » stay together');
  ok(eq(cuts.g2, ['Madame Lila', 'range', 'le pull gris', 'sur l’étagère.']), 'Grades 2–3: the authored phrases');
  ok(eq(cuts.r, ['qui', 'action', 'quoi', 'quoi']), 'K: « Je » gets the Qui ? colour, the pieces of « une pomme » keep Quoi ?');

  // a kindergarten child in the lesson: small blocks, nothing over two words except one-sound chunks
  await p.evaluate(() => { const s = ARA.store.add({ name: 'Petit', grade: 'K', form: 'm' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); });
  await open(1, 'u1l4'); await p.waitForTimeout(200);
  st = await state();
  ok(st.answer[0] === 'J’aime' && st.answer.length >= 4 && st.answer.every(a => a.split(' ').length === 1), 'K lesson: « J’aime | la | robe | … » one-word blocks ' + st.answer.join('|'));
  for (const a of st.answer) await tapText(a);
  await p.click('.check'); await p.waitForTimeout(200);
  ok((await state()).out === 'win', 'K lesson: the one-word blocks make the sentence');

  // phone
  await p.setViewportSize({ width: 390, height: 844 }); await open(1); await p.waitForTimeout(200);
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), 'phone: no sideways scroll');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  console.log(`\n${checks - fails} passed, ${fails} failed`);
  await b.close(); process.exit(fails ? 1 : 0);
})();
