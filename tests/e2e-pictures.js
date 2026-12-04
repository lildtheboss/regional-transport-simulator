// Pictures must be SHARP and WHOLE.
//  A. no drawing goes outside its own frame (every noun, every character, every hair style, every portrait crop)
//  B. on every screen (phone, small phone, tablet) no picture or icon is cut off by a box around it
//  C. nothing turns the vector drawings into pixels: no SVG filter, no CSS filter on a picture or icon
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-pictures.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (vp) => {
    const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload();
    await p.evaluate(() => { const s = ARA.store.add({ name: 'Zoé', grade: 'G1', form: 'f' }); ARA.store.setActive(s.id); s.placement.done = true; ARA.store.save(); });
    return p;
  };

  console.log('A. Every drawing fits in its frame');
  let p = await open({ width: 900, height: 700 });
  const A = await p.evaluate(() => {
    const A = ARA.art, N = ARA.lex.nouns, W = ARA.widgets, bad = []; let n = 0;
    const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;width:200px'; document.body.appendChild(host);
    // sides: which edges must hold the whole drawing (a portrait is cropped at the bottom on purpose)
    const check = (name, html, sides) => {
      host.innerHTML = html; const svg = host.querySelector('svg'); if (!svg) { bad.push(name + ': no picture'); return; }
      const vb = svg.viewBox.baseVal, bb = svg.getBBox(), m = 1.5; n++;
      const over = { l: vb.x - (bb.x - m), t: vb.y - (bb.y - m), r: (bb.x + bb.width + m) - (vb.x + vb.width), b: (bb.y + bb.height + m) - (vb.y + vb.height) };
      const out = sides.split('').filter(k => over[k] > 0.6);
      if (out.length) bad.push(name + ' (' + out.map(k => k + ' +' + over[k].toFixed(1)).join(', ') + ')');
    };
    Object.values(N).forEach(nn => check(nn.id, W.pic(nn.cat === 'vet' ? nn.id + ':rouge' : nn.id), 'ltrb'));
    const crops = ['20 0 160 130', '30 0 140 130', '40 0 120 110', '40 10 120 110'];
    const people = Object.keys(ARA.characters).map(k => [k, ARA.characters[k]]).concat(ARA.avatarOptions.hair.map(h => ['hair ' + h, { skin: '#8d5a3b', hair: h, hairColor: '#1b1b1b', outfit: ['robe:violet'] }]));
    people.forEach(([k, c]) => {
      check(k + ' (whole)', A.person(c), 'ltrb'); check(k + ' (in a scene)', A.person(c, { vb: '-6 -8 212 312' }), 'ltrb');
      if (k !== 'mamiejo') crops.forEach(vb => check(k + ' (portrait ' + vb + ')', A.person(c, { vb }), 'ltr'));   // Mamie Jo's wheelchair is wider than a portrait
      else crops.forEach(vb => check(k + ' (portrait ' + vb + ')', A.person(c, { vb }), 't'));
    });
    host.remove(); return { n, bad };
  });
  ok(A.bad.length === 0, A.n + ' pictures stay inside their frame' + (A.bad.length ? ': ' + A.bad.slice(0, 8).join(' | ') : ''));
  await p.close();

  console.log('B. No picture or icon is cut off by its box');
  for (const [name, vp] of [['phone', { width: 412, height: 915 }], ['small phone', { width: 360, height: 640 }], ['tablet', { width: 1280, height: 800 }]]) {
    p = await open(vp);
    await p.evaluate(() => {
      window.__cut = () => { const out = [];
        document.querySelectorAll('svg, .ico').forEach(el => {
          if (el.tagName.toLowerCase() === 'svg' && (el.parentElement.closest('svg') || el.closest('.ico'))) return;
          const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
          const what = (el.getAttribute('class') || el.tagName) + (el.dataset && el.dataset.ico ? ':' + el.dataset.ico : '');
          for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
            const cs = getComputedStyle(a), ox = cs.overflowX, oy = cs.overflowY, ar = a.getBoundingClientRect();
            const cut = ((ox === 'hidden' || ox === 'clip') && (r.left < ar.left - 2 || r.right > ar.right + 2)) || ((oy === 'hidden' || oy === 'clip') && (r.top < ar.top - 2 || r.bottom > ar.bottom + 2));
            if (cut) { out.push(what + ' cut by .' + String(a.className).split(' ')[0]); break; }
            if (/(auto|scroll)/.test(ox + oy)) break;   // a scrolling area: the rest can be scrolled into view
          }
          if (r.right > innerWidth + 2 || r.left < -2) out.push(what + ' goes off the side of the screen');
        });
        return out; };
    });
    const bad = []; let screens = 0;
    const look = async (where) => { screens++; (await p.evaluate(() => new Promise(res => requestAnimationFrame(() => res(window.__cut()))))).forEach(x => { if (bad.length < 40) bad.push(where + ': ' + x); }); };
    for (const v of ['home', 'map', 'avatar', 'course', 'books']) { await p.evaluate((v) => ARA.ui.go(v), v); await look(v); }
    for (const loc of await p.evaluate(() => Object.keys(ARA.art.mapLocations))) { await p.evaluate((l) => ARA.ui.go('location', { loc: l }), loc); await look('location ' + loc); }
    for (const id of await p.evaluate(() => ARA.curriculum.lessons.map(l => l.id))) {
      const n = await p.evaluate((id) => { ARA.ui.startLesson(id, { fresh: true, noReview: true }); return ARA.ui.context().steps.length; }, id);
      for (let i = 0; i < n; i++) { await p.evaluate((i) => ARA.ui.jump(i), i); await look(id + ' step ' + (i + 1)); }
    }
    ok(bad.length === 0, name + ': ' + screens + ' screens, nothing cut off' + (bad.length ? ': ' + bad.slice(0, 6).join(' | ') : ''));
    if (name === 'tablet') {
      console.log('C. Drawings stay vector (sharp at any size)');
      const C = await p.evaluate(() => {
        const A = ARA.art, me = ARA.store.active(), css = [];
        ARA.ui.go('home');
        const html = Object.keys(A.backgrounds).map(k => A.background(k)).join('') + A.map({}) + A.homeOrder.map(k => A.home(k, { avatar: me.profile.avatar, owned: ARA.rewards.list.map(r => r.id) })).join('') + A.person(me.profile.avatar) + ARA.widgets.pic('chat') + document.body.innerHTML;
        document.querySelectorAll('svg, .ico').forEach(el => { const f = getComputedStyle(el).filter; if (f && f !== 'none') css.push((el.getAttribute('class') || el.tagName) + ': ' + f); });
        return { filters: (html.match(/<filter|filter="|filter:\s*url/g) || []).length, css };
      });
      ok(C.filters === 0, 'no SVG filter in any picture, background, map or home scene');
      ok(C.css.length === 0, 'no CSS filter on a picture or icon' + (C.css.length ? ': ' + C.css.slice(0, 4).join(' | ') : ''));
    }
    await p.close();
  }
  ok(errs.length === 0, 'no page errors ' + errs.slice(0, 3).join(' | '));
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
