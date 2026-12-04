/* Visual phonics supports (tutor-controlled, never automatic, never audio).
   - syllables(word): written-syllable chunks (la·pin, cha·peau, gre·nouil·le)
   - silent(word, nextWord): indexes of letters that are silent IN THIS CONTEXT.
     Liaison (see PH.liaisonKind): only a REQUIRED liaison (les‿enfants, un petit‿ami, ils‿ont) keeps the final
     consonant; an optional one (ils parlent‿avec) stays silent here and is shown as « liaison possible » by
     js/core/sounds.js; a forbidden one (un chat / orange, et / un, les / hérissons) stays silent.
     -ent: silent in verbs (ils parlent, ils arrivent — the whole ending), pronounced « an » in words such as
     souvent, moment, le vent (see ENT_PRON), « in » in vient / tient.
   Add exceptions or overrides in content/phonics-overrides.js. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const PH = ARA.phonics = {};
  const OV = () => (ARA.phonicsOverrides || { syll: {}, silent: {}, verbs3pl: [] });

  const VOW = 'aeiouyàâäéèêëîïôöûùüœ';
  const isV = (ch) => VOW.indexOf(ch) >= 0;
  const INSEP2 = ['l', 'r'];
  const INSEP1 = ['b', 'c', 'd', 'f', 'g', 'k', 'p', 't', 'v', 'ch', 'ph', 'th'];

  function units(w) {
    // Break a lowercase word into grapheme units {s, v}
    const out = [];
    let i = 0;
    while (i < w.length) {
      const c = w[i], n = w[i + 1] || '', n2 = w[i + 2] || '';
      if ((c === 'c' || c === 'p' || c === 't') && n === 'h') { out.push({ s: c + n, v: false }); i += 2; continue; }
      if (c === 'g' && n === 'n') { out.push({ s: 'gn', v: false }); i += 2; continue; }
      if (c === 'q' && n === 'u') { out.push({ s: 'qu', v: false }); i += 2; continue; }
      if (c === 'g' && n === 'u' && 'eiéèêy'.indexOf(n2) >= 0 && n2) { out.push({ s: 'gu', v: false }); i += 2; continue; }
      if (c === 'y' && out.length && out[out.length - 1].v && isV(n)) { out.push({ s: 'y', v: false }); i += 1; continue; }
      if (isV(c)) {
        // vowel run, with a few hiatus splits
        let s = c; i++;
        while (i < w.length && isV(w[i])) {
          const prev = s[s.length - 1], cur = w[i];
          if (cur === 'ï' || cur === 'ë') break;
          if (prev === 'é' && cur !== 'e') break;
          if (cur === 'é' && (prev === 'o' || prev === 'a')) break;
          if (cur === 'y' && isV(w[i + 1] || '')) break;
          s += cur; i++;
        }
        out.push({ s: s, v: true });
        continue;
      }
      out.push({ s: c, v: false }); i++;
    }
    return out;
  }

  function syllRaw(w) {
    const u = units(w);
    const vIdx = u.map((x, i) => x.v ? i : -1).filter(i => i >= 0);
    if (vIdx.length <= 1) return [w];
    const cuts = []; // unit index where a new syllable starts
    for (let k = 0; k < vIdx.length - 1; k++) {
      const a = vIdx[k], b = vIdx[k + 1];
      const cs = b - a - 1;
      if (cs === 0) cuts.push(b);
      else if (cs === 1) cuts.push(a + 1);
      else {
        const c1 = u[b - 2].s, c2 = u[b - 1].s;
        if (INSEP2.indexOf(c2) >= 0 && INSEP1.indexOf(c1) >= 0) cuts.push(b - 2);
        else cuts.push(b - 1);
      }
    }
    const parts = []; let cur = '';
    u.forEach((x, i) => { if (cuts.indexOf(i) >= 0) { parts.push(cur); cur = ''; } cur += x.s; });
    parts.push(cur);
    return parts;
  }

  // Map chunks computed on the lowercase word back onto the original spelling.
  function mapCase(orig, chunks) {
    const out = []; let p = 0;
    chunks.forEach(c => { out.push(orig.substr(p, c.length)); p += c.length; });
    return out;
  }

  PH.syllables = function (word) {
    const clean = word.replace(/[.,!?;:«»"()]/g, '');
    const low = clean.toLowerCase();
    const ov = OV().syll[low];
    if (ov) return mapCase(clean, ov.split('·'));
    // apostrophe prefix (l', d', j', qu')
    const ap = low.search(/['’]/);
    if (ap >= 0 && ap < low.length - 1) {
      const pre = clean.slice(0, ap + 1), rest = clean.slice(ap + 1);
      const r = PH.syllables(rest);
      r[0] = pre + r[0];
      return r;
    }
    if (low.indexOf('-') > 0) {
      const bits = clean.split('-');
      let res = [];
      bits.forEach((b, i) => { const s = PH.syllables(b); if (i < bits.length - 1) s[s.length - 1] += '-'; res = res.concat(s); });
      return res;
    }
    return mapCase(clean, syllRaw(low));
  };

  // ---------- silent letters ----------
  const NEVER = new Set(['six', 'dix', 'huit', 'cinq', 'neuf', 'plus', 'tous', 'ours', 'os', 'bus', 'fils', 'tennis', 'cactus', 'maïs', 'as', 'hélas', 'iris', 'lys', 'mars', 'sens', 'ananas', 'oasis', 'autobus', 'atlas', 'bonus', 'virus', 'campus', 'express', 'vis', 'jadis', 'gratis', 'short', 'net', 'but', 'chut', 'zut', 'ouest', 'sud', 'basket', 'test', 'toast', 'gaz', 'quiz', 'jazz', 'cap', 'stop', 'top', 'ketchup', 'index', 'lynx', 'fax', 'box', 'un', 'on', 'en', 'vingt', 'cent', 'mer', 'fer', 'hiver', 'cher', 'super', 'hamster', 'hier', 'fier', 'ver', 'est-ce', 'quatre-vingts']);
  const DICT = {
    'et': [1], 'est': [1, 2], 'sept': [2], 'temps': [3, 4], 'monsieur': [7], 'œufs': [2, 3], 'bœufs': [2, 3],
    'vingt': [3], 'doigt': [3, 4], 'corps': [3, 4], 'poids': [3, 4]
  };
  const C_SILENT = new Set(['blanc', 'banc', 'franc', 'tronc', 'flanc', 'porc', 'estomac', 'tabac']);
  const G_SILENT = new Set(['long', 'rang', 'sang', 'étang', 'poing', 'hareng']);
  const P_SILENT = new Set(['loup', 'beaucoup', 'trop', 'drap', 'champ', 'coup', 'sirop', 'galop', 'camp']);
  const L_SILENT = new Set(['gentil', 'outil', 'fusil', 'persil', 'sourcil']);
  const ER_PRON = new Set(['mer', 'fer', 'hiver', 'cher', 'ver', 'super', 'hamster', 'cancer', 'enfer', 'amer', 'laser', 'poster', 'hier', 'fier', 'revolver', 'tender', 'leader', 'cuiller']);
  const T_EXC = new Set(['huit', 'sept', 'net', 'but', 'chut', 'zut', 'short', 'basket', 'ouest', 'test', 'toast', 'est', 'août', 'brut', 'kit', 'mat']);
  const D_EXC = new Set(['sud', 'david', 'bled']);
  const NO_LIAISON = new Set(['et']);
  const H_ASP = /^(hérisson|hibou|hiboux|haricot|hamster|héros|haut|hache|halte|hall|hasard|honte|huit|hockey|hotte|housse|hangar|harpe|hutte|homard|hublot|hurl|héron|hêtre|haie|hareng|hanche|héro)/;
  const NO_LIAISON_NEXT = /^(onze|onzième|oui|ouistiti|yaourt|yoga|yo-yo|yoyo|uhlan)/;

  function startsWithVowelSound(w) {
    if (!w) return false;
    const low = w.toLowerCase().replace(/^[«"(]/, '').replace(/’/g, "'");
    if (NO_LIAISON_NEXT.test(low)) return false;
    if (/^h/.test(low)) return !H_ASP.test(low);
    return isV(low[0]);
  }
  PH.vowelStart = startsWithVowelSound;

  /* -ent at the end of a word. 'verb' = the whole -ent is silent (ils parlent); 'an' = pronounced, t silent
     (souvent, le vent, un moment); 'in' = vient / tient (t silent). Unknown -ent words of 5+ letters are
     treated as verbs: in these texts they nearly always are (add real exceptions to ENT_PRON). */
  const ENT_PRON = new Set(['moment', 'client', 'comment', 'vent', 'présent', 'souvent', 'argent', 'récent', 'accident',
    'urgent', 'patient', 'impatient', 'parent', 'grand-parent', 'accent', 'absent', 'content', 'mécontent', 'dent', 'cent',
    'lent', 'serpent', 'talent', 'agent', 'sergent', 'président', 'intelligent', 'excellent', 'prudent', 'violent',
    'innocent', 'différent', 'évident', 'orient', 'occident', 'continent', 'adolescent', 'couvent', 'équivalent',
    'fréquent', 'insolent', 'pourcent', 'torrent', 'transparent', 'apparent', 'compétent', 'décent', 'permanent',
    'précédent', 'résident', 'strident', 'turbulent', 'ingrédient', 'quotient', 'trident', 'régent', 'silencieusement',
    'entent', 'pendant', 'onguent', 'aimant']);
  const MENT_VERBS = new Set(['aiment', 'dorment', 'endorment', 'ferment', 'enferment', 'allument', 'rallument', 'fument',
    'parfument', 'impriment', 'suppriment', 'expriment', 'animent', 'abîment', 'calment', 'riment', 'sèment', 'nomment',
    'consomment', 'gomment', 'affirment', 'confirment', 'forment', 'transforment', 'informent', 'réclament', 'proclament',
    'exclament', 'germent', 'arment', 'désarment', 'alarment', 'charment', 'rament', 'résument', 'assument', 'chôment',
    'embaument', 'priment', 'déforment', 'enrhument']);
  const IENT_IN = /^(re|de|sou|con|ob|appar|main|pré|inter|sur|ad|par|ab|dé|re)?(v|t)ient$/;
  PH.entKind = function (low) {
    if (!/ent$/.test(low)) return null;
    if (/aient$/.test(low)) return 'verb';
    if (IENT_IN.test(low)) return 'in';
    if ((OV().verbs3pl || []).indexOf(low) >= 0 || MENT_VERBS.has(low)) return 'verb';
    if (ENT_PRON.has(low) || /ment$/.test(low) || low.length <= 4) return 'an';
    return 'verb';
  };

  /* Liaison between this word and the next: 'req' (required: determiners, subject pronouns, adjectives before
     the noun, short prepositions/adverbs — les‿enfants, ils‿ont, un petit‿ami, dans‿une), 'opt' (optional: verbs
     and a few adverbs — ils parlent‿avec, nous avons‿un, pas‿encore), or 'none' (forbidden or not possible:
     after et, after a singular noun such as chat, before an h aspiré, ours / bus whose s is always heard). */
  const LIAISON_REQ = new Set(['les', 'des', 'mes', 'tes', 'ses', 'ces', 'aux', 'nos', 'vos', 'leurs', 'aucun', 'deux',
    'trois', 'six', 'dix', 'vingt', 'cent', 'quels', 'quelles', 'quelques', 'plusieurs', 'certains', 'certaines', 'toutes',
    'autres', 'ils', 'elles', 'on', 'nous', 'vous', 'en', 'dans', 'chez', 'sans', 'très', 'tout', 'quand', 'dont', 'est',
    'petit', 'petits', 'petites', 'grand', 'grands', 'grandes', 'gros', 'bon', 'bons', 'bonnes', 'beaux', 'belles',
    'mauvais', 'mauvaises', 'vieux', 'nouveaux', 'jeunes', 'jolis', 'jolies', 'longs', 'gentils', 'premier', 'premiers',
    'premières', 'derniers', 'dernières', 'un', 'mon', 'ton', 'son', 'aucun', 'rien', 'bien']);
  const LIAISON_OPT = new Set(['avons', 'avez', 'sommes', 'êtes', 'allons', 'allez', 'sont', 'ont', 'font', 'vont', 'était',
    'avait', 'étaient', 'avaient', 'fait', 'dit', 'peut', 'veut', 'doit', 'faut', 'vais', 'vas', 'suis', 'es', 'pas',
    'jamais', 'toujours', 'après', 'depuis', 'assez', 'trop', 'beaucoup', 'mais', 'sous', 'puis', 'voit', 'part', 'met',
    'prend', 'sort', 'court', 'dort', 'vient', 'tient', 'devient', 'revient']);
  PH.liaisonKind = function (word, next) {
    if (!word || !next || !startsWithVowelSound(next)) return 'none';
    let low = String(word).replace(/[.,!?;:«»"()]/g, '').toLowerCase().replace(/’/g, "'");
    if (/[.,!?;:»)]$/.test(String(word))) return 'none';            // no liaison across punctuation
    const ap = low.lastIndexOf("'"); if (ap >= 0) low = low.slice(ap + 1);
    if (!low || NO_LIAISON.has(low)) return 'none';
    if (LIAISON_REQ.has(low)) return 'req';
    if (NEVER.has(low)) return 'none';
    if (LIAISON_OPT.has(low) || PH.entKind(low) === 'verb' || /(aient|ait)$/.test(low)) return 'opt';
    return 'none';
  };

  function finalConsonant(b) {
    const last = b[b.length - 1];
    const L = b.length - 1;
    if (last === 't') { if (T_EXC.has(b)) return []; if (b[L - 1] === 's' && b !== 'est') return []; return [L]; }
    if (last === 'd') { if (D_EXC.has(b)) return []; return [L]; }
    if (last === 'p') return P_SILENT.has(b) ? [L] : [];
    if (last === 'c') return C_SILENT.has(b) ? [L] : [];
    if (last === 'g') return G_SILENT.has(b) ? [L] : [];
    if (last === 'l') return L_SILENT.has(b) ? [L] : [];
    if (last === 'r' && b.length > 3 && /er$/.test(b) && !ER_PRON.has(b)) return [L];
    if (last === 'z' && !NEVER.has(b)) return [L];
    return [];
  }

  PH.silent = function (word, nextWord) {
    const clean = word.replace(/[.,!?;:«»"()]/g, '');
    let low = clean.toLowerCase().replace(/’/g, "'");
    let offset = 0;
    const ap = low.lastIndexOf("'");
    if (ap >= 0) { offset = ap + 1; low = low.slice(ap + 1); }
    if (!low) return [];
    const ovr = OV().silent;
    let idx;
    if (ovr[low]) idx = ovr[low].slice();
    else if (NEVER.has(low)) idx = [];
    else if (DICT[low]) idx = DICT[low].slice();
    else if (low.indexOf('-') > 0) {
      // compound: analyse each part
      idx = []; let p = 0;
      low.split('-').forEach(part => { PH.silent(part, null).forEach(i => idx.push(p + i)); p += part.length + 1; });
    } else {
      idx = [];
      if (PH.entKind(low) === 'verb') idx.push(low.length - 3, low.length - 2, low.length - 1);
      else if (/[sx]$/.test(low) && low.length > 1) {
        idx.push(low.length - 1);
        const base = low.slice(0, -1);
        if (!/e$/.test(base) && base.length > 1) finalConsonant(base).forEach(i => idx.push(i));
      } else {
        finalConsonant(low).forEach(i => idx.push(i));
      }
      if (low[0] === 'h') idx.unshift(0);
    }
    // Required liaison: the final consonant is pronounced (les‿enfants, un petit‿ami). Optional ones stay silent here.
    if (nextWord && PH.liaisonKind(word, nextWord) === 'req') {
      idx = idx.filter(i => i !== low.length - 1 || !/[sxztdnp]/.test(low[i]));
    }
    return idx.map(i => i + offset).sort((a, b) => a - b);
  };

  // Split a sentence into display tokens (words keep their punctuation separately)
  PH.tokens = function (sentence) {
    const raw = sentence.split(/(\s+)/);
    const toks = [];
    raw.forEach(r => {
      if (!r) return;
      if (/^\s+$/.test(r)) { toks.push({ space: r }); return; }
      const m = r.match(/^([«"(]*)(.*?)([.,!?;:»")]*)$/);
      if (m[1]) toks.push({ punct: m[1] });
      if (m[2]) toks.push({ word: m[2] });
      if (m[3]) toks.push({ punct: m[3] });
    });
    return toks;
  };
  /* For each word token, the word that follows it in speech (null when punctuation comes in between, so there is
     never a liaison across a comma or a full stop). Used by every reading view so colours, silent letters and
     liaisons are the same in the sentence, the focus reader, the word workshop and the quizzes. */
  PH.nextWords = function (toks) {
    const out = []; let last = -1, broken = false;
    toks.forEach(t => {
      if (t.punct) { broken = true; return; }
      if (t.space) return;
      if (last >= 0) out[last] = broken ? null : t.word;
      out.push(null); last = out.length - 1; broken = false;
    });
    return out;
  };
  // Split a passage into sentences (keeps the final punctuation)
  PH.sentences = function (text) {
    const out = [];
    const re = /[^.!?…]+[.!?…]+(?:[\s\u00a0\u202f]*[»"])?|[^.!?…]+$/g;
    let m;
    while ((m = re.exec(text))) {
      const s = m[0].trim(); if (!s) continue;
      // « Tu peux m’aider ? » demande-t-elle.  → one sentence: the words after the closing quote belong to it
      if (out.length && /»$/.test(out[out.length - 1]) && /^[a-zà-ÿ]/.test(s)) out[out.length - 1] += ' ' + s; else out.push(s);
    }
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
