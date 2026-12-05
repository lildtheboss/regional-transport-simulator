/* SKILL STRANDS (tutor-facing). Five skills tracked apart, so one does not hide another:
     decodage       reading the words (the reading ladder, phonics)
     comprehension  understanding what was read (reading questions, story order, instructions, reading a math problem)
     ecoute         understanding what was heard (anything the tutor read aloud with « Read it to me » on)
     expression     speaking and writing (the tutor's speaking marks, building and writing sentences)
     maths          the math itself
   A math problem read together still counts for math; a math miss that is not a reading error still counts as a
   correct reading of the problem. Only first attempts count (the same rule as every other item).
   Sources: s.skills.log (one event per first-try item, with the read-aloud flag), the reading-ladder log and the
   tutor's speaking marks. Items recorded before this existed are folded into s.skills.base once, so no history is lost. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const SK = ARA.skills = {};
  const U = ARA.util;

  SK.STRANDS = {
    decodage: { fr: 'Lire les mots', en: 'Decoding', how: 'Reading the words themselves: the reading ladder (read alone, or with help understanding only) and the sound games.' },
    comprehension: { fr: 'Comprendre un texte', en: 'Reading comprehension', how: 'Understanding what the child read: reading questions, story order, written instructions, and reading a math problem correctly.' },
    ecoute: { fr: 'Comprendre à l’oral', en: 'Listening', how: 'Understanding what was heard: every answer given while « Read it to me » is on in the tutor drawer.' },
    expression: { fr: 'Parler et écrire', en: 'Speaking & writing', how: 'Your speaking marks (independent = full credit, with help = half) and the sentences the child builds or writes.' },
    maths: { fr: 'Maths', en: 'Math', how: 'The math answer and the « how do you know? » step, whoever read the problem.' }
  };
  SK.ORDER = ['decodage', 'comprehension', 'ecoute', 'expression', 'maths'];

  /* A math wrong answer that comes from misreading the problem (answering another quantity, ignoring a condition,
     missing « en tout » / « de plus »), not from the operation. Options can also say so with err: 'read' | 'math'. */
  const READ_ERR = /^(Ça, (c’est|ce sont)|Tu as compté tou|Relis|« En tout »|Tu as fait une addition\. Pour « de plus|On ne met pas ensemble|On n’ajoute pas)/;
  SK.isReadError = (o) => !!o && !o.ok && (o.err ? o.err === 'read' : READ_ERR.test(o.hint || ''));

  /* The strand of an item key, or null (vocabulary items: colours, nouns, habitats… stay in the areas table). */
  SK.strandOf = function (key, aloud) {
    const kind = String(key).split(':')[0];
    let k = null;
    if (kind === 'phon') k = 'decodage';
    else if (kind === 'dlg') k = 'ecoute';                 // a scene the tutor plays: the child understood what was said
    else if (key === 'm:read' || kind === 'q' || kind === 'seq' || kind === 'route' || kind === 'det') k = 'comprehension';
    else if (kind === 'build' || kind === 'create' || kind === 'speak' || kind === 'write' || kind === 'retell') k = 'expression';
    else if (kind === 'm' || kind === 'num' || kind === 'graph') k = 'maths';
    // read aloud by the tutor: what would have been reading (or a written prompt) is listening
    if (aloud && k !== 'maths' && k !== 'expression') k = 'ecoute';
    return k;
  };

  const blank = () => ({ n: 0, right: 0 });
  SK.ensure = function (s) {
    if (s.skills && s.skills.log) return s.skills;
    const base = {}; SK.ORDER.forEach(k => { base[k] = blank(); });
    const items = s.items || {};
    Object.keys(items).forEach(key => {
      const k = SK.strandOf(key); if (!k) return;
      const h = items[key].hist || []; base[k].n += h.length; base[k].right += h.reduce((a, b) => a + b, 0);
    });
    s.skills = { since: new Date().toISOString(), base: base, log: [] };
    return s.skills;
  };

  /* The read-aloud switch (tutor drawer): on for today only, so silent reading stays the default. */
  SK.aloud = (s) => !!(s && s.readAloud && s.readAloud.on && s.readAloud.date === U.today());
  SK.setAloud = function (s, on) { s.readAloud = { on: !!on, date: U.today() }; if (ARA.store) ARA.store.save(); };

  /* One first-try item. Call BEFORE progress.record so a profile's first call folds only older history into base. */
  SK.item = function (s, key, ok, o) {
    const S = SK.ensure(s), aloud = o && o.aloud != null ? o.aloud : SK.aloud(s);
    const k = SK.strandOf(key, aloud); if (!k) return null;
    const e = { t: Date.now(), d: U.today(), k: k, ok: ok ? 1 : 0, key: String(key).slice(0, 40) };
    if (aloud) e.aloud = 1;
    S.log.push(e);
    while (S.log.length > 800) { const x = S.log.shift(); const b = S.base[x.k] = S.base[x.k] || blank(); b.n++; b.right += x.ok; }
    return e;
  };

  /* Every event of the five strands: [{ k, ok (0, 0.5 or 1), d, src }], oldest first (the folded base is apart). */
  SK.events = function (s) {
    const S = SK.ensure(s), out = [];
    S.log.forEach(e => out.push({ k: e.k, ok: e.ok, d: e.d, t: e.t, src: e.key }));
    // the reading ladder: decoding and comprehension kept apart by the kind of help
    const RD = ARA.reading, R = RD && s.reading && s.reading.log ? s.reading.log : [];
    R.forEach(e => {
      const t = Date.parse(e.t) || 0, d = e.date;
      if (e.aloud) { if (e.kind !== 'lesson') out.push({ k: 'ecoute', ok: e.tries ? 0 : 1, d, t, src: 'rd' }); return; }
      const help = e.help, res = e.res;
      // decoding: read alone, or only the meaning was explained → the words were read
      if (res === 'indep' || help === 'sense') out.push({ k: 'decodage', ok: 1, d, t, src: 'rd' });
      else if (help === 'words' || (res === 'miss' && e.rung <= 1)) out.push({ k: 'decodage', ok: 0, d, t, src: 'rd' });
      // comprehension (from ★★ up; lesson questions are already counted by their own item)
      if (e.kind !== 'lesson' && e.rung >= 1 && help !== 'words') {
        if (res === 'indep') out.push({ k: 'comprehension', ok: 1, d, t, src: 'rd' });
        else if (help === 'sense' || (res === 'miss' && e.rung >= 2)) out.push({ k: 'comprehension', ok: 0, d, t, src: 'rd' });
      }
    });
    // speaking: the tutor's marks
    (s.obs || []).forEach(o => {
      if (!o.mark || o.mark === 'cont') return;
      out.push({ k: 'expression', ok: o.mark === 'indep' ? 1 : o.mark === 'help' ? 0.5 : 0, d: o.date, t: Date.parse(o.t) || 0, src: 'mark' });
    });
    return out.sort((a, b) => a.t - b.t);
  };

  function classify(n, acc) { if (n < 3) return 'new'; if (acc >= 0.85) return 'solid'; if (acc >= 0.6) return 'progress'; return 'work'; }

  /* The five strands for one child. opts.since: 'YYYY-MM-DD' to count only from that day (no folded base then). */
  SK.report = function (s, opts) {
    opts = opts || {};
    const S = SK.ensure(s), ev = SK.events(s).filter(e => !opts.since || (e.d && e.d >= opts.since));
    return SK.ORDER.map(k => {
      const mine = ev.filter(e => e.k === k), b = opts.since ? blank() : (S.base[k] || blank());
      const n = b.n + mine.length, right = b.right + mine.reduce((a, e) => a + e.ok, 0);
      const recent = mine.slice(-10).map(e => e.ok), acc = n ? right / n : 0;
      // the trend: the last 10 against everything before
      const rAcc = recent.length ? recent.reduce((a, x) => a + x, 0) / recent.length : 0;
      const trend = recent.length >= 5 && n - recent.length >= 5 ? (rAcc - acc > 0.1 ? 'up' : acc - rAcc > 0.1 ? 'down' : 'flat') : null;
      return Object.assign({ id: k, n: n, right: right, acc: acc, status: classify(n, acc), recent: recent, trend: trend,
        last: mine.length ? mine[mine.length - 1].d : null }, SK.STRANDS[k]);
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
