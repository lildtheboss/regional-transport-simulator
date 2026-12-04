/* French conjugation engine for the tutor's "Atelier".
   Regular -er / -ir / -re verbs are derived by rule; irregular verbs list their
   present tense, participle, future stem, passé simple and the few subjunctive /
   imperative forms that cannot be derived. tests/content-check.js verifies a
   reference table of forms. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const CJ = ARA.conj = {};
  CJ.subjects = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  CJ.subjectLabels = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
  const ps = (stem, v) => v === 'u' ? [stem + 's', stem + 's', stem + 't', stem.slice(0, -1) + 'ûmes', stem.slice(0, -1) + 'ûtes', stem + 'rent']
    : [stem + 's', stem + 's', stem + 't', stem.slice(0, -1) + 'îmes', stem.slice(0, -1) + 'îtes', stem + 'rent'];

  // ---------------- verb list ----------------
  const V = CJ.verbs = {};
  const reg = (inf, en, o) => { V[inf] = Object.assign({ inf, en, group: inf.slice(-2) === 'er' ? 'er' : inf.slice(-2) === 'ir' ? 'ir' : 're' }, o || {}); };
  // regular -er
  ['parler:to speak', 'aimer:to like, love', 'jouer:to play', 'chanter:to sing', 'danser:to dance', 'regarder:to watch', 'porter:to wear, carry', 'chercher:to look for',
    'trouver:to find', 'donner:to give', 'marcher:to walk', 'habiter:to live (somewhere)', 'écouter:to listen', 'travailler:to work', 'manger:to eat', 'nager:to swim', 'ranger:to tidy',
    'commencer:to begin'].forEach(s => { const [i, e] = s.split(':'); reg(i, e); });
  ['arriver:to arrive', 'rester:to stay', 'entrer:to go in', 'tomber:to fall', 'rentrer:to go back home', 'monter:to go up', 'passer:to pass by'].forEach(s => { const [i, e] = s.split(':'); reg(i, e, { aux: 'etre' }); });
  // stem-changing -er
  reg('préférer', 'to prefer', { present: ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent'], fut: 'préférer' });
  reg('acheter', 'to buy', { present: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], fut: 'achèter' });
  reg('appeler', 'to call', { present: ['appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'], fut: 'appeller' });
  // regular -ir and -re
  ['finir:to finish', 'choisir:to choose', 'grandir:to grow', 'réussir:to succeed'].forEach(s => { const [i, e] = s.split(':'); reg(i, e); });
  ['attendre:to wait', 'vendre:to sell', 'répondre:to answer', 'entendre:to hear', 'perdre:to lose'].forEach(s => { const [i, e] = s.split(':'); reg(i, e); });
  ['descendre:to go down'].forEach(s => { const [i, e] = s.split(':'); reg(i, e, { aux: 'etre' }); });
  // irregular
  const irr = (inf, en, o) => { V[inf] = Object.assign({ inf, en, group: 'irr' }, o); };
  irr('être', 'to be', { present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], pp: 'été', fut: 'ser', impStem: 'ét', ps: ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent'], subj: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], imper: ['sois', 'soyons', 'soyez'], ppr: 'étant' });
  irr('avoir', 'to have', { present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], pp: 'eu', fut: 'aur', ps: ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'], subj: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], imper: ['aie', 'ayons', 'ayez'], ppr: 'ayant' });
  irr('aller', 'to go', { present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], pp: 'allé', aux: 'etre', fut: 'ir', ps: ['allai', 'allas', 'alla', 'allâmes', 'allâtes', 'allèrent'], subj: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'], imper: ['va', 'allons', 'allez'] });
  irr('faire', 'to do, make', { present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], pp: 'fait', fut: 'fer', ps: ps('fi'), subj: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'] });
  irr('prendre', 'to take', { present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], pp: 'pris', fut: 'prendr', ps: ps('pri') });
  irr('venir', 'to come', { present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], pp: 'venu', aux: 'etre', fut: 'viendr', ps: ['vins', 'vins', 'vint', 'vînmes', 'vîntes', 'vinrent'] });
  irr('pouvoir', 'to be able to', { present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], pp: 'pu', fut: 'pourr', ps: ps('pu', 'u'), subj: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'], noImper: true });
  irr('vouloir', 'to want', { present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], pp: 'voulu', fut: 'voudr', ps: ps('voulu', 'u'), subj: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'], imper: ['veuille', 'veuillons', 'veuillez'] });
  irr('savoir', 'to know (a fact)', { present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], pp: 'su', fut: 'saur', ps: ps('su', 'u'), subj: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'], imper: ['sache', 'sachons', 'sachez'], ppr: 'sachant' });
  irr('voir', 'to see', { present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], pp: 'vu', fut: 'verr', ps: ps('vi') });
  irr('mettre', 'to put', { present: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], pp: 'mis', fut: 'mettr', ps: ps('mi') });
  irr('dire', 'to say', { present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], pp: 'dit', fut: 'dir', ps: ps('di') });
  irr('lire', 'to read', { present: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], pp: 'lu', fut: 'lir', ps: ps('lu', 'u') });
  irr('écrire', 'to write', { present: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], pp: 'écrit', fut: 'écrir', ps: ps('écrivi') });
  irr('boire', 'to drink', { present: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], pp: 'bu', fut: 'boir', ps: ps('bu', 'u') });
  irr('dormir', 'to sleep', { present: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], pp: 'dormi', fut: 'dormir', ps: ps('dormi') });
  irr('partir', 'to leave', { present: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], pp: 'parti', aux: 'etre', fut: 'partir', ps: ps('parti') });
  irr('sortir', 'to go out', { present: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], pp: 'sorti', aux: 'etre', fut: 'sortir', ps: ps('sorti') });
  irr('devoir', 'to have to, must', { present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], pp: 'dû', fut: 'devr', ps: ps('du', 'u'), noImper: true });
  irr('recevoir', 'to receive', { present: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], pp: 'reçu', fut: 'recevr', ps: ps('reçu', 'u') });
  irr('courir', 'to run', { present: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'], pp: 'couru', fut: 'courr', ps: ps('couru', 'u') });
  irr('naître', 'to be born', { present: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], pp: 'né', aux: 'etre', fut: 'naîtr', ps: ['naquis', 'naquis', 'naquit', 'naquîmes', 'naquîtes', 'naquirent'] });
  irr('mourir', 'to die', { present: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], pp: 'mort', aux: 'etre', fut: 'mourr', ps: ps('mouru', 'u') });

  // ---------------- helpers ----------------
  const isV = (s) => /^[aeiouyàâéèêëîïôûœh]/i.test(s);
  function join(stem, end) {
    // -cer / -ger spelling: ç and ge before a / o; plain c / g before e / i
    if (/ç$/.test(stem) && /^[eiéè]/.test(end)) stem = stem.slice(0, -1) + 'c';
    if (/ge$/.test(stem) && /^[eiéè]/.test(end)) stem = stem.slice(0, -1);
    return stem + end;
  }
  function erBase(v, end) {
    let b = v.inf.slice(0, -2);
    if (/^[aoâ]/.test(end)) { if (/c$/.test(b)) b = b.slice(0, -1) + 'ç'; if (/g$/.test(b)) b += 'e'; }
    return b + end;
  }
  CJ.present = function (v) {
    if (v.present) return v.present.slice();
    if (v.group === 'er') return ['e', 'es', 'e', 'ons', 'ez', 'ent'].map(e => erBase(v, e));
    if (v.group === 'ir') { const b = v.inf.slice(0, -2); return [b + 'is', b + 'is', b + 'it', b + 'issons', b + 'issez', b + 'issent']; }
    const b = v.inf.slice(0, -2); return [b + 's', b + 's', b, b + 'ons', b + 'ez', b + 'ent'];
  };
  CJ.pp = function (v) {
    if (v.pp) return v.pp;
    if (v.group === 'er') return v.inf.slice(0, -2) + 'é';
    if (v.group === 'ir') return v.inf.slice(0, -2) + 'i';
    return v.inf.slice(0, -2) + 'u';
  };
  const nousStem = (v) => v.impStem || CJ.present(v)[3].replace(/ons$/, '');
  const ilsStem = (v) => CJ.present(v)[5].replace(/ent$/, '');
  const futStem = (v) => v.fut || (v.group === 're' ? v.inf.slice(0, -1) : v.inf);
  const IMP = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
  CJ.imparfait = (v) => IMP.map(e => join(nousStem(v), e));
  CJ.futur = (v) => ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map(e => futStem(v) + e);
  CJ.conditionnel = (v) => IMP.map(e => futStem(v) + e);
  CJ.subjonctif = function (v) {
    if (v.subj) return v.subj.slice();
    const a = ilsStem(v), n = nousStem(v);
    return [a + 'e', a + 'es', a + 'e', join(n, 'ions'), join(n, 'iez'), a + 'ent'];
  };
  CJ.passeSimple = function (v) {
    if (v.ps) return v.ps.slice();
    if (v.group === 'er') return ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'].map(e => erBase(v, e));
    const b = v.inf.slice(0, -2);
    return [b + 'is', b + 'is', b + 'it', b + 'îmes', b + 'îtes', b + 'irent'];
  };
  CJ.imperatif = function (v) {
    if (v.noImper) return null;
    if (v.imper) return v.imper.slice();
    const p = CJ.present(v);
    const tu = v.group === 'er' ? p[1].replace(/s$/, '') : p[1];
    return [tu, p[3], p[4]];
  };
  CJ.participePresent = (v) => v.ppr || join(nousStem(v), 'ant');
  CJ.aux = (v) => v.aux === 'etre' ? 'être' : 'avoir';
  CJ.DUAL = ['monter', 'descendre', 'sortir', 'rentrer', 'passer', 'retourner'];   // être, or avoir with a direct object

  // Subject + verb with elision (j’ai, j’aime, que j’aie)
  CJ.withSubject = function (i, form, subj) {
    const s = subj || CJ.subjects[i];
    if (s === 'je' && isV(form)) return 'j’' + form;
    if (s === 'que je' && isV(form)) return 'que j’' + form;
    return s + ' ' + form;
  };
  // past participle agreement with être (gender: 'm' | 'f')
  function agree(pp, i, g) { const pl = i >= 3; let x = pp; if (g === 'f') x += 'e'; if (pl && !/s$/.test(x)) x += 's'; return x; }

  CJ.tenses = {
    present: { fr: 'présent', en: 'present' },
    passe_compose: { fr: 'passé composé', en: 'perfect (compound past)' },
    imparfait: { fr: 'imparfait', en: 'imperfect' },
    plus_que_parfait: { fr: 'plus-que-parfait', en: 'pluperfect' },
    passe_recent: { fr: 'passé récent', en: 'recent past (venir de)' },
    futur_proche: { fr: 'futur proche', en: 'near future (aller + infinitive)' },
    futur_simple: { fr: 'futur simple', en: 'simple future' },
    futur_anterieur: { fr: 'futur antérieur', en: 'future perfect' },
    conditionnel: { fr: 'conditionnel présent', en: 'present conditional' },
    conditionnel_passe: { fr: 'conditionnel passé', en: 'past conditional' },
    subjonctif: { fr: 'subjonctif présent', en: 'present subjunctive' },
    imperatif: { fr: 'impératif', en: 'imperative' },
    passe_simple: { fr: 'passé simple', en: 'simple past (literary)' }
  };

  /* Conjugate: returns the full phrase for person i (0–5), e.g. "j’ai mangé".
     g: gender for être agreement (default 'm'). Returns {text, alts} where alts are also-correct answers.
     With être, « vous » can be one person or several, a man or a woman: when nothing says who « vous » is, all four
     forms are accepted (vous êtes allé / allée / allés / allées). vous: 'sg' | 'pl' fixes the number (the prompt
     names the addressee) and then only the matching agreement is accepted. */
  CJ.form = function (inf, tense, i, g, vous) {
    const v = V[inf]; if (!v) throw new Error('verb ' + inf);
    g = g || 'm';
    const subj = g === 'f' && i === 2 ? 'elle' : g === 'f' && i === 5 ? 'elles' : CJ.subjects[i];
    const s = (form) => CJ.withSubject(i, form, subj);
    const compound = (auxForms, avoirForms) => {
      const etre = v.aux === 'etre';
      if (etre && i === 4 && vous) {                                   // the addressee is known: one right agreement
        const pp1 = agree(CJ.pp(v), vous === 'pl' ? 4 : 0, g);
        return { text: s(auxForms[i] + ' ' + pp1), alts: CJ.DUAL.indexOf(inf) >= 0 && avoirForms ? [s(avoirForms[i] + ' ' + CJ.pp(v))] : [] };
      }
      const pp = etre ? agree(CJ.pp(v), i, g) : CJ.pp(v);
      const text = s(auxForms[i] + ' ' + pp);
      let alts = [];
      if (etre && (i === 0 || i === 1 || i === 3 || i === 4)) { const other = agree(CJ.pp(v), i, g === 'm' ? 'f' : 'm'); alts.push(s(auxForms[i] + ' ' + other)); }
      if (etre && i === 4) { alts.push(s(auxForms[i] + ' ' + agree(CJ.pp(v), 0, 'm'))); alts.push(s(auxForms[i] + ' ' + agree(CJ.pp(v), 0, 'f'))); }
      // monter, descendre, sortir, rentrer, passer: with a direct object they take avoir (il a monté les valises),
      // so a bare « monter · il · passé composé » also accepts the avoir form.
      if (etre && CJ.DUAL.indexOf(inf) >= 0 && avoirForms) alts.push(s(avoirForms[i] + ' ' + CJ.pp(v)));
      alts = alts.filter((x, k) => x !== text && alts.indexOf(x) === k);
      return { text, alts };
    };
    const auxV = V[v.aux === 'etre' ? 'être' : 'avoir'];
    switch (tense) {
      case 'present': return { text: s(CJ.present(v)[i]), alts: [] };
      case 'imparfait': return { text: s(CJ.imparfait(v)[i]), alts: [] };
      case 'futur_simple': return { text: s(CJ.futur(v)[i]), alts: [] };
      case 'conditionnel': return { text: s(CJ.conditionnel(v)[i]), alts: [] };
      case 'passe_simple': return { text: s(CJ.passeSimple(v)[i]), alts: [] };
      case 'subjonctif': return { text: CJ.withSubject(i, CJ.subjonctif(v)[i], 'que ' + subj).replace(/^que (il|elle)/, 'qu’$1'), alts: [] };
      case 'passe_compose': return compound(CJ.present(auxV), CJ.present(V.avoir));
      case 'plus_que_parfait': return compound(CJ.imparfait(auxV), CJ.imparfait(V.avoir));
      case 'futur_anterieur': return compound(CJ.futur(auxV), CJ.futur(V.avoir));
      case 'conditionnel_passe': return compound(CJ.conditionnel(auxV), CJ.conditionnel(V.avoir));
      case 'futur_proche': return { text: s(CJ.present(V.aller)[i] + ' ' + v.inf), alts: [] };
      case 'passe_recent': return { text: s(CJ.present(V.venir)[i] + ' ' + (isV(v.inf) ? 'd’' : 'de ') + v.inf), alts: [] };
      case 'imperatif': { const im = CJ.imperatif(v); if (!im || [1, 3, 4].indexOf(i) < 0) return null; return { text: im[[1, 3, 4].indexOf(i)] + ' !', alts: [im[[1, 3, 4].indexOf(i)]] }; }
    }
    return null;
  };
  /* Every tense in which this verb, person and gender give exactly this text (il dit = présent AND passé simple;
     je finis = présent AND passé simple). Used so a « which tense? » question never marks a valid answer wrong. */
  CJ.tensesOf = function (inf, text, i, g) {
    const n = CJ.norm(text);
    return Object.keys(CJ.tenses).filter(t => { const f = CJ.form(inf, t, i, g); return f && [f.text].concat(f.alts || []).some(x => CJ.norm(x) === n); });
  };
  CJ.table = function (inf, tense, g) { return [0, 1, 2, 3, 4, 5].map(i => CJ.form(inf, tense, i, g)); };
  // Normalise an answer for comparison (apostrophes, spaces, case, final punctuation)
  CJ.norm = (s) => String(s || '').toLowerCase().replace(/[’`]/g, '\'').replace(/\s+/g, ' ').replace(/[ !.]+$/, '').trim();
  CJ.check = function (ans, f) { const a = CJ.norm(ans); return [f.text].concat(f.alts || []).some(x => CJ.norm(x) === a); };
})(typeof window !== 'undefined' ? window : globalThis);
