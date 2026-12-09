/* UNIT 6 — La fête du quartier (planned from Mamie Jo’s cabane à histoires, held on the square) */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  const FETE = { bg: 'place' };
  const LMF = [{ id: 'T', t: 'table', c: 'bleu', x: 200 }, { id: 'F', t: 'fontaine', x: 520 }, { id: 'B', t: 'banc', c: 'vert', x: 820 }];
  const EVENTS_K = [
    { cap: 'On écrit les invitations.', scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650 }, { who: 'self', x: 330 }], items: [{ spec: 'invitation', x: 460, y: 380, w: 100 }] } },
    { cap: 'On décore la place.', scene: { bg: 'place', people: [{ who: 'self', x: 330 }], items: [{ spec: 'ballon:rouge', x: 500, y: 200, w: 90 }, { spec: 'ballon:jaune', x: 600, y: 180, w: 90 }] } },
    { cap: 'Les voisins arrivent.', scene: { bg: 'place', people: [{ who: 'karim', x: 250 }, { who: 'lila', x: 500 }, { who: 'ines', x: 750 }] } },
    { cap: 'On mange le gâteau !', scene: { bg: 'place', people: [{ who: 'sami', x: 300, expr: 'joie' }, { who: 'self', x: 700, expr: 'joie' }], items: [{ spec: 'gateau', x: 440, y: 330, w: 130 }] } }
  ];

  ARA.curriculum.addUnit({
    n: 6, loc: 'cabane', host: 'mamiejo', title: 'La fête du quartier', place: 'La cabane à histoires de Mamie Jo', en: 'The neighbourhood party',
    goal: 'Plan a neighbourhood celebration: read invitations, organise supplies, decorate, help guests, solve mix-ups and tell the story afterwards. Earlier characters and vocabulary come back. The unit ends with an original illustrated story saved to the bookshelf.',
    school: 'Narrative: sequence and retell with D’abord / Puis / Ensuite / Enfin (RL.K.2, RL.1.2, W.1.3, W.2.3). Invitation writing like the Zig Zag « Écriture express » (rédige un carton d’invitation). Combined numbers, colours and positions.'
  }, [
    // ------------------------------------------------------------ 6.1
    {
      id: 'u6l1', purpose: 'discover', title: 'Les invitations',
      mission: { fr: 'Mamie Jo organise la fête du quartier ! Lis les invitations et range les fournitures.', en: 'Mamie Jo is organising the neighbourhood party. Read invitations (who, when, where, what to bring), sort party supplies, and count invitations for the guests.' },
      story: { start: 'Mamie Jo finds the invitation from the park treasure hunt.', problem: 'The party is on Saturday and nothing is ready: invitations, supplies, guest list.', outcome: 'Invitations are delivered and supplies are sorted in boxes.' },
      speaking: { en: 'Invite someone and say what to bring.', frames: ['Fête !', 'Il y a une fête ___.', 'Il y a une fête samedi. Tu viens ?', 'Il y a une fête samedi sur la place. Tu peux apporter un gâteau ?'] },
      reading: 'Read invitations: who, when, where, what to bring; sort supplies by label.',
      featured: { fr: 'Tu viens ? / Apporte…', en: 'Are you coming? / Bring…' },
      newWords: ['la fête', 'l’invitation', 'apporter', 'samedi'],
      review: ['characters of the neighbourhood', 'numbers', 'places'],
      endCheck: 'Answers who / when / where / what-to-bring questions about a new invitation.',
      hands: 'Make a real paper invitation together for a family member: the student copies the key words (fête, samedi, parc).',
      outcome: { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }], items: [{ spec: 'invitation#6', x: 430, y: 380, w: 150 }] },
        cap: { k: ['Les invitations sont prêtes !'], g1: ['Bravo ! Tout le monde est invité.'], g2: ['Les invitations sont distribuées et les boîtes sont rangées. Vive la fête !'], g3: ['Toutes les invitations sont dans les boîtes aux lettres et les fournitures sont rangées. Mamie Jo coche sa liste : « Samedi, ce sera la plus belle fête du quartier ! »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : l’invitation du parc', 5, { core: true, pics: ['panier', 'invitation'], frames: { 0: 'Une invitation !', 1: 'Il y a ___.', 2: 'Il y a une invitation dans le panier.', 3: 'D’abord, j’ai suivi les indices. Ensuite, j’ai trouvé une invitation.' }, tutor: { fr: 'Tu te souviens ? Qu’est-ce qu’il y avait dans le panier ?', en: 'Retrieval from La chasse aux indices.' } }),
        S('intro', 'story', 'Une fête !', 5, { core: true, scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'surpris' }, { who: 'self', x: 330 }], items: [{ spec: 'invitation', x: 460, y: 390, w: 90 }] },
          cap: { k: ['Une fête !', 'Vive la fête !'], g1: ['Samedi, il y a une fête sur la place !', 'Mamie Jo organise une fête.'],
            g2: ['Mamie Jo lit l’invitation du parc : samedi, c’est la fête du quartier ! Il faut inviter tous les voisins.', 'Samedi, il y a une grande fête sur la place. Mamie Jo a besoin d’aide pour les invitations.'],
            g3: ['Dans la cabane à histoires, Mamie Jo pose l’enveloppe trouvée au parc sur la table. « Samedi, toute la rue se retrouve sur la place pour la fête du quartier ! Mais rien n’est prêt : ni les invitations, ni les décorations. » Elle te tend un crayon.', 'Chaque année, le quartier organise une grande fête. Cette année, c’est Mamie Jo qui s’en occupe, et elle compte sur toi. Première mission : lire et préparer les invitations.'] } }),
        S('lire', 'questions', 'Lis l’invitation', 10, { core: true,
          texts: {
            k: [{ text: 'La fête ! Samedi.', pic: { bg: 'place', items: [{ spec: 'ballon:rouge', x: 400, y: 200, w: 90 }, { spec: 'gateau', x: 480, y: 360, w: 110 }] }, qs: [{ q: 'Qu’est-ce que c’est ?', pics: ['gateau', 'livre:bleu', 'bottes:noir'], ans: 0 }] }],
            g1: [{ text: 'Viens à la fête ! Samedi, sur la place.', qs: [{ q: 'Où est la fête ?', opts: ['sur la place', 'au marché', 'au parc'], ans: 0 }, { q: 'La fête est lundi.', kind: 'vf', ans: false }] }],
            g2: [{ title: 'Invitation', text: 'Bonjour les voisins ! Samedi, il y a une fête sur la place. Venez à quatre heures. Apportez un dessert ou des fleurs ! Mamie Jo', qs: [{ q: 'Quel jour est la fête ?', opts: ['samedi', 'dimanche', 'mercredi'], ans: 0 }, { q: 'À quelle heure faut-il venir ?', opts: ['à quatre heures', 'à deux heures', 'à huit heures'], ans: 0 }, { q: 'Touche la phrase qui dit quoi apporter.', kind: 'evidence', ev: 3 }] },
              { title: 'Invitation', text: 'Chers voisins, vous êtes invités à la fête du quartier ! Elle commence samedi à trois heures, sur la place. Apportez des chaises, s’il vous plaît. Mamie Jo', qs: [{ q: 'Qu’est-ce qu’il faut apporter ?', opts: ['des chaises', 'des gâteaux', 'des ballons'], ans: 0 }, { q: 'La fête est au parc.', kind: 'vf', ans: false }, { q: 'Touche la phrase qui dit quand commence la fête.', kind: 'evidence', ev: 1 }] }],
            g3: [{ title: 'Invitation', text: 'Chers voisins, samedi prochain, à quatre heures, nous fêterons le quartier sur la place, à côté de la fontaine. Il y aura de la musique, des jeux et un grand gâteau. Monsieur Karim apportera des fruits et Madame Lila prépare un défilé. Si vous pouvez, apportez une chaise et votre bonne humeur ! S’il pleut, la fête aura lieu dans la cabane à histoires. Mamie Jo', qs: [{ q: 'Où sera la fête s’il fait beau ?', opts: ['sur la place, à côté de la fontaine', 'dans la cabane à histoires', 'au marché'], ans: 0 }, { q: 'Que se passe-t-il s’il pleut ?', kind: 'inference', opts: ['La fête aura lieu dans la cabane.', 'Il n’y a pas de fête.', 'Tout le monde apporte un parapluie.'], ans: 0 }, { q: 'Qui prépare un défilé ?', kind: 'who', pics: ['lila', 'karim', 'paul'], ans: 0 }, { q: 'Touche la phrase qui parle de la pluie.', kind: 'evidence', ev: 5 }] }]
          } }),
        S('tri', 'sort', 'Les boîtes de la fête', 10, { core: true, gen: 'sortGroups', opt: { groups: ['fete', 'maison', 'jeu'] }, instr: { k: 'Range dans les boîtes.', g1: 'Range les fournitures.', g2: 'Range chaque objet dans la bonne boîte.', g3: 'Lis les étiquettes des boîtes et range toutes les fournitures.' } }),
        S('facteur', 'offscreen', 'Le facteur', 8, { icon: 'bouge', title: 'On distribue les invitations !', student: 'Cours donner les invitations !', tutor: { fr: 'Apporte l’invitation à… Madame Lila ! Monsieur Karim !', en: 'Put character name cards around the room. The student “delivers” paper invitations by reading the names, and says « Tu viens à la fête ? ».', answers: ['Tu viens à la fête samedi ?'] } }),
        S('compte', 'pack', 'Combien d’invitations ?', 8, { mode: 'count', opt: { rounds: 3, items: ['invitation', 'ballon', 'bougie', 'cadeau'] }, prompt: { all: 'Combien y en a-t-il ?' } }),
        S('parle', 'speak', 'Tu viens ?', 10, { core: true, scene: { bg: 'place', people: [{ who: 'self', x: 330 }, { who: 'karim', x: 680 }] }, frames: { 0: 'Fête !', 1: 'Il y a une fête ___.', 2: 'Il y a une fête samedi. Tu viens ?', 3: 'Il y a une fête samedi sur la place. Tu peux apporter un gâteau ?' }, tutor: { fr: 'Bonjour ! Qu’est-ce qu’il y a samedi ?', en: 'Speaking goal: invite a neighbour (you play Monsieur Karim).', answers: ['Il y a une fête samedi. Tu viens ?', 'Apporte des fruits, s’il te plaît !'] } }),
        S('fin', 'questions', 'Une autre invitation', 6, { core: true, goal: 'End check.',
          texts: {
            k: [{ text: 'Viens au parc !', qs: [{ q: 'Où ?', pics: ['arbre', 'boite:rouge', 'tasse:bleu'], ans: 0 }] }],
            g1: [{ text: 'Viens à la fête ! Apporte un ballon.', qs: [{ q: 'Qu’est-ce qu’on apporte ?', pics: ['ballon:rouge', 'gateau', 'livre:bleu'], ans: 0 }] }],
            g2: [{ text: 'Sami t’invite ! Dimanche, il fête son anniversaire au parc. Apporte ton maillot de bain pour la piscine.', qs: [{ q: 'Qui invite ?', kind: 'who', pics: ['sami', 'ines', 'karim'], ans: 0 }, { q: 'Pourquoi faut-il un maillot de bain ?', opts: ['Il y a une piscine.', 'Il neige.', 'C’est un défilé.'], ans: 0 }] }],
            g3: [{ text: 'Inès fête ses huit ans vendredi après l’école, au refuge de Léo ! Les invités pourront donner à manger aux lapins. Inès demande à chacun d’apporter une carotte pour Pompon, mais pas de bonbons pour les animaux.', qs: [{ q: 'Où est la fête d’Inès ?', opts: ['au refuge', 'à l’école', 'au marché'], ans: 0 }, { q: 'Pourquoi faut-il apporter une carotte ?', kind: 'inference', opts: ['pour Pompon, le lapin', 'pour la soupe', 'pour Monsieur Karim'], ans: 0 }, { q: 'Touche la phrase qui dit ce qu’il ne faut pas apporter.', kind: 'evidence', ev: 2 }] }]
          } })
      ],
      short: ['intro', 'lire', 'tri', 'parle', 'fin'],
      extensions: [
        S('x-invit', 'build', 'Écris une invitation', 8, { sentences: { k: [{ tiles: ['Viens', 'à la fête !'] }], g1: [{ tiles: ['Viens', 'à la fête', 'samedi !'] }], g2: [{ tiles: ['Samedi,', 'il y a', 'une fête', 'sur la place.'] }], g3: [{ tiles: ['Chers voisins,', 'venez', 'à la fête', 'samedi', 'à quatre heures.'] }] }, tutor: { en: 'Like the Zig Zag « Écriture express » invitation card. Follow up by writing a real card on paper.' } }),
        S('x-tri', 'sort', 'Encore des fournitures', 6, { gen: 'sortGroups', opt: { groups: ['fete', 'classe', 'fruit'] } })
      ]
    },
    // ------------------------------------------------------------ 6.2
    {
      id: 'u6l2', purpose: 'task', title: 'On décore la place',
      mission: { fr: 'Prépare les décorations et décore la place avec les consignes de Mamie Jo.', en: 'Prepare decorations from a list that combines numbers and colours (« six ballons rouges »), then place them with positional instructions; finally give decorating instructions yourself.' },
      story: { start: 'Saturday morning: the square is empty.', problem: 'Mamie Jo’s decoration plan mixes numbers, colours and places.', outcome: 'The square is decorated exactly as planned.' },
      speaking: { en: 'Give a combined instruction in order.', frames: ['Ballons !', 'Mets ___ à côté de la fontaine.', 'Mets six ballons rouges à côté de la fontaine.', 'D’abord, mets les ballons rouges à côté de la fontaine. Puis, mets le gâteau sur la table.'] },
      reading: 'Read lists and instructions combining number + noun + colour + position.',
      featured: { fr: 'D’abord… puis…', en: 'First… then…' },
      newWords: ['décorer', 'la guirlande', 'le drapeau'],
      review: ['numbers', 'colours and agreement', 'positions'],
      endCheck: 'Packs a new decoration list with colour + number and places one decoration from a written instruction.',
      hands: 'Decorate a doll-house corner or the table with real objects following the student’s instructions.',
      outcome: { scene: { bg: 'place', people: [{ who: 'mamiejo', x: 680, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }], items: [{ from: 'deco', x: 420, y: 120, w: 160 }] },
        cap: { k: ['C’est joli !'], g1: ['La place est décorée !'], g2: ['La place est magnifique. Mamie Jo applaudit !'], g3: ['Les ballons flottent à côté de la fontaine et les drapeaux brillent au soleil. Mamie Jo applaudit : « C’est exactement comme sur mon plan ! »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : tu viens ?', 5, { core: true, scene: { bg: 'place', people: [{ who: 'self', x: 330 }, { who: 'lila', x: 680 }] }, frames: { 0: 'Fête !', 1: 'Tu viens ___ ?', 2: 'Il y a une fête samedi. Tu viens ?', 3: 'Il y a une fête samedi. Tu peux apporter des fleurs ?' }, tutor: { fr: 'Invite Madame Lila !', en: 'Retrieval from Les invitations.' } }),
        S('intro', 'story', 'Le plan de Mamie Jo', 5, { core: true, scene: { bg: 'place', people: [{ who: 'mamiejo', x: 680 }, { who: 'self', x: 330 }] },
          cap: { k: ['On décore !'], g1: ['C’est samedi. On décore la place !'], g2: ['C’est samedi matin. La place est vide. Mamie Jo a un plan pour les décorations.'], g3: ['Samedi matin, la place est encore vide. Mamie Jo sort un plan très précis : chaque ballon, chaque drapeau et chaque fleur a sa place. « Lis bien, dit-elle. Les couleurs et les nombres comptent ! »'] } }),
        S('deco', 'pack', 'Prépare les décorations', 12, { core: true, mode: 'list', save: 'deco', listTitle: { all: 'Les décorations' }, extraShelf: ['ballon:bleu', 'fleur:jaune'],
          lists: { k: [['ballon:rouge#3'], ['fleur:rose#4']], g1: [['ballon:rouge#6', 'drapeau:vert#2'], ['fleur:rose#5', 'ballon:jaune#3']], g2: [['ballon:rouge#6', 'drapeau:vert#4', 'fleur:violet#3'], ['ballon:jaune#8', 'drapeau:bleu#5', 'bougie:rose#6']], g3: [['ballon:rouge#16', 'drapeau:vert#12', 'fleur:violet#7'], ['ballon:jaune#20', 'drapeau:bleu#10', 'bougie:rose#8']] },
          tutor: { fr: 'Combien de ballons rouges ? Lis la couleur !', en: 'Number + colour: a blue balloon does not count as a red one. Agreement: « six ballons rouges », « trois fleurs violettes ».' } }),
        S('vrai', 'offscreen', 'On décore pour de vrai', 8, { icon: 'objets', title: 'Décore la table !', student: 'Suis les consignes.', tutor: { fr: 'Mets trois crayons rouges à côté du livre !', en: 'Real objects: combine number + colour + position.', answers: ['Mets deux crayons bleus sur la boîte.'] } }),
        S('place', 'place', 'Décore la place', 10, { core: true, bg: 'place',
          rounds: {
            k: { landmarks: LMF, objects: [{ id: 'g', spec: 'gateau' }], tasks: [{ obj: 'g', pos: 'sur', land: 'T' }], text: 'Le gâteau : sur la table', say: ['Le gâteau est sur la table.'] },
            g1: { landmarks: LMF, objects: [{ id: 'g', spec: 'gateau' }], tasks: [{ obj: 'g', pos: 'sur', land: 'T' }], text: 'Mets le gâteau sur la table bleue.', say: ['Le gâteau est sur la table.'] },
            g2: { landmarks: LMF, objects: [{ id: 'g', spec: 'gateau' }, { id: 'c', spec: 'cadeau:rouge' }], tasks: [{ obj: 'g', pos: 'sur', land: 'T' }, { obj: 'c', pos: 'sous', land: 'B' }], text: 'D’abord, mets le gâteau sur la table bleue. Puis, cache le cadeau rouge sous le banc.', say: ['Le gâteau est sur la table et le cadeau est sous le banc.'] },
            g3: { landmarks: LMF, objects: [{ id: 'g', spec: 'gateau' }, { id: 'c', spec: 'cadeau:rouge' }, { id: 'b', spec: 'ballon:jaune' }], tasks: [{ obj: 'g', pos: 'sur', land: 'T' }, { obj: 'c', pos: 'sous', land: 'B' }, { obj: 'b', pos: 'entre', land: 'F', land2: 'B' }], pairs: [['F', 'B']], text: 'Le gâteau doit être bien visible : mets-le sur la table bleue. Le cadeau rouge est une surprise pour Mamie Jo, alors cache-le sous le banc. Enfin, accroche le ballon jaune entre la fontaine et le banc.', say: ['Le ballon jaune est entre la fontaine et le banc.'] }
          } }),
        S('parle', 'speak', 'C’est toi qui décides', 10, { core: true, scene: { bg: 'place', people: [{ who: 'mamiejo', x: 760 }], items: [{ spec: 'ballon:rouge#6', x: 150, y: 300, w: 160 }, { spec: 'gateau', x: 420, y: 380, w: 110 }] }, frames: { 0: 'Ballons !', 1: 'Mets ___ à côté de la fontaine.', 2: 'Mets six ballons rouges à côté de la fontaine.', 3: 'D’abord, mets les ballons rouges à côté de la fontaine. Puis, mets le gâteau sur la table.' }, tutor: { fr: 'Où est-ce que je mets les ballons ?', en: 'Speaking goal: the student directs you.', answers: ['Mets les ballons à côté de la fontaine.'] } }),
        S('defi', 'place', 'Encore des décorations', 10, { gen: true, bg: 'place', opt: { animals: ['ballon', 'cadeau', 'drapeau', 'fleur', 'gateau'], landmarks: ['table', 'fontaine', 'banc'] } }),
        S('fin', 'pack', 'La dernière liste', 6, { core: true, mode: 'list', listTitle: { all: 'Pour la table' }, goal: 'End check.', extraShelf: ['tasse:rouge'],
          lists: { k: [['tasse:bleu#2'], ['assiette:jaune#3']], g1: [['tasse:bleu#4', 'assiette:jaune#4']], g2: [['tasse:bleu#6', 'assiette:jaune#6', 'bougie:vert#3']], g3: [['tasse:bleu#12', 'assiette:jaune#12', 'bougie:vert#8']] } })
      ],
      short: ['intro', 'deco', 'place', 'parle', 'fin'],
      extensions: [
        S('x-agree', 'pick', 'Rouges ou rouge ?', 8, { gen: 'pickAgree', tutor: { en: 'Colour agreement with plural nouns.' } }),
        S('x-graph', 'graph', 'Le diagramme des décorations', 10, { opt: { items: ['ballon', 'drapeau', 'fleur', 'bougie'] } })
      ]
    },
    // ------------------------------------------------------------ 6.3
    {
      id: 'u6l3', purpose: 'read', title: 'Le grand mélange',
      mission: { fr: 'Oh là là ! Il y a des mélanges à la fête. Lis les petits mots et aide les invités.', en: 'Mix-ups at the party! Read short notes from earlier characters and solve each problem: Pompon’s lookalikes, a swapped outfit from the boutique, a missing order from the market.' },
      story: { start: 'The party starts and the guests arrive.', problem: 'Everything gets mixed up: rabbits, outfits, the fruit order.', outcome: 'Each guest’s problem is solved and the party goes on.' },
      speaking: { en: 'Explain a solution with evidence.', frames: ['Celui-là !', 'C’est ___.', 'C’est le lapin avec le ruban bleu.', 'C’est celui-là parce que le petit mot dit « ruban bleu », pas « collier ».'] },
      reading: 'Read notes and combine details; point to the evidence in the text.',
      featured: { fr: 'parce que le petit mot dit…', en: 'because the note says…' },
      newWords: ['le mélange', 'l’invité / l’invitée', 'se tromper'],
      review: ['all units: colours, clothes, animals, numbers, positions'],
      endCheck: 'Solves a new mix-up note and points to the sentence that proves the answer.',
      hands: 'Make a “mix-up” with real objects (swap two cards) and let the student fix it with a reason.',
      outcome: { scene: { bg: 'place', people: [{ who: 'lila', x: 200, expr: 'joie' }, { who: 'karim', x: 420, expr: 'joie' }, { who: 'ines', x: 640, expr: 'joie' }, { who: 'self', x: 860, expr: 'joie' }], items: [{ spec: 'lapin:blanc+ruban:bleu', x: 560, y: 400, w: 120 }] },
        cap: { k: ['Tout va bien !'], g1: ['Bravo ! Les problèmes sont réglés.'], g2: ['Grâce à toi, chaque invité est content. La fête continue !'], g3: ['Madame Lila a sa robe, Monsieur Karim a ses fruits et Pompon est dans les bras d’Inès. Les invités t’applaudissent : la fête peut continuer !'] } },
      steps: [
        S('warm', 'speak', 'Rappel : décore !', 5, { core: true, pics: ['ballon:rouge#3', 'fontaine'], frames: { 0: 'Ballons !', 1: 'Mets ___.', 2: 'Mets trois ballons rouges à côté de la fontaine.', 3: 'D’abord, mets les ballons à côté de la fontaine, puis le gâteau sur la table.' }, tutor: { fr: 'Où on met les ballons ?', en: 'Retrieval from On décore la place.' } }),
        S('intro', 'story', 'Des mélanges !', 5, { core: true, scene: { bg: 'place', people: [{ who: 'ines', x: 250, expr: 'inquiet' }, { who: 'lila', x: 520, expr: 'surpris' }, { who: 'karim', x: 790, expr: 'inquiet' }] },
          cap: { k: ['Oh là là ! Des problèmes !'], g1: ['La fête commence. Mais il y a des problèmes !'], g2: ['La fête commence, mais tout se mélange : les lapins, les robes et même les fruits ! Lis les petits mots.'], g3: ['La musique commence, les invités arrivent… et soudain, c’est le grand mélange ! Trois voisins t’apportent chacun un petit mot. Pour les aider, il faut lire chaque détail et trouver la preuve dans le texte.'] } }),
        S('lapins', 'pick', 'Où est Pompon ?', 8, { core: true, note: true, goal: 'Pompon is back: combine details again.',
          rounds: {
            k: [[{ text: 'un ruban bleu', opts: ['lapin:blanc+ruban:bleu', 'lapin:blanc+ruban:vert', 'lapin:blanc+collier:bleu'], ans: 0, say: 'Pompon porte un ruban bleu.' }]],
            g1: [[{ text: 'Pompon est blanc. Il porte un ruban bleu.', opts: ['lapin:blanc+ruban:bleu', 'lapin:gris+ruban:bleu', 'lapin:blanc+ruban:rose'], ans: 0, say: 'C’est Pompon : il est blanc et il porte un ruban bleu.' }]],
            g2: [[{ text: 'À la fête, il y a quatre lapins ! Pompon est blanc. Il porte un ruban bleu, mais pas de collier.', opts: ['lapin:blanc+ruban:bleu', 'lapin:blanc+ruban:bleu+collier:rouge', 'lapin:gris+ruban:bleu', 'lapin:blanc+collier:bleu'], ans: 0, say: 'C’est celui-là : il n’a pas de collier.' }]],
            g3: [[{ text: 'Inès a écrit : « Attention, les lapins du refuge sont venus à la fête ! Pompon est tout blanc. Aujourd’hui, il porte un ruban bleu pour la fête, mais il a enlevé son collier rouge ce matin. »', opts: ['lapin:blanc+ruban:bleu', 'lapin:blanc+ruban:bleu+collier:rouge', 'lapin:marron+ruban:bleu', 'lapin:blanc+collier:rouge'], ans: 0, say: 'C’est celui-là parce qu’il porte un ruban bleu et pas de collier.' }]]
          } }),
        S('robe', 'dress', 'La robe de Madame Lila', 10, { core: true, who: 'lila', note: true, autoWardrobe: true,
          clues: { k: [{ text: 'une robe verte', need: ['robe:vert'] }], g1: [{ text: 'Madame Lila porte une robe verte et un chapeau jaune.', need: ['robe:vert', 'chapeau:jaune'] }],
            g2: [{ text: 'Pour le défilé, Madame Lila voulait une robe verte, un chapeau jaune et des chaussures blanches. Mais on lui a donné une robe rouge !', need: ['robe:vert', 'chapeau:jaune', 'chaussures:blanc'], avoid: ['robe:rouge'] }],
            g3: [{ text: 'Madame Lila est déçue : on a mélangé les sacs ! Pour le défilé, elle avait choisi une robe vert foncé, pas vert clair, avec un chapeau jaune et des sandales blanches. Elle ne veut pas d’écharpe, parce qu’il fait chaud.', need: ['robe:vert_fonce', 'chapeau:jaune', 'sandales:blanc'], avoid: ['robe:vert_clair', 'echarpe'] }] } }),
        S('fruits', 'pack', 'La commande de Monsieur Karim', 8, { mode: 'missing', opt: { items: ['pomme', 'banane', 'fraise', 'orangeF', 'poire'] }, listTitle: { all: 'Les fruits pour la fête' }, prompt: { all: 'Qu’est-ce qui manque pour la fête ?' } }),
        S('mime', 'offscreen', 'Le jeu des erreurs', 8, { icon: 'cartes', title: 'Trouve l’erreur !', student: 'Qu’est-ce qui est mélangé ?', tutor: { fr: 'Regarde : est-ce que c’est juste ? Pourquoi ?', en: 'Lay out 3–4 cards with a mix-up (a red balloon in the “blue” pile, a cat in the farm box…). The student fixes it with « parce que ».', answers: ['Le ballon est rouge, pas bleu.'] } }),
        S('preuve', 'questions', 'Trouve la preuve', 10, { core: true, goal: 'End check: answer and point to the evidence.',
          texts: {
            k: [{ text: 'Le chat est sous la table.', qs: [{ q: 'Où est le chat ?', pics: [{ scene: { bg: 'place', landmarks: [{ id: 'T', t: 'table', c: 'bleu', x: 500 }], objects: [{ id: 'c', spec: 'chat:noir', pos: 'sous', land: 'T' }] } }, { scene: { bg: 'place', landmarks: [{ id: 'T', t: 'table', c: 'bleu', x: 500 }], objects: [{ id: 'c', spec: 'chat:noir', pos: 'sur', land: 'T' }] } }], ans: 0 }] }],
            g1: [{ text: 'Sami a apporté le gâteau. Inès a apporté des fleurs.', qs: [{ q: 'Qui a apporté le gâteau ?', kind: 'who', pics: ['sami', 'ines', 'paul'], ans: 0 }, { q: 'Inès a apporté le gâteau.', kind: 'vf', ans: false }] }],
            g2: [{ text: 'Monsieur Paul cherche Moustache. Le chat n’est pas sous la table. Il dort derrière la fontaine, à côté des ballons.', qs: [{ q: 'Où dort Moustache ?', opts: ['derrière la fontaine', 'sous la table', 'dans le panier'], ans: 0 }, { q: 'Touche la phrase qui dit où est le chat.', kind: 'evidence', ev: 2 }] }],
            g3: [{ text: 'Au moment de couper le gâteau, Mamie Jo ne trouve pas le couteau. Sami se souvient : « Ce matin, Monsieur Karim l’a posé dans le panier de fruits. » Mais Monsieur Karim a déjà rangé le panier sous le banc vert. Inès court le chercher.', qs: [{ q: 'Où est le couteau maintenant ?', kind: 'inference', opts: ['dans le panier, sous le banc vert', 'sur la table', 'dans la cabane'], ans: 0 }, { q: 'Qui se souvient du couteau ?', kind: 'who', pics: ['sami', 'karim', 'ines'], ans: 0 }, { q: 'Touche la phrase qui dit où est le panier.', kind: 'evidence', ev: 3 }] }]
          } }),
        S('maths', 'math', 'Le partage du goûter', 8, { core: true, problems: { k: ['partage:0', 'partage:0'], g1: ['partage:1', 'partage:1'], g2: ['partage:2', 'partage:2'], g3: ['partage:3', 'partage:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Tout le monde a sa part.',
          tutor: { en: 'Sharing the party food: which plate has more (K) · halves and quarters (Gr 1) · a cake in rows and columns (Gr 2) · what fraction was eaten (Gr 3).', hands: 'Paper plates or a real snack: cut in equal parts, count, name the parts.' } }),
        S('parle', 'speak', 'Explique ta solution', 8, { scene: FETE, frames: { 0: 'Celui-là !', 1: 'C’est ___.', 2: 'C’est le lapin avec le ruban bleu.', 3: 'C’est celui-là parce que le petit mot dit « ruban bleu », pas « collier ».' }, tutor: { fr: 'Comment tu sais ? Qu’est-ce que le petit mot dit ?', en: 'Speaking goal: justify with the text.', answers: ['Parce que le petit mot dit ruban bleu.', 'C’est écrit : pas de collier.'] } })
      ],
      short: ['intro', 'lapins', 'robe', 'preuve', 'maths'],
      extensions: [
        S('x-animal', 'pick', 'D’autres invités perdus', 8, { gen: 'pickAnimal', note: true, opt: { rounds: 3 } }),
        S('x-seq', 'sequence', 'Que s’est-il passé ?', 8, { events: { all: [{ cap: 'Les invités arrivent.', pic: 'invitation' }, { cap: 'Les lapins se mélangent.', pic: 'lapin:blanc+ruban:bleu' }, { cap: 'Madame Lila trouve sa robe.', pic: 'robe:vert' }, { cap: 'On mange le gâteau.', pic: 'gateau' }] } })
      ]
    },
    // ------------------------------------------------------------ 6.4
    {
      id: 'u6l4', purpose: 'create', title: 'L’histoire de la fête',
      mission: { fr: 'Raconte la fête ! Remets l’histoire dans l’ordre, puis crée ton propre livre.', en: 'Put the party story in order and retell it, then create an original illustrated mini-book (4 pages, D’abord / Puis / Ensuite / Enfin) that is saved to the bookshelf and can be reopened later.' },
      story: { start: 'After the party, Mamie Jo wants to remember it.', problem: 'The photos are all mixed up and there is no story yet.', outcome: 'The student’s book joins the cabane bookshelf.' },
      speaking: { en: 'Retell events in order.', frames: ['Gâteau !', 'D’abord, ___.', 'D’abord, on décore. Puis, on mange le gâteau.', 'D’abord, on a décoré la place. Ensuite, les invités sont arrivés. Enfin, on a mangé le gâteau.'] },
      reading: 'Order captions/pictures; read your own book pages.',
      featured: { fr: 'D’abord… Puis… Ensuite… Enfin…', en: 'First… Then… Next… Finally…' },
      newWords: ['l’histoire', 'le livre', 'enfin'],
      review: ['every unit’s characters and vocabulary'],
      endCheck: 'Creates a book of at least 2 (ideally 4) pages, reads it aloud, and retells the party in order.',
      hands: 'Fold a paper mini-book; the student draws one page while you write their dictated sentence.',
      outcome: { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }], items: [{ spec: 'livre:violet', x: 460, y: 380, w: 100 }] },
        cap: { k: ['Mon livre !'], g1: ['Ton livre est dans la bibliothèque !'], g2: ['Mamie Jo range ton livre dans la cabane à histoires. Tu peux le relire quand tu veux !'], g3: ['Mamie Jo pose ton livre sur l’étagère d’honneur de la cabane à histoires. « Une vraie autrice, un vrai auteur ! » dit-elle. Ouvre ta bibliothèque pour le relire.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : parce que…', 5, { core: true, pics: ['lapin:blanc+ruban:bleu'], frames: { 0: 'Pompon !', 1: 'C’est ___.', 2: 'C’est Pompon parce qu’il porte un ruban bleu.', 3: 'C’est Pompon parce que le petit mot dit ruban bleu, pas collier.' }, tutor: { fr: 'Comment tu as trouvé Pompon ?', en: 'Retrieval from Le grand mélange.' } }),
        S('intro', 'story', 'Les photos mélangées', 4, { core: true, scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650 }, { who: 'self', x: 330 }] },
          cap: { k: ['Les photos !'], g1: ['Mamie Jo a des photos de la fête.'], g2: ['Mamie Jo a pris des photos de la fête. Mais elles sont mélangées ! Remets-les dans l’ordre.'], g3: ['Le lendemain, Mamie Jo étale les photos de la fête sur la table de la cabane. « J’aimerais écrire l’histoire de cette journée, mais tout est mélangé. Tu m’aides ? »'] } }),
        S('ordre', 'sequence', 'Remets dans l’ordre', 10, { core: true, prompt: 'Te souviens-tu de la fête du quartier ?',
          events: { k: [EVENTS_K.slice(0, 3)], g1: [EVENTS_K], g2: [EVENTS_K.map((e, i) => Object.assign({}, e, { cap: ['Mamie Jo et moi, nous écrivons les invitations.', 'Nous décorons la place avec des ballons.', 'Les voisins arrivent avec des fruits et des fleurs.', 'Tout le monde mange le grand gâteau.'][i] }))],
            g3: [EVENTS_K.map((e, i) => Object.assign({}, e, { cap: ['Dans la cabane, Mamie Jo et moi écrivons une invitation pour chaque voisin.', 'Le samedi matin, nous accrochons les ballons rouges et jaunes sur la place.', 'L’après-midi, Madame Lila, Monsieur Karim et Inès arrivent avec leurs cadeaux.', 'Tout le monde chante et partage le grand gâteau.'][i] }))] } }),
        S('raconte', 'speak', 'Raconte la fête', 10, { core: true, scene: { bg: 'place', people: [{ who: 'sami', x: 300, expr: 'joie' }, { who: 'self', x: 700, expr: 'joie' }], items: [{ spec: 'gateau', x: 440, y: 330, w: 130 }] }, frames: { 0: 'Gâteau !', 1: 'D’abord, ___.', 2: 'D’abord, on décore. Puis, on mange le gâteau.', 3: 'D’abord, on a décoré la place. Ensuite, les invités sont arrivés. Enfin, on a mangé le gâteau.' }, tutor: { fr: 'Raconte-moi la fête. Qu’est-ce qui se passe d’abord ?', en: 'Speaking goal: retell. Present tense is fine; Gr 3 may try the passé composé.', answers: ['D’abord, on écrit les invitations.', 'Enfin, on mange le gâteau.'] } }),
        S('livre', 'create', 'Mon livre de la fête', 15, { core: true, kind: 'book', pages: 4, place: 'place', save: 'livre', titles: ['La fête du quartier', 'Une journée magique', 'Le grand gâteau', 'Mes amis du quartier'],
          subjects: ['self', 'ines', 'sami', 'lila', 'karim', 'paul', 'mamiejo', 'pompon', 'moustache', 'biscuit'],
          acts: [{ fr: 'écrit les invitations', with: 'invitation' }, { fr: 'décore la place', with: 'ballon:rouge', why: 'c’est la fête' }, { fr: 'apporte des fruits', with: 'pomme#5' }, { fr: 'danse', why: 'la musique est super' }, { fr: 'mange le gâteau', with: 'gateau', why: 'il est délicieux' }, { fr: 'porte une robe violette', with: 'robe:violet' }, { fr: 'trouve un cadeau', with: 'cadeau:bleu' }, { fr: 'saute de joie', why: 'c’est une belle journée' }, { fr: 'chante avec les voisins' }, { fr: 'lit une histoire', with: 'livre:jaune' }],
          prompt: { k: 'Fais ton livre ! Choisis qui et quoi pour chaque page.', g1: 'Crée ton livre de la fête : une phrase par page.', g2: 'Crée ton livre de quatre pages. Pense à l’ordre de l’histoire !', g3: 'Écris ton histoire en quatre pages. Utilise « d’abord », « puis », « ensuite » et « enfin ».' },
          tutor: { fr: 'Qu’est-ce qui se passe sur cette page ?', en: 'Every combination is a correct sentence that matches its picture. Unlocked stickers can be added. The book is saved to the bookshelf and can be reopened later.' } }),
        S('dessine', 'offscreen', 'Le livre en papier', 8, { icon: 'dessin', title: 'Fais ton livre en papier !', student: 'Dessine et écris.', tutor: { fr: 'Qu’est-ce que tu dessines sur cette page ?', en: 'Optional paper version of the same book.' } }),
        S('lis', 'speak', 'Lis ton livre', 8, { core: true, scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650 }, { who: 'self', x: 330 }] }, frames: { all: 'Lis ton livre à Mamie Jo !' }, tutor: { fr: 'Lis-moi ton livre, page par page.', en: 'Open it from the bookshelf if you prefer the page-by-page view. Mark the reading.' } }),
        S('fin', 'build', 'La dernière phrase', 5, { core: true,
          sentences: { k: [{ tiles: ['Vive', 'la fête !'] }], g1: [{ tiles: ['Enfin,', 'on mange', 'le gâteau.'] }], g2: [{ tiles: ['D’abord,', 'on décore,', 'puis', 'on danse.'] }], g3: [{ tiles: ['Enfin,', 'tout le monde', 'chante', 'parce que', 'c’est une belle fête.'] }] } })
      ],
      short: ['ordre', 'raconte', 'livre', 'lis'],
      extensions: [
        S('x-livre2', 'create', 'Un deuxième livre', 12, { kind: 'book', pages: 4, place: 'parc', titles: ['Une aventure au parc', 'Le pique-nique'], subjects: ['self', 'sami', 'ines', 'pompon', 'moustache'], acts: [{ fr: 'cherche Moustache' }, { fr: 'joue avec le ballon', with: 'ballon:bleu' }, { fr: 'mange une pomme', with: 'pomme' }, { fr: 'trouve un trésor', with: 'cadeau:violet' }, { fr: 'saute dans les feuilles' }], prompt: { all: 'Invente une autre histoire.' } }),
        S('x-seq', 'sequence', 'Une autre histoire', 8, { events: { all: [{ cap: 'Pompon se perd.', pic: 'lapin:blanc+ruban:bleu' }, { cap: 'Inès écrit un petit mot.', pic: 'invitation' }, { cap: 'Inès retrouve Pompon au refuge.', pic: 'panier' }] } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
