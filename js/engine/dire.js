/* « CE QU’ON VEUT DIRE » ENGINE — the tutor's six lessons in Mon parcours, paired with unit 7 for the children.
   Each lesson (content/dire.js): what we will be able to say, the French behind it (1–2 language choices),
   practice one question at a time with feedback on the exact wording, patterns that come back later,
   and the 60-minute session (built from the paired children's lesson).
   Answer checking is rule-based and offline: every rule is a regular expression run on a normalised answer. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const DI = ARA.dire = { lessons: [], byId: {}, lessonOfPlace: {}, focusById: {} };

  DI.add = function (l) {
    l.n = DI.lessons.length + 1;
    l.practice = l.practice || []; l.recall = l.recall || [];
    DI.lessons.push(l); DI.byId[l.id] = l; DI.lessonOfPlace[l.place] = l.id;
    l.focus.forEach(f => { f.lesson = l.id; DI.focusById[f.id] = f; });
    l.practice.forEach(it => { it.lesson = l.id; });
    l.recall.forEach(it => { it.lesson = l.id; it.isRecall = true; });
  };

  // ---------- answer checking ----------
  DI.norm = (t) => String(t || '').toLowerCase().replace(/[’‘`´]/g, '\'').replace(/[«»"“”]/g, ' ').replace(/ | /g, ' ').replace(/\s+/g, ' ').trim();
  DI.bare = (t) => DI.norm(t).replace(/[.,!?;:…—–]/g, ' ').replace(/\s+/g, ' ').trim();
  /* rules: { has: /re/, good: 'shown when present', miss: 'shown when absent', soft: true (a note, not an error) }
            { not: /re/, msg: 'shown when present', soft: true } */
  DI.check = function (item, text) {
    const n = DI.norm(text);
    const res = { exact: null, good: [], fix: [], notes: [], ok: true };
    if (item.accept) res.exact = item.accept.find(a => DI.bare(a.fr) === DI.bare(text)) || null;
    (item.rules || []).forEach(r => {
      if (r.has) {
        if (r.has.test(n)) { if (r.good) res.good.push(r.good); }
        else if (r.miss) (r.soft ? res.notes : res.fix).push(r.miss);
      }
      if (r.not && r.not.test(n)) (r.soft ? res.notes : res.fix).push(r.msg);
    });
    res.ok = res.fix.length === 0;
    return res;
  };

  // ---------- progress (kept on the tutor-learner, db.tutor.learner) ----------
  DI.state = (s) => { s.adult.dire = s.adult.dire || { les: {} }; return s.adult.dire; };
  DI.les = (s, id) => { const d = DI.state(s); d.les[id] = d.les[id] || { read: false, ans: {}, pi: 0, ri: 0, taught: null }; return d.les[id]; };
  // Record an answer; only the first attempt counts for mastery. Returns true the first time.
  DI.answer = function (s, item, value, ok) {
    const st = DI.les(s, item.lesson);
    const a = st.ans[item.id];
    if (a) { a.tries++; a.last = value; a.lastOk = ok; return false; }
    st.ans[item.id] = { first: value, firstOk: ok, tries: 1, last: value, lastOk: ok, t: Date.now() };
    (item.focus || []).forEach(f => ARA.progress.record(s.items, (item.isRecall ? 'recall:' : 'focus:') + f, ok));
    return true;
  };
  DI.taughtTo = function (id) {
    const l = DI.byId[id]; if (!l) return [];
    return ARA.store.list().filter(st => st.progress.lessons[l.kids] && st.progress.lessons[l.kids].completedAt).map(st => st.profile.name);
  };
  DI.status = function (s, id) {
    const l = DI.byId[id], st = DI.les(s, id);
    const done = l.practice.filter(it => st.ans[it.id]).length;
    const recallDone = l.recall.filter(it => st.ans[it.id]).length;
    const firstOk = l.practice.concat(l.recall).filter(it => st.ans[it.id] && st.ans[it.id].firstOk).length;
    const taught = st.taught || (DI.taughtTo(id).length ? 'auto' : null);
    return { read: st.read, done, total: l.practice.length, recallDone, recallTotal: l.recall.length, firstOk, taught: !!taught,
      prepared: st.read && done >= l.practice.length && recallDone >= l.recall.length };
  };
  DI.nextLesson = function (s) {
    const l = DI.lessons.find(x => !DI.status(s, x.id).prepared) || DI.lessons.find(x => !DI.status(s, x.id).taught);
    return (l || DI.lessons[0]).id;
  };
  // Did each pattern stick? first practice (focus:) vs. its return in a later lesson (recall:)
  DI.patterns = function (s) {
    return DI.lessons.reduce((out, l) => out.concat(l.focus.map(f => {
      const it = s.items['focus:' + f.id], rc = s.items['recall:' + f.id];
      const backIn = DI.lessons.filter(x => x.recall.some(r => (r.focus || []).indexOf(f.id) >= 0)).map(x => x.id);
      const acc = (x) => x && x.hist.length ? x.hist.reduce((a, b) => a + b, 0) / x.hist.length : null;
      let status = 'new';
      if (it) status = rc ? (rc.hist[rc.hist.length - 1] ? 'stuck' : 'again') : 'notback';
      return { focus: f, lesson: l, first: acc(it), recall: acc(rc), status, backIn };
    })), []);
  };
})(typeof window !== 'undefined' ? window : globalThis);
