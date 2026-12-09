/* LES VOYELLES — one vowel spelling at a time, always inside a real word.
   The tutor does the talking: every activity works with the voice off and the child never speaks into the device.
   Each pattern:
     sp     the spelling shown to the child            fams   the sound it makes (ids of content/phonics-sounds.js: same colours everywhere)
     cue    how to make the sound, for the tutor (English, shown only in the tutor view)
     yes    words where this spelling makes this sound  (checked against the app's sound table by tests/content-check.js)
     no     look-alike words WITHOUT the sound          (for « Où vois-tu … ? » and « le même son que … »)
     pair   two pictured words to match with their picture: [with the sound, without]
     phrase a useful phrase to read at once, and (pic) what it shows
     note   an extra line for the tutor (exceptions worth knowing)
   forLesson: the pattern each lesson brings in (a word of that lesson). Edit freely; the tests re-check every word. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const P = [
    { id: 'a', sp: 'a', fams: ['a'], cue: 'Open your mouth wide, tongue low and flat: “ah” as in “father”, but shorter and brighter.',
      yes: ['chat', 'sac', 'banane', 'table'], no: ['pull', 'livre'], pair: ['chat', 'chien'], phrase: 'le chat est là', pic: 'chat' },
    { id: 'e', sp: 'e', fams: ['schwa'], cue: 'Relax everything: a short, soft “uh” with lips slightly rounded (like the a in “about”). At the END of a word the e is usually silent (robe, pomme): it only lets you hear the consonant before it.',
      yes: ['le', 'petit', 'cheval'], no: ['robe', 'pomme'], findQ: 'Écoute ton tuteur ou ta tutrice. Dans quel mot entends-tu « e » ?', mute: ['robe', 'pomme', 'jupe'], pair: ['cheval', 'robe'], phrase: 'le petit cheval', pic: 'cheval',
      note: 'Three e’s to tell apart: é in vélo (“ay”), è in mère (“eh”), and the silent final e of robe. In the sentence view the silent letters are red and crossed out.' },
    { id: 'e_aigu', sp: 'é', fams: ['ay'], cue: 'Smile and say the start of “ay” in “say”, but stop before your mouth glides to “ee”. One pure, tense sound.',
      yes: ['vélo', 'écharpe', 'été', 'bébé'], no: ['mère', 'robe'], pair: ['echarpe', 'robe'], phrase: 'une écharpe', pic: 'echarpe' },
    { id: 'e_grave', sp: 'è', fams: ['eh'], cue: 'Open your mouth a little more than for é: “eh” as in “bed”.',
      yes: ['mère', 'père', 'très', 'frère'], no: ['vélo', 'été'], phrase: 'ma mère et mon père' },
    { id: 'e_circ', sp: 'ê', fams: ['eh'], cue: 'Same sound as è: “eh” as in “bed”. The little hat (accent circonflexe) does not change the sound here.',
      yes: ['tête', 'fête', 'fenêtre', 'forêt'], no: ['vélo', 'petit'], phrase: 'un bonnet sur la tête', pic: 'bonnet' },
    { id: 'i', sp: 'i', fams: ['i'], cue: 'A big smile, tongue high and forward: “ee” as in “see”, short and sharp.',
      yes: ['lit', 'livre', 'souris', 'petit'], no: ['pull', 'chat'], pair: ['livre', 'pull'], phrase: 'un petit livre', pic: 'livre' },
    { id: 'y', sp: 'y', fams: ['i'], cue: 'On its own or between consonants, y sounds exactly like i: “ee”.',
      yes: ['stylo', 'pyjama', 'y'], no: ['pull', 'robe'], phrase: 'il y a un chat', pic: 'chat',
      note: 'Before a vowel (yeux, crayon) y glides like the y of “yes”. Keep that for later: one sound at a time.' },
    { id: 'o', sp: 'o', fams: ['oh', 'open'], cue: 'Round your lips and keep them still: “oh” without sliding to “oo” at the end.',
      yes: ['vélo', 'moto', 'robe', 'pomme'], no: ['pull', 'livre'], pair: ['robe', 'pull'], phrase: 'une robe rose', pic: 'robe:rose',
      note: 'The o is a little more open before a pronounced consonant (robe, pomme) than at the end of a word (vélo). No need to teach the difference yet.' },
    { id: 'u', sp: 'u', fams: ['u'], cue: 'Start with eee, then round your lips while you hold the sound. The tongue stays forward; only the lips move.',
      yes: ['pull', 'jupe', 'lune', 'tortue'], no: ['poule', 'rouge'], findQ: 'Où vois-tu « u » tout seul, sans « o » devant ?', pair: ['pull', 'poule'], phrase: 'une jupe et un pull', pic: 'jupe',
      note: 'Contrast with ou: for ou the tongue pulls back (“oo” as in “food”); for u it stays forward as for “ee”.' },
    { id: 'ou', sp: 'ou', fams: ['ou'], cue: 'Lips pushed forward in a small circle, tongue pulled back: “oo” as in “food”.',
      yes: ['poule', 'rouge', 'sous', 'souris'], no: ['pull', 'robe'], pair: ['poule', 'pull'], phrase: 'le manteau rouge', pic: 'manteau:rouge',
      note: 'For u (pull): “Start with eee, then round your lips while holding the sound.” Model pull and poule one after the other. The sound comes back in « sous la chaise » during the movement break.' },
    { id: 'oi', sp: 'oi', fams: ['oi'], cue: 'Two letters, one move: “wa” as in “watch”.',
      yes: ['oiseau', 'poisson', 'noir', 'trois'], no: ['pomme', 'robe'], pair: ['oiseau', 'pomme'], phrase: 'un poisson noir', pic: 'poisson:noir' },
    { id: 'eau', sp: 'au / eau', fams: ['oh'], cue: 'Same sound as o: “oh” with still, rounded lips. Three letters (eau), one sound.',
      yes: ['manteau', 'chapeau', 'jaune', 'gâteau'], no: ['pull', 'lune'], pair: ['chapeau', 'pull'], phrase: 'un chapeau jaune', pic: 'chapeau:jaune' },
    { id: 'on', sp: 'on', fams: ['on'], cue: 'Say “oh”, then let the air go through your nose. Lips rounded; do not pronounce the n.',
      yes: ['ballon', 'mouton', 'pantalon', 'citron'], no: ['pomme', 'robe'], pair: ['ballon', 'pomme'], phrase: 'un ballon rond', pic: 'ballon',
      note: 'Before another vowel the n is pronounced and the vowel is no longer nasal (bonne, banane).' },
    { id: 'an', sp: 'an / en', fams: ['an'], cue: 'Say “ah” with your mouth open, then let the air go through your nose. Do not pronounce the n.',
      yes: ['manteau', 'pantalon', 'gants', 'enfant'], no: ['chat', 'lune'], pair: ['manteau', 'chat'], phrase: 'un pantalon blanc', pic: 'pantalon:blanc' },
    { id: 'in', sp: 'in / ain', fams: ['in'], cue: 'Smile as for “eh” (as in “bed”) and let the air go through your nose. Do not pronounce the n.',
      yes: ['lapin', 'jardin', 'main', 'pain'], no: ['livre', 'banane'], pair: ['lapin', 'livre'], phrase: 'un lapin dans le jardin', pic: 'lapin' },
    { id: 'er', sp: '-er', fams: ['ay'], cue: 'At the end of a verb (manger, jouer), and in words like panier, -er sounds exactly like é. The r is silent.',
      yes: ['manger', 'jouer', 'panier', 'cahier'], no: ['mère', 'vert'], findQ: 'Quel mot finit par « er » ?', phrase: 'un panier pour manger', pic: 'panier',
      note: 'In a few short words the r is heard and the e opens (mer, hiver, vert). Treat those as their own words.' },
    { id: 'ai', sp: 'ai', fams: ['eh'], cue: 'Usually “eh” as in “bed” (maison, lait). Two letters, one sound.',
      yes: ['maison', 'lait', 'fraise', 'chaise'], no: ['chat', 'lune'], pair: ['fraise', 'chat'], phrase: 'une fraise sur la chaise', pic: 'fraise',
      note: 'With n it becomes the nasal sound of main and pain: a different spelling pattern (in / ain).' }
  ];
  ARA.voyelles = {
    list: P, byId: {}, order: P.map(p => p.id),
    // « Les sons »: the order a child meets the sounds, one at a time (single vowels first, then the accents, then two-letter spellings)
    path: ['a', 'i', 'o', 'u', 'e', 'e_aigu', 'e_grave', 'e_circ', 'y', 'ou', 'oi', 'eau', 'on', 'an', 'in', 'er', 'ai'],
    forLesson: {
      u1l1: 'u', u1l2: 'o', u1l3: 'an', u1l4: 'e_aigu',
      u2l1: 'a', u2l2: 'oi', u2l3: 'in', u2l4: 'i',
      u3l1: 'on', u3l2: 'ai', u3l3: 'er', u3l4: 'e',
      u4l1: 'eau', u4l2: 'ou', u4l3: 'e_circ', u4l4: 'e_grave',
      u5l1: 'ou', u5l2: 'y', u5l3: 'in', u5l4: 'oi',
      u6l1: 'on', u6l2: 'e_aigu', u6l3: 'an', u6l4: 'e_circ',
      u7l1: 'ou', u7l2: 'u', u7l3: 'er', u7l4: 'e_aigu', u7l5: 'i', u7l6: 'on',
      u8l1: 'u', u8l2: 'oi', u8l3: 'ai'
    }
  };
  P.forEach(p => { ARA.voyelles.byId[p.id] = p; });
})(typeof window !== 'undefined' ? window : globalThis);
