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
  let auto = null, autoV = null;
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
    auto = {}; autoV = raw;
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
    const K = ARA.glossKids || {};          // the children's word cards (their lessons also appear in the tutor's plans)
    if (K[w]) return K[w];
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

  /* ---------- A WORD IN ITS SENTENCE (the children's word card) ----------
     GL.meaning(words, i) → { fr, en } : the English meaning of words[i] in THIS sentence, short, meaning first.
       « Elle porte un manteau. » porte → is wearing        « Ferme la porte. » porte → door
       « Il y a un chat. » il / y / a → the whole expression « il y a » = there is
       « Elle met ses gants. » ses → her, gants → gloves
     words = the words of one sentence, in order (as written: « l’écharpe », « qu’est-ce » stay whole). */
  const low = (w) => String(w || '').toLowerCase().replace(/’/g, '\'').replace(/^[«"“(\-–—]+|[.,!?;:»"”)…]+$/g, '');
  const WHOLE = { 'aujourd\'hui': 'today', 'quelqu\'un': 'someone', 'd\'accord': 'okay' };
  const pieces = (w) => { const l = low(w); if (WHOLE[l]) return [l]; const m = l.match(/^((?:[ljdnmtsc]|qu|jusqu|lorsqu|puisqu|parce qu)')(.+)$/); return m ? [m[1], m[2]] : [l]; };
  const EXPR = [
    ['il y a', 'there is / there are'], ['il n\' y a pas', 'there is no'], ['y a-t-il', 'is there / are there'],
    ['qu\' est-ce que', 'what'], ['qu\' est-ce qu\'', 'what'], ['qu\' est-ce qui', 'what'], ['est-ce que', '(this makes it a question)'], ['est-ce qu\'', '(this makes it a question)'],
    ['qui suis-je', 'who am I?'], ['c\' est', 'it is / this is'], ['s\' il te plaît', 'please'], ['s\' il vous plaît', 'please'],
    ['côte à côte', 'side by side'], ['manque-t-il', 'is missing? (how many are missing)'], ['il en manque', 'some are missing'], ['il en reste', 'there are some left'], ['en tout', 'in all'], ['des parts égales', 'equal parts'], ['parts égales', 'equal parts'], ['a-t-elle raison', 'is she right?'], ['a raison', 'is right'], ['comme celle-là', 'like that one'], ['plus on', 'the more we'],
    ['à côté de', 'next to'], ['à côté d\'', 'next to'], ['à côté du', 'next to the'], ['en face de', 'opposite'], ['au revoir', 'goodbye'],
    ['parce que', 'because'], ['parce qu\'', 'because'], ['d\' abord', 'first'], ['tout à coup', 'suddenly'], ['tout de suite', 'right away'],
    ['il pleut', 'it is raining'], ['il neige', 'it is snowing'], ['quel temps fait-il', 'what is the weather like?'],
    ['il fait beau', 'the weather is nice'], ['il fait chaud', 'it is hot'], ['il fait très chaud', 'it is very hot'], ['il fait froid', 'it is cold'], ['il fait très froid', 'it is very cold'], ['il fait gris', 'it is grey outside'], ['il fait du vent', 'it is windy'], ['il fait du soleil', 'it is sunny'],
    ['a besoin de', 'needs'], ['a besoin d\'', 'needs'], ['a froid', 'is cold'], ['a très froid', 'is very cold'], ['a chaud', 'is hot'], ['a faim', 'is hungry'], ['a soif', 'is thirsty'], ['a peur', 'is afraid'],
    ['j\' ai froid', 'I am cold'], ['j\' ai chaud', 'I am hot'], ['j\' ai faim', 'I am hungry'], ['j\' ai soif', 'I am thirsty'],
    ['oh là là', 'oh dear!'], ['combien de', 'how many'], ['combien d\'', 'how many'], ['de quelle couleur', 'what colour'],
    ['en premier', 'first'], ['en dernier', 'last'], ['à la fin', 'in the end'], ['tout le monde', 'everyone'], ['quelque chose', 'something'],
    ['grâce à', 'thanks to'], ['grâce au', 'thanks to the'], ['il faut', 'you have to'], ['faut-il', 'do you have to'], ['il reste', 'there is … left'], ['il manque', 'there is … missing'],
    ['lunettes de soleil', 'sunglasses'], ['tu peux m\' aider', 'can you help me?'], ['se promène', 'is walking around'], ['se promener', 'to go for a walk'], ['s\' est passé', 'happened'],
    ['le même', 'the same'], ['la même', 'the same'], ['les mêmes', 'the same'], ['pas maintenant', 'not now'], ['rien du tout', 'nothing at all'], ['un seul', 'only one'], ['une seule', 'only one'],
    ['vers le haut', 'upwards'], ['par la fenêtre', 'out of the window'], ['a goûté', 'tasted'], ['a fait', 'made'], ['a marché', 'walked'], ['a emporté', 'carried away'], ['a rangé', 'put away'], ['a joué', 'played'], ['a cherché', 'looked for'], ['a tout retrouvé', 'found everything again'],
    ['l\' heure du goûter', 'snack time'], ['jusqu\' au', 'as far as the'], ['jusqu\' à', 'as far as'], ['pour qui', 'for whom'], ['à qui', 'to whom'], ['un peu', 'a little'], ['bien sûr', 'of course']
  ].map(([fr, en]) => ({ p: fr.split(' '), en }));
  const SUBJ = { je: '1s', 'j\'': '1s', tu: '2s', il: '3s', elle: '3s', on: '3s', nous: '1p', vous: '2p', ils: '3p', elles: '3p' };
  const FEM = /^(elle|elles|inès|lila|madame|mamie|jo|lina|maman|fille)$/, MASC = /^(il|ils|sami|léo|karim|paul|monsieur|moustache|pompon|papa|garçon)$/;
  const DET = /^(le|la|les|l'|un|une|des|du|de|d'|au|aux|ce|cet|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|à|sur|sous|dans|devant|derrière|quel|quelle|chaque)$/;
  const AUX = /^(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)$/;
  const PAST = { find: 'found', put: 'put', take: 'took', give: 'gave', see: 'saw', go: 'went', 'do': 'did', make: 'made', eat: 'ate', come: 'came', say: 'said', have: 'had', be: 'was', read: 'read', write: 'wrote', hide: 'hid', lose: 'lost', leave: 'left', buy: 'bought', sell: 'sold', bring: 'brought', run: 'ran', sleep: 'slept', fall: 'fell', hear: 'heard', hold: 'held', keep: 'kept', know: 'knew', think: 'thought', tell: 'told', wear: 'wore', win: 'won', get: 'got', drink: 'drank', sing: 'sang', sit: 'sat', stand: 'stood', 'catch': 'caught', choose: 'chose', draw: 'drew', forget: 'forgot', meet: 'met', send: 'sent', speak: 'spoke', 'throw': 'threw', understand: 'understood', wake: 'woke', begin: 'began', 'break': 'broke', build: 'built', cut: 'cut', feel: 'felt', fly: 'flew', grow: 'grew', pay: 'paid', ride: 'rode', swim: 'swam', teach: 'taught', become: 'became', can: 'could', want: 'wanted' };
  const first = (en) => String(en || '').replace(/^to /, '').split(/[,;/]/)[0].trim();
  const infl = (sense, fn) => { const ws = sense.split(' '); ws[0] = fn(ws[0]); return ws.join(' '); };
  const s3 = (v) => ({ have: 'has', be: 'is', 'do': 'does', go: 'goes', can: 'can', must: 'must' })[v] || (/(s|sh|ch|x|z|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's');
  const past = (v) => PAST[v] || (/e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed');
  const PLUR = { fish: 'fish', mouse: 'mice', sheep: 'sheep', scarf: 'scarves', 'winter hat': 'winter hats' };
  const plur = (en) => PLUR[en] || (/s$/.test(en) ? en : /(sh|ch|x|o)$/.test(en) ? en + 'es' : /[^aeiou]y$/.test(en) ? en.slice(0, -1) + 'ies' : en + 's');
  const brief = (g) => { let s = String(g || '').split(' — ')[0].replace(/\s*\([^)]*\)/g, '').split(' / ')[0].trim(); const parts = s.split(/,\s*/); return parts.slice(0, 2).join(', '); };
  const CLOTHES = () => { const o = {}; const L = ARA.lex; if (L) Object.keys(L.nouns).forEach(id => { const n = L.nouns[id]; if (n.cat === 'vet' || n.cat === 'acc') { o[low(n.sg)] = 1; o[low(n.pl)] = 1; } }); return o; };
  let clothes = null, nounForms = null;
  function nounEn(l) {
    if (!nounForms) { nounForms = {}; const L = ARA.lex; if (L) Object.keys(L.nouns).forEach(id => { const n = L.nouns[id]; if (!n.en || id.charAt(0) === '_') return; const many = !!(n.plOnly || n.pair); nounForms[low(n.pl)] = many ? n.en : plur(n.en); if (!nounForms[low(n.sg)] || !many) nounForms[low(n.sg)] = many ? n.en.replace(/s$/, '') : n.en; if (many) nounForms[low(n.pl)] = n.en; }); }
    return nounForms[l] || null;
  }
  const isVerb = (l) => { if (!auto) buildAuto(); const v = autoV[l]; return !!v && Object.keys(v).some(inf => !v[inf].tags.infinitive || Object.keys(v[inf].tags).length > 1); };
  function subject(flat, k) {
    // who does the action: look left in the sentence
    let owner = null, person = null;
    for (let j = k - 1; j >= 0; j--) {
      const x = flat[j].l;
      if (SUBJ[x] && !person) person = SUBJ[x];
      if (!owner && FEM.test(x)) owner = 'f'; if (!owner && MASC.test(x)) owner = 'm';
      if (person && owner) break;
    }
    return { person, owner };
  }
  function verbEn(l, flat, k) {
    if (!auto) buildAuto();
    const V = autoV[l] || (VERBH[l] ? { [VERBH[l][0]]: { en: VERBH[l][1], tags: { present: ['il/elle'], imperative: [] } } } : null); if (!V) return null;
    const inf = Object.keys(V)[0], v = V[inf], tags = v.tags, sense = first(v.en), S = subject(flat, k);
    // « Les gens marchent » : no pronoun, but the form itself says who (ils / elles)
    if (!S.person && tags.present && tags.present.length && tags.present.indexOf('il/elle') < 0) S.person = tags.present.indexOf('ils/elles') >= 0 ? '3p' : tags.present.indexOf('nous') >= 0 ? '1p' : tags.present.indexOf('vous') >= 0 ? '2p' : '2s';
    const prev = k > 0 ? flat[k - 1].l : '', nextN = flat.slice(k + 1, k + 5).map(x => x.l);
    clothes = clothes || CLOTHES();
    const wearing = nextN.some(x => clothes[x]) && !flat.slice(k + 1, k + 8).some(x => /^(dans|sur|sous|devant|derrière)$/.test(x.l));
    const be = S.person === '1s' ? 'am' : (S.person === '2s' || S.person === '1p' || S.person === '2p' || S.person === '3p') ? 'are' : 'is';
    if (tags.infinitive && Object.keys(tags).length === 1) return 'to ' + (inf === 'mettre' && wearing ? 'put on' : sense);
    if (tags['past participle'] && AUX.test(prev)) return infl(sense, past);
    const lead = k === 0 || /[.!?:]$/.test(flat[k - 1].raw || '') || (!S.person && !flat.slice(0, k).some(x => /^[a-zà-ÿ]/.test(x.l) && !DET.test(x.l) && !/^(et|puis|mais|ensuite|maintenant|alors)$/.test(x.l)) && k <= 1 && !/^[A-ZÀ-Ý]/.test(flat[0].raw || ''));
    if (inf === 'porter') { const w = wearing || !nextN.some(x => /^(panier|sac|boîte|cadeau|livre)$/.test(x)); if (lead && tags.imperative) return w ? 'wear' : 'carry'; return be + (w ? ' wearing' : ' carrying'); }
    if (inf === 'mettre') { const base = wearing ? 'put on' : 'put'; if (lead && tags.imperative) return base; return (S.person && S.person !== '3s') ? base : wearing ? 'puts on' : 'puts'; }
    if (tags.present || tags.imperative) {
      if (lead && tags.imperative) return sense;
      if (S.person && S.person !== '3s') return sense;
      return infl(sense, s3);
    }
    if (tags.imperfect) return (be === 'am' || be === 'is' ? 'was ' : 'were ') + infl(sense, x => /e$/.test(x) ? x.slice(0, -1) + 'ing' : x + 'ing');
    if (tags.future) return 'will ' + sense;
    if (tags.conditional) return 'would ' + sense;
    return sense;
  }
  const FIX = { le: 'the', la: 'the', les: 'the', 'l\'': 'the', un: 'a', une: 'a', des: 'some', du: 'some / of the', de: 'of', 'd\'': 'of', au: 'to the / at the', aux: 'to the', 'à': 'to / at',
    et: 'and', ou: 'or', 'où': 'where', mais: 'but', est: 'is', a: 'has', sont: 'are', ont: 'have', suis: 'am', es: 'are', ai: 'have', as: 'have', y: 'there', en: 'in / some', qui: 'who', que: 'that / what', 'qu\'': 'that / what',
    il: 'he / it', elle: 'she / it', ils: 'they', elles: 'they', on: 'we / people', je: 'I', 'j\'': 'I', tu: 'you', nous: 'we', vous: 'you', me: 'me', 'm\'': 'me', te: 'you', 't\'': 'you', se: 'himself / herself', 's\'': 'himself / herself', 'c\'': 'it / this', ce: 'this',
    mon: 'my', ma: 'my', mes: 'my', ton: 'your', ta: 'your', tes: 'your', notre: 'our', nos: 'our', votre: 'your', vos: 'your', leur: 'their', leurs: 'their',
    pas: 'not', ne: 'not', 'n\'': 'not', plus: 'more', 'très': 'very', sur: 'on', sous: 'under', dans: 'in', devant: 'in front of', 'derrière': 'behind', avec: 'with', pour: 'for', puis: 'then', ensuite: 'next', maintenant: 'now', aussi: 'also',
    oui: 'yes', non: 'no', vrai: 'true', faux: 'false', voici: 'here is', 'voilà': 'there it is', lit: 'bed', place: 'town square', ferme: 'farm', porte: 'door', montre: 'watch', marche: 'step', laisse: 'leash' };
  const VERBH = { ferme: ['fermer', 'close'], fermes: ['fermer', 'close'], lit: ['lire', 'read'], place: ['placer', 'put'], montre: ['montrer', 'show'], marche: ['marcher', 'walk'], laisse: ['laisser', 'leave'] };
  const HOMO = { porte: 1, portes: 1, ferme: 1, lit: 1, place: 1, montre: 1, marche: 1, laisse: 1, livre: 0, range: 0, cache: 0, joue: 0, court: 0 };
  function one(flat, k) {
    const l = flat[k].l, prev = k > 0 ? flat[k - 1].l : '', prev2 = k > 1 ? flat[k - 2].l : '', next = k + 1 < flat.length ? flat[k + 1].l : '';
    const G = ARA.glossary || {};
    const S = subject(flat, k);
    if (WHOLE[l]) return WHOLE[l];
    if (/^(son|sa|ses)$/.test(l)) return S.owner === 'f' ? 'her' : S.owner === 'm' ? 'his' : 'his / her';
    if (/^(le|la|les|l')$/.test(l)) {   // « Elle la met dans son sac » : la = it
      const subjBefore = !!SUBJ[prev] || prev === 'ne' || (/^[A-ZÀ-Ý]/.test((flat[k - 1] || {}).raw || '') && !DET.test(prev) && !isVerb(prev) && !VERBH[prev]);
      if (k > 0 && subjBefore && isVerb(next) && !nounEn(next)) return l === 'les' ? 'them' : 'it';
      if (k > 0 && subjBefore && isVerb(next) && nounEn(next) === null) return l === 'les' ? 'them' : 'it';
      if (k > 0 && (!!SUBJ[prev] || prev === 'ne') && HOMO[next] != null) return l === 'les' ? 'them' : 'it';
      return 'the';
    }
    if (HOMO[l] === 1) {   // door / is wearing, bed / reads, farm / closes…
      const afterPron = /^(le|la|les|l')$/.test(prev) && (!!SUBJ[prev2] || prev2 === 'ne');
      if (DET.test(prev) && !afterPron) return FIX[l] + (l === 'portes' ? 's' : '');
      if (l === 'portes' && DET.test(prev)) return 'doors';
      return verbEn(l, flat, k) || FIX[l];
    }
    if (/^rangées?$/.test(l) && (/^\d+$/.test(prev) || (prev === 'a' && prev2 === 'y') || /^(une|la|les|des|de|d'|deux|trois|quatre|cinq|six|seule|chaque|cette)$/.test(prev))) return l === 'rangée' ? 'row' : 'rows';   // « une rangée de chaises » (« la chambre est rangée » = tidy)
    if (l === 'fait' && prev === 'il') return 'it is (weather)';
    if (l === 'va' && autoV[next] && Object.keys(autoV[next]).some(inf => autoV[next][inf].tags.infinitive)) return 'is going to';
    const K = ARA.glossKids || {}; if (K[l]) return K[l];
    if (FIX[l] && HOMO[l] == null) return FIX[l];
    const n = nounEn(l); if (n && !(isVerb(l) && SUBJ[prev])) return n;
    if (ARA.soundGloss && ARA.soundGloss[l] && !G[l]) return ARA.soundGloss[l];
    if (G[l]) { if (isVerb(l) && !/^(est|a|sont|ont|suis|es|ai|as|va|vont|fait|peut|veut|dit)$/.test(l)) { const v = verbEn(l, flat, k); if (v) return v; } return brief(G[l]); }
    const v = verbEn(l, flat, k); if (v) return v;
    const g = GL.lookup(l); if (g) return brief(g);
    // « neuves », « cassées », « longues » : try the word without its feminine / plural ending
    const tries = [l.replace(/s$/, ''), l.replace(/es$/, ''), l.replace(/e$/, ''), l.replace(/x$/, ''), l.replace(/ves$/, 'f').replace(/ve$/, 'f'), l.replace(/euses?$/, 'eux'), l.replace(/elles?$/, 'el'), l.replace(/ées?$/, 'é'), l.replace(/és$/, 'é')].filter(x => x !== l && x.length > 2);
    for (const x of tries) { const m = K[x] || nounEn(x) || (G[x] && brief(G[x])) || (GL.lookup(x) && brief(GL.lookup(x))); if (m) return m; }
    if (/^[A-ZÀ-Ý]/.test(flat[k].raw || '')) return flat[k].raw.replace(/[.,!?;:]/g, '') + ' (a name)';
    return null;
  }
  GL.meaning = function (words, i) {
    if (!auto) buildAuto();
    const flat = []; words.forEach((w, wi) => pieces(w).forEach(pc => flat.push({ l: pc, wi: wi, raw: w })));
    const mine = flat.map((x, k) => k).filter(k => flat[k].wi === i);
    if (!mine.length) return null;
    const span = (a, b) => words.slice(flat[a].wi, flat[b].wi + 1).join(' ');
    // 1. a whole expression (longest first)
    let best = null;
    EXPR.forEach(E => { for (let a = 0; a + E.p.length <= flat.length; a++) { if (E.p.every((x, j) => flat[a + j].l === x) && mine.some(k => k >= a && k < a + E.p.length) && (!best || E.p.length > best.n)) best = { n: E.p.length, fr: span(a, a + E.p.length - 1), en: E.en }; } });
    if (best) return { fr: best.fr, en: best.en };
    // 1b. the people (and pets) of the neighbourhood: a name is a name
    const NAMES = { jo: 'Jo', sami: 'Sami', 'inès': 'Inès', 'léo': 'Léo', lila: 'Lila', karim: 'Karim', paul: 'Paul', lina: 'Lina', moustache: 'Moustache', pompon: 'Pompon' };
    const lw = low(words[i]);
    if (NAMES[lw] && /^[A-ZÀ-Ý]/.test(words[i]) && i > 0) {
      const prev = low(words[i - 1]), title = { mamie: 'Grandma', madame: 'Mrs', monsieur: 'Mr' }[prev];
      return title ? { fr: words[i - 1] + ' ' + words[i], en: title + ' ' + NAMES[lw] + ' (a name)' } : { fr: words[i], en: NAMES[lw] + (lw === 'moustache' || lw === 'pompon' ? ' (a pet’s name)' : ' (a name)') };
    }
    if (NAMES[lw] && /^[A-ZÀ-Ý]/.test(words[i]) && lw !== 'moustache') return { fr: words[i], en: NAMES[lw] + ' (a name)' };
    if (/^(mamie|madame|monsieur)$/.test(lw) && words[i + 1] && NAMES[low(words[i + 1])]) return { fr: words[i] + ' ' + words[i + 1], en: { mamie: 'Grandma', madame: 'Mrs', monsieur: 'Mr' }[lw] + ' ' + NAMES[low(words[i + 1])] + ' (a name)' };
    // 2. ne … pas / ne … plus / ne … jamais / ni … ni
    const kNe = flat.findIndex(x => x.l === 'ne' || x.l === 'n\''), NEG = { pas: 'not', plus: 'no longer', jamais: 'never', rien: 'nothing', ni: 'neither … nor' };
    if (kNe >= 0) { const kP = flat.findIndex((x, k) => k > kNe && k <= kNe + 5 && NEG[x.l]); if (kP >= 0 && mine.some(k => k === kP || (k === kNe && flat[kNe].l === 'ne'))) return { fr: 'ne … ' + flat[kP].l, en: NEG[flat[kP].l] }; }
    // 3. the word itself (with its elided little word: l’écharpe → the scarf, j’adore → I love, n’est → is not)
    if (mine.length === 2) {
      const pre = flat[mine[0]].l, core = one(flat, mine[1]);
      if (core == null) return { fr: words[i], en: null };
      const en = pre === 'l\'' ? (/^(it|them|the)\b/.test(core) ? core : 'the ' + core) : pre === 'j\'' ? 'I ' + core.replace(/^(is|am|are) /, 'am ').replace(/^has$/, 'have') : pre === 'n\'' ? core + ' … not' : pre === 'd\'' ? core : pre === 'c\'' ? 'it ' + core : pre === 'm\'' ? core + ' me' : pre === 't\'' ? core + ' you' : core;
      return { fr: words[i], en };
    }
    return { fr: words[i], en: one(flat, mine[0]) };
  };
})(typeof window !== 'undefined' ? window : globalThis);
