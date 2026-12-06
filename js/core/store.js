/* Persistence on this device (localStorage), student profiles, settings, progress,
   observations, stars, rewards and bookshelf. Export / import as a JSON backup. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util;
  const KEY = 'petit-monde-ara-v1';
  const ST = ARA.store = {};

  ST.presets = {
    K: { read: 0, speak: 0, vocab: 0, numMax: 10, label: 'Kindergarten' },
    G1: { read: 1, speak: 1, vocab: 1, numMax: 20, label: 'Grade 1' },
    G2: { read: 2, speak: 2, vocab: 1, numMax: 50, label: 'Grade 2' },
    G3: { read: 3, speak: 3, vocab: 2, numMax: 100, label: 'Grade 3' }
  };
  ST.numRanges = [5, 10, 20, 31, 50, 100];
  ST.bands = ['k', 'g1', 'g2', 'g3'];
  ST.readLabels = ['Picture-supported phrase (K)', 'One sentence (Gr 1)', '2–3 connected sentences (Gr 2)', 'Short paragraph (Gr 3)'];
  ST.speakLabels = ['Word / gesture + short frame', 'Short sentence frame', 'Full sentence with a detail', 'Linked sentences: d’abord… puis… parce que…'];
  ST.vocabLabels = ['Familiar words', 'Expanding (rose, violet, gris, marron…)', 'Extended (beige, turquoise, clair / foncé, less familiar animals)'];

  let db = null;
  function blank() { return { version: 1, appVersion: ARA.VERSION, students: {}, order: [], activeId: null, tutor: { teachAll: false, showWorkshop: false, workshop: { answered: 0, correct: 0, byTopic: {} } } }; }

  ST.newStudent = function (p) {
    p = p || {};
    const grade = p.grade || 'K';
    const id = p.id || U.uid('st');
    return {
      id: id,
      profile: { name: p.name || 'Élève', grade: grade, form: p.form || 'f', role: p.role || 'exploratrice', avatar: U.clone(p.avatar || ARA.defaultStudent.avatar) },
      settings: Object.assign({}, ST.presets[grade] || ST.presets.K),
      progress: { lessons: {}, current: null },
      obs: [], screen: [],
      stars: { total: 0, spent: 0, bySkill: {}, log: [] },
      rewards: { unlocked: [], displayed: [] },
      books: [], sessions: [],
      placement: { done: false, familiar: [] },
      created: new Date().toISOString()
    };
  };

  /* UPDATES: when a new version of the app opens data saved by an older one, a safety copy of the raw data is
     kept first (KEY + ':safety'), then db.appVersion is set. Tutor settings › Updates can restore that copy. */
  const SAFETY = KEY + ':safety';
  ST.updatedFrom = null;
  ST.load = function () {
    let raw = null;
    try { raw = root.localStorage && localStorage.getItem(KEY); db = raw ? JSON.parse(raw) : null; } catch (e) { db = null; }
    if (!db || !db.students) db = blank();
    const hasData = (db.order && db.order.length) || (db.tutor && (db.tutor.learner || (db.tutor.workshop && db.tutor.workshop.answered)));
    if (raw && hasData && db.appVersion !== ARA.VERSION && !(db.appVersion && ARA.versionLess(ARA.VERSION, db.appVersion))) {
      ST.updatedFrom = db.appVersion || 'older';
      try { localStorage.setItem(SAFETY, JSON.stringify({ from: db.appVersion || null, to: ARA.VERSION, at: new Date().toISOString(), data: raw })); } catch (e) { console.warn('safety copy not saved', e); }
    }
    const stamp = !db.appVersion || ARA.versionLess(db.appVersion, ARA.VERSION);
    if (stamp) db.appVersion = ARA.VERSION;
    db.tutor = Object.assign(blank().tutor, db.tutor || {});
    db.tutor.workshop.items = db.tutor.workshop.items || {};
    // No built-in student: the tutor types each child's name to create a profile.
    db.order = db.order.filter(id => db.students[id]);
    db.order.forEach(id => { if (ARA.progress) ARA.progress.ensure(db.students[id]); });
    if (!db.students[db.activeId]) db.activeId = db.order[0] || null;
    if (stamp && raw) ST.save(); // remember right away that this version has opened the data (the note shows once)
    return db;
  };
  /* One tab at a time: the newest tab (or window) that opens the game takes over; an older one stops saving (so the two
     never write over each other's progress) and offers « Jouer ici », which reloads it with the latest progress. */
  const TAB = KEY + ':tab', tabId = U.uid('tab');
  ST.paused = false;
  ST.claimTab = function () { ST.paused = false; try { localStorage.setItem(TAB, tabId + '|' + Date.now()); } catch (e) { /* private mode */ } };
  if (root.addEventListener) root.addEventListener('storage', (e) => {
    if (e.key === TAB && e.newValue && e.newValue.split('|')[0] !== tabId && !ST.paused) { ST.paused = true; U.emit('tab-elsewhere'); }
  });
  ST.save = function () { if (ST.paused) return; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { console.warn('save failed', e); } U.emit('saved'); };
  ST.db = () => db;
  ST.active = () => db.students[db.activeId];
  ST.setActive = (id) => { if (db.students[id]) { db.activeId = id; ST.save(); } };
  ST.list = () => db.order.map(id => db.students[id]).filter(Boolean);
  ST.add = function (p) { const s = ST.newStudent(p); if (ARA.progress) ARA.progress.ensure(s); db.students[s.id] = s; db.order.push(s.id); ST.save(); return s; };
  ST.remove = function (id) { delete db.students[id]; db.order = db.order.filter(x => x !== id); if (db.activeId === id) db.activeId = db.order[0] || null; ST.save(); };
  ST.resetProgress = function (id) {
    const s = db.students[id]; if (!s) return;
    const fresh = ST.newStudent({ id: s.id, name: s.profile.name, grade: s.profile.grade, form: s.profile.form, role: s.profile.role, avatar: s.profile.avatar });
    fresh.settings = s.settings;
    if (ARA.progress) ARA.progress.ensure(fresh);
    db.students[id] = fresh; ST.save();
  };

  // ---- settings: profile settings, optionally overridden "for today only" ----
  ST.effective = function (s) {
    s = s || ST.active();
    const cur = s.progress.current;
    if (cur && cur.today && cur.today.date === U.today()) return Object.assign({}, s.settings, cur.today.settings);
    return Object.assign({}, s.settings);
  };
  ST.applySettings = function (s, changes, scope) {
    if (scope === 'profile') {
      Object.assign(s.settings, changes);
      if (s.progress.current && s.progress.current.today) Object.assign(s.progress.current.today.settings, changes);
    } else {
      s.progress.current = s.progress.current || {};
      const t = (s.progress.current.today && s.progress.current.today.date === U.today()) ? s.progress.current.today : { date: U.today(), settings: {} };
      Object.assign(t.settings, changes);
      s.progress.current.today = t;
    }
    ST.save();
  };
  ST.band = (set) => ST.bands[U.clamp(set.read, 0, 3)];

  // ---- records ----
  ST.logScreen = function (s, rec) { rec.t = new Date().toISOString(); rec.date = U.today(); s.screen.push(rec); if (s.screen.length > 2000) s.screen.shift(); ST.save(); };
  ST.logObs = function (s, rec) { rec.t = new Date().toISOString(); rec.date = U.today(); s.obs.push(rec); ST.save(); };

  /* Stars: one per meaningful accomplishment. A given activity can earn a star at most once
     per day and at most twice ever at the same reading level, so repeating the easiest task
     cannot unlock the world. */
  ST.awardStar = function (s, key, skill) {
    const today = U.today();
    const same = s.stars.log.filter(l => l.key === key);
    if (same.some(l => l.date === today) || same.length >= 2) return false;
    s.stars.log.push({ key: key, skill: skill, date: today });
    s.stars.total++;
    s.stars.bySkill[skill] = (s.stars.bySkill[skill] || 0) + 1;
    ST.save();
    return true;
  };
  ST.available = (s) => s.stars.total - (s.stars.spent || 0);

  // ---- safety copy made before an update ----
  ST.safety = function () { try { const v = localStorage.getItem(SAFETY); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
  ST.restoreSafety = function () {
    const sc = ST.safety(); if (!sc) return false;
    const d = JSON.parse(sc.data);
    d.appVersion = ARA.VERSION;
    localStorage.setItem(KEY, JSON.stringify(d));
    ST.load(); ST.updatedFrom = null; ST.save();
    return true;
  };

  // ---- backup ----
  ST.exportJSON = function (onlyId) {
    const out = U.clone(db);
    if (onlyId) { out.students = { [onlyId]: db.students[onlyId] }; out.order = [onlyId]; out.activeId = onlyId; }
    out.exportedAt = new Date().toISOString();
    out.app = 'Mon petit quartier';
    return JSON.stringify(out, null, 1);
  };
  /* A backup file is the only data that comes from outside the app, so it is checked before anything is kept:
     size, shape, ids (the app makes them from letters, digits and - _ . : only), no « __proto__ » keys, and no
     < or > in any text (they become ‹ ›: nothing in a backup can become markup on screen). */
  ST.MAX_IMPORT = 25e6;
  const SAFE_ID = /^[A-Za-z0-9_.:-]{1,100}$/;
  const BAD_KEYS = { __proto__: 1, constructor: 1, prototype: 1 };
  const clean = (o, depth) => {
    if (depth > 60) throw new Error('This file is not a Petit monde backup (too deeply nested).');
    if (typeof o === 'string') return o.replace(/</g, '‹').replace(/>/g, '›');
    if (Array.isArray(o)) return o.map(x => clean(x, depth + 1));
    if (o && typeof o === 'object') { const n = {}; Object.keys(o).forEach(k => { if (!BAD_KEYS[k]) n[clean(k, depth)] = clean(o[k], depth + 1); }); return n; }
    return o;
  };
  ST.validateImport = function (text) {
    if (typeof text !== 'string' || text.length > ST.MAX_IMPORT) throw new Error('This file is too large to be a Petit monde backup.');
    const d = clean(JSON.parse(text, (k, v) => BAD_KEYS[k] ? undefined : v), 0);
    if (!d || typeof d !== 'object' || Array.isArray(d) || !d.students || typeof d.students !== 'object' || !Array.isArray(d.order)) throw new Error('This file is not a Petit monde backup.');
    const badId = (id) => typeof id !== 'string' || !SAFE_ID.test(id);
    Object.keys(d.students).concat(d.order, d.activeId != null ? [d.activeId] : []).forEach(id => { if (badId(id)) throw new Error('This backup has an invalid student id.'); });
    d.order.forEach(id => {
      const s = d.students[id];
      if (!s || typeof s !== 'object' || !s.profile || typeof s.profile !== 'object' || !s.progress) throw new Error('Student record ' + id + ' is incomplete.');
      if (s.id != null && s.id !== id) throw new Error('Student record ' + id + ' has a different id inside.');
      if (s.books != null && !Array.isArray(s.books)) throw new Error('Student record ' + id + ' is incomplete.');
      (s.books || []).forEach(b => { if (!b || typeof b !== 'object' || badId(b.id) || !Array.isArray(b.pages)) throw new Error('A book in student record ' + id + ' is damaged.'); });
      const av = s.profile.avatar;
      if (av && typeof av === 'object') ['skin', 'hairColor'].forEach(k => { if (av[k] != null && !/^#[0-9A-Fa-f]{3,8}$/.test(av[k])) throw new Error('Student record ' + id + ' has an invalid colour.'); });
    });
    return d;
  };
  // mode: 'merge' (add / replace matching students) or 'replace' (everything)
  ST.importData = function (d, mode) {
    if (mode === 'replace') { db = Object.assign(blank(), d); }
    else {
      d.order.forEach(id => { db.students[id] = d.students[id]; if (db.order.indexOf(id) < 0) db.order.push(id); });
    }
    if (!db.students[db.activeId]) db.activeId = db.order[0];
    ST.save();
  };
})(typeof window !== 'undefined' ? window : globalThis);
