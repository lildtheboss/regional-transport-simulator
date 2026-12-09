/* REWARDS catalogue and the "Où commence-t-on ?" placement probes. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  // kind: outfit (wardrobe, worn at once), animal / improvement / sticker (a set spot in the child's own place, js/art/homes.js; stickers also in mini-books)
  // unit: a mission in that unit must be completed first. skill/skillMin: stars needed in a skill.
  const list = [
    { id: 'o-robe-turq', kind: 'outfit', spec: 'robe:turquoise', fr: 'une robe turquoise', cost: 3, unit: 1 },
    { id: 'o-chap-viol', kind: 'outfit', spec: 'chapeau:violet', fr: 'un chapeau violet', cost: 2, unit: 1 },
    { id: 'o-bottes-rose', kind: 'outfit', spec: 'bottes:rose', fr: 'des bottes roses', cost: 3, unit: 1 },
    { id: 'o-ech-turq', kind: 'outfit', spec: 'echarpe:turquoise', fr: 'une écharpe turquoise', cost: 2, unit: 4 },
    { id: 'o-lun-rose', kind: 'outfit', spec: 'lunettes:rose', fr: 'des lunettes de soleil roses', cost: 3, unit: 4 },
    { id: 'o-casq', kind: 'outfit', spec: 'casquette:bleu_fonce', fr: 'une casquette bleu foncé', cost: 3, unit: 4, skill: 'parole', skillMin: 2 },
    { id: 'o-manteau', kind: 'outfit', spec: 'manteau:violet', fr: 'un manteau violet', cost: 4, unit: 4 },
    { id: 'o-jupe', kind: 'outfit', spec: 'jupe:bleu_clair', fr: 'une jupe bleu clair', cost: 3, unit: 1, skill: 'lecture', skillMin: 3 },
    { id: 'o-noeud-rose', kind: 'outfit', spec: 'noeud:rose', fr: 'un nœud rose', cost: 2, unit: 1 },
    { id: 'o-tshirt-vert', kind: 'outfit', spec: 'tshirt:vert', fr: 'un t-shirt vert', cost: 2, unit: 1 },
    { id: 'o-salop-bleu', kind: 'outfit', spec: 'salopette:bleu', fr: 'une salopette bleue', cost: 4, unit: 1 },
    { id: 'o-baskets-blanc', kind: 'outfit', spec: 'baskets:blanc', fr: 'des baskets blanches', cost: 3, unit: 2 },
    { id: 'o-capuche-vert', kind: 'outfit', spec: 'capuche:vert', fr: 'un pull à capuche vert', cost: 4, unit: 2 },
    { id: 'o-gilet-jaune', kind: 'outfit', spec: 'gilet:jaune', fr: 'un gilet jaune', cost: 3, unit: 2 },
    { id: 'o-sac-orange', kind: 'outfit', spec: 'sacados:orange', fr: 'un sac à dos orange', cost: 3, unit: 3 },
    { id: 'o-noeud-rouge', kind: 'outfit', spec: 'noeud:rouge', fr: 'un nœud rouge', cost: 2, unit: 3 },
    { id: 'o-salop-rose', kind: 'outfit', spec: 'salopette:rose', fr: 'une salopette rose', cost: 4, unit: 3 },
    { id: 'o-pantalon-violet', kind: 'outfit', spec: 'pantalon:violet', fr: 'un pantalon violet', cost: 3, unit: 3 },
    { id: 'o-capuche-orange', kind: 'outfit', spec: 'capuche:orange', fr: 'un pull à capuche orange', cost: 4, unit: 4 },
    { id: 'o-bonnet-turq', kind: 'outfit', spec: 'bonnet:turquoise', fr: 'un bonnet turquoise', cost: 2, unit: 4 },
    { id: 'o-cape-rouge', kind: 'outfit', spec: 'cape:rouge', fr: 'une cape rouge', cost: 5, unit: 4, skill: 'parole', skillMin: 2 },
    { id: 'o-baskets-orange', kind: 'outfit', spec: 'baskets:orange', fr: 'des baskets orange', cost: 3, unit: 5 },
    { id: 'o-gilet-rouge', kind: 'outfit', spec: 'gilet:rouge', fr: 'un gilet rouge', cost: 3, unit: 5 },
    { id: 'o-short-vert', kind: 'outfit', spec: 'short:vert', fr: 'un short vert', cost: 2, unit: 5 },
    { id: 'o-couronne', kind: 'outfit', spec: 'couronne', fr: 'une couronne', cost: 6, unit: 6, skill: 'lecture', skillMin: 3 },
    { id: 'o-cape-violet', kind: 'outfit', spec: 'cape:violet', fr: 'une cape violette', cost: 5, unit: 7, skill: 'creation', skillMin: 2 },
    { id: 'a-lapin', kind: 'animal', spec: 'lapin:gris+ruban:rose', fr: 'un lapin gris avec un ruban rose', cost: 4, unit: 2 },
    { id: 'a-chat', kind: 'animal', spec: 'chat:blanc+collier:bleu', fr: 'un chat blanc avec un collier bleu', cost: 4, unit: 2 },
    { id: 'a-herisson', kind: 'animal', spec: 'herisson', fr: 'un hérisson', cost: 5, unit: 2, skill: 'parole', skillMin: 2 },
    { id: 'a-tortue', kind: 'animal', spec: 'tortue', fr: 'une tortue', cost: 5, unit: 3 },
    { id: 'a-perroquet', kind: 'animal', spec: 'perroquet:rouge', fr: 'un perroquet rouge', cost: 6, unit: 5, skill: 'lecture', skillMin: 6 },
    { id: 'a-canard', kind: 'animal', spec: 'canard:jaune', fr: 'un canard jaune', cost: 4, unit: 5 },
    { id: 'i-fleurs', kind: 'improvement', spec: 'fleurs', icon: '🌷', fr: 'des pots de fleurs', cost: 3, unit: 1 },
    { id: 'i-lampions', kind: 'improvement', spec: 'lampions', icon: '🏮', fr: 'des lampions', cost: 4, unit: 3, skill: 'parole', skillMin: 3 },
    { id: 'i-banc', kind: 'improvement', spec: 'bancbleu', icon: '🪑', fr: 'un banc bleu', cost: 3, unit: 5 },
    { id: 'i-cabane', kind: 'improvement', spec: 'cabanearbre', icon: '🌳', fr: 'une cabane dans l’arbre', cost: 6, unit: 5, skill: 'creation', skillMin: 2 },
    { id: 'i-arc', kind: 'improvement', spec: 'arcenciel', icon: '🌈', fr: 'un arc-en-ciel', cost: 5, unit: 4 },
    { id: 'i-mural', kind: 'improvement', spec: 'mural', icon: '🎨', fr: 'une enseigne avec mon prénom', cost: 3, unit: 3 },
    { id: 's-gateau', kind: 'sticker', spec: 'gateau', fr: 'un gâteau', cost: 1, unit: 1 },
    { id: 's-ballon', kind: 'sticker', spec: 'ballon:rouge', fr: 'un ballon rouge', cost: 1, unit: 1 },
    { id: 's-fleur', kind: 'sticker', spec: 'fleur:violet', fr: 'une fleur violette', cost: 1, unit: 2 },
    { id: 's-cadeau', kind: 'sticker', spec: 'cadeau:bleu', fr: 'un cadeau bleu', cost: 2, unit: 3 },
    { id: 's-livre', kind: 'sticker', spec: 'livre:jaune', fr: 'un livre jaune', cost: 2, unit: 2 },
    { id: 's-drapeau', kind: 'sticker', spec: 'drapeau:vert', fr: 'un drapeau vert', cost: 2, unit: 6 }
  ];
  ARA.rewards = { list: list, byId: {} };
  list.forEach(r => { ARA.rewards.byId[r.id] = r; });

  ARA.placement = {
    read: [
      { text: 'un chat noir', pic: 'chat:noir', en: 'K: recognises a noun phrase with picture support' },
      { text: 'Le chat noir est sous le banc.', en: 'Grade 1: reads one sentence' },
      { text: 'Le chat noir dort sous le banc. Il porte un collier rouge.', en: 'Grade 2: two connected sentences' },
      { text: 'Ce matin, Moustache, le chat noir de Monsieur Paul, dort sous le banc vert. Un oiseau jaune chante dans l’arbre. Moustache ouvre un œil, mais il reste sous le banc parce qu’il fait chaud.', en: 'Grade 3: short paragraph' }
    ],
    numbers: [
      { max: 5, show: 5, en: 'counts to 5' }, { max: 10, show: 10, en: 'counts to 10' }, { max: 20, show: 17, en: 'reads/counts to 20' },
      { max: 31, show: 31, en: 'calendar numbers to 31' }, { max: 50, show: 46, en: 'counts by tens and ones to 50' }, { max: 100, show: 83, en: 'to 100' }
    ],
    speak: [
      { en: 'Points, gestures or says single words', ex: '« chat ! », « noir »' },
      { en: 'Uses a short frame with help', ex: '« Je vois un chat. »' },
      { en: 'Says a full sentence with a detail', ex: '« Le chat noir est sous le banc. »' },
      { en: 'Links ideas: et, mais, parce que, d’abord… puis', ex: '« Le chat dort sous le banc parce qu’il fait chaud, et l’oiseau chante. »' }
    ],
    vocab: [
      { spec: 'pull:rouge', word: 'un pull rouge', tier: 0 }, { spec: 'chien:marron', word: 'un chien', tier: 0 }, { spec: 'pomme:rouge', word: 'une pomme', tier: 0 },
      { spec: 'chaussures:bleu', word: 'des chaussures bleues', tier: 0 }, { spec: 'robe:violet', word: 'une robe violette', tier: 1 }, { spec: 'echarpe:gris', word: 'une écharpe grise', tier: 1 },
      { spec: 'ecureuil', word: 'un écureuil', tier: 1 }, { spec: 'tortue', word: 'une tortue', tier: 1 }, { spec: 'herisson', word: 'un hérisson', tier: 2 },
      { spec: 'pull:bleu_clair', word: 'un pull bleu clair', tier: 2 }, { spec: 'hibou', word: 'un hibou', tier: 2 }, { spec: 'robe:turquoise', word: 'une robe turquoise', tier: 2 }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
