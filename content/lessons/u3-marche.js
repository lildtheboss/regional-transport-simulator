/* UNIT 3 — Le marché du quartier (Monsieur Karim’s market). Number range comes from the tutor settings. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});

  ARA.curriculum.addUnit({
    n: 3, loc: 'marche', host: 'karim', title: 'Le marché du quartier', place: 'Le marché de Monsieur Karim', en: 'The neighbourhood market',
    goal: 'Shop with picture lists and written lists. Count objects, recognise written numbers, request quantities, compare baskets and notice a missing item. Larger quantities appear as bundles of ten with labels.',
    school: 'Math K–3: count to 100 by ones and tens (K.CC.1); tens and ones (1.NBT.2); compare and « combien de plus que » (1.MD.4, 2.MD.10, 3.MD.3 bar graphs); money in cents ¢ (2.MD.8), like « Lina achète 3 pommes. Chaque pomme coûte 10 ¢ ». Set the number range independently in the drawer.'
  }, [
    // ------------------------------------------------------------ 3.1
    {
      id: 'u3l1', purpose: 'discover', title: 'Les étals de Monsieur Karim',
      mission: { fr: 'Monsieur Karim prépare son étal. Range et compte les fruits et les légumes.', en: 'Help Monsieur Karim set up his stall: sort produce and school supplies into crates, count them, and read the number signs.' },
      story: { start: 'Market day: Monsieur Karim unloads his truck.', problem: 'Fruit, vegetables and pencils are mixed in one crate and the signs are blank.', outcome: 'Each crate is sorted and labelled with the right number.' },
      speaking: { en: 'Say how many there are.', frames: ['Cinq !', 'Il y a ___.', 'Il y a cinq pommes.', 'Il y a cinq pommes et trois poires, donc huit fruits.'] },
      reading: 'Read number words, food labels and a price sign.',
      featured: { fr: 'Il y a…', en: 'There is / there are…' },
      newWords: ['le marché', 'les fruits', 'les légumes', 'il y a'],
      review: ['numbers in the current range', 'colours'],
      endCheck: 'Reads a number word or sign and chooses the matching quantity (or price at Gr 2–3).',
      hands: 'Count real objects (blocks, pasta, crayons). Above 10, group them in tens with elastic bands: « un paquet de dix, deux paquets de dix… »',
      outcome: { scene: { bg: 'marche', people: [{ who: 'karim', x: 680, expr: 'joie' }, { who: 'self', x: 320, expr: 'joie' }], items: [{ spec: 'pomme#5', x: 60, y: 420, w: 120 }, { spec: 'carotte#4', x: 440, y: 440, w: 110 }] },
        cap: { k: ['Le marché est prêt !'], g1: ['Bravo ! Les fruits sont rangés.'], g2: ['L’étal est rangé et chaque caisse a son nombre. Les clients arrivent !'], g3: ['À huit heures, l’étal de Monsieur Karim est le plus joli du marché : chaque caisse est rangée et chaque panneau affiche le bon nombre.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : il a…', 5, { core: true, pics: ['lapin:gris', 'oiseau:jaune'],
          frames: { 0: 'Des ailes !', 1: 'Il a ___.', 2: 'L’oiseau a deux pattes.', 3: 'L’oiseau a deux pattes, mais le lapin a quatre pattes.' }, tutor: { fr: 'Combien de pattes a l’oiseau ? Et le lapin ?', en: 'Retrieval from the rescue, now with numbers.', answers: ['L’oiseau a deux pattes.', 'Le lapin a quatre pattes.'] } }),
        S('intro', 'story', 'Jour de marché', 5, { core: true, scene: { bg: 'marche', people: [{ who: 'karim', x: 700, expr: 'surpris' }, { who: 'self', x: 300 }], items: [{ spec: 'boite:marron', x: 450, y: 380, w: 120 }] },
          cap: { k: ['C’est le marché !', 'Bonjour, Monsieur Karim !'], g1: ['C’est jour de marché. Tout est mélangé dans la caisse !', 'Monsieur Karim ouvre son étal. Il a besoin d’aide.'],
            g2: ['C’est jour de marché. Monsieur Karim ouvre son camion : les fruits, les légumes et les crayons sont dans la même caisse ! Il faut ranger et compter.', 'Monsieur Karim vend des fruits, des légumes et des fournitures pour l’école. Ce matin, les panneaux sont vides. Combien y a-t-il de chaque chose ?'],
            g3: ['Il est sept heures et le marché ouvre bientôt. Monsieur Karim décharge son camion, mais tout est mélangé : des pommes avec des crayons, des carottes avec des livres ! « Il faut trier, compter et écrire les nombres sur les panneaux, dit-il. Les clients veulent savoir combien il en reste. »', 'Monsieur Karim a une nouvelle idée : il va vendre des fruits ET des fournitures scolaires. Mais pour l’instant, c’est le désordre. Aide-le à ranger chaque article dans la bonne caisse, puis à compter.'] } }),
        S('tri', 'sort', 'Les caisses', 10, { core: true, gen: 'sortGroups', opt: { groups: ['fruit', 'legume', 'classe'] },
          instr: { k: 'Range dans les caisses.', g1: 'Les fruits, les légumes ou l’école ?', g2: 'Range chaque article dans la bonne caisse.', g3: 'Lis les panneaux et range chaque article dans la bonne caisse.' } }),
        S('vrai', 'offscreen', 'On compte pour de vrai', 8, { icon: 'objets', title: 'On compte pour de vrai !', student: 'Fais des paquets de dix.',
          tutor: { fr: 'Compte avec moi : un, deux, trois… dix ! Un paquet de dix.', en: 'Real objects grouped in tens. Match the student’s number range.', answers: ['Il y a deux paquets de dix et trois.', 'Il y a vingt-trois crayons.'] } }),
        S('compte', 'pack', 'Combien ?', 10, { core: true, mode: 'count', opt: { rounds: 3, items: ['pomme', 'banane', 'carotte', 'tomate', 'crayon', 'citron'] },
          prompt: { k: 'Combien ?', g1: 'Combien y en a-t-il ?', g2: 'Compte. Quel est le bon nombre ?', g3: 'Compte (par dix, puis un par un) et lis le nombre en lettres.' } }),
        S('parle', 'speak', 'Il y a…', 8, { pics: ['pomme#5', 'banane#3', 'fraise#7'],
          frames: { 0: 'Cinq !', 1: 'Il y a ___.', 2: 'Il y a cinq pommes.', 3: 'Il y a cinq pommes et trois bananes, donc huit fruits.' },
          tutor: { fr: 'Combien de pommes y a-t-il ?', en: 'Speaking goal: « Il y a + number + noun ».', answers: ['Il y a cinq pommes.', 'Il y a trois bananes et sept fraises.'] } }),
        S('graph', 'graph', 'Le diagramme du marché', 10, { opt: { items: ['pomme', 'banane', 'carotte', 'fraise', 'poire', 'tomate'] }, goal: 'Harder: bar graph and « combien de plus que » (as in the math homework).' }),
        S('fin', 'questions', 'Les panneaux', 6, { core: true, goal: 'End check.',
          texts: {
            k: [{ text: 'cinq pommes', qs: [{ q: 'Montre-moi.', pics: ['pomme#5', 'pomme#3', 'pomme#7'], ans: 0 }] }, { text: 'trois carottes', qs: [{ q: 'Montre-moi.', pics: ['carotte#3', 'carotte#4', 'carotte#2'], ans: 0 }] }],
            g1: [{ text: 'Il y a huit tomates.', qs: [{ q: 'Montre-moi.', pics: ['tomate#8', 'tomate#6', 'tomate#9'], ans: 0 }] }, { text: 'Il y a six citrons.', qs: [{ q: 'Montre-moi.', pics: ['citron#6', 'citron#5', 'citron#8'], ans: 0 }] }],
            g2: [{ text: 'Monsieur Karim a douze citrons. Il met dix citrons dans une boîte.', qs: [{ q: 'Combien de citrons ne sont pas dans la boîte ?', opts: ['deux', 'dix', 'douze'], ans: 0 }, { q: 'Montre douze citrons.', pics: ['citron#12', 'citron#10', 'citron#20'], ans: 0 }] },
              { text: 'Ce matin, il y a vingt bananes. Monsieur Karim vend dix bananes.', qs: [{ q: 'Combien de bananes reste-t-il ?', opts: ['dix', 'vingt', 'trente'], ans: 0 }, { q: 'Il y avait vingt bananes ce matin.', kind: 'vf', ans: true }] }],
            g3: [{ text: 'Au marché, une pomme coûte 10 ¢. Sami achète trois pommes pour sa famille. Il donne 50 ¢ à Monsieur Karim.', qs: [{ q: 'Combien coûtent les trois pommes ?', opts: ['30 ¢', '13 ¢', '10 ¢'], ans: 0 }, { q: 'Combien d’argent Monsieur Karim rend-il à Sami ?', kind: 'inference', opts: ['20 ¢', '30 ¢', '50 ¢'], ans: 0 }, { q: 'Touche la phrase qui dit le prix d’une pomme.', kind: 'evidence', ev: 0 }] },
              { text: 'Une banane coûte 5 ¢ et une poire coûte 10 ¢. Inès achète deux bananes et une poire. Elle a 25 ¢ dans sa poche.', qs: [{ q: 'Combien Inès paie-t-elle ?', opts: ['20 ¢', '15 ¢', '25 ¢'], ans: 0 }, { q: 'Combien lui reste-t-il ?', kind: 'inference', opts: ['5 ¢', '10 ¢', '0 ¢'], ans: 0 }, { q: 'Touche la phrase qui dit combien d’argent elle a.', kind: 'evidence', ev: 2 }] }]
          } })
      ],
      short: ['warm', 'intro', 'tri', 'compte', 'fin'],
      extensions: [
        S('x-graph', 'graph', 'Un autre diagramme', 10, { opt: { items: ['crayon', 'livre', 'balle', 'ballon'] } }),
        S('x-compte', 'pack', 'Encore des paquets de dix', 8, { mode: 'count', opt: { rounds: 4, items: ['crayon', 'oeuf', 'biscuit'] } }),
        S('x-tri', 'sort', 'Range la maison', 8, { gen: 'sortGroups', opt: { groups: ['maison', 'classe', 'jeu'] }, instr: { all: 'Range chaque objet.' } })
      ]
    },
    // ------------------------------------------------------------ 3.2
    {
      id: 'u3l2', purpose: 'task', title: 'La liste de courses',
      mission: { fr: 'Fais les courses avec la liste. Demande poliment à Monsieur Karim.', en: 'Shop from a picture list (K) or written list: pack the exact quantities, then ask Monsieur Karim politely: « Je voudrais… ».' },
      story: { start: 'Mamie Jo is cooking for the neighbours.', problem: 'She cannot go to the market and sends a list.', outcome: 'The basket matches the list exactly and Mamie Jo can cook.' },
      speaking: { en: 'Ask for a quantity politely.', frames: ['Trois pommes !', 'Je voudrais ___.', 'Je voudrais trois pommes, s’il vous plaît.', 'Je voudrais trois pommes et deux poires, s’il vous plaît. C’est combien ?'] },
      reading: 'Read a shopping list (pictures + digits at K; number words + nouns at Gr 1–3) and household items.',
      featured: { fr: 'Je voudrais…', en: 'I would like…' },
      newWords: ['je voudrais', 'la liste', 'le panier', 'C’est combien ?'],
      review: ['Il y a…', 'Je cherche… (boutique)'],
      endCheck: 'Packs a new list with 2–3 lines exactly (current number range) and asks for one item with « Je voudrais… ».',
      hands: 'Toy shop: price stickers on real objects or cards. The student is the customer with a written list; then the shopkeeper.',
      outcome: { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 680, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }], items: [{ from: 'courses', x: 430, y: 330, w: 140 }] },
        cap: { k: ['Merci !'], g1: ['Merci ! Le panier est parfait.'], g2: ['Mamie Jo vérifie le panier : tout est là ! Elle peut cuisiner.'], g3: ['Mamie Jo vérifie le panier ligne par ligne. « Parfait ! Tu as tout trouvé, et le bon nombre ! » Ce soir, toute la rue mangera sa soupe.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : il y a…', 5, { core: true, pics: ['tomate#4', 'citron#2'], frames: { 0: 'Quatre !', 1: 'Il y a ___.', 2: 'Il y a quatre tomates.', 3: 'Il y a quatre tomates et deux citrons.' }, tutor: { fr: 'Combien de tomates y a-t-il ?', en: 'Retrieval from Les étals.' } }),
        S('intro', 'story', 'La liste de Mamie Jo', 5, { core: true, scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 680 }, { who: 'self', x: 330 }], items: [{ spec: 'invitation', x: 470, y: 380, w: 90 }] },
          cap: { k: ['Une liste !', 'Voici ma liste !'], g1: ['Mamie Jo donne une liste. On va au marché !', 'Mamie Jo fait une soupe. Elle a besoin de légumes.'],
            g2: ['Mamie Jo prépare une grande soupe pour les voisins. Elle ne peut pas aller au marché. Elle te donne sa liste et un panier.', 'Aujourd’hui, Mamie Jo cuisine. Elle écrit une liste de courses. Peux-tu aller au marché pour elle ?'],
            g3: ['Chaque automne, Mamie Jo prépare une soupe pour toute la rue. Cette année, elle ne peut pas aller au marché. Elle écrit sa liste avec soin et te confie son grand panier : « Lis bien les nombres, s’il te plaît ! »', 'Mamie Jo organise un goûter à la cabane à histoires. Elle a écrit une liste précise. Monsieur Karim t’attend au marché.'] } }),
        S('courses', 'pack', 'Fais les courses', 12, { core: true, mode: 'list', save: 'courses', listTitle: { all: 'La liste de Mamie Jo' }, tutor: { fr: 'Qu’est-ce qu’il y a sur la liste ? Combien ?', en: 'Generated list: K shows pictures + digits; Gr 1 digits + words; Gr 2–3 words only. Quantities follow the number range.' } }),
        S('jeu', 'offscreen', 'Au marché pour de vrai', 10, { icon: 'objets', title: 'On joue au marché !', student: 'Demande poliment !',
          tutor: { fr: 'Bonjour ! Qu’est-ce que vous voulez ? Combien ?', en: 'Role-play with cards or toys: the student must say « Je voudrais… s’il vous plaît » and the number; you hand over exactly that many. Swap.', answers: ['Je voudrais cinq fraises, s’il vous plaît.', 'C’est combien ?'] } }),
        S('maison', 'pack', 'Pour la maison et l’école', 10, { mode: 'list', listTitle: { all: 'La liste de Sami' },
          lists: { k: [['crayon#4'], ['tasse#2']], g1: [['crayon#5', 'livre#2'], ['tasse#3', 'assiette#3']], g2: [['crayon#8', 'cahier#3', 'livre#2'], ['assiette#4', 'tasse#4', 'bougie#6']], g3: [['crayon#24', 'cahier#5', 'livre#3'], ['bougie#12', 'assiette#8', 'tasse#8']] }, extraShelf: ['balle', 'ballon'] }),
        S('parle', 'speak', 'Je voudrais…', 10, { core: true, scene: { bg: 'marche', people: [{ who: 'karim', x: 680 }, { who: 'self', x: 330 }] }, bank: ['pomme#3', 'carotte#2', 'baguette', 'fromage'],
          frames: { 0: 'Trois pommes !', 1: 'Je voudrais ___.', 2: 'Je voudrais trois pommes, s’il vous plaît.', 3: 'Je voudrais trois pommes et deux carottes, s’il vous plaît. C’est combien ?' },
          tutor: { fr: 'Bonjour ! Vous désirez ?', en: 'Speaking goal. You are Monsieur Karim.', answers: ['Je voudrais une baguette, s’il vous plaît.', 'Je voudrais trois pommes.'] } }),
        S('grand', 'pack', 'La grande commande', 10, { mode: 'list', opt: { max: 100 }, listTitle: { all: 'La commande de l’école' }, goal: 'Harder: up to the top of the number range with bundles of ten.' }),
        S('fin', 'pack', 'Une nouvelle liste', 6, { core: true, mode: 'list', listTitle: { all: 'La liste d’Inès' }, goal: 'End check.',
          lists: { k: [['banane#3'], ['fraise#4']], g1: [['banane#4', 'pomme#2'], ['fraise#6', 'citron#1']], g2: [['banane#6', 'pomme#3', 'baguette#2'], ['fraise#9', 'tomate#4', 'fromage#1']], g3: [['banane#14', 'pomme#6', 'baguette#2'], ['fraise#20', 'tomate#7', 'oeuf#12']] } })
      ],
      short: ['warm', 'courses', 'parle', 'fin'],
      extensions: [
        S('x-liste', 'pack', 'Encore une liste', 8, { mode: 'list' }),
        S('x-prix', 'questions', 'C’est combien ?', 8, { texts: { k: [{ text: 'deux pommes', qs: [{ q: 'Montre-moi.', pics: ['pomme#2', 'pomme#3', 'pomme#1'], ans: 0 }] }], g1: [{ text: 'Je voudrais quatre bananes.', qs: [{ q: 'Montre-moi.', pics: ['banane#4', 'banane#5', 'banane#3'], ans: 0 }] }], g2: [{ text: 'Une fraise coûte 2 ¢. Inès achète cinq fraises.', qs: [{ q: 'Combien paie-t-elle ?', opts: ['10 ¢', '7 ¢', '5 ¢'], ans: 0 }] }], g3: [{ text: 'Un crayon coûte 10 ¢. Sami achète quatre crayons et un cahier à 25 ¢.', qs: [{ q: 'Combien Sami paie-t-il ?', opts: ['65 ¢', '40 ¢', '35 ¢'], ans: 0 }, { q: 'Touche la phrase qui dit le prix du cahier.', kind: 'evidence', ev: 1 }] }] }, tutor: { en: 'Money in cents (2.MD.8).' } }),
        S('x-cmp', 'pack', 'Qui en a le plus ?', 6, { mode: 'compare' })
      ]
    },
    // ------------------------------------------------------------ 3.3
    {
      id: 'u3l3', purpose: 'read', title: 'Il me manque quelque chose !',
      mission: { fr: 'Inès et Pompon font les courses. Mais il manque quelque chose dans le panier !', en: 'Pompon the rabbit is back! Inès shops for his food, but something is missing. Compare the list and the basket, read her note, and compare two baskets.' },
      story: { start: 'Inès and Pompon (from the rescue) arrive at the market.', problem: 'At home, Inès sees her basket does not match her list.', outcome: 'The missing food is found and Pompon eats happily.' },
      speaking: { en: 'Say what is missing.', frames: ['Carottes !', 'Il manque ___.', 'Il me manque deux carottes.', 'Il me manque deux carottes, mais j’ai toutes les pommes.'] },
      reading: 'Compare a written list with a basket; read a note to find what is missing; read a comparison question.',
      featured: { fr: 'Il me manque…', en: 'I am missing…' },
      newWords: ['il manque', 'il me manque', 'plus / moins'],
      review: ['Je voudrais…', 'numbers', 'Pompon (Le ruban bleu)'],
      endCheck: 'Finds the missing item and how many in a new list/basket and says « Il manque… ».',
      hands: 'Kim’s game: put 4–6 objects on a tray, the student closes their eyes, remove one. « Qu’est-ce qui manque ? »',
      outcome: { scene: { bg: 'marche', people: [{ who: 'ines', x: 660, expr: 'joie' }, { who: 'karim', x: 860, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'lapin:blanc+ruban:bleu', x: 430, y: 360, w: 140 }, { spec: 'carotte#2', x: 470, y: 470, w: 80 }] },
        cap: { k: ['Voilà ! Miam !'], g1: ['Pompon a ses carottes. Merci !'], g2: ['Monsieur Karim donne les carottes. Pompon saute de joie !'], g3: ['Monsieur Karim retrouve les carottes sous son étal. « Désolé ! » dit-il en riant. Pompon croque une carotte. Inès sourit : « Merci, détective ! »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : je voudrais…', 5, { core: true, scene: { bg: 'marche', people: [{ who: 'karim', x: 650 }, { who: 'self', x: 330 }] }, frames: { 0: 'Deux pommes !', 1: 'Je voudrais ___.', 2: 'Je voudrais deux pommes, s’il vous plaît.', 3: 'Je voudrais deux pommes et une baguette, s’il vous plaît.' }, tutor: { fr: 'Vous désirez ?', en: 'Retrieval: request with a number.' } }),
        S('intro', 'story', 'Pompon revient !', 5, { core: true, scene: { bg: 'marche', people: [{ who: 'ines', x: 640, expr: 'inquiet' }, { who: 'self', x: 300, expr: 'surpris' }], items: [{ spec: 'lapin:blanc+ruban:bleu', x: 420, y: 370, w: 130 }, { spec: 'panier', x: 760, y: 400, w: 100 }] },
          cap: { k: ['Pompon ! Oh non !', 'Bonjour, Pompon !'], g1: ['Inès et Pompon font les courses. Oh non, il manque quelque chose !', 'Tu te souviens de Pompon ? Il est au marché !'],
            g2: ['Tu te souviens de Pompon, le lapin au ruban bleu ? Aujourd’hui, Inès fait les courses pour lui. Mais à la maison, elle regarde son panier : il manque quelque chose !', 'Pompon et Inès sont au marché. Inès a une liste. Mais le panier n’est pas comme la liste !'],
            g3: ['Pompon, le lapin au ruban bleu, va très bien. Ce matin, Inès fait ses courses au marché avec lui. De retour à la maison, elle compare son panier avec sa liste et fronce les sourcils : « Il me manque quelque chose… Mais quoi ? »', 'Inès revient au marché avec Pompon dans son sac à dos. Elle montre son panier à Monsieur Karim : « Je crois qu’il manque des aliments. Pouvez-vous m’aider ? »'] } }),
        S('manque', 'pack', 'Qu’est-ce qui manque ?', 10, { core: true, mode: 'missing', opt: { items: ['carotte', 'pomme', 'banane', 'poire', 'fraise', 'tomate'] }, listTitle: { all: 'La liste d’Inès' }, prompt: { k: 'Qu’est-ce qui manque ?', g1: 'Regarde la liste et le panier. Qu’est-ce qui manque ?', g2: 'Compare la liste et le panier. Qu’est-ce qui manque ?', g3: 'Compare chaque ligne de la liste avec le panier. Qu’est-ce qui manque, et combien ?' },
          tutor: { fr: 'Qu’est-ce qui manque ? Combien ?', en: 'Two steps: which item, then how many. Answer sentence: « Il manque deux carottes. »' } }),
        S('mot', 'questions', 'Le petit mot d’Inès', 10, { core: true,
          texts: {
            k: [{ text: 'deux carottes', qs: [{ q: 'Qu’est-ce qui manque ?', pics: ['carotte#2', 'pomme#2', 'carotte#3'], ans: 0 }] }, { text: 'une pomme', qs: [{ q: 'Qu’est-ce qui manque ?', pics: ['pomme', 'banane', 'pomme#2'], ans: 0 }] }],
            g1: [{ text: 'Il me manque deux carottes pour Pompon.', qs: [{ q: 'Qu’est-ce qui manque ?', pics: ['carotte#2', 'carotte#3', 'pomme#2'], ans: 0 }, { q: 'Les carottes sont pour Pompon.', kind: 'vf', ans: true }] },
              { text: 'Il me manque une pomme et trois fraises.', qs: [{ q: 'Combien de fraises manque-t-il ?', opts: ['trois', 'une', 'deux'], ans: 0 }, { q: 'Il manque une banane.', kind: 'vf', ans: false }] }],
            g2: [{ text: 'Monsieur Karim, j’ai acheté six carottes, mais dans mon panier, il y a seulement quatre carottes. Pompon a faim !', qs: [{ q: 'Combien de carottes manque-t-il ?', opts: ['deux', 'quatre', 'six'], ans: 0 }, { q: 'Pourquoi Inès est-elle pressée ?', opts: ['Pompon a faim.', 'Il pleut.', 'Le marché ferme.'], ans: 0 }, { q: 'Touche la phrase qui dit pourquoi les carottes sont importantes.', kind: 'evidence', ev: 1 }] },
              { text: 'Bonjour ! Sur ma liste, il y a trois poires et cinq bananes. Dans mon panier, j’ai cinq bananes, mais pas de poires !', qs: [{ q: 'Qu’est-ce qui manque ?', opts: ['trois poires', 'cinq bananes', 'deux poires'], ans: 0 }, { q: 'Inès a toutes les bananes.', kind: 'vf', ans: true }, { q: 'Touche la phrase qui parle du panier.', kind: 'evidence', ev: 2 }] }],
            g3: [{ text: 'Cher Monsieur Karim, ce matin, j’ai acheté huit carottes, deux pommes et une salade pour Pompon. À la maison, j’ai compté : il y a deux pommes et une salade, mais seulement cinq carottes. Est-ce que des carottes sont tombées derrière votre étal ? Merci ! Inès', qs: [{ q: 'Combien de carottes Inès a-t-elle achetées ?', opts: ['huit', 'cinq', 'trois'], ans: 0 }, { q: 'Combien de carottes manque-t-il ?', kind: 'inference', opts: ['trois', 'cinq', 'huit'], ans: 0 }, { q: 'Touche la phrase qui montre qu’Inès a compté.', kind: 'evidence', ev: 2 }] },
              { text: 'Ce matin, Sami et Inès ont fait les courses. Sami a dix fraises dans son panier. Inès a seulement six fraises, mais elle a acheté le même nombre que Sami. Elle cherche partout !', qs: [{ q: 'Qui a le plus de fraises ?', kind: 'who', pics: ['sami', 'ines'], ans: 0 }, { q: 'Combien de fraises manque-t-il à Inès ?', kind: 'inference', opts: ['quatre', 'six', 'dix'], ans: 0 }, { q: 'Touche la phrase qui donne l’indice le plus important.', kind: 'evidence', ev: 2 }] }]
          } }),
        S('kim', 'offscreen', 'Le jeu de Kim', 8, { icon: 'objets', title: 'Le jeu de Kim', student: 'Ferme les yeux… Qu’est-ce qui manque ?',
          tutor: { fr: 'Ferme les yeux ! … Ouvre les yeux. Qu’est-ce qui manque ?', en: 'Objects on a tray; remove one (or two of the same kind for numbers).', answers: ['Il manque la pomme.', 'Il manque deux crayons.'] } }),
        S('compare', 'pack', 'Qui en a le plus ?', 8, { mode: 'compare', goal: 'Compare two baskets (le plus / le moins at Gr 2–3).' }),
        S('parle', 'speak', 'Il me manque…', 8, { scene: { bg: 'marche', people: [{ who: 'ines', x: 650, expr: 'inquiet' }, { who: 'karim', x: 860 }], items: [{ spec: 'carotte#4', x: 200, y: 380, w: 160 }] },
          frames: { 0: 'Carottes !', 1: 'Il manque ___.', 2: 'Il me manque deux carottes.', 3: 'Il me manque deux carottes, mais j’ai toutes les pommes.' }, tutor: { fr: 'Tu es Inès. Qu’est-ce qu’il te manque ?', en: 'Speaking goal: role-play as Inès.', answers: ['Il me manque deux carottes.', 'Il manque une pomme.'] } }),
        S('fin', 'pack', 'Un autre panier', 6, { core: true, mode: 'missing', opt: { items: ['oeuf', 'baguette', 'fromage', 'tomate', 'citron', 'banane'] }, listTitle: { all: 'La liste de Monsieur Paul' }, goal: 'End check.' })
      ],
      short: ['intro', 'manque', 'mot', 'parle', 'fin'],
      extensions: [
        S('x-manque', 'pack', 'Encore un panier', 8, { mode: 'missing', opt: { items: ['crayon', 'livre', 'cahier', 'balle'] } }),
        S('x-cmp', 'pack', 'Le plus, le moins', 6, { mode: 'compare' }),
        S('x-graph', 'graph', 'Le diagramme d’Inès', 10, { opt: { items: ['carotte', 'pomme', 'fraise', 'banane'] } })
      ]
    },
    // ------------------------------------------------------------ 3.4
    {
      id: 'u3l4', purpose: 'create', title: 'Mon étal',
      mission: { fr: 'Aujourd’hui, c’est toi la commerçante ou le commerçant ! Écris une liste pour ton client.', en: 'The student runs a stall: writes a shopping list (saved to the bookshelf) for the tutor-customer, checks the tutor’s basket, and uses « J’en ai deux » / « Vous voulez combien de… ? ».' },
      story: { start: 'Monsieur Karim must leave for an hour.', problem: 'Someone must run the stall and take orders.', outcome: 'The student’s stall is a success and the list is kept in the bookshelf.' },
      speaking: { en: 'Answer and ask about quantities as a shopkeeper.', frames: ['Deux !', 'J’en ai ___.', 'J’en ai deux. Vous voulez combien de pommes ?', 'J’en ai seulement deux, mais j’ai beaucoup de poires. Vous voulez combien de poires ?'] },
      reading: 'Read and check a customer’s list against a basket; read your own list aloud.',
      featured: { fr: 'J’en ai deux. / Vous voulez combien de… ?', en: 'I have two (of them). / How many … do you want?' },
      newWords: ['en (J’en ai deux)', 'combien de', 'le commerçant / la commerçante'],
      review: ['Je voudrais…', 'Il manque…', 'numbers'],
      endCheck: 'Writes a list, checks the tutor’s basket against it, and answers « J’en ai… » in role-play.',
      hands: 'You are the customer. Use the student’s saved list: pick cards, make one deliberate mistake, and let the student find it (« Il manque… »).',
      outcome: { scene: { bg: 'marche', people: [{ who: 'self', x: 500, expr: 'joie' }, { who: 'karim', x: 800, expr: 'joie' }], items: [{ from: 'maliste', x: 60, y: 330, w: 150 }] },
        cap: { k: ['Bravo !', 'Tout est vendu !'], g1: ['Ton étal est super !'], g2: ['Monsieur Karim revient. Tout est vendu ! Ta liste est dans ta bibliothèque.'], g3: ['Quand Monsieur Karim revient, l’étal est presque vide et la caisse est pleine. « Bravo ! Tout est vendu ! » Ta liste est rangée dans ta bibliothèque.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : il manque…', 5, { core: true, pics: ['pomme#2'], frames: { 0: 'Pomme !', 1: 'Il manque ___.', 2: 'Il manque une pomme.', 3: 'Il manque une pomme, mais j’ai les bananes.' }, tutor: { fr: 'Ma liste dit trois pommes. Dans le panier, il y en a deux. Qu’est-ce qui manque ?', en: 'Retrieval from Il me manque quelque chose.' } }),
        S('intro', 'story', 'C’est toi qui vends', 5, { core: true, scene: { bg: 'marche', people: [{ who: 'karim', x: 760, expr: 'surpris' }, { who: 'self', x: 330 }] },
          cap: { k: ['À toi de vendre !'], g1: ['Monsieur Karim part. C’est toi qui vends !'], g2: ['Monsieur Karim doit partir une heure. Il te confie son étal. Les clients arrivent !'], g3: ['« J’ai un rendez-vous, explique Monsieur Karim. Peux-tu t’occuper de l’étal pendant une heure ? » Tu mets ton tablier. Le premier client arrive déjà… c’est ton tuteur !'] } }),
        S('liste', 'create', 'Écris une liste', 12, { core: true, kind: 'list', save: 'maliste', bookTitle: 'Ma liste du marché',
          prompt: { k: 'Choisis ce que ton client achète.', g1: 'Écris une liste pour ton client.', g2: 'Écris une liste de courses pour ton client (le tuteur).', g3: 'Écris une liste précise pour ton client : trois articles et les bons nombres.' },
          tutor: { fr: 'Qu’est-ce que je dois acheter ? Combien ?', en: 'The list is saved to the bookshelf. Next, you “shop” from it with cards.' } }),
        S('client', 'offscreen', 'Le client, c’est le tuteur', 10, { icon: 'cartes', title: 'Vérifie le panier du client !', student: 'Regarde ta liste. Est-ce que tout est là ?',
          tutor: { fr: 'Voilà mon panier ! C’est bon ?', en: 'Shop from the student’s saved list (open the bookshelf if needed). Make one mistake; the student says what is missing or extra.', answers: ['Il manque deux pommes.', 'Il y a trop de bananes.'] } }),
        S('parle', 'speak', 'J’en ai deux', 10, { core: true, scene: { bg: 'marche', people: [{ who: 'self', x: 330 }, { who: 'sami', x: 680 }], items: [{ spec: 'pomme#2', x: 460, y: 430, w: 90 }, { spec: 'poire#8', x: 760, y: 420, w: 170 }] },
          frames: { 0: 'Deux !', 1: 'J’en ai ___.', 2: 'J’en ai deux. Vous voulez combien de pommes ?', 3: 'J’en ai seulement deux, mais j’ai beaucoup de poires. Vous voulez combien de poires ?' },
          tutor: { fr: 'Vous avez des pommes ? Vous en avez combien ?', en: 'Speaking goal: the chunk « J’en ai… » and asking « Vous voulez combien de… ? ».', answers: ['J’en ai deux.', 'Vous voulez combien de poires ?'], alt: '« Tu veux combien de… ? » is fine with a friend.' } }),
        S('prix', 'questions', 'Les prix de mon étal', 8, { goal: 'Harder: money (Gr 2–3) or quantity matching (K–1).',
          texts: { k: [{ text: 'quatre fraises', qs: [{ q: 'Montre-moi.', pics: ['fraise#4', 'fraise#2', 'fraise#6'], ans: 0 }] }], g1: [{ text: 'J’en ai sept.', qs: [{ q: 'Montre sept pommes.', pics: ['pomme#7', 'pomme#5', 'pomme#9'], ans: 0 }] }],
            g2: [{ text: 'Sur mon étal, une carotte coûte 5 ¢. Le client prend quatre carottes.', qs: [{ q: 'Combien coûtent les quatre carottes ?', opts: ['20 ¢', '9 ¢', '15 ¢'], ans: 0 }] }],
            g3: [{ text: 'Je vends les crayons 10 ¢ et les cahiers 25 ¢. Le client prend trois crayons et deux cahiers. Il me donne 1 $.', qs: [{ q: 'Combien paie le client ?', opts: ['80 ¢', '35 ¢', '1 $'], ans: 0 }, { q: 'Combien je lui rends ?', kind: 'inference', opts: ['20 ¢', '80 ¢', '10 ¢'], ans: 0 }] }] } }),
        S('verifie', 'pack', 'Prépare la commande', 8, { mode: 'list', listTitle: { all: 'La commande du client' } }),
        S('maths', 'math', 'Les pièces du marché', 8, { core: true, problems: { k: ['monnaie:0', 'monnaie:0'], g1: ['monnaie:1', 'monnaie:1'], g2: ['monnaie:2', 'monnaie:2'], g3: ['monnaie:3', 'monnaie:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Tu sais compter l’argent.',
          tutor: { en: 'Money at the market: count out 1 ¢ coins (K) · bags of ten and loose apples (Gr 1) · count mixed coins (Gr 2) · price of several, then the change (Gr 3).', hands: 'Real coins (pennies, nickels, dimes, quarters) or paper coins; let the child pay and give change.' } }),
        S('fin', 'build', 'Vous voulez combien ?', 5, { core: true,
          sentences: { k: [{ tiles: ['J’en ai', 'deux.'], pic: { item: 'pomme#2' } }], g1: [{ tiles: ['Vous voulez', 'combien', 'de pommes ?'], pic: { item: 'pomme#5' } }, { tiles: ['J’en ai', 'cinq.'], pic: { item: 'poire#5' } }],
            g2: [{ tiles: ['Bonjour !', 'Vous voulez', 'combien', 'de poires ?'] }, { tiles: ['J’en ai', 'six,', 'mais', 'pas plus.'] }],
            g3: [{ tiles: ['Pardon,', 'j’en ai', 'seulement deux,', 'mais', 'j’ai beaucoup de poires.'] }, { tiles: ['Vous voulez', 'combien de fraises', 'pour', 'votre gâteau ?'] }] } })
      ],
      short: ['liste', 'client', 'parle', 'maths', 'fin'],
      extensions: [
        S('x-liste', 'create', 'Une autre liste', 8, { kind: 'list', bookTitle: 'Ma liste du marché', prompt: { all: 'Écris une autre liste.' } }),
        S('x-graph', 'graph', 'Mes ventes', 10, { opt: { items: ['pomme', 'poire', 'fraise', 'banane'] } }),
        S('x-cmp', 'pack', 'Qui a le plus ?', 6, { mode: 'compare' })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
