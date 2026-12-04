/* SOUND CODING — split a French word into letter groups and the sound each makes, to colour reading texts
   like « La lune en papier »: interesting letter groups (eau, ou, on, an, in, oi, ch, é…) take their sound's colour,
   silent letters are red and crossed out, simple letters stay plain.
   PH.sounds(word, next)  → [[letters, soundId]]  ('_' = silent), letters in the word's own spelling and case
   PH.soundHtml(word, next) → HTML; the colouring mode is chosen by a class on the container (see css: .rt-*)
   Hand-checked words in content/phonics-sounds.js win over the rules. Silent final letters come from PH.silent. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const PH = ARA.phonics;
  const V = 'aeiouyàâäéèêëîïôöûùüœ';
  const isV = (c) => !!c && V.indexOf(c) >= 0;
  const FRONT = 'eiyéèêëîï';
  const front = (ch) => !!ch && FRONT.indexOf(ch) >= 0;
  const SCHWA_MONO = new Set(['le', 'de', 'je', 'me', 'ce', 'ne', 'se', 'te', 'que']);
  const AY_MONO = new Set(['les', 'des', 'mes', 'tes', 'ses', 'ces', 'et']);
  const LL_L = new Set(['ville', 'villes', 'mille', 'village', 'villages', 'tranquille', 'tranquilles', 'million', 'millions', 'lilas']);
  const ONSET = new Set(['br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr', 'vr', 'bl', 'cl', 'fl', 'gl', 'pl']);
  const CONS_FAM = { b: 'b', d: 'd', f: 'f', k: 'k', l: 'l', m: 'm', n: 'n', p: 'p', r: 'r', t: 't', v: 'v', z: 'z', w: 'v', j: 'zh', q: 'k', x: 's' };

  // nasal vowel? (an/en/in/on/un… followed by a consonant other than n/m, or by the end of the word)
  const nasalNext = (w, k) => { const c = w[k]; return k >= w.length || (!isV(c) && c !== 'n' && c !== 'm' && c !== 'h'); };

  function rules(w) {
    const out = []; let i = 0; const n = w.length;
    const push = (len, id) => { out.push([w.substr(i, len), id]); i += len; };
    while (i < n) {
      const c = w[i], r = w.slice(i), prev = w[i - 1] || '', nx = w[i + 1] || '';
      // ----- letter groups (longest first) -----
      if (r.startsWith('eau')) { push(3, 'oh'); continue; }
      if (/^(ail|eil|euil|ouil)(le|les|l|$)/.test(r) || /^(ail|eil|ouil)l/.test(r)) {
        const v = r.startsWith('ouil') ? 'ou' : r.startsWith('euil') ? 'eu' : r[0]; // a / e / ou + ill
        const vid = v === 'ou' ? 'ou' : v === 'eu' ? 'euOpen' : v === 'a' ? 'a' : 'eh';
        push(v.length, vid);
        const ill = w.slice(i).match(/^(ill|il)/)[0]; push(ill.length, 'j'); continue;
      }
      if (r.startsWith('oin') && nasalNext(w, i + 3)) { push(3, 'oin'); continue; }
      if (r.startsWith('oi') || r.startsWith('oî')) { push(2, 'oi'); continue; }
      if (r.startsWith('oy')) { push(2, 'oi'); continue; }
      if (/^o[uùû]/.test(r)) { push(2, 'ou'); continue; }
      if (r.startsWith('au')) { push(2, 'oh'); continue; }
      if (/^(ain|aim|ein)/.test(r) && nasalNext(w, i + 3)) { push(3, 'in'); continue; }
      if (/^a[iî]/.test(r)) { push(2, i + 2 >= n ? 'ay' : 'eh'); continue; }
      if (r.startsWith('ei')) { push(2, 'eh'); continue; }
      if (/^(eu|œu)/.test(r)) { const after = w.slice(i + 2); push(2, /^(r|f|l|ne|ble|ple|ve)/.test(after) ? 'euOpen' : 'eu'); continue; }
      if (c === 'œ') { push(1, 'euOpen'); continue; }
      if (r.startsWith('ui') && prev !== 'q' && prev !== 'g') { push(2, 'wi'); continue; }
      if (/^(en|em)/.test(r) && (prev === 'i' || prev === 'é' || prev === 'y') && /^(ens?|ent?)$/.test(r) && (!/^ent$/.test(r) || PH.entKind(w) === 'in')) { push(2, 'in'); continue; }   // chien, bien, européen, vient
      if (/^(an|am|en|em)/.test(r) && nasalNext(w, i + 2)) { push(2, 'an'); continue; }
      if (/^(in|im|yn|ym)/.test(r) && nasalNext(w, i + 2)) { push(2, 'in'); continue; }
      if (/^(un|um)/.test(r) && nasalNext(w, i + 2) && i + 2 >= n - 1) { push(2, 'un'); continue; }
      if (/^(on|om)/.test(r) && nasalNext(w, i + 2)) { push(2, 'on'); continue; }
      if (r.startsWith('ill') && i > 0 && !isV(prev) && !LL_L.has(w)) { push(1, 'i'); push(2, 'j'); continue; }
      if (r.startsWith('ch')) { push(2, 'sh'); continue; }
      if (r.startsWith('ph')) { push(2, 'f'); continue; }
      if (r.startsWith('gn')) { push(2, 'gn'); continue; }
      if (r.startsWith('th')) { push(2, 't'); continue; }
      if (r.startsWith('qu')) { push(2, 'k'); continue; }
      if (r.startsWith('gu') && front(w[i + 2])) { push(2, 'g'); continue; }
      if (r.startsWith('ss')) { push(2, 's'); continue; }
      if (r.startsWith('sc') && front(w[i + 2])) { push(2, 's'); continue; }
      if (/^(ll|tt|pp|mm|nn|rr|ff|bb|dd)/.test(r)) { push(2, CONS_FAM[c]); continue; }
      if (r.startsWith('cc')) { push(2, 'k'); continue; }
      // ----- single letters -----
      if (c === 'é') { push(1, 'ay'); continue; }
      if (c === 'è' || c === 'ê' || c === 'ë') { push(1, 'eh'); continue; }
      if (c === 'a' || c === 'à' || c === 'â') { push(1, 'a'); continue; }
      if (c === 'i' && i > 0 && isV(nx) && !/^i(n|m)/.test(r)) { push(1, 'j'); continue; }               // papier, lumière, bien: i + vowel = y sound
      if (c === 'i' || c === 'î' || c === 'ï') { push(1, 'i'); continue; }
      if (c === 'u' || c === 'û' || c === 'ù') { push(1, 'u'); continue; }
      if (c === 'ô') { push(1, 'oh'); continue; }
      if (c === 'o') {
        const after = w.slice(i + 1);
        push(1, (!after || /^(s|t|ts|x|z|d|p)$/.test(after) || /^s[e]s?$/.test(after)) ? 'oh' : 'open'); continue;
      }
      if (c === 'y') { push(1, (isV(prev) || i === 0) && isV(nx) ? 'j' : 'i'); continue; }
      if (c === 'e') {
        const after = w.slice(i + 1);
        if (!after) { push(1, n <= 2 || SCHWA_MONO.has(w) ? 'schwa' : '_'); continue; }               // la lune: final e is silent
        if (AY_MONO.has(w)) { push(1, 'ay'); continue; }
        if (/^s$/.test(after) && n > 3) { push(1, '_'); continue; }                                   // les lunes: -es
        if (/^nt$/.test(after) && n > 4) { push(1, 'an'); continue; }                                 // (silent if a verb: see PH.silent)
        if (/^(r|z)$/.test(after) && n > 2) { push(1, 'ay'); continue; }                              // chanter, nez
        if (/^(t|ts)$/.test(after) && n > 2) { push(1, 'eh'); continue; }                             // billet
        if (after.length >= 2 && !isV(after[0]) && !isV(after[1]) && !ONSET.has(after.slice(0, 2)) && !/^(ch|ph|gn|th)/.test(after)) { push(1, 'eh'); continue; } // merci, elle, reste
        if (after.length === 1 && !isV(after) && /[lcfr]/.test(after)) { push(1, 'eh'); continue; }   // sel, avec, chef, mer
        push(1, 'schwa'); continue;                                                                    // petit, demain
      }
      // consonants
      if (c === 'c') { push(1, front(nx) ? 's' : 'k'); continue; }
      if (c === 'ç') { push(1, 's'); continue; }
      if (c === 'g') { push(1, front(nx) ? 'zh' : 'g'); continue; }
      if (c === 's') { push(1, isV(prev) && isV(nx) ? 'z' : 's'); continue; }
      if (c === 'h') { push(1, '_'); continue; }
      push(1, CONS_FAM[c] || (isV(c) ? 'a' : c));
    }
    return out;
  }

  // apply PH.silent (final letters, plural -s, -ent of verbs, h)
  function applySilent(groups, low, next) {
    const sil = PH.silent ? PH.silent(low, next) : [];
    let p = 0;
    const res = groups.map(([L, id]) => { const a = p, b = p + L.length; p = b; const isSil = sil.some(k => k >= a && k < b); return [L, isSil ? '_' : id]; });
    // i before a silent -ent is a plain i (ils rient, ils crient), not the « y » glide of bien / papier
    for (let k = 0; k < res.length - 1; k++) if (res[k][1] === 'j' && res[k][0].toLowerCase() === 'i' && res[k + 1][1] === '_' && /^e/i.test(res[k + 1][0])) res[k][1] = 'i';
    return linkTo(res, low, next);
  }
  /* Liaison with the next word, the same for rule-coded and hand-checked words:
     required → the final consonant is heard with its liaison sound (s / x / z → z, d / t → t, p → p);
     optional → shown as « liaison possible » ('opt', not crossed out, not coloured); none → unchanged. */
  const LIAISON_SOUND = { s: 'z', x: 'z', z: 'z', d: 't', t: 't', p: 'p' };
  function linkTo(res, low, next) {
    if (!next || res.length < 2) return res;
    const kind = PH.liaisonKind(low, next), last = res[res.length - 1];
    const ch = last[0].toLowerCase(), snd = LIAISON_SOUND[ch];
    if (!snd || last[0].length !== 1) return res;
    if (kind === 'req') last[1] = snd;
    else if (kind === 'opt' && last[1] === '_') last[1] = 'opt';
    return res;
  }

  function codeLower(low, next) {
    const W = ARA.soundWords || {};
    if (low === 'et') return [['e', 'ay'], ['t', '_']];
    if (low !== 'est' && !/^(les|des|mes|tes|ses|ces)$/.test(low) && W[low]) return linkTo(W[low].reduce((a, syl) => a.concat(syl), []).map(x => x.slice()), low, next);
    if (low === 'est') return [['e', 'eh'], ['s', '_'], ['t', PH.liaisonKind(low, next) === 'req' ? 't' : '_']];
    if (/^(les|des|mes|tes|ses|ces)$/.test(low)) return [[low[0], low[0] === 'c' ? 's' : CONS_FAM[low[0]] || low[0]], ['e', 'ay'], ['s', PH.liaisonKind(low, next) === 'req' ? 'z' : '_']];
    return applySilent(rules(low), low, next);
  }

  PH.sounds = function (word, next) {
    const clean = String(word).replace(/[.,!?;:«»"()…]/g, '');
    if (!clean) return [];
    const low = clean.toLowerCase().replace(/’/g, '\'');
    let groups = [];
    // elided prefix: l’, d’, j’, qu’, jusqu’, lorsqu’…
    const ap = low.indexOf('\'');
    if (ap > 0 && ap < low.length - 1) {
      const pre = low.slice(0, ap);
      groups = (pre === 'qu' ? [['qu', 'k']] : rules(pre)).concat([['\'', null]]);
      groups = groups.concat(codeLower(low.slice(ap + 1), next));
    } else if (low.indexOf('-') > 0) {
      low.split('-').forEach((part, k, all) => { if (k) groups.push(['-', null]); groups = groups.concat(codeLower(part, k < all.length - 1 ? all[k + 1] : next)); });
    } else groups = codeLower(low, next);
    // back to the word's own spelling (case, ’)
    let p = 0;
    return groups.map(([L, id]) => { const g = clean.substr(p, L.length); p += L.length; return [g, id]; });
  };

  // HTML for one word. Coloured only when the letters are a chart pair for that sound (not plain a, i, o, s…).
  PH.soundHtml = function (word, next) {
    const esc = ARA.util.esc, F = ARA.soundFamilies || {}, C = ARA.soundChart || {}, plain = ARA.soundPlain || [];
    const parts = PH.sounds(word, next);
    if (!parts.length) return esc(word);
    const html = parts.map(([L, id]) => {
      if (id === '_') return `<span class="ph-mute">${esc(L)}</span>`;
      if (id === 'opt') return `<span class="ph-opt" title="liaison possible">${esc(L)}</span>`;
      const low = L.toLowerCase();
      const row = C[id];
      if (id && row && row[0].split(' / ').indexOf(low) >= 0 && plain.indexOf(low) < 0 && F[id]) return `<span class="ph-c" data-fam="${id}" style="--ink:${F[id][2]}">${esc(L)}</span>`;
      return esc(L);
    }).join('');
    // keep anything the coder did not cover (punctuation glued to the word)
    const covered = parts.map(x => x[0]).join('');
    return covered.length < word.length ? html + esc(word.slice(word.indexOf(covered) + covered.length)) : html;
  };
  // HTML for the gap after a word: a liaison arc ‿ when the liaison is required (les‿enfants), else a space
  PH.linkHtml = (word, next) => PH.liaisonKind(word, next) === 'req' ? '<span class="ph-link" aria-hidden="true">‿</span>' : ' ';
  PH.isColoured = function (L, id) { const C = ARA.soundChart || {}, plain = ARA.soundPlain || [], low = String(L).toLowerCase(); return !!(id && id !== '_' && C[id] && C[id][0].split(' / ').indexOf(low) >= 0 && plain.indexOf(low) < 0); };
  // Sounds of a word for the word workshop: [{letters, id, key word}]
  PH.soundList = function (word, next) {
    const F = ARA.soundFamilies || {}, C = ARA.soundChart || {};
    return PH.sounds(word, next).filter(([L, id]) => id && id !== '_' && id !== 'opt').map(([L, id]) => ({ letters: L, id, ex: (C[id] && C[id][1]) || (F[id] && F[id][1]) || '', ink: F[id] ? F[id][2] : '#333' }));
  };
})(typeof window !== 'undefined' ? window : globalThis);
