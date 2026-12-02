// Opens every step (and extra challenge) of all 24 lessons at all four reading levels in a real browser,
// checks for errors, checks the closing activity is reachable, and monitors audio / microphone APIs.
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-lessons.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
const MONITOR = () => {
  window.__media = [];
  const log = (n) => function () { window.__media.push(n); };
  try { if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = log('getUserMedia'); } catch (e) {}
  try { window.speechSynthesis && (window.speechSynthesis.speak = log('speechSynthesis.speak')); } catch (e) {}
  try { HTMLMediaElement.prototype.play = log('media.play'); } catch (e) {}
  try { window.AudioContext = function () { window.__media.push('AudioContext'); }; window.webkitAudioContext = window.AudioContext; } catch (e) {}
  try { window.SpeechRecognition = window.webkitSpeechRecognition = function () { window.__media.push('SpeechRecognition'); }; } catch (e) {}
};
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(MONITOR);
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  await p.goto(URL);
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  const res = await p.evaluate(async () => {
    const out = { steps: 0, closing: 0, drawn: 0, problems: [] };
    const S = ARA.store.add({ name: 'Test', grade: 'K' }); ARA.store.setActive(S.id); S.placement.done = true; ARA.store.save();
    for (let read = 0; read < 4; read++) {
      ARA.store.applySettings(S, { read, speak: read, vocab: Math.min(2, read), numMax: [10, 20, 50, 100][read] }, 'profile');
      for (const l of ARA.curriculum.lessons) {
        ARA.ui.startLesson(l.id, { fresh: true, noReview: true });
        const c = ARA.ui.context();
        for (let i = 0; i < c.steps.length; i++) {
          ARA.ui.jump(i);
          const st = document.querySelector('#stage .act');
          out.steps++;
          if (!st || st.querySelector('.error') || st.innerHTML.length < 40) out.problems.push(l.id + '/' + c.steps[i].id + ' read=' + read);
          else out.drawn++;
          if (/undefined|NaN|\[object Object\]/.test(st ? st.innerText : '')) out.problems.push('text glitch ' + l.id + '/' + c.steps[i].id + ' read=' + read + ': ' + st.innerText.match(/.{0,40}(undefined|NaN|\[object Object\]).{0,20}/)[0]);
          if (i === c.steps.length - 1) out.closing++;
        }
        for (const x of l.extensions) {
          ARA.ui.startLesson(l.id, { single: x.id });
          const st = document.querySelector('#stage .act');
          out.steps++;
          if (!st || st.querySelector('.error') || st.innerHTML.length < 40) out.problems.push('ext ' + l.id + '/' + x.id + ' read=' + read); else out.drawn++;
          ARA.store.active().progress.side = null;
        }
      }
    }
    return out;
  });
  const media = await p.evaluate(() => window.__media);
  console.log(JSON.stringify(res, null, 1));
  const EXPECT = await p.evaluate(() => ARA.curriculum.lessons.length * 4); // every lesson at all four reading levels
  console.log('Lessons x levels reaching closing activity:', res.closing, '(expected ' + EXPECT + ')');
  console.log('Audio/microphone API calls:', media.length ? media : 'none');
  console.log(errs.length ? errs.slice(0, 20).join('\n') : 'No page errors');
  await b.close();
  process.exit(res.problems.length || errs.length || media.length || res.closing !== EXPECT ? 1 : 0);
})();
