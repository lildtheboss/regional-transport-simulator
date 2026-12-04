/* TAP-FOR-ENGLISH (tutor section only) and AUDIO (tutor section only).
   ARA.gloss.lookup(word) → English meaning, built from:
     1. content/adult/glossary.js (hand-written, wins on conflicts)
     2. every form of every verb in js/core/conjugate.js ("ferions" → "would do (faire, conditional, nous)")
     3. every noun / colour form in content/lexicon.js
   ARA.gloss.wrap(text) → HTML where each word is a tappable <span class="w">.
   ARA.audio.say(text) uses the browser's built-in French voice. It is never called on the children's screens. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const U = ARA.util;
  const GL = ARA.gloss = {};
  let auto = null;
  const norm = (w) => String(w || '').toLowerCase().replace(/’/g, '\'').replace(/^[«"“(\-–—\[+]+|[.,!?;:»"”)…\]]+$/g, '').trim();
  const PERSON = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];

  // Every analysis of a form is kept: "finis" → "finish — finir: present (je, tu) · simple past (je, tu)"
  function buildAuto() {
    const raw = {}; // form → { inf → {en, tags: {tense: [persons]} } }
    const put = (form, inf, en, tense, person) => {
      const k = norm(form); if (!k) return;
      const r = raw[k] = raw[k] || {};
      const v = r[inf] = r[inf] || { en: en, tags: {} };
      const t = v.tags[tense] = v.tags[tense] || [];
      if (person && t.indexOf(person) < 0) t.push(person);
    };
    const CJ = ARA.conj;
    if (CJ) {
      const T = [['present', 'present'], ['imparfait', 'imperfect'], ['futur', 'future'], ['conditionnel', 'conditional'], ['subjonctif', 'subjunctive'], ['passeSimple', 'simple past (literary)']];
      Object.keys(CJ.verbs).forEach(inf => {
        const v = CJ.verbs[inf];
        const en = v.en.replace(/^to /, '');
        put(inf, inf, v.en, 'infinitive');
        put(CJ.pp(v), inf, en, 'past participle');
        T.forEach(([fn, label]) => { (CJ[fn](v) || []).forEach((f, i) => put(f, inf, en, label, PERSON[i])); });
        put(CJ.participePresent(v), inf, en, 'present participle (-ing)');
        const im = CJ.imperatif(v); if (im) im.forEach(f => put(f, inf, en, 'imperative'));
      });
    }
    auto = {};
    Object.keys(raw).forEach(k => {
      auto[k] = Object.keys(raw[k]).map(inf => {
        const v = raw[k][inf];
        if (v.tags.infinitive) return v.en;
        return v.en + ' — ' + inf + ': ' + Object.keys(v.tags).slice(0, 3).map(t => t + (v.tags[t].length ? ' (' + v.tags[t].join(', ') + ')' : '')).join(' · ');
      }).join(' / ');
    });
    const add = (k, v) => { k = norm(k); if (k && !auto[k]) auto[k] = v; };
    const L = ARA.lex;
    if (L) {
      Object.keys(L.nouns).forEach(id => { const n = L.nouns[id]; if (n.en) { add(n.sg, n.en); add(n.pl, n.en + ' (plural)'); } });
      Object.keys(L.colors).forEach(id => { const c = L.colors[id]; ['m', 'f', 'mp', 'fp'].forEach(k => add(c[k], c.en)); });
    }
  }
  GL.lookup = function (word) {
    if (!auto) buildAuto();
    const w = norm(word);
    const G = ARA.glossary || {};
    if (!w) return null;
    if (G[w]) return G[w];
    if (auto[w]) return auto[w];
    if (/^\d+$/.test(w)) return 'the number ' + w;
    if (/-/.test(w)) { // inversion / hyphenated: "pouvez-vous", "a-t-elle"
      const parts = w.split('-').map(norm).filter(x => x && x !== 't');
      const gl = parts.map(p => G[p] || auto[p]);
      if (gl.every(Boolean)) return parts.map((p, i) => p + ' = ' + gl[i]).join(' · ');
    }
    return null;
  };
  // Split a text into word tokens; elided prefixes (l’, j’, qu’…) become their own tappable word
  GL.tokens = function (text) {
    const out = [];
    String(text).split(/(\s+)/).forEach(chunk => {
      if (!chunk) return;
      if (/^\s+$/.test(chunk)) { out.push({ s: chunk }); return; }
      const m = chunk.match(/^([«"“(—–\[+]*)(.*?)([.,!?;:»"”)…\]]*)$/);
      let core = m[2];
      if (!/[a-zà-ÿœæ]/i.test(core)) { out.push({ p: chunk }); return; }
      if (m[1]) out.push({ p: m[1] });
      if (ARA.glossary && ARA.glossary[norm(core)]) { out.push({ w: core }); if (m[3]) out.push({ p: m[3] }); return; }
      const el = core.match(/^((?:[ljdnmtsc]|qu|jusqu|lorsqu|puisqu)['’])(.+)$/i);
      if (el) { out.push({ w: el[1] }); core = el[2]; }
      if (core) out.push({ w: core });
      if (m[3]) out.push({ p: m[3] });
    });
    return out;
  };
  GL.wrap = function (text, cls) {
    return `<span class="fr ${cls || ''}">` + GL.tokens(text).map(t => t.s ? t.s : t.p ? U.esc(t.p) : `<span class="w" data-w="${U.esc(t.w)}">${U.esc(t.w)}</span>`).join('') + '</span>';
  };
  // One popover for the whole page (tutor section only)
  GL.bind = function (rootEl) {
    rootEl.addEventListener('click', (e) => {
      const w = e.target.closest('.w');
      if (!w || !rootEl.contains(w)) return;
      e.stopPropagation();
      GL.show(w);
    });
  };
  GL.show = function (el) {
    let pop = document.getElementById('glosspop');
    if (!pop) { pop = document.createElement('div'); pop.id = 'glosspop'; pop.className = 'glosspop'; document.body.appendChild(pop); document.addEventListener('click', (e) => { if (!e.target.closest('#glosspop') && !e.target.closest('.w')) pop.classList.remove('show'); }); }
    const word = el.dataset.w;
    const g = GL.lookup(word);
    pop.innerHTML = `<b>${U.esc(word)}</b> <button class="sayb mini" aria-label="écouter">🔊</button><div>${g ? U.esc(g) : '<span class="muted">(no entry)</span>'}</div>`;
    pop.querySelector('.sayb').onclick = (ev) => { ev.stopPropagation(); ARA.audio.say(word); };
    const r = el.getBoundingClientRect();
    pop.classList.add('show');
    const pw = Math.min(320, window.innerWidth - 16);
    pop.style.maxWidth = pw + 'px';
    pop.style.left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left + window.scrollX)) + 'px';
    pop.style.top = (r.bottom + window.scrollY + 6) + 'px';
  };

  // ---------- audio (tutor section only, on tap) ----------
  const AU = ARA.audio = {};
  AU.rate = 0.9;
  // Inside the Android app (android/), speech goes through Android's own text-to-speech (window.AndroidBridge).
  const bridge = () => typeof window !== 'undefined' && window.AndroidBridge;
  AU.available = () => typeof window !== 'undefined' && (!!bridge() || 'speechSynthesis' in window);
  /* AU.say(text, { rate, onWord(charIndex), onEnd }) — onWord follows the voice word by word: real word events
     when the device gives them (Web Speech boundary events; Android 8+ text-to-speech ranges), otherwise an
     estimate at the same speaking speed. Used for the tracking highlight in the story reader (only when the tutor
     turned on read-aloud for this child). */
  let track = null;
  function startTrack(text, rate, o) {
    const starts = []; text.replace(/\S+/g, (m, i) => { starts.push([i, m.length]); return m; });
    track = { o, starts, real: false, k: 0, timer: null };
    const t0 = track;
    const msPerChar = 72 / (rate / 0.9);                    // ≈ 160 words a minute at the normal rate
    const tick = () => {
      if (track !== t0 || t0.real) return;
      if (t0.k >= starts.length) { t0.timer = setTimeout(() => { if (track === t0 && !t0.real) AU._end(); }, 400); return; }
      const [i, len] = starts[t0.k++]; o.onWord(i);
      t0.timer = setTimeout(tick, 120 + len * msPerChar);
    };
    tick();
  }
  AU._range = function (start) { if (!track) return; track.real = true; clearTimeout(track.timer); track.o.onWord(start); };
  AU._end = function () { if (!track) return; const o = track.o; clearTimeout(track.timer); track = null; if (o.onEnd) o.onEnd(); };
  AU.stop = function () {
    AU._end();
    if (bridge()) { try { if (bridge().stop) bridge().stop(); } catch (e) { /* ignore */ } return; }
    try { if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  };
  AU.say = function (text, o) {
    o = o || {};
    const rate = o.rate || AU.rate, clean = String(text).replace(/___/g, '…');
    AU._end();
    if (bridge()) { try { bridge().speak(clean, rate); } catch (e) { /* ignore */ } if (o.onWord) startTrack(clean, rate, o); return; }
    if (!AU.available()) { if (ARA.widgets) ARA.widgets.toast(false, 'No French voice on this device'); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'fr-FR'; u.rate = rate;
      const vs = window.speechSynthesis.getVoices();
      const v = vs.find(x => /^fr[-_]FR/i.test(x.lang)) || vs.find(x => /^fr/i.test(x.lang));
      if (v) u.voice = v;
      if (o.onWord) {
        u.onboundary = (e) => { if (e.name && e.name !== 'word') return; AU._range(e.charIndex); };
        u.onend = u.onerror = () => AU._end();
      }
      window.speechSynthesis.speak(u);
      if (o.onWord) startTrack(clean, rate, o);
    } catch (e) { /* ignore */ }
  };
  AU.btn = (text, cls) => `<button class="sayb ${cls || ''}" data-say="${U.esc(text)}" aria-label="écouter">🔊</button>`;
  AU.bind = function (rootEl) {
    rootEl.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b && rootEl.contains(b)) { e.stopPropagation(); AU.say(b.dataset.say); } });
  };
})(typeof window !== 'undefined' ? window : globalThis);
