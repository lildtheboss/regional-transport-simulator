/* « MON HISTOIRE RIGOLOTE » — a short story with words missing. The child picks the missing nouns, colour adjectives
   and verbs, and the story is written with their words. The engine (js/activities/rigolo.js) builds the noun phrase
   so it agrees (une pomme verte, des chats roses, trois poules blanches), and conjugates the verb with its subject
   (le chat danse, les chats dansent). Every combination is correct French. Many of them are silly, and that is the idea.

   A story belongs to a mission place (L.loc): two stories per place, four levels each (K, G1, G2, G3 by Reading level).
   Text tokens: {1} = slot 1 with its own determiner; {1:le} = slot 1 again with the definite article (a second mention:
   « un chat… Le chat… »). A slot is
     N(det, pool, o): a noun blank. det 'un' | 'des' | 'qty3' (trois…). pool 'any' | 'ani' | 'nour' | 'obj' | 'vet'.
                      o.c: a colour blank goes with it (it agrees with the noun); then only nouns whose picture
                      takes the colour are offered (the picture always matches the words). o.sg: the noun must be singular (a
                      singular verb follows), so pairs and plural-only nouns (des chaussures, des lunettes) are left out.
     V(p): a verb blank, conjugated for p 'il' (one subject) or 'ils' (more than one).
   Template rules (content-check enforces them): no token straight after « de » / « à » (no du / au contractions);
   no pronoun that refers back to a chosen noun (its gender is unknown); the child is never the subject of an adjective. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const RG = ARA.rigolo = ARA.rigolo || {};

  const N = (det, pool, o) => Object.assign({ k: 'n', det: det, pool: pool }, o || {});
  const V = (p) => ({ k: 'v', p: p });
  const T = (id, loc, who, title, lv) => ({ id: id, loc: loc, who: who, title: title, lv: lv });

  RG.POOLS = { ani: ['ani'], nour: ['nour'], obj: ['obj'], vet: ['vet'], any: ['ani', 'nour', 'obj', 'vet', 'saison'] };
  RG.COLOURS = ['rouge', 'bleu', 'jaune', 'vert', 'orange', 'noir', 'blanc', 'rose', 'violet', 'gris', 'marron'];
  // the 13 actions of the pictogram set (js/art/actions.js), conjugated for one subject and for more than one
  RG.VERBS = {
    sauter: ['saute', 'sautent'], danser: ['danse', 'dansent'], tourner: ['tourne', 'tournent'],
    taper: ['tape des mains', 'tapent des mains'], marcher: ['marche', 'marchent'], courir: ['court', 'courent'],
    chanter: ['chante', 'chantent'], manger: ['mange', 'mangent'], boire: ['boit', 'boivent'], dormir: ['dort', 'dorment'],
    lire: ['lit', 'lisent'], dessiner: ['dessine', 'dessinent'], nager: ['nage', 'nagent']
  };
  RG.LABEL = {   // the blank's name on the child's screen: K–G1 a plain word, G2–G3 the word class
    n: ['une chose', 'une chose', 'un nom', 'un nom'], c: ['une couleur', 'une couleur', 'un adjectif', 'un adjectif'],
    v: ['une action', 'une action', 'un verbe', 'un verbe']
  };
  RG.ASK = {
    n: ['Choisis une chose !', 'Choisis une chose !', 'Choisis un nom !', 'Choisis un nom !'],
    c: ['Choisis une couleur !', 'Choisis une couleur !', 'Choisis un adjectif de couleur !', 'Choisis un adjectif de couleur !'],
    v: ['Choisis une action !', 'Choisis une action !', 'Choisis un verbe !', 'Choisis un verbe !']
  };

  RG.stories = [
    // ---------------- la boutique (Madame Lila) ----------------
    T('boutique-1', 'boutique', 'lila', 'Le chapeau rigolo', [
      { text: 'Madame Lila met {1} sur sa tête !', s: [N('un', 'any', { sg: true })] },
      { text: 'Madame Lila met {1} sur sa tête. Tout le monde rit !', s: [N('un', 'any', { sg: true, c: true })] },
      { text: 'Madame Lila met {1} sur sa tête. Oh ! {1:le} {2} ! Tout le monde rit.', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Pour le défilé, Madame Lila met {1} sur sa tête et {2} dans son sac. Soudain, {1:le} {3} ! Les clients applaudissent.',
        s: [N('un', 'any', { sg: true, c: true }), N('des', 'any', { c: true }), V('il')] }
    ]),
    T('boutique-2', 'boutique', 'lila', 'La vitrine magique', [
      { text: 'Dans la vitrine, il y a {1} !', s: [N('un', 'any')] },
      { text: 'Dans la vitrine, il y a {1} et {2}.', s: [N('un', 'any', { c: true }), N('un', 'vet')] },
      { text: 'Dans la vitrine, il y a {1}. La nuit, {1:le} {2} ! Le matin, Madame Lila trouve {3}.',
        s: [N('un', 'any', { sg: true, c: true }), V('il'), N('un', 'vet')] },
      { text: 'Dans la vitrine, il y a {1}. La nuit, {1:le} {2} ! Le matin, Madame Lila trouve {3} sur le tapis. Quelle surprise !',
        s: [N('qty3', 'ani', { c: true }), V('ils'), N('des', 'any', { c: true })] }
    ]),
    // ---------------- le refuge (Léo) ----------------
    T('refuge-1', 'refuge', 'leo', 'Le repas du refuge', [
      { text: 'Léo donne {1} au chien !', s: [N('un', 'any')] },
      { text: 'Léo donne {1} au chien. Le chien est content !', s: [N('un', 'any', { c: true })] },
      { text: 'Léo donne {1} au lapin. Le lapin {2} ! Léo rit.', s: [N('un', 'any', { c: true }), V('il')] },
      { text: 'Ce matin, Léo donne {1} aux lapins. Les lapins {2} ! Puis {3} arrive dans le refuge. Quelle journée !',
        s: [N('des', 'any', { c: true }), V('ils'), N('un', 'ani', { sg: true, c: true })] }
    ]),
    T('refuge-2', 'refuge', 'leo', 'Un nouvel ami', [
      { text: 'Au refuge, il y a {1} !', s: [N('un', 'ani')] },
      { text: 'Au refuge, Léo a {1}. C’est un nouvel ami !', s: [N('un', 'ani', { c: true })] },
      { text: 'Au refuge, Léo trouve {1} dans une boîte. {1:le} {2} ! Léo dit : « Bienvenue ! »', s: [N('un', 'ani', { sg: true, c: true }), V('il')] },
      { text: 'Au refuge, Léo trouve {1} dans une boîte. {1:le} {2} toute la nuit ! Le matin, Léo leur donne {3}.',
        s: [N('qty3', 'ani', { c: true }), V('ils'), N('des', 'obj', { c: true })] }
    ]),
    // ---------------- le marché (Monsieur Karim, Mamie Jo) ----------------
    T('marche-1', 'marche', 'karim', 'Le stand de Monsieur Karim', [
      { text: 'Monsieur Karim vend {1} !', s: [N('un', 'any')] },
      { text: 'Monsieur Karim vend {1}. Les clients achètent {2}.', s: [N('un', 'any', { c: true }), N('des', 'nour')] },
      { text: 'Au marché, Monsieur Karim vend {1}. Tout à coup, {1:le} {2} ! Les clients rient.', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Au marché, Monsieur Karim vend {1} et {2}. Tout à coup, {2:le} {3} sur la table ! Monsieur Karim dit : « Revenez ! »',
        s: [N('un', 'any', { c: true }), N('qty3', 'ani', { c: true }), V('ils')] }
    ]),
    T('marche-2', 'marche', 'mamiejo', 'La soupe de Mamie Jo', [
      { text: 'Mamie Jo fait une soupe avec {1} !', s: [N('un', 'any')] },
      { text: 'Mamie Jo fait une soupe avec {1} et {2}. Miam !', s: [N('un', 'any', { c: true }), N('un', 'any')] },
      { text: 'Mamie Jo fait une soupe avec {1}. Dans la soupe, {1:le} {2} ! « Miam ! » dit Mamie Jo.', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Mamie Jo fait une soupe avec {1} et {2}. Dans la soupe, {1:le} {3} ! Mamie Jo goûte : « C’est délicieux ! »',
        s: [N('des', 'any', { c: true }), N('un', 'any'), V('ils')] }
    ]),
    // ---------------- la place (Inès, Sami) ----------------
    T('place-1', 'place', 'ines', 'Une drôle de pluie', [
      { text: 'Sur la place, il pleut {1} !', s: [N('des', 'any')] },
      { text: 'Sur la place, il pleut {1} ! Inès ouvre son parapluie.', s: [N('des', 'any', { c: true })] },
      { text: 'Sur la place, il pleut {1} ! Inès ouvre son parapluie. Sous le parapluie, {2} {3} !',
        s: [N('des', 'any'), N('un', 'ani', { sg: true, c: true }), V('il')] },
      { text: 'Ce matin, sur la place, il pleut {1} ! Inès ouvre son parapluie. Sous le parapluie, {2} {3}. Quelle drôle de journée !',
        s: [N('des', 'any', { c: true }), N('qty3', 'ani', { c: true }), V('ils')] }
    ]),
    T('place-2', 'place', 'sami', 'La fontaine', [
      { text: 'Dans la fontaine, il y a {1} !', s: [N('un', 'any')] },
      { text: 'Dans la fontaine, Sami voit {1}. Quelle surprise !', s: [N('un', 'any', { c: true })] },
      { text: 'Dans la fontaine, Sami voit {1}. {1:le} {2} dans l’eau ! Sami rit.', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Dans la fontaine, Sami voit {1}. {1:le} {2} dans l’eau ! Puis Sami trouve {3} sur le banc. Quelle surprise !',
        s: [N('qty3', 'any', { c: true }), V('ils'), N('un', 'any', { c: true })] }
    ]),
    // ---------------- le parc (Monsieur Paul) ----------------
    T('parc-1', 'parc', 'paul', 'Le pique-nique', [
      { text: 'Au parc, Monsieur Paul mange {1} !', s: [N('un', 'any')] },
      { text: 'Au parc, Monsieur Paul mange {1}. Il boit du lait.', s: [N('un', 'any', { c: true })] },
      { text: 'Au parc, Monsieur Paul fait un pique-nique avec {1}. Après le repas, {1:le} {2} sur l’herbe !', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Au parc, Monsieur Paul fait un pique-nique avec {1}. Il apporte {2}. Après le repas, {1:le} {3} sur l’herbe !',
        s: [N('qty3', 'ani', { c: true }), N('des', 'any', { c: true }), V('ils')] }
    ]),
    T('parc-2', 'parc', 'paul', 'Le toboggan', [
      { text: 'Sur le toboggan, il y a {1} !', s: [N('un', 'any')] },
      { text: 'Sur le toboggan, il y a {1}. Youpi !', s: [N('un', 'any', { c: true })] },
      { text: 'Sur le toboggan, il y a {1}. En bas, {1:le} {2} ! Monsieur Paul rit.', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Au parc, {1} glissent sur le toboggan. En bas, {1:le} {2} ! Puis {3} arrive avec un ballon. Monsieur Paul rit.',
        s: [N('qty3', 'any', { c: true }), V('ils'), N('un', 'ani', { sg: true, c: true })] }
    ]),
    // ---------------- la cabane (Mamie Jo) ----------------
    T('cabane-1', 'cabane', 'mamiejo', 'La fête dans la cabane', [
      { text: 'Pour la fête, Mamie Jo prépare {1} !', s: [N('un', 'any')] },
      { text: 'Pour la fête, Mamie Jo prépare {1}. Les amis arrivent !', s: [N('un', 'any', { c: true })] },
      { text: 'Pour la fête, Mamie Jo prépare {1}. Tout à coup, {1:le} {2} sur la table ! Les amis applaudissent.', s: [N('un', 'any', { sg: true, c: true }), V('il')] },
      { text: 'Pour la fête, Mamie Jo prépare {1} et {2}. Tout à coup, {2:le} {3} sur la table ! Les amis applaudissent. Quelle fête !',
        s: [N('un', 'any', { c: true }), N('qty3', 'any', { c: true }), V('ils')] }
    ]),
    T('cabane-2', 'cabane', 'mamiejo', 'L’histoire du soir', [
      { text: 'Dans le livre de Mamie Jo, il y a {1} !', s: [N('un', 'ani')] },
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, il y a {1}.', s: [N('un', 'any', { c: true })] },
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, {1} {2} dans la forêt. Fin !', s: [N('un', 'ani', { sg: true, c: true }), V('il')] },
      { text: 'Le soir, Mamie Jo lit une histoire. Dans l’histoire, {1} {2} dans la forêt. Le roi cherche {3} partout. Fin !',
        s: [N('qty3', 'ani', { c: true }), V('ils'), N('un', 'any', { c: true })] }
    ])
  ];
  RG.byId = {};
  RG.stories.forEach(t => { RG.byId[t.id] = t; });
  RG.forLoc = (loc) => RG.stories.filter(t => t.loc === loc);

  /* In every mission: one « Mon histoire rigolote » step before the end-of-story recall (« histoire »), else before
     the last reading moment. 5 minutes, taken from the longest steps so the mission keeps its length. Not on the
     short route (it is a bonus for a full session). */
  RG.weave = function (L) {
    if (!L || L.steps.some(st => st.type === 'rigolo') || !RG.forLoc(L.loc).length) return;
    const step = { id: 'rigolo', type: 'rigolo', title: 'Mon histoire rigolote', min: 5, core: false, woven: true, skill: 'lecture',
      goal: 'Choose the missing words (nouns, colour adjectives, verbs) to make a silly story, then read it aloud.' };
    const iEnd = L.steps.findIndex(st => st.id === 'histoire');
    const iLis = L.steps.findIndex(st => st.id === 'lis2');
    const at = iEnd >= 0 ? iEnd : iLis >= 0 ? iLis : L.steps.length;
    L.steps.splice(at, 0, step);
    let debt = step.min;
    for (let round = 0; round < 4 && debt > 0; round++) L.steps.filter(st => !st.woven).sort((a, b) => b.min - a.min).forEach(st => { if (debt > 0 && st.min >= 5) { st.min--; debt--; } });
  };
  (ARA.curriculum ? ARA.curriculum.lessons : []).forEach(RG.weave);
})(typeof window !== 'undefined' ? window : globalThis);
