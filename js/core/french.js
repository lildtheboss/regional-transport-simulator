/* French grammar helpers.
   These only assemble words whose forms are listed explicitly in content/lexicon.js
   (gender, plural, all adjective forms, elision flags). Nothing is guessed from spelling.
   tests/content-check.js verifies a set of expected phrases. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const FR = ARA.fr = {};
  const L = () => ARA.lex;

  FR.cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  FR.noun = (id) => { const n = L().nouns[id]; if (!n) throw new Error('Unknown noun ' + id); return n; };

  FR.color = function (cid, g, pl) {
    const c = L().colors[cid]; if (!c) throw new Error('Unknown colour ' + cid);
    return pl ? (g === 'f' ? c.fp : c.mp) : (g === 'f' ? c.f : c.m);
  };
  FR.adj = function (aid, g, pl) {
    const a = L().adjs[aid]; return pl ? (g === 'f' ? a.fp : a.mp) : (g === 'f' ? a.f : a.m);
  };

  // ---- numbers (traditional spelling, used in Canadian schools) ----
  const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const TENS = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
  FR.num = function (n, g) {
    let w;
    if (n < 20) w = UNITS[n];
    else if (n < 70) { const t = Math.floor(n / 10) * 10, u = n % 10; w = TENS[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + UNITS[u]); }
    else if (n < 80) { const u = n - 60; w = 'soixante' + (u === 11 ? ' et onze' : '-' + UNITS[u]); }
    else if (n === 80) w = 'quatre-vingts';
    else if (n < 100) w = 'quatre-vingt-' + UNITS[n - 80];
    else if (n === 100) w = 'cent';
    else w = String(n);
    if (g === 'f' && /(^|[ -])un$/.test(w)) w = w.replace(/un$/, 'une');
    return w;
  };

  function firstIsVowel(word, nounObj, isFirstNounWord) {
    if (isFirstNounWord && nounObj) return !!nounObj.v && !nounObj.ha;
    return /^[aeiouyàâéèêëîïôöûüœh]/i.test(word) && !/^h/i.test(word) ? true : false;
  }

  /* Noun phrase.
     spec: {t: nounId, c: colourId, size: 'petit'|'grand', n: count, single: bool}
     opts.det: 'un' | 'le' | 'mon' | 'ton' | 'son' | 'ce' | 'des' | 'les' | 'none' | 'num'
     opts.pl: force plural */
  FR.np = function (spec, opts) {
    opts = opts || {};
    const nn = FR.noun(spec.t);
    let det = opts.det || 'un';
    // Counted pairs: "une paire de gants", "deux paires de bottes rouges"
    if (nn.pair && spec.n != null && !spec.single) {
      const p = FR.np({ t: '_paire', n: spec.n }, { det: det === 'le' || det === 'les' ? 'le' : 'num' });
      return p + ' de ' + nn.pl + (spec.c ? ' ' + FR.color(spec.c, nn.g, true) : '');
    }
    let pl = !!opts.pl || det === 'des' || det === 'les' || !!nn.plOnly || (nn.pair && !spec.single) || (spec.n != null && spec.n !== 1);
    if (spec.n != null && det !== 'le' && det !== 'les' && det !== 'mon' && det !== 'ton' && det !== 'son' && det !== 'none') det = 'num';
    const g = nn.g;
    const words = [];
    const pre = spec.size ? FR.adj(spec.size, g, pl) : null;
    const nounWord = pl ? nn.pl : nn.sg;
    const startsVowel = pre ? false : (!!nn.v && !nn.ha);
    let d = '';
    switch (det) {
      case 'un': d = pl ? (pre ? 'de' : 'des') : (g === 'f' ? 'une' : 'un'); break;
      case 'des': d = pre ? 'de' : 'des'; pl = true; break;
      case 'le': d = pl ? 'les' : (startsVowel ? 'l’' : (g === 'f' ? 'la' : 'le')); break;
      case 'les': d = 'les'; break;
      case 'mon': d = pl ? 'mes' : ((g === 'f' && !startsVowel) ? 'ma' : 'mon'); break;
      case 'ton': d = pl ? 'tes' : ((g === 'f' && !startsVowel) ? 'ta' : 'ton'); break;
      case 'son': d = pl ? 'ses' : ((g === 'f' && !startsVowel) ? 'sa' : 'son'); break;
      case 'ce': d = pl ? 'ces' : (g === 'f' ? 'cette' : (startsVowel ? 'cet' : 'ce')); break;
      case 'num': d = FR.num(spec.n, g); break;
      case 'none': d = ''; break;
    }
    let out = d;
    const join = (w) => { out = out ? (/['’]$/.test(out) ? out + w : out + ' ' + w) : w; };
    if (pre) join(pre);
    join(nounWord);
    if (spec.c) join(FR.color(spec.c, g, pl));
    return out;
  };

  // "de" + definite noun phrase with contraction: du banc, de la fontaine, de l'arbre, des bancs
  FR.deNP = function (spec, opts) {
    const p = FR.np(spec, Object.assign({}, opts, { det: 'le' }));
    if (p.startsWith('le ')) return 'du ' + p.slice(3);
    if (p.startsWith('les ')) return 'des ' + p.slice(4);
    return 'de ' + p;
  };
  // "à" + definite noun phrase: au banc, à la fontaine, à l'arbre, aux bancs
  FR.aNP = function (spec, opts) {
    const p = FR.np(spec, Object.assign({}, opts, { det: 'le' }));
    if (p.startsWith('le ')) return 'au ' + p.slice(3);
    if (p.startsWith('les ')) return 'aux ' + p.slice(4);
    return 'à ' + p;
  };

  // Position phrase: sous le banc, à côté de l'arbre, entre le banc et l'arbre
  FR.pos = function (pos, land, land2) {
    const P = L().positions[pos]; if (!P) throw new Error('Unknown position ' + pos);
    if (P.two) return 'entre ' + FR.np(land, { det: 'le' }) + ' et ' + FR.np(land2, { det: 'le' });
    if (P.de) return P.fr + ' ' + FR.deNP(land);
    return P.fr + ' ' + FR.np(land, { det: 'le' });
  };

  // Animal with accessories: "le lapin blanc avec un ruban bleu"
  FR.animal = function (spec, det) {
    let s = FR.np({ t: spec.t, c: spec.c, size: spec.size }, { det: det || 'un' });
    if (spec.acc && spec.acc.length) s += ' avec ' + FR.list(spec.acc.map(a => FR.np(a, { det: 'un' })));
    return s;
  };

  FR.list = function (parts) {
    if (parts.length <= 1) return parts.join('');
    return parts.slice(0, -1).join(', ') + ' et ' + parts[parts.length - 1];
  };
  FR.qty = (n, id, c) => FR.np({ t: id, n: n, c: c }, { det: 'num' });

  // Pronoun for a noun: il / elle / ils / elles
  FR.pron = (id, pl) => { const nn = FR.noun(id); return (nn.g === 'f' ? 'elle' : 'il') + ((pl || nn.plOnly || nn.pair) ? 's' : ''); };

  // Outfit sentence: "Elle porte une robe violette et des chaussures noires."
  FR.wears = function (subject, items) {
    return FR.cap(subject) + ' porte ' + FR.list(items.map(it => FR.np(it, { det: 'un' }))) + '.';
  };

  // Typographic French: non-breaking space before ! ? : ; and inside « »
  FR.typo = function (s) {
    return String(s).replace(/ ([!?:;»])/g, ' $1').replace(/« /g, '« ');
  };
})(typeof window !== 'undefined' ? window : globalThis);
