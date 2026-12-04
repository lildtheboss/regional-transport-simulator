/* SENTENCE BLOCKS (« Blocs de phrases » principles for every sentence-building step).
   A sentence is a row of blocks. Each block has a job, shown by a colour and an icon:
     qui 🙂 Qui ?   action 🚩 Action   quoi ⭐ Quoi ?   combien 🔢 Combien ?   comment 🎨 Comment ?
     ou 📍 Où ?     quand 🕐 Quand ?   pourquoi 💡 Pourquoi ?   lien 🔗 Petit mot   poli 💬 Politesse
   BL.role(tile, index, tiles) finds a block's job from the words (authors can force one with { role } later).
   BL.split(tile) cuts « Je porte » into « Je » + « porte » for the hardest level (put every word in order).
   Levels (BL.TIERS), climbing on a first-try success and stepping down after a miss, as in the Blocs game:
     0 🌱 the first block is given, coloured slots, no extra block
     1 🌼 coloured slots, nothing given, one extra block
     2 🌟 coloured slots, every extra block
     3 📖 numbered slots only (put the blocks in order), subject and verb as separate blocks
   Three hearts per sentence; after three misses the sentence is shown, and the next one is easier. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const BL = ARA.blocks = {};

  BL.ROLES = {
    qui: ['🙂', 'Qui ?', '#3b6fd8'], action: ['🚩', 'Action', '#d9393f'], quoi: ['⭐', 'Quoi ?', '#d79a00'],
    combien: ['🔢', 'Combien ?', '#0f8b8d'], comment: ['🎨', 'Comment ?', '#e0701f'], ou: ['📍', 'Où ?', '#2f9a4a'],
    quand: ['🕐', 'Quand ?', '#7b4bc4'], pourquoi: ['💡', 'Pourquoi ?', '#b5487e'], lien: ['🔗', 'Petit mot', '#6b7280'],
    poli: ['💬', 'Politesse', '#c0508a']
  };
  BL.TIERS = ['🌱', '🌼', '🌟', '📖'];

  const norm = (t) => String(t).toLowerCase().replace(/[’']/g, '’').replace(/[.,!?;:«»]/g, ' ').replace(/\s+/g, ' ').trim();
  const NUM = 'un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|vingt|cent';
  const DET = new RegExp('^(un|une|des|le|la|les|l’|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|votre|nos|vos|leur|leurs|ce|cet|cette|ces|du|de la|de l’|de|d’|beaucoup|tout le monde|' + NUM + ')( |$|(?<=’))');
  const SUBJ = /^(je|j’|tu|il|elle|on|nous|vous|ils|elles|c’|ce)( |$|(?<=’))/;
  const LIEN = /^(et|mais|puis|alors|ou|donc|pour|et que|parce que|parce qu’|est-ce que|ensuite et|car)$/;

  // every verb form the app knows, plus the story verbs that are not in the conjugation list
  let VERB = null;
  function verbs() {
    if (VERB) return VERB;
    VERB = new Set(['pleut', 'neige', 'vole', 'voles', 'grimpe', 'grimpes', 'saute', 'sautes', 'cache', 'caches', 'chasse', 'décore', 'décorons', 'tourne', 'tournes', 'tourner', 'passe',
      'range', 'trouve', 'cherche', 'aider', 'm’aider', 't’aider', 'compter', 'porter', 'mettre', 'rester', 'nager', 'vive', 'viens', 'venez', 'va', 'allez', 'mets', 'mettez', 'descends',
      'pourriez', 'voudrais', 'voudriez', 'aime', 'préfère', 'joue', 'jouent', 'lève', 'murmure', 'découvre', 'disparaît', 'attend', 'éclaire', 'tombe', 'regarde', 'chante', 'danse', 'mange', 'fait', 'fais', 'est', 'sont', 'a', 'ai', 'as', 'en ai', 'peux', 'peut', 'veux', 'voulez', 'réveille', 'lave', 'brosse', 'couche', 'habille', 'lève', 'dormait', 'portait', 'habitez', 'aimes']);
    const CJ = ARA.conj;
    if (CJ && CJ.verbs) Object.keys(CJ.verbs).forEach(inf => {
      const v = CJ.verbs[inf];
      VERB.add(inf);
      try { CJ.present(v).forEach(f => VERB.add(f)); } catch (e) { /* skip */ }
      try { (CJ.imperatif(v) || []).forEach(f => f && VERB.add(String(f).replace(/-.*/, ''))); } catch (e) { /* skip */ }
      try { CJ.imparfait(v).forEach(f => VERB.add(f)); } catch (e) { /* skip */ }
    });
    return VERB;
  }
  const hasVerb = (n) => {
    const V = verbs(), w = n.replace(/^(je|j’|tu|il|elle|on|nous|vous|ils|elles|c’|ne|n’|se|s’|me|m’|te|t’|en|y)\s*/g, '').split(' ');
    return n.split(' ').some(x => V.has(x) || V.has(x.replace(/^[jmtsnc]’/, ''))) || V.has(w[0]);
  };
  const isName = (t) => /^[A-ZÉÈÀÂÎ][a-zéèàâîïôûç-]+( [A-ZÉ][a-zéèç-]+)?[.,!?]*$/.test(String(t).trim()) && !DET.test(norm(t)) && !SUBJ.test(norm(t)) && !hasVerb(norm(t));

  const PREP_END = /(^| )(sur|sous|devant|derrière|entre|du|au|aux|de|à|chez|près de|jusqu’au|jusqu’à)$/;
  BL.role = function (tile, index, tiles) {
    const n = norm(tile);
    if (!n) return 'lien';
    const prev = tiles && index > 0 && index < tiles.length ? norm(tiles[index - 1]) : '';
    if (/^(bonjour|bonsoir|merci|pardon|s’il (te|vous) pla[iî]t|chers? |chères? |au revoir|salut|ah bon|oh|bravo)/.test(n) || n === 'vive') return 'poli';
    if (LIEN.test(n) || n === 'quand' || n === 'qu’est-ce que' || /^parce qu’(il|elle|ils|elles|on)$/.test(n)) return 'lien';
    if (/^parce (que|qu’)/.test(n) || /^pourquoi$/.test(n)) return 'pourquoi';
    if (/^(et|mais|puis|alors) /.test(n)) {
      const rest = tile.replace(/^\s*(et|mais|puis|alors)\s+/i, ''), nr = norm(rest);
      if (DET.test(nr) && !hasVerb(nr.split(' ').slice(2).join(' ') || '·') && prev) return BL.role(tiles[index - 1], index - 1, tiles);
      return BL.role(rest, index, tiles);
    }
    if (/^(moi|toi|lui|eux)( |$)/.test(n) || /^(je|j’|tu|il|elle|on|nous|vous|ils|elles)$/.test(n)) return 'qui';
    if (/^((le )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)|aujourd’hui|demain|hier|d’abord|ensuite|enfin|maintenant|avant|après|depuis quand|quand |la nuit|le matin|le soir|à \S+ heures?)/.test(n)) return 'quand';
    if (/^(à|de|d’) ?(\S+)$/.test(n) && verbs().has(n.replace(/^(à|de|d’) ?/, ''))) return 'action';
    if (/^((se|me|te) |s’|m’|t’)/.test(n) || /^à (porter|compter|mettre|aider|nager|jouer|manger)/.test(n)) return 'action';
    if (/^(pas )?(dans|sur|sous|derrière|devant|entre|à côté|au|aux|à la|à l’|à le|à gauche|à droite|jusqu’|chez|près|en haut|en bas|ici|là)( |$|(?<=’))/.test(n)) return 'ou';
    if (new RegExp('^(combien|seulement (' + NUM + ')|(' + NUM + '))$').test(n) || /^combien( |$)/.test(n)) return 'combien';
    if (SUBJ.test(n) || /^(il y a|est-ce que)/.test(n)) return 'action';
    if (isName(tile)) return 'qui';
    if (prev && PREP_END.test(prev) && !hasVerb(n)) return 'ou';
    if (DET.test(n) && !hasVerb(n.split(' ').slice(2).join(' ') || '·')) {
      if (!tiles) return 'quoi';
      const R = (k) => { const m = norm(tiles[k]); return SUBJ.test(m) || (hasVerb(m) && !DET.test(m)); };
      const verbBefore = tiles.slice(0, index).some((t, k) => R(k));
      const verbNext = index + 1 < tiles.length && R(index + 1);
      const newClause = !verbBefore || /^(et|mais|puis|alors|quand|parce que|parce qu’)$/.test(prev) || /^quand$/.test(prev);
      return newClause && verbNext ? 'qui' : 'quoi';
    }
    if (/^[A-ZÉ]/.test(String(tile).trim()) && index === 0 && !hasVerb(n)) return 'qui';
    if (hasVerb(n)) return 'action';
    if (/^quoi$/.test(n)) return 'quoi';
    return 'comment';
  };

  BL.roles = (tiles) => tiles.map((t, i) => BL.role(t, i, tiles));

  // « Je porte » → ['Je', 'porte'];  « Sami cherche » → ['Sami', 'cherche'];  anything else stays whole
  BL.split = function (tile) {
    const m = String(tile).match(/^(Je|Tu|Il|Elle|On|Nous|Vous|Ils|Elles|je|tu|il|elle|on|nous|vous|ils|elles) (\S+)([.,!?]?)$/);
    if (m && verbs().has(norm(m[2]))) return [m[1], m[2] + m[3]];
    const n = String(tile).match(/^([A-ZÉ][a-zéèç-]+) (\S+)([.,!?]?)$/);
    if (n && verbs().has(norm(n[2])) && !DET.test(norm(n[1]))) return [n[1], n[2] + n[3]];
    return [tile];
  };

  // first-try success → up one level; a miss → down one; after a shown answer, two sentences before 📖 comes back
  BL.next = function (P, firstTry, revealed) {
    P = P || { tier: 0, run: 0, cool: 0 };
    if (revealed) { P.tier = Math.max(0, P.tier - 1); P.run = 0; P.cool = 2; return P; }
    if (P.cool) P.cool--;
    if (firstTry) { P.run++; P.tier = Math.min(P.run >= 3 && !P.cool ? 3 : 2, P.tier + 1); }
    else { P.run = 0; P.tier = Math.max(0, P.tier - 1); }
    return P;
  };
  BL.startTier = (b) => [0, 1, 1, 2][Math.max(0, Math.min(3, b || 0))];
})(typeof window !== 'undefined' ? window : globalThis);
