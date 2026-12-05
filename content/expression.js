/* SPEAKING AND WRITING (Phase 5).
   banks       per unit: the words for « J’écris » (write a sentence with a word bank). Every subject is a third person,
               every verb fits every object, so any combination is a correct French sentence (silly ones are welcome).
               K: who + a whole action · Grade 1: who + does + what · Grade 2: + where · Grade 3: + why.
   dialogues   « On joue la scène » : the tutor plays the character and reads their lines aloud; the child picks a reply
               that fits, then says it. Every reply marked ok fits; the other one does not answer the question.
   Placement   (end of file): « J’écris » and the scene go just before « La fin de l’histoire » when the mission has
               the minutes (45–75 min in all); otherwise they wait in « Extra challenges » in the tutor drawer.
   The retelling (« Raconte l’histoire ») closes « La fin de l’histoire » (js/activities/expression.js). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const EX = ARA.expression = ARA.expression || {};

  EX.banks = {
    1: { who: ['Madame Lila', 'Inès', 'Sami'],
      does: [{ v: 'porte', k: 'porte une robe' }, { v: 'choisit', k: 'choisit un pull' }, { v: 'range', k: 'range les chapeaux' }],
      what: ['une robe rouge', 'un pull bleu', 'un chapeau vert', 'des bottes noires'],
      where: ['dans la boutique', 'au défilé', 'sur la place'],
      why: ['parce que c’est joli', 'parce qu’il fait froid', 'parce que c’est la fête'] },
    2: { who: ['Léo', 'Inès', 'Mamie Jo'],
      does: [{ v: 'nourrit', k: 'nourrit le chien' }, { v: 'caresse', k: 'caresse le lapin' }, { v: 'cherche', k: 'cherche le hibou' }],
      what: ['le petit lapin', 'le chien marron', 'la tortue', 'le hibou'],
      where: ['au refuge', 'dans la forêt', 'près de la mare'],
      why: ['parce que c’est l’heure du repas', 'parce que c’est son travail', 'parce que les animaux sont contents'] },
    3: { who: ['Monsieur Karim', 'Mamie Jo', 'Inès'],
      does: [{ v: 'achète', k: 'achète des pommes' }, { v: 'vend', k: 'vend des carottes' }, { v: 'compte', k: 'compte les tomates' }],
      what: ['trois pommes rouges', 'des carottes', 'deux baguettes', 'des fraises'],
      where: ['au marché', 'sur l’étal', 'dans le camion'],
      why: ['pour la soupe', 'parce que c’est le jour du marché', 'pour les voisins'] },
    4: { who: ['Sami', 'Inès', 'Mamie Jo'],
      does: [{ v: 'met', k: 'met son manteau' }, { v: 'prend', k: 'prend son parapluie' }, { v: 'porte', k: 'porte des bottes' }],
      what: ['un bonnet', 'son manteau', 'des gants', 'des bottes'],
      where: ['à la piscine', 'au parc', 'dans la neige'],
      why: ['parce qu’il pleut', 'parce qu’il fait froid', 'parce qu’il neige'] },
    5: { who: ['Monsieur Paul', 'Moustache', 'Sami'],
      does: [{ v: 'cherche', k: 'cherche le chat' }, { v: 'cache', k: 'cache le hérisson' }, { v: 'trouve', k: 'trouve la balle' }],
      what: ['le hérisson', 'la balle rouge', 'le chat noir', 'le panier'],
      where: ['sous le banc', 'derrière l’arbre', 'près de la fontaine'],
      why: ['parce que c’est un jeu', 'parce qu’il fait beau', 'pour la chasse aux indices'] },
    6: { who: ['Mamie Jo', 'Lina', 'Monsieur Karim'],
      does: [{ v: 'apporte', k: 'apporte le gâteau' }, { v: 'prépare', k: 'prépare les ballons' }, { v: 'regarde', k: 'regarde les guirlandes' }],
      what: ['les guirlandes', 'le gâteau', 'les ballons', 'les invitations'],
      where: ['sur la place', 'sur la table', 'près de la fontaine'],
      why: ['parce que c’est la fête', 'pour les voisins', 'parce que c’est samedi'] },
    7: { who: ['Mamie Jo', 'Sami', 'Léo'],
      does: [{ v: 'cherche', k: 'cherche son manteau' }, { v: 'trouve', k: 'trouve le chien' }, { v: 'regarde', k: 'regarde le chat gris' }],
      what: ['son manteau rouge', 'le chien perdu', 'le chat gris', 'une pomme'],
      where: ['dans la cabane', 'au parc', 'au marché'],
      why: ['parce qu’il neige', 'parce que c’est important', 'pour Mamie Jo'] },
    8: { who: ['Lina', 'Mamie Jo', 'Sami'],
      does: [{ v: 'prépare', k: 'prépare les chaises' }, { v: 'regarde', k: 'regarde le spectacle' }, { v: 'accroche', k: 'accroche la lune' }],
      what: ['la lune en papier', 'les chaises', 'le décor', 'la lampe'],
      where: ['dans la salle', 'sur la scène', 'à l’école'],
      why: ['pour le spectacle', 'parce que c’est le soir', 'pour les spectateurs'] }
  };
  EX.SLOTS = { k: ['who', 'does'], g1: ['who', 'does', 'what'], g2: ['who', 'does', 'what', 'where'], g3: ['who', 'does', 'what', 'where', 'why'] };
  EX.SLOT_FR = { who: 'Qui ?', does: 'Fait quoi ?', what: 'Quoi ?', where: 'Où ?', why: 'Pourquoi ?' };

  // a line of the scene: { c: character, fr } said by the tutor, or { kid: [[reply, ok], …], hint } for the child
  const C = (c, fr) => ({ c, fr });
  const K = (opts, hint) => ({ kid: opts.map(o => ({ fr: o[0], ok: !!o[1] })), hint: hint || null });
  EX.dialogues = {
    u1l2: { title: 'À la boutique', c: 'lila', lines: [
      C('lila', 'Bonjour ! Qu’est-ce que tu veux ?'), K([['Je voudrais un pull bleu, s’il vous plaît.', 1], ['Je voudrais une robe rouge, s’il vous plaît.', 1], ['Il y a un chat.', 0]]),
      C('lila', 'Quelle taille ? Petit ou grand ?'), K([['Petit, s’il vous plaît.', 1], ['Grand, s’il vous plaît.', 1], ['Il est huit heures.', 0]], 'Madame Lila demande : petit ou grand ?'),
      C('lila', 'Voilà ! Autre chose ?'), K([['Non merci, au revoir !', 1], ['Oui, un chapeau vert, s’il vous plaît.', 1], ['Je suis au refuge.', 0]])] },
    u3l2: { title: 'Au marché', c: 'karim', lines: [
      C('karim', 'Bonjour ! Qu’est-ce que tu veux ?'), K([['Je voudrais des carottes, s’il vous plaît.', 1], ['Je voudrais des pommes, s’il vous plaît.', 1], ['Je porte un pull.', 0]]),
      C('karim', 'Tu en veux combien ?'), K([['J’en veux trois.', 1], ['J’en veux cinq, s’il vous plaît.', 1], ['Il est rouge.', 0]], 'Il demande combien : dis un nombre.'),
      C('karim', 'Voilà ! Bonne journée !'), K([['Merci, au revoir !', 1], ['Merci, bonne journée !', 1], ['Je cherche Moustache.', 0]])] },
    u6l1: { title: 'L’invitation', c: 'mamiejo', lines: [
      C('mamiejo', 'Samedi, c’est la fête du quartier. Tu viens ?'), K([['Oui, je viens !', 1], ['Oui, avec plaisir !', 1], ['Il neige au parc.', 0]]),
      C('mamiejo', 'Super ! Tu apportes quelque chose ?'), K([['J’apporte des fruits.', 1], ['J’apporte un gâteau.', 1], ['Je dors.', 0]], 'Mamie Jo demande ce que tu apportes.'),
      C('mamiejo', 'La fête commence à midi. À samedi !'), K([['À samedi !', 1], ['Merci, à samedi !', 1], ['Bonne nuit, le lapin.', 0]])] },
    u7l1: { title: 'Le manteau de Mamie Jo', c: 'mamiejo', lines: [
      C('mamiejo', 'Oh là là ! Je ne trouve pas mon manteau. Tu peux m’aider ?'), K([['Oui, je peux t’aider !', 1], ['Oui, bien sûr !', 1], ['Il fait chaud.', 0]]),
      C('mamiejo', 'Est-ce qu’il est sur la chaise ?'), K([['Non, il est sous le chat !', 1], ['Non, il n’est pas sur la chaise.', 1], ['Oui, j’aime les pommes.', 0]], 'Mamie Jo demande où est son manteau.'),
      C('mamiejo', 'Merci ! Il neige. Qu’est-ce que je mets aussi ?'), K([['Mets ton bonnet et tes gants.', 1], ['Mets ton écharpe.', 1], ['Mets ton maillot.', 0]], 'Il neige : il fait froid !')] },
    u7l2: { title: 'Biscuit est perdu', c: 'sami', lines: [
      C('sami', 'Biscuit est perdu ! Tu l’as vu ?'), K([['Oui, il est près de la mare.', 1], ['Non, mais on peut le chercher.', 1], ['Je voudrais une pomme.', 0]]),
      C('sami', 'Où est la mare ?'), K([['Va tout droit, puis tourne à gauche.', 1], ['C’est à côté du banc.', 1], ['Elle est très jolie.', 0]], 'Sami demande le chemin.'),
      C('sami', 'Merci ! Tu viens avec moi ?'), K([['Oui, je viens !', 1], ['Oui, d’accord !', 1], ['Il est huit heures.', 0]])] },
    u7l3: { title: 'J’aide Monsieur Karim', c: 'karim', lines: [
      C('karim', 'Bonjour ! Tu peux m’aider, s’il te plaît ?'), K([['Oui, avec plaisir !', 1], ['Oui, je peux t’aider.', 1], ['Il pleut.', 0]]),
      C('karim', 'Tu peux porter le panier ?'), K([['Oui, je le porte.', 1], ['Il est trop lourd pour moi.', 1], ['Je m’appelle Biscuit.', 0]], 'Monsieur Karim parle du panier.'),
      C('karim', 'Merci beaucoup ! Tu veux une pomme ?'), K([['Oui, merci !', 1], ['Oui, s’il te plaît !', 1], ['Au revoir, le chat !', 0]])] },
    u7l4: { title: 'Le rapport du détective', c: 'paul', lines: [
      C('paul', 'Qu’est-ce qui s’est passé au refuge ?'), K([['Le pot de peinture est tombé.', 1], ['Il y a des traces bleues partout.', 1], ['J’aime le gâteau.', 0]]),
      C('paul', 'Qui a fait ça ?'), K([['C’est le petit chat gris.', 1], ['C’est le chien.', 0]], 'Les traces sont trop petites pour le chien.'),
      C('paul', 'Comment tu le sais ?'), K([['Il a les pattes bleues.', 1], ['Les traces vont jusqu’au panier des chats.', 1], ['Parce qu’il fait beau.', 0]])] },
    u7l5: { title: 'Ton matin', c: 'ines', lines: [
      C('ines', 'Le matin, à quelle heure tu te lèves ?'), K([['Je me lève à sept heures.', 1], ['Je me lève à huit heures.', 1], ['Je mange une pomme.', 0]], 'Inès demande à quelle heure.'),
      C('ines', 'Qu’est-ce que tu manges le matin ?'), K([['Je mange une tartine.', 1], ['Je bois du lait.', 1], ['Je vais au parc.', 0]]),
      C('ines', 'Comment tu vas à l’école ?'), K([['Je vais à l’école à pied.', 1], ['Je vais à l’école en voiture.', 1], ['Je suis un chat.', 0]])] },
    u7l6: { title: 'L’interview', c: 'lila', lines: [
      C('lila', 'Bonjour ! Tu fais le journal du quartier ?'), K([['Oui ! Je peux te poser une question ?', 1], ['Oui, c’est moi !', 1], ['Il fait froid.', 0]]),
      C('lila', 'Bien sûr ! Pose ta question.'), K([['Qu’est-ce que tu aimes à la fête ?', 1], ['Pourquoi tu aimes le quartier ?', 1], ['Oui.', 0]], 'Pose une vraie question !'),
      C('lila', 'J’aime la musique, parce que tout le monde danse !'), K([['Merci ! Et avec qui tu danses ?', 1], ['Merci ! Pourquoi tu aimes danser ?', 1], ['Non.', 0]], 'Pose une autre question pour en savoir plus.')] }
  };

  /* Placement: before « La fin de l’histoire » when the mission has the minutes, else in Extra challenges. */
  const CUR = ARA.curriculum;
  const MAX = 75;
  CUR.lessons.forEach(L => {
    const add = (step) => {
      const at = L.steps.findIndex(s => s.id === 'histoire' || s.id === 'lis2');
      if (CUR.minutes(L) + step.min <= MAX && L.unit !== 7) L.steps.splice(at >= 0 ? at : L.steps.length, 0, step);
      else { step.extra = true; L.extensions.push(step); }
    };
    const dl = EX.dialogues[L.id];
    if (dl && !CUR.step(L, 'scene')) add({ id: 'scene', type: 'dialogue', title: 'On joue la scène', min: 4, skill: 'parole', core: false, dlg: dl,
      goal: 'A short scene: you play the character and read their lines aloud; the child picks a reply that fits, then says it to you.',
      tutor: { fr: dl.lines[0].fr, en: 'You play ' + (ARA.characters[dl.c] || {}).name + ': read each of their lines aloud, with expression. The child taps a reply that fits, then says it to you. Mark the spoken French below. Picking the reply counts as Listening.' } });
    if (EX.banks[L.unit] && !CUR.step(L, 'ecris') && L.quest) add({ id: 'ecris', type: 'ecrire', title: 'J’écris', min: 4, skill: 'creation', core: false,
      goal: 'Write a sentence with a word bank (K: two blocks · Grade 1: who, does, what · Grade 2: + where · Grade 3: + why). Any combination is correct French; it goes into « Mon carnet de reporter ».',
      tutor: { fr: 'Écris une phrase sur l’histoire. Qui ? Fait quoi ?', en: 'Free writing with a word bank: every combination is correct. Ask the child to read the sentence back to you, then to say a new one without the blocks.' } });
  });
})(typeof window !== 'undefined' ? window : globalThis);
