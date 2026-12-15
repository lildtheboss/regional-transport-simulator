// Exploratory bug crawl (on demand, slow: about 20 minutes per reading level): every mission × reading level × step,
// at phone width. For each step: render, check glitches (undefined / NaN / [object), NaN in SVG, sideways overflow,
// open the tutor drawer, then tap around and watch for page errors. After each mission: the quiz, answered.
// Run: python3 tests/serve.py 8765 &  then  node tools/crawl.js [lessonIds,comma,separated | ""] [levels e.g. 0,1,2,3]
// Tip: run one process per level in parallel.
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const ONLY = process.argv[2] ? process.argv[2].split(',') : null;      // lesson ids
const LEVELS = (process.argv[3] || '0,1,2,3').split(',').map(Number);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; let where = 'start';
  p.on('pageerror', e => errs.push(where + ' PAGEERR ' + e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' | ')));
  p.on('console', m => { if (m.type() === 'error' && !/404|favicon/.test(m.text())) errs.push(where + ' CONSOLE ' + m.text()); });
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
  const lessons = await p.evaluate(() => ARA.curriculum.lessons.map(l => l.id));
  const probs = [];
  for (const read of LEVELS) {
    await p.evaluate((read) => { const S = ARA.store.add({ name: 'Crawl' + read, grade: ['K', 'G1', 'G2', 'G3'][read] }); ARA.store.setActive(S.id); S.placement.done = true;
      ARA.store.applySettings(S, ARA.store.presets[['K', 'G1', 'G2', 'G3'][read]], 'profile'); ARA.store.save(); }, read);
    for (const id of lessons) {
      if (ONLY && ONLY.indexOf(id) < 0) continue;
      const n = await p.evaluate((id) => { ARA.ui.startLesson(id, { fresh: true, noReview: true }); return ARA.ui.context().steps.length; }, id);
      for (let i = 0; i < n; i++) {
        where = id + '#' + i + ' r' + read;
        const r = await p.evaluate(async (i) => {
          const sleep = (ms) => new Promise(r => setTimeout(r, ms));
          ARA.ui.jump(i); await sleep(30);
          const c = ARA.ui.context(), step = c.steps[i], out = { step: step.id + ':' + step.type, issues: [] };
          const st = document.querySelector('#stage .act') || document.querySelector('#stage');
          if (!st || st.innerHTML.length < 40) out.issues.push('empty');
          const txt = st ? st.innerText : '';
          const g = txt.match(/.{0,40}(undefined|NaN|\[object|null\b|\{\w+\}|___ ___).{0,20}/); if (g) out.issues.push('text: ' + g[0]);
          const h = st ? st.innerHTML : ''; const a = h.match(/(x|y|width|height|d|transform|viewBox|cx|cy|r|points)="[^"]*(NaN|undefined)[^"]*"/); if (a) out.issues.push('svg: ' + a[0].slice(0, 80));
          const W = document.documentElement.clientWidth;
          if (document.documentElement.scrollWidth > W + 2) out.issues.push('page scrolls sideways (' + document.documentElement.scrollWidth + ')');
          const wide = [...document.querySelectorAll('#stage *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.right > W + 4 || b.left < -4) && getComputedStyle(e).position !== 'fixed' && !e.closest('svg') && !e.closest('.hidden'); });
          if (wide.length) out.issues.push('off-screen: ' + wide.slice(0, 2).map(e => e.tagName + '.' + (e.className.baseVal != null ? e.className.baseVal : e.className) + ' ' + Math.round(e.getBoundingClientRect().right)).join(', '));
          // tutor drawer
          try { const btn = document.querySelector('#btn-tutor'); if (btn) { btn.click(); await sleep(20); const d = document.querySelector('#drawer'); const dt = d ? d.innerText : '';
            const g2 = dt.match(/.{0,40}(undefined|NaN|\[object).{0,20}/); if (g2) out.issues.push('drawer: ' + g2[0]); if (dt.length < 20) out.issues.push('drawer empty'); ARA.ui.closeDrawer(); } } catch (e) { out.issues.push('drawer threw ' + e.message); }
          // monkey: tap answers / tiles / cards a few times
          for (let k = 0; k < 6; k++) {
            const cands = [...document.querySelectorAll('#stage .act button:not([disabled]), #stage .act .opt, #stage .act .tile, #stage .act [data-i]')].filter(e => e.offsetParent && !/btn-next|btn-prev|tutor/.test(e.id));
            if (!cands.length) break;
            const e = cands[(k * 7 + i) % cands.length];
            try { e.click(); } catch (er) { out.issues.push('click threw ' + er.message); }
            await sleep(60);
          }
          const txt2 = (document.querySelector('#stage') || {}).innerText || '';
          const g3 = txt2.match(/.{0,40}(undefined|NaN|\[object).{0,20}/); if (g3) out.issues.push('after taps: ' + g3[0]);
          return out;
        }, i);
        if (r.issues.length) probs.push(where + ' ' + r.step + ' → ' + r.issues.join(' ; '));
      }
      // the quiz after the mission
      where = id + ' quiz r' + read;
      const q = await p.evaluate(async () => {
        const sleep = (ms) => new Promise(r => setTimeout(r, ms));
        const s = ARA.store.active(); ARA.store.applySettings(s, { raceStyle: 'quiz' }, 'profile'); ARA.race.ensure(s).tickets = 5; ARA.store.save();
        ARA.ui.go('course', { restart: true }); await sleep(50);
        const st = document.querySelector('#c-start'); if (!st) return ['no start button'];
        st.click(); await sleep(80);
        const out = [];
        for (let k = 0; k < 6; k++) {
          const R = ARA.ui.raceState(); if (!R || !R.q) break;
          const box = document.querySelector('#race-q'); const t = box ? box.innerText : '';
          const g = t.match(/.{0,40}(undefined|NaN|\[object).{0,20}/); if (g) out.push('quiz text: ' + g[0]);
          if (!box || !box.querySelectorAll('.opt').length) out.push('quiz: no options for « ' + R.q.text + ' »');
          const b = box && box.querySelector('.opt[data-i="' + R.q.ans + '"]'); if (!b) { out.push('quiz: answer missing « ' + R.q.text + ' »'); break; }
          b.click(); await sleep(420);
        }
        const h = document.querySelector('#c-home'); if (h) h.click(); else ARA.ui.go('home'); await sleep(30);
        return out;
      });
      if (q.length) probs.push(where + ' → ' + q.join(' ; '));
    }
  }
  console.log(probs.length + ' problems');
  probs.forEach(x => console.log(' - ' + x));
  console.log(errs.length + ' page errors');
  [...new Set(errs)].slice(0, 60).forEach(x => console.log(' * ' + x));
  await b.close();
})();
