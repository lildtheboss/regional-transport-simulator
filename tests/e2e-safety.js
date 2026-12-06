// Safeguards, in a real browser. The app has no server, logins, database, payments or AI: the only data that comes
// from outside is a backup file (Tutor settings › Backup), so that is what is attacked here.
//  1. A backup whose names, titles, notebook pages and ids carry HTML / script is restored: no script runs on any
//     screen (text and attribute contexts), and the text still shows as plain text.
//  2. The same with EVERY string of the backup booby-trapped (ids, lesson ids, colours…): still no script.
//  3. A backup with « __proto__ » keys does not change any object's prototype; a non-backup or huge file is refused.
//  4. Content-Security-Policy: no request can leave the page (connect, form, frame, object, base all blocked).
//  5. The page refuses to be shown inside another site's frame (clickjacking).
// Run: python3 tests/serve.py 8765 &  then  node tests/e2e-safety.js
const { chromium } = require('playwright');
const URL = process.env.APP_URL || 'http://127.0.0.1:8765/index.html';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const P = '"\'><img src=x onerror="window.__x=(window.__x||0)+1"><svg onload="window.__x=(window.__x||0)+1">';

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 900 } });
  await p.goto(URL); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.reload(); await p.waitForTimeout(300);

  // a realistic backup: a child who has played, written in the notebook and made a book
  const backup = await p.evaluate(() => {
    const ST = ARA.store; const s = ST.add({ name: 'Zoé', grade: 'G2', form: 'f' }); ST.setActive(s.id); s.placement.done = true;
    ST.applySettings(s, ST.presets.G2, 'profile');
    s.progress.lessons.u1l1 = { completedAt: new Date().toISOString() };
    s.books.push({ id: 'bk-a', title: 'Mon livre', created: new Date().toISOString(), lessonId: 'u1l1', pages: [{ text: 'Le chat dort.' }, { text: 'Il est content.' }] });
    s.books.push({ id: 'carnet', title: 'Mon carnet de reporter', carnet: true, created: new Date().toISOString(), pages: [{ text: 'Sami aime la neige.', t: new Date().toISOString() }] });
    s.sessions.push({ start: new Date(Date.now() - 3600e3).toISOString(), lastAt: new Date().toISOString(), lessons: ['u1l1'] });
    ST.save(); return ST.exportJSON();
  });

  // every screen a tutor or child can reach, with the data on it
  const tour = async (label) => {
    const screens = [['home'], ['map'], ['books'], ['progress'], ['parent'], ['profile'], ['rewards'], ['avatar'], ['myProgress'], ['classProgress'], ['recap'],
      ['tutor', { tab: 'students' }], ['tutor', { tab: 'levels' }], ['tutor', { tab: 'curriculum' }], ['tutor', { tab: 'progress' }], ['tutor', { tab: 'sessions' }],
      ['tutor', { tab: 'backup' }], ['tutor', { tab: 'updates' }], ['tutor', { tab: 'placement' }]];
    const errs = [];
    for (const [sc, prm] of screens) {
      const e = await p.evaluate(([sc, prm]) => { try { ARA.ui.go(sc, prm); return null; } catch (x) { return sc + ': ' + x.message; } }, [sc, prm || null]);
      if (e) errs.push(e); await p.waitForTimeout(60);
    }
    const ids = await p.evaluate(() => ARA.store.active() ? ARA.store.active().books.map(x => x.id) : []);
    for (const id of ids) for (const page of [0, 1]) { await p.evaluate(([id, page]) => { try { ARA.ui.go('book', { id, page }); } catch (x) { /* fuzzed data */ } }, [id, page]); await p.waitForTimeout(60); }
    await p.evaluate(() => { try { ARA.ui.startLesson('u1l1', { fresh: true, noReview: true }); } catch (x) { /* fuzzed data */ } }); await p.waitForTimeout(150);
    await p.evaluate(() => { try { ARA.ui.toggleDrawer(); } catch (x) { /* fuzzed data */ } }); await p.waitForTimeout(150);
    await p.waitForTimeout(300);
    return { x: await p.evaluate(() => window.__x || 0), errs };
  };
  const restore = (json) => p.evaluate((json) => { localStorage.clear(); const d = ARA.store.validateImport(json); ARA.store.importData(d, 'replace'); ARA.store.load(); }, json);

  console.log('1. A booby-trapped backup (names, titles, pages, ids)');
  const trapIds = JSON.parse(backup), sid = trapIds.order[0], tst = trapIds.students[sid], bad = 'st-' + P;
  tst.id = bad; trapIds.students = { [bad]: tst }; trapIds.order = [bad]; trapIds.activeId = bad;
  const bk = JSON.parse(backup); bk.students[bk.order[0]].books[0].id = 'bk' + P;
  const refusedIds = await p.evaluate(([a, b]) => [a, b].map(j => { try { ARA.store.validateImport(j); return 'accepted'; } catch (e) { return 'refused'; } }), [JSON.stringify(trapIds), JSON.stringify(bk)]);
  ok(refusedIds.join() === 'refused,refused', 'markup in a student id or a book id: the file is refused (' + refusedIds.join(', ') + ')');
  const d1 = JSON.parse(backup), st = d1.students[d1.order[0]];
  st.profile.name = 'Zoé' + P; st.books[0].title = 'Livre' + P; st.books[0].pages[0].text = 'Le chat' + P; st.books[1].pages[0].text = 'Sami' + P;
  await restore(JSON.stringify(d1));
  let r = await tour('targeted');
  ok(r.x === 0, 'markup in the name, titles and pages: no script ran on any of the 20 screens, the books and a lesson (' + r.x + ' ran)');
  await p.evaluate(() => ARA.ui.go('home')); await p.waitForTimeout(100);
  const homeText = await p.evaluate(() => document.body.innerText); console.log('    home shows: ' + homeText.slice(0, 120).replace(/\n/g, ' / '));
  ok(/Zoé"'›‹img src=x/.test(homeText), 'the trapped name shows as plain text, its < > turned into ‹ ›');
  ok(r.errs.length === 0, 'no screen broke on the trapped text ' + r.errs.join(' | '));

  console.log('2. Every string of the backup trapped');
  const trapAll = (o, skip) => { if (typeof o === 'string') return skip ? o : o + P; if (Array.isArray(o)) return o.map(x => trapAll(x, skip)); if (o && typeof o === 'object') { const n = {}; for (const k in o) n[k] = trapAll(o[k], skip || (k === 'id' || k === 'skin' || k === 'hairColor')); return n; } return o; };
  await p.goto(URL); await p.waitForTimeout(200);
  const trapEvery = (o) => typeof o === 'string' ? o + P : Array.isArray(o) ? o.map(trapEvery) : (o && typeof o === 'object') ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, trapEvery(v)])) : o;
  const d2 = trapEvery(JSON.parse(backup));
  const refusedAll = await p.evaluate((j) => { try { ARA.store.validateImport(j); return false; } catch (e) { return true; } }, JSON.stringify(d2));
  ok(refusedAll, 'with markup in the ids and colours, the file is refused');
  const d3 = JSON.parse(backup); d3.students = Object.fromEntries(Object.entries(d3.students).map(([k, v]) => [k, trapAll(v, false)]));
  Object.values(d3.students).forEach(st => { st.id = Object.keys(d3.students)[0]; st.profile.avatar.skin = '#8d5a3b'; st.profile.avatar.hairColor = '#1b1b1b'; st.books.forEach((bk, i) => { bk.id = 'bk-' + i; }); });
  d3.tutor = trapAll(d3.tutor);
  await restore(JSON.stringify(d3));
  await p.reload(); await p.waitForTimeout(400);
  r = await tour('all');
  r = r; ok(r.x === 0, 'every other string trapped (names, lessons, levels, notes…): accepted, cleaned, no script ran (' + r.x + ' ran)');
  ok(await p.evaluate(() => JSON.stringify(ARA.store.db()).indexOf('<img') < 0), 'the restored data holds no < or > at all');

  console.log('2b. The policy catches what an escape might miss');
  await p.goto(URL); await p.waitForTimeout(300);
  const blocked = await p.evaluate(async () => {
    const d = document.createElement('div'); d.innerHTML = '<img src="data:," onerror="window.__y=1"><svg onload="window.__y=1"></svg><a id="jsl" href="javascript:window.__y=1">x</a>';
    document.body.appendChild(d); document.getElementById('jsl').click();
    const s = document.createElement('script'); s.textContent = 'window.__y=1'; document.body.appendChild(s);
    await new Promise(r => setTimeout(r, 300)); d.remove(); return !window.__y; });
  ok(blocked, 'markup put on the page by mistake cannot run: onerror, onload, javascript: links and new scripts are refused');

  console.log('3. Prototype keys, wrong and huge files');
  await p.goto(URL); await p.waitForTimeout(200);
  const proto = await p.evaluate((json) => {
    const d = JSON.parse(json); const s = d.students[d.order[0]];
    const txt = JSON.stringify(d).replace('"profile":', '"__proto__":{"polluted":1},"profile":').replace('{"version"', '{"__proto__":{"polluted":2},"constructor":{"prototype":{"polluted":3}},"version"');
    try { ARA.store.importData(ARA.store.validateImport(txt), 'replace'); } catch (e) { return 'refused: ' + e.message; }
    const db = ARA.store.db(), st = db.students[db.order[0]];
    return { obj: ({}).polluted, db: db.polluted, st: st.polluted, dbProto: Object.getPrototypeOf(db) === Object.prototype, stProto: Object.getPrototypeOf(st) === Object.prototype, name: st.profile.name };
  }, backup);
  ok(proto && proto.obj === undefined && proto.db === undefined && proto.st === undefined && proto.dbProto && proto.stProto && proto.name === 'Zoé', 'a « __proto__ » key changes nothing (' + JSON.stringify(proto) + ')');
  const refused = await p.evaluate(() => { const out = [];
    for (const t of ['{"hello":1}', '[]', 'null', '{"students":{"a":{}},"order":["a"]}', '{"students":{},"order":"x"}']) { try { ARA.store.validateImport(t); out.push('accepted ' + t); } catch (e) { out.push('ok'); } }
    try { ARA.store.validateImport('{"students":{},"order":[],"pad":"' + 'x'.repeat(26e6) + '"}'); out.push('accepted huge'); } catch (e) { out.push(/large/i.test(e.message) ? 'ok' : 'wrong message: ' + e.message); }
    return out; });
  ok(refused.every(x => x === 'ok'), 'a file that is not a backup, or bigger than 25 MB, is refused (' + refused.join(', ') + ')');
  ok(await p.evaluate(() => ARA.store.list().length === 1), 'a refused file leaves the saved progress as it was');

  console.log('4. Nothing can leave the page');
  const csp = await p.evaluate(() => { const m = document.querySelector('meta[http-equiv="Content-Security-Policy"]'); return m ? m.content : ''; });
  ok(/connect-src 'self'/.test(csp) && /form-action 'none'/.test(csp) && /frame-src 'none'/.test(csp) && /object-src 'none'/.test(csp) && /base-uri 'none'/.test(csp), 'Content-Security-Policy: ' + csp);
  const out = await p.evaluate(async () => { const r = [];
    const other = location.hostname === 'localhost' ? 'http://127.0.0.1:' + (location.port || 80) : 'http://localhost:' + (location.port || 80);
    try { await fetch(other + '/index.html'); r.push('fetch went out'); } catch (e) { r.push('fetch blocked'); }
    const img = new Image(); const done = new Promise(res => { img.onload = () => res('image went out'); img.onerror = () => res('image blocked'); }); img.src = other + '/icon.svg?' + Date.now(); r.push(await done);
    return r; });
  ok(out.join() === 'fetch blocked,image blocked', 'a request to another site is blocked (' + out.join(', ') + ')');

  console.log('6. Two tabs never write over each other');
  const ctx2 = await b.newContext({ viewport: { width: 1000, height: 800 } });
  const t1 = await ctx2.newPage(); await t1.goto(URL); await t1.evaluate(() => localStorage.clear()); await t1.reload(); await t1.waitForTimeout(300);
  await t1.evaluate(() => { const s = ARA.store.add({ name: 'Ana', grade: 'G1', form: 'f' }); ARA.store.setActive(s.id); s.coins = 10; ARA.store.save(); });
  const t2 = await ctx2.newPage(); await t2.goto(URL); await t2.waitForTimeout(500);
  ok(await t1.$('#tab-lock') && /autre fenêtre/.test(await t1.textContent('#tab-lock')), 'the older tab shows « Le jeu est ouvert dans une autre fenêtre. » and stops');
  ok(!(await t2.$('#tab-lock')), 'the newest tab plays normally');
  await t2.evaluate(() => { ARA.store.active().coins = 50; ARA.store.save(); });
  await t1.evaluate(() => { ARA.store.active().coins = 999; ARA.store.save(); });
  ok(await t2.evaluate(() => JSON.parse(localStorage.getItem('petit-monde-ara-v1')).students[ARA.store.db().activeId].coins) === 50, 'the older tab cannot save over the newer one’s progress');
  await t1.click('#tab-here'); await t1.waitForTimeout(600);
  ok(!(await t1.$('#tab-lock')) && await t1.evaluate(() => ARA.store.active().coins) === 50 && await t2.$('#tab-lock'), '« Jouer ici » takes over with the latest progress; the other tab steps back');
  await ctx2.close();

  console.log('5. Clickjacking');
  const host = await b.newPage();
  await host.route('http://evil.test/', r => r.fulfill({ contentType: 'text/html', body: '<iframe id="f" src="' + URL + '" width="800" height="600"></iframe>' }));
  await host.goto('http://evil.test/'); await host.waitForTimeout(1200);
  const fr = host.frames().find(f => f !== host.mainFrame());
  const shown = await fr.evaluate(() => { const a = document.querySelector('#app'); return !!(a && a.children.length) && getComputedStyle(document.documentElement).display !== 'none'; }).catch(() => false);
  const framed = shown ? 'app shown' : 'not shown';
  ok(!shown, 'inside another site’s frame the app does not show (' + framed + ')');
  ok(await p.evaluate(() => !!document.querySelector('#app').children.length), 'opened normally, the app shows');

  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close(); process.exit(fail ? 1 : 0);
})();
