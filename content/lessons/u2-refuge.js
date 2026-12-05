/* UNIT 2 — Le refuge des animaux (Léo’s animal rescue) */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  const RABBITS_A = ['lapin:blanc+ruban:bleu', 'lapin:blanc+ruban:rouge', 'lapin:blanc+collier:bleu'];
  const RABBITS_B = ['lapin:blanc+ruban:bleu', 'lapin:blanc+ruban:vert', 'lapin:blanc+collier:bleu'];

  ARA.curriculum.addUnit({
    n: 2, loc: 'refuge', host: 'leo', title: 'Le refuge des animaux', place: 'Le refuge de Léo', en: 'The animal rescue',
    goal: 'Identify, describe, count and care for animals (pets, farm, forest, pond and a few less familiar animals). Body parts, movement, size and simple needs, building towards clues for another player to solve.',
    school: 'Science K–1: what animals need (K-LS1-1) and body parts that help them (1-LS1-1). Reading formats from Alphabétik (« Relie », « Indique qui fait chaque action », vrai ou faux).'
  }, [
    // ------------------------------------------------------------ 2.1
    {
      id: 'u2l1', purpose: 'discover', title: 'Les nouveaux pensionnaires',
      mission: { fr: 'De nouveaux animaux arrivent au refuge. Où habitent-ils ?', en: 'New animals arrive at Léo’s rescue. Sort them by where they usually live (home, farm, forest, pond), name them and say how they move.' },
      story: { start: 'A van brings new animals to the rescue.', problem: 'The area labels fell off and the animals are confused.', outcome: 'Every area is calm and Léo writes new labels with the student.' },
      speaking: { en: 'Name an animal and say how it moves.', frames: ['« lapin ! »', 'C’est un ___.', 'C’est un lapin. Il saute.', 'C’est un lapin. Il saute et il a de longues oreilles.'] },
      reading: 'Read area labels (la maison, la ferme, la forêt, la mare) and short sentences about movement.',
      featured: { fr: 'Il saute. / Il vole. / Il nage.', en: 'It hops / flies / swims.' },
      newWords: ['le refuge', 'sauter, voler, nager', 'la ferme, la forêt, la mare'],
      review: ['familiar animals', 'C’est un / une…', 'colours'],
      endCheck: 'Answers questions about a short arrival text using pictures or words, after sorting animals into habitat areas (several answers may fit).',
      hands: 'Animal charades: the student draws an animal card and moves like it; you guess « C’est un lapin ? Il saute ! ». Swap.',
      outcome: { scene: { bg: 'refuge', people: [{ who: 'leo', x: 650, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }], items: [{ spec: 'lapin:gris', x: 430, y: 380, w: 120 }, { spec: 'canard:jaune', x: 80, y: 380, w: 110 }] },
        cap: { k: ['Les animaux sont contents !'], g1: ['Bravo ! Chaque animal a sa place.'], g2: ['Les animaux se reposent. Léo dit : « Merci ! Tu connais bien les animaux. »'], g3: ['Le refuge est calme. Le canard nage, le lapin mange et le hibou dort. Léo écrit de nouvelles étiquettes avec toi.'] } },
      steps: [
        S('warm', 'speak', 'Ton animal préféré', 5, { core: true, bank: ['chat:noir', 'chien:marron', 'lapin:blanc', 'poisson:bleu'], scene: { bg: 'refuge', people: [{ who: 'leo', x: 500 }] },
          frames: { 0: '___ !', 1: 'J’aime ___.', 2: 'J’aime les chats.', 3: 'J’aime les chats parce qu’ils sont doux.' },
          tutor: { fr: 'Quel est ton animal préféré ?', en: 'Warm-up: a favourite animal. Generic plural after « j’aime » (« J’aime les chats »).', answers: ['J’aime les chiens.', 'Mon animal préféré, c’est le lapin.'] } }),
        S('intro', 'story', 'Le camion arrive', 6, { core: true, scene: { bg: 'refuge', people: [{ who: 'leo', x: 720, expr: 'surpris' }, { who: 'self', x: 260 }], items: [{ spec: 'renard', x: 380, y: 360, w: 120 }, { spec: 'tortue', x: 520, y: 390, w: 110 }, { spec: 'hibou', x: 440, y: 250, w: 100 }] },
          cap: { k: ['Voici les animaux !', 'Oh ! Des animaux !'], g1: ['Un camion arrive au refuge. Il y a des animaux !', 'Léo ouvre la porte. Voici les nouveaux animaux !'],
            g2: ['Un camion arrive au refuge. Il y a un renard, une tortue et un hibou ! Mais où vont-ils habiter ?', 'Léo accueille de nouveaux animaux. Les étiquettes sont tombées. Il faut aider Léo.'],
            g3: ['Ce matin, un camion s’arrête devant le refuge. Léo ouvre la porte : un renard, une tortue, un hibou et d’autres animaux descendent. Oh non ! Les étiquettes des enclos sont tombées. Qui va à la ferme ? Qui va dans la forêt ?', 'Le refuge accueille des animaux de partout. Aujourd’hui, Léo a besoin d’aide : les nouveaux pensionnaires attendent, et chaque animal doit aller au bon endroit.'] } }),
        S('tri', 'sort', 'Où habitent-ils ?', 10, { core: true, gen: 'sortHabitat',
          instr: { k: 'Range les animaux.', g1: 'Où habite chaque animal ?', g2: 'Mets chaque animal à la maison, à la ferme, dans la forêt ou à la mare.', g3: 'Lis les étiquettes. Où chaque animal vit-il le plus souvent ?' },
          tutor: { en: 'More than one area can be right: a rabbit at home or on the farm, a duck on the farm or at the pond. Ask why.', fr: 'Où habite le lapin ? Pourquoi ?', answers: ['Le cochon habite à la ferme.', 'Le hibou vit dans la forêt.'] } }),
        S('bouge', 'offscreen', 'Bouge comme…', 8, { icon: 'bouge', title: 'Bouge comme un animal !', student: 'Saute ! Vole ! Nage !',
          tutor: { fr: 'Saute comme un lapin ! Vole comme un oiseau ! Nage comme un poisson ! Marche comme une tortue !', en: 'Movement break. Then the student gives you the commands.', answers: ['Saute comme une grenouille !'] } }),
        S('lire', 'pick', 'Qui bouge comme ça ?', 10, { core: true, goal: 'Read the verb / the description to find the animal.',
          rounds: {
            k: [[{ text: 'Il vole.', opts: ['oiseau:bleu', 'chien:marron', 'poisson:jaune'], ans: 0, say: 'L’oiseau vole.' }, { text: 'Il nage.', opts: ['poisson:bleu', 'chat:noir', 'cheval:marron'], ans: 0, say: 'Le poisson nage.' }, { text: 'Il saute.', opts: ['lapin:blanc', 'tortue', 'vache'], ans: 0, say: 'Le lapin saute.' }],
              [{ text: 'Il nage.', opts: ['canard:jaune', 'chien:noir', 'mouton:blanc'], ans: 0, say: 'Le canard nage.' }, { text: 'Il court.', opts: ['cheval:noir', 'poisson:vert', 'tortue'], ans: 0, say: 'Le cheval court.' }, { text: 'Il vole.', opts: ['hibou', 'cochon', 'souris:gris'], ans: 0, say: 'Le hibou vole.' }]],
            g1: [[{ text: 'Cet animal saute. Il a de longues oreilles.', opts: ['lapin:gris', 'grenouille', 'chat:gris'], ans: 0, say: 'C’est un lapin.' }, { text: 'Cet animal vole. Il a un bec.', opts: ['oiseau:rouge', 'souris:gris', 'poisson:bleu'], ans: 0, say: 'C’est un oiseau.' }, { text: 'Cet animal nage. Il n’a pas de pattes.', opts: ['poisson:jaune', 'canard:blanc', 'grenouille'], ans: 0, say: 'C’est un poisson.' }],
              [{ text: 'Cet animal court. Il a une crinière.', opts: ['cheval:marron', 'chien:marron', 'vache'], ans: 0, say: 'C’est un cheval.' }, { text: 'Cet animal saute dans la mare.', opts: ['grenouille', 'lapin:blanc', 'tortue'], ans: 0, say: 'C’est une grenouille.' }, { text: 'Cet animal marche lentement.', opts: ['tortue', 'cheval:noir', 'oiseau:jaune'], ans: 0, say: 'C’est une tortue.' }]],
            g2: [[{ text: 'Je vis dans la forêt. J’ai une queue touffue et je grimpe aux arbres.', opts: ['ecureuil', 'renard', 'lapin:marron'], ans: 0, say: 'C’est un écureuil.' }, { text: 'Je vis à la mare. Je nage et j’ai un bec jaune.', opts: ['canard:blanc', 'poisson:jaune', 'poule:blanc'], ans: 0, say: 'C’est un canard.' }, { text: 'Je vis à la ferme. Je donne de la laine.', opts: ['mouton:blanc', 'vache', 'cochon'], ans: 0, say: 'C’est un mouton.' }],
              [{ text: 'Je vis dans la forêt. Je suis grand et brun. J’ai quatre pattes et de petites oreilles rondes.', opts: ['ours', 'renard', 'cheval:marron'], ans: 0, say: 'C’est un ours.' }, { text: 'J’ai deux pattes et des plumes. Je vis à la ferme.', opts: ['poule:marron', 'oiseau:bleu', 'cochon'], ans: 0, say: 'C’est une poule.' }, { text: 'J’ai une carapace. Je marche lentement.', opts: ['tortue', 'herisson', 'grenouille'], ans: 0, say: 'C’est une tortue.' }]],
            g3: [[{ text: 'Je suis petit et je vis dans la forêt. Mon dos est couvert de piquants. La nuit, je cherche des insectes.', opts: ['herisson', 'souris:gris', 'ecureuil', 'renard'], ans: 0, say: 'C’est un hérisson.' }, { text: 'Je ne vole pas, mais j’ai des plumes. Le matin, je ponds des œufs à la ferme.', opts: ['poule:blanc', 'hibou', 'canard:blanc', 'oiseau:jaune'], ans: 0, say: 'C’est une poule.' }],
              [{ text: 'J’ai des plumes rouges et un bec très fort. Je peux répéter des mots ! Je vis souvent dans une maison.', opts: ['perroquet:rouge', 'oiseau:rouge', 'poule:marron', 'hibou'], ans: 0, say: 'C’est un perroquet.' }, { text: 'Je saute très loin. Ma peau est verte et je vis près de l’eau.', opts: ['grenouille', 'tortue', 'lapin:gris', 'poisson:vert'], ans: 0, say: 'C’est une grenouille.' }]]
          } }),
        S('parle', 'speak', 'Qu’est-ce qu’il fait ?', 10, { pics: ['lapin:gris', 'oiseau:bleu', 'poisson:jaune'],
          frames: { 0: '___ !', 1: 'Il ___.', 2: 'Le lapin saute.', 3: 'Le lapin saute et l’oiseau vole, mais le poisson nage.' },
          tutor: { fr: 'Qu’est-ce que le lapin fait ? Et l’oiseau ?', en: 'Speaking goal: animal + movement verb. Act out the verbs if needed.', answers: ['Le lapin saute.', 'L’oiseau vole.', 'Le poisson nage.'] } }),
        S('cherche', 'search', 'Cherche au refuge', 8, { bg: 'refuge', opt: { species: ['chat', 'chien', 'lapin', 'souris', 'mouton', 'cheval'] }, goal: 'Harder: find every animal matching two details.' }),
        S('fin', 'questions', 'Qui est arrivé ?', 8, { core: true, goal: 'End check: literal questions; Gr 2–3 inference and evidence.',
          texts: {
            k: [{ text: 'Le canard nage.', qs: [{ q: 'Qui nage ?', pics: ['canard:jaune', 'chien:marron', 'cheval:noir'], ans: 0 }] }, { text: 'Le cheval court.', qs: [{ q: 'Qui court ?', pics: ['cheval:marron', 'poisson:bleu', 'tortue'], ans: 0 }] }],
            g1: [{ text: 'Le hibou vole la nuit. Le hérisson marche dans la forêt.', qs: [{ q: 'Qui vole ?', pics: ['hibou', 'herisson', 'tortue'], ans: 0 }, { q: 'Le hérisson vole.', kind: 'vf', ans: false }] },
              { text: 'La grenouille saute dans la mare. Le canard nage.', qs: [{ q: 'Qui saute ?', pics: ['grenouille', 'canard:blanc', 'vache'], ans: 0 }, { q: 'Le canard nage.', kind: 'vf', ans: true }] }],
            g2: [{ text: 'Aujourd’hui, trois animaux arrivent au refuge : une tortue, un hibou et un lapin. La tortue marche lentement. Le hibou dort, car il vole la nuit.', qs: [{ q: 'Combien d’animaux arrivent ?', opts: ['trois', 'deux', 'quatre'], ans: 0 }, { q: 'Pourquoi le hibou dort-il ?', opts: ['Il vole la nuit.', 'Il a froid.', 'Il a faim.'], ans: 0 }, { q: 'Touche la phrase qui parle de la tortue.', kind: 'evidence', ev: 1 }] },
              { text: 'Un mouton et deux poules arrivent de la ferme. Le mouton a beaucoup de laine. Les poules cherchent des graines.', qs: [{ q: 'D’où viennent les animaux ?', opts: ['de la ferme', 'de la forêt', 'de la mare'], ans: 0 }, { q: 'Combien de poules arrivent ?', opts: ['deux', 'une', 'trois'], ans: 0 }, { q: 'Touche la phrase qui dit ce que les poules cherchent.', kind: 'evidence', ev: 2 }] }],
            g3: [{ text: 'Léo ouvre la porte du camion. Un petit renard sort en premier. Il a peur et il se cache derrière Léo. Ensuite, une famille de canards marche vers la mare. Enfin, un vieux cheval descend lentement. Léo sourit : « Bienvenue au refuge ! »', qs: [{ q: 'Quel animal sort en premier ?', opts: ['un renard', 'un canard', 'un cheval'], ans: 0 }, { q: 'Comment sait-on que le renard a peur ?', kind: 'inference', opts: ['Il se cache derrière Léo.', 'Il court vers la mare.', 'Il mange.'], ans: 0 }, { q: 'Touche la phrase qui dit où vont les canards.', kind: 'evidence', ev: 3 }] },
              { text: 'Ce soir, le refuge est très calme. Le hibou ouvre les yeux : pour lui, la journée commence ! Il vole jusqu’au grand arbre. En bas, la tortue dort déjà dans sa carapace.', qs: [{ q: 'Quand le hibou se réveille-t-il ?', opts: ['le soir', 'le matin', 'à midi'], ans: 0 }, { q: 'Pourquoi la journée du hibou commence-t-elle le soir ?', kind: 'inference', opts: ['Il vit la nuit.', 'Il a faim.', 'Il a peur de la tortue.'], ans: 0 }, { q: 'Touche la phrase qui parle de la tortue.', kind: 'evidence', ev: 3 }] }]
          } })
      ],
      short: ['warm', 'intro', 'tri', 'lire', 'fin'],
      extensions: [
        S('x-graph', 'graph', 'Le diagramme des animaux', 10, { opt: { items: ['chat', 'chien', 'lapin', 'oiseau', 'poule', 'canard'] }, tutor: { en: 'Bar graph like the math homework: count, colour, compare.' } }),
        S('x-cherche', 'search', 'Encore une recherche', 6, { bg: 'parc', opt: { species: ['oiseau', 'chat', 'chien', 'lapin'] } }),
        S('x-hab', 'sort', 'Encore des pensionnaires', 8, { gen: 'sortHabitat', instr: { all: 'Où habite chaque animal ?' } })
      ]
    },
    // ------------------------------------------------------------ 2.2
    {
      id: 'u2l2', purpose: 'task', title: 'L’heure du repas',
      mission: { fr: 'Les animaux ont faim ! Lis le tableau des repas et prépare chaque bol.', en: 'Read the feeding board and prepare each animal’s meal with the exact food and number (carrots, bones, apples, seeds).' },
      story: { start: 'It is feeding time at the rescue.', problem: 'Léo hurt his wrist: the student must read the board and prepare every bowl.', outcome: 'Every animal eats; the rabbit hops with joy.' },
      speaking: { en: 'Say what an animal needs.', frames: ['Carottes !', 'Il a faim.', 'Le lapin a faim. Il veut des carottes.', 'Le lapin a faim, alors je lui donne trois carottes.'] },
      reading: 'Read a feeding board: animal + food + number word.',
      featured: { fr: 'Il a faim. / Il a soif.', en: 'It is hungry / thirsty.' },
      newWords: ['avoir faim', 'avoir soif', 'donner'],
      review: ['numbers in the current range', 'animal names'],
      endCheck: 'Reads a new feeding board and packs the exact food and quantities; says « Il a faim. »',
      hands: 'Use toy food and soft toys: « Le chien a faim. Donne-lui deux os. » Count aloud together.',
      outcome: { scene: { bg: 'refuge', people: [{ who: 'leo', x: 700, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'lapin:blanc', x: 430, y: 360, w: 130 }, { from: 'repas', x: 80, y: 300, w: 150 }] },
        cap: { k: ['Miam !'], g1: ['Les animaux mangent. Miam !'], g2: ['Chaque animal a son repas. Le lapin saute de joie !'], g3: ['Tous les bols sont prêts. Le chien remue la queue, le cheval croque ses pommes et le lapin saute de joie. Léo te remercie.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : comment il bouge ?', 5, { core: true, pics: ['lapin:blanc', 'oiseau:jaune', 'poisson:bleu'],
          frames: { 0: '___ !', 1: 'Il ___.', 2: 'L’oiseau vole.', 3: 'L’oiseau vole, mais le lapin saute.' }, tutor: { fr: 'Comment il bouge ?', en: 'Retrieval from Les nouveaux pensionnaires.', answers: ['Le lapin saute.', 'L’oiseau vole.'] } }),
        S('intro', 'story', 'Léo a besoin d’aide', 6, { core: true, scene: { bg: 'refuge', people: [{ who: 'leo', x: 700, expr: 'inquiet' }, { who: 'self', x: 300 }], items: [{ spec: 'bol:bleu', x: 440, y: 420, w: 80 }, { spec: 'bol:rouge', x: 520, y: 420, w: 80 }, { spec: 'chien:beige', x: 80, y: 380, w: 120 }] },
          cap: { k: ['Les animaux ont faim !', 'C’est l’heure du repas !'], g1: ['Les animaux ont faim. Léo a mal au poignet.', 'C’est l’heure du repas. Léo a besoin d’aide.'],
            g2: ['C’est l’heure du repas au refuge. Mais Léo a mal au poignet ! Il ne peut pas préparer les bols. Lis le tableau et aide-le.', 'Les animaux ont faim et le chien a soif. Léo montre le tableau des repas. Peux-tu préparer chaque bol ?'],
            g3: ['Il est midi au refuge. Les animaux attendent leur repas, mais Léo s’est fait mal au poignet en portant le foin. « Peux-tu préparer les bols ? demande-t-il. Tout est écrit sur le tableau. Attention aux nombres ! »', 'Ce matin, le chien aboie, le cheval tape du pied et le lapin tourne en rond : tout le monde a faim ! Léo te donne le tableau des repas. Chaque animal a besoin d’un nombre précis d’aliments.'] } }),
        S('bols', 'pack', 'Le tableau des repas', 12, { core: true, mode: 'list', save: 'repas', extraShelf: ['balle', 'noisette'],
          listTitle: { k: 'Le repas', g1: 'Le tableau des repas', g2: 'Le tableau des repas', g3: 'Le tableau des repas de Léo' },
          lists: { k: [['carotte#3'], ['os#2']], g1: [['carotte#4', 'os#2'], ['pomme#3', 'carotte#5']], g2: [['carotte#6', 'os#3', 'pomme#4'], ['pomme#5', 'os#2', 'graines#8']], g3: [['carotte#12', 'os#4', 'pomme#7'], ['graines#20', 'pomme#6', 'carotte#9']] },
          tutor: { fr: 'Lis le tableau. Combien de carottes ? Compte avec moi.', en: 'Quantities are capped by the number range in the drawer. Above 20, use the +10 bundles.', answers: ['Le lapin a faim. Je donne trois carottes.'] } }),
        S('resto', 'offscreen', 'Le restaurant des animaux', 8, { icon: 'objets', title: 'Le restaurant des animaux', student: 'Donne à manger aux animaux !',
          tutor: { fr: 'Le chien a faim. Donne-lui deux os ! Le chat a soif. Donne-lui de l’eau !', en: 'Soft toys and pretend food (or cards). The student feeds each animal and counts aloud; swap roles.', answers: ['Le chat a soif.', 'Je donne trois carottes au lapin.'] } }),
        S('compte', 'pack', 'Combien ?', 8, { mode: 'count', opt: { rounds: 3, items: ['carotte', 'os', 'pomme', 'noisette', 'graines'] }, prompt: { k: 'Combien ?', g1: 'Combien y en a-t-il ?', g2: 'Combien y en a-t-il ? Lis le nombre.', g3: 'Compte et trouve le nombre écrit en lettres.' } }),
        S('parle', 'speak', 'Il a faim !', 10, { core: true, scene: { bg: 'refuge', people: [{ who: 'leo', x: 820 }], items: [{ spec: 'lapin:gris', x: 120, y: 360, w: 140 }, { spec: 'chien:noir', x: 330, y: 360, w: 140 }, { spec: 'cheval:blanc', x: 540, y: 330, w: 170 }] },
          frames: { 0: 'Carottes !', 1: 'Il a faim.', 2: 'Le chien a faim. Il veut des os.', 3: 'Le chien a faim, alors je lui donne deux os.' },
          tutor: { fr: 'Qui a faim ? Qu’est-ce qu’il veut ?', en: 'Speaking goal. Accept « Il veut… » and « Je donne… ».', answers: ['Le lapin a faim. Il veut des carottes.', 'Le cheval veut des pommes.'] } }),
        S('grand', 'pack', 'Le grand repas', 10, { mode: 'list', opt: { items: ['carotte', 'os', 'pomme', 'noisette', 'biscuit'] }, goal: 'Harder: generated list in the current number range (bundles of ten above 20).' }),
        S('maths', 'math', 'Les maths du refuge', 8, { core: true, problems: { k: ['animaux:0', 'animaux:0'], g1: ['animaux:1', 'animaux:1'], g2: ['animaux:2', 'animaux:2'], g3: ['animaux:3', 'animaux:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Tous les animaux sont contents.',
          tutor: { en: 'Feeding time: animals go inside, how many are left (K) · how many bowls are missing (Gr 1) · walking in pairs, odd or even (Gr 2) · sharing kibble equally (Gr 3).', hands: 'Toy animals and cups (K–1), counters in pairs (Gr 2), dried pasta shared into bowls (Gr 3).' } }),
        S('fin', 'pack', 'Le dernier bol', 6, { core: true, mode: 'list', goal: 'End check.',
          listTitle: { all: 'Le tableau du soir' },
          lists: { k: [['pomme#2'], ['carotte#4']], g1: [['os#3', 'pomme#2'], ['carotte#3', 'graines#4']], g2: [['os#5', 'carotte#4', 'pomme#3'], ['pomme#6', 'carotte#2', 'os#4']], g3: [['carotte#15', 'pomme#5', 'os#3'], ['graines#25', 'os#6', 'carotte#8']] } })
      ],
      short: ['warm', 'intro', 'bols', 'parle', 'maths', 'fin'],
      extensions: [
        S('x-graph', 'graph', 'Le diagramme des repas', 10, { opt: { items: ['carotte', 'pomme', 'os', 'noisette'] } }),
        S('x-qui', 'questions', 'Relie : qui mange quoi ?', 8, { texts: { all: [{ text: 'Le lapin mange des carottes. Le chien mange un os. Le cheval mange des pommes.', qs: [{ q: 'Qui mange un os ?', pics: ['chien:marron', 'lapin:blanc', 'cheval:marron'], ans: 0 }, { q: 'Le cheval mange…', pics: ['pomme', 'carotte', 'os'], ans: 0 }, { q: 'Le lapin mange des pommes.', kind: 'vf', ans: false }] }] } }),
        S('x-compte', 'pack', 'Encore des nombres', 6, { mode: 'count', opt: { rounds: 4 } })
      ]
    },
    // ------------------------------------------------------------ 2.3
    {
      id: 'u2l3', purpose: 'read', title: 'Le ruban bleu',
      mission: { fr: '« Mon lapin porte un ruban bleu. » Quel lapin faut-il rendre ?', en: 'A note arrives: « Mon lapin porte un ruban bleu. » Three rabbits wait — two wear ribbons, two wear something blue, only one fits the whole clue. Return it to Inès, pack its supplies, then write a new clue for the tutor.' },
      story: { start: 'Inès lost her rabbit Pompon and sends a note to the rescue.', problem: 'Three rabbits look alike.', outcome: 'Inès hugs Pompon, and the student packs his basket. (Pompon comes back at the market in Unit 3.)' },
      speaking: { en: 'Describe an animal with two details.', frames: ['Le ruban !', 'Il porte ___.', 'Le lapin blanc porte un ruban bleu.', 'C’est celui-là parce qu’il porte un ruban bleu, pas un collier.'] },
      reading: 'Read a note and combine details; each distractor fits only one detail.',
      featured: { fr: 'porter — Il porte un ruban bleu.', en: 'to wear — he wears a blue ribbon' },
      newWords: ['le ruban', 'le collier', 'porter'],
      review: ['colours', 'avoir faim', 'counting'],
      endCheck: 'Solves new lost-animal notes (step “D’autres petits mots”) and writes a clue the tutor can solve.',
      hands: 'Three soft toys or cards plus a ribbon and a string: dress one secretly, describe it, and let the student find it. Swap.',
      outcome: { scene: { bg: 'refuge', people: [{ who: 'ines', x: 640, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'lapin:blanc+ruban:bleu', x: 470, y: 340, w: 140 }, { from: 'panier', x: 60, y: 330, w: 150 }] },
        cap: { k: ['Pompon !'], g1: ['Inès retrouve Pompon. Merci !'], g2: ['Inès serre Pompon dans ses bras. Son panier est prêt. Merci !'], g3: ['« Pompon ! » crie Inès. Elle serre son lapin dans ses bras. Grâce à toi, Pompon rentre à la maison avec son panier plein. Léo sourit : « Bravo, détective ! Tu as lu chaque détail. »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : il a faim', 5, { core: true, pics: ['lapin:blanc', 'carotte#3'],
          frames: { 0: 'Carottes !', 1: 'Il a faim.', 2: 'Le lapin a faim. Il veut trois carottes.', 3: 'Le lapin a faim, alors je lui donne trois carottes.' }, tutor: { fr: 'Le lapin a faim ? Qu’est-ce qu’il veut ?', en: 'Retrieval from L’heure du repas.', answers: ['Il a faim.', 'Il veut trois carottes.'] } }),
        S('intro', 'story', 'Un petit mot', 6, { core: true, scene: { bg: 'refuge', people: [{ who: 'leo', x: 720, expr: 'surpris' }, { who: 'self', x: 300 }], items: [{ spec: 'invitation', x: 470, y: 380, w: 100 }] },
          cap: { k: ['Un petit mot !', 'Oh ! Un mot !'], g1: ['Léo trouve un petit mot. Un lapin est perdu.', 'Il y a un petit mot sur la porte du refuge.'],
            g2: ['Léo trouve un petit mot sur la porte. Inès a perdu son lapin, Pompon ! Au refuge, il y a trois lapins blancs. Lequel est Pompon ?', 'Un petit mot arrive au refuge. Inès cherche son lapin. Mais trois lapins se ressemblent !'],
            g3: ['Ce matin, Léo trouve un petit mot glissé sous la porte du refuge. C’est Inès : son lapin Pompon a disparu hier soir. Hier, trois lapins blancs sont arrivés au refuge. Pour rendre le bon lapin, il faut lire chaque détail.', 'Au refuge, trois lapins blancs mangent dans le même enclos. Léo lit un petit mot d’Inès : elle cherche Pompon. « Attention, dit Léo, un seul lapin correspond à tous les détails. »'] } }),
        S('lettre', 'pick', 'Quel lapin ?', 10, { core: true, note: true, save: 'lapin', goal: 'Main reading: two rabbits have ribbons, two wear something blue; one fits the whole clue.',
          rounds: {
            k: [[{ text: 'un ruban bleu', opts: RABBITS_A, ans: 0, say: 'Le lapin porte un ruban bleu.' }], [{ text: 'un ruban bleu', opts: RABBITS_B, ans: 0, say: 'Le lapin porte un ruban bleu.' }]],
            g1: [[{ text: 'Mon lapin porte un ruban bleu.', opts: RABBITS_A, ans: 0, say: 'C’est le lapin avec le ruban bleu.' }], [{ text: 'Mon lapin porte un ruban bleu.', opts: RABBITS_B, ans: 0, say: 'C’est le lapin avec le ruban bleu.' }]],
            g2: [[{ text: 'Mon lapin s’appelle Pompon. Il est blanc. Il porte un ruban bleu.', opts: RABBITS_A.concat(['lapin:gris+ruban:bleu']), ans: 0, say: 'Pompon est blanc et il porte un ruban bleu.' }], [{ text: 'Mon lapin s’appelle Pompon. Il est blanc. Il porte un ruban bleu.', opts: RABBITS_B.concat(['lapin:marron+ruban:bleu']), ans: 0, say: 'Pompon est blanc et il porte un ruban bleu.' }]],
            g3: [[{ text: 'Bonjour Léo ! Mon lapin, Pompon, a disparu hier soir. Il est blanc comme la neige. Il porte un ruban, mais pas un ruban rouge : son ruban est bleu. Il ne porte pas de collier. Merci ! Inès', opts: RABBITS_A.concat(['lapin:gris+ruban:bleu']), ans: 0, say: 'C’est celui-là parce qu’il est blanc et qu’il porte un ruban bleu, pas un collier.' }],
              [{ text: 'Bonjour Léo ! Mon lapin, Pompon, a disparu hier soir. Il est tout blanc. Il porte un ruban bleu, comme ma robe préférée. Il ne porte pas de collier. Merci ! Inès', opts: RABBITS_B.concat(['lapin:marron+ruban:bleu']), ans: 0, say: 'C’est celui-là : il est blanc et il porte un ruban bleu.' }]]
          },
          tutor: { fr: 'Lis le petit mot avec moi. Quel lapin est Pompon ?', follow: 'Pourquoi pas celui-là ? Il a un ruban… mais de quelle couleur ?', en: 'If the student picks a distractor, ask what matches and what does not. Each wrong rabbit matches only one detail.', hands: 'Repeat with three real toys: one ribbon, one collar, two blue items.' } }),
        S('rendre', 'story', 'Pompon rentre', 4, { core: true, scene: { bg: 'refuge', people: [{ who: 'ines', x: 640, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ from: 'lapin', x: 450, y: 330, w: 150 }] },
          cap: { k: ['Voici Pompon !'], g1: ['Inès voit Pompon. Elle est contente !'], g2: ['Inès arrive au refuge. Elle voit le lapin au ruban bleu : c’est Pompon !'], g3: ['Inès entre au refuge et s’arrête : sur la paille, un lapin blanc avec un ruban bleu la regarde. « Pompon ! » Le lapin saute dans ses bras.'] } }),
        S('jouets', 'offscreen', 'Quel lapin ? (avec des jouets)', 6, { icon: 'objets', title: 'Quel lapin ?', student: 'Écoute bien et trouve le bon !',
          tutor: { fr: 'Mon lapin porte un ruban bleu. Lequel est-ce ?', en: 'Three soft toys or cards, a ribbon and a string: dress them secretly, describe one, the student finds it. Then the student describes and you find.', answers: ['C’est celui-là : il porte un ruban bleu.'] } }),
        S('panier', 'pack', 'Le panier de Pompon', 10, { core: true, mode: 'list', save: 'panier', extraShelf: ['os', 'balle'],
          listTitle: { all: 'Pour Pompon' },
          lists: { k: [['carotte#3'], ['pomme#2']], g1: [['carotte#4', 'pomme#2'], ['carotte#5', 'pomme#1']], g2: [['carotte#6', 'pomme#2', 'couverture#1'], ['carotte#5', 'pomme#3', 'couverture#1']], g3: [['carotte#12', 'pomme#3', 'couverture#1'], ['carotte#10', 'pomme#4', 'couverture#1']] },
          tutor: { fr: 'Qu’est-ce que Pompon mange ? Compte avec moi.', en: 'Visible outcome: the basket shows exactly what was packed; it appears in the final scene.' } }),
        S('decris', 'speak', 'Décris Pompon', 8, { from: 'lapin',
          frames: { 0: 'Le ruban !', 1: 'Il porte ___.', 2: 'Le lapin blanc porte un ruban bleu.', 3: 'C’est Pompon parce qu’il porte un ruban bleu, pas un collier.' },
          tutor: { fr: 'Comment est Pompon ?', en: 'Speaking goal: two details.', answers: ['Il porte un ruban bleu.', 'Pompon est blanc.'] } }),
        S('autres', 'pick', 'D’autres petits mots', 10, { gen: 'pickAnimal', note: true, opt: { rounds: 3 }, goal: 'Harder + end check: fresh notes; distractors share one detail each.' }),
        S('fin', 'create', 'À toi d’écrire un indice', 8, { core: true, kind: 'clue', save: 'indice', species: ['lapin', 'chat', 'chien', 'cheval', 'mouton', 'souris'], bookTitle: 'Mon indice',
          prompt: { k: 'Choisis un animal. Ton tuteur devine !', g1: 'Écris un indice. Ton tuteur va deviner.', g2: 'Crée un petit mot pour un animal perdu. Ton tuteur cherche !', g3: 'Écris un petit mot détaillé. Ton tuteur doit trouver l’animal avec tes indices.' },
          tutor: { fr: 'Lis-moi ton indice. Je cherche…', en: 'Close: the student creates a clue and you solve it (use cards). The clue text is generated from the choices, so it always matches the picture.' } })
      ],
      short: ['intro', 'lettre', 'rendre', 'panier', 'fin'],
      extensions: [
        S('x-autres', 'pick', 'Encore des animaux perdus', 8, { gen: 'pickAnimal', note: true, opt: { rounds: 4, species: ['chat', 'chien', 'cheval', 'mouton'] } }),
        S('x-indice', 'create', 'Un autre indice', 8, { kind: 'clue', species: ['chat', 'chien', 'lapin', 'cheval', 'herisson', 'hibou', 'tortue'], bookTitle: 'Mon indice', prompt: { all: 'Crée une devinette pour un autre animal.' } }),
        S('x-qui', 'questions', 'Qui fait quoi ?', 6, { texts: { all: [{ text: 'Inès cherche Pompon. Léo lit le petit mot. Sami donne une carotte au lapin.', qs: [{ q: 'Qui lit le petit mot ?', kind: 'who', pics: ['leo', 'ines', 'sami'], ans: 0 }, { q: 'Qui cherche Pompon ?', kind: 'who', pics: ['sami', 'ines', 'leo'], ans: 1 }, { q: 'Qui donne une carotte ?', kind: 'who', pics: ['leo', 'ines', 'sami'], ans: 2 }] }] } })
      ]
    },
    // ------------------------------------------------------------ 2.4
    {
      id: 'u2l4', purpose: 'create', title: 'Devine mon animal',
      mission: { fr: 'C’est la journée portes ouvertes ! Crée des devinettes pour les visiteurs.', en: 'Open day at the rescue: make riddle cards about body parts, size, legs and movement; the tutor (a visitor) must guess. Riddles are saved to the bookshelf.' },
      story: { start: 'The rescue holds an open day.', problem: 'Visitors want a guessing game, but there are no riddle cards.', outcome: 'The riddle box is full and visitors guess every animal.' },
      speaking: { en: 'Give a clue with body parts and size.', frames: ['Des ailes !', 'Il a ___.', 'Il a quatre pattes et une queue.', 'Il est petit, il a des piquants et il vit dans la forêt. Qui est-ce ?'] },
      reading: 'Read riddles (body parts, size, legs) and find the animal; read your own riddle aloud.',
      featured: { fr: 'Il a… / Elle a…', en: 'It has…' },
      newWords: ['les pattes', 'les ailes', 'la queue', 'les plumes'],
      review: ['porter (ruban, collier)', 'movement verbs', 'habitats'],
      endCheck: 'Creates a riddle with at least two details and reads it; the tutor can identify the animal from it.',
      hands: 'Mystery bag: hide an animal toy or card. The student describes it without showing (« Il a des ailes »); you ask « Est-ce qu’il a quatre pattes ? »',
      outcome: { scene: { bg: 'refuge', people: [{ who: 'leo', x: 760, expr: 'joie' }, { who: 'self', x: 520, expr: 'joie' }, { who: 'mamiejo', x: 240, expr: 'joie' }], items: [{ spec: 'boite:rouge', x: 330, y: 390, w: 110 }] },
        cap: { k: ['Bravo ! On devine !'], g1: ['Les visiteurs devinent tous les animaux !'], g2: ['La boîte à devinettes est pleine. Les visiteurs adorent ton jeu !'], g3: ['Toute la journée, les visiteurs tirent une devinette de la boîte. Mamie Jo a deviné le hérisson en premier ! Tes devinettes sont rangées dans ta bibliothèque.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : il porte…', 5, { core: true, pics: ['lapin:blanc+ruban:bleu', 'chat:noir+collier:rouge'],
          frames: { 0: 'Le ruban !', 1: 'Il porte ___.', 2: 'Le chat porte un collier rouge.', 3: 'Le lapin porte un ruban bleu, mais le chat porte un collier rouge.' }, tutor: { fr: 'Qu’est-ce qu’ils portent ?', en: 'Retrieval from Le ruban bleu.', answers: ['Le lapin porte un ruban bleu.', 'Le chat porte un collier rouge.'] } }),
        S('intro', 'story', 'Portes ouvertes', 5, { core: true, scene: { bg: 'refuge', people: [{ who: 'leo', x: 720 }, { who: 'self', x: 300 }, { who: 'mamiejo', x: 520, expr: 'surpris' }] },
          cap: { k: ['Bienvenue !', 'Un jeu ?'], g1: ['C’est la journée portes ouvertes. On joue aux devinettes !', 'Les visiteurs arrivent. Ils veulent jouer !'],
            g2: ['Aujourd’hui, le refuge ouvre ses portes. Les visiteurs veulent jouer aux devinettes, mais il n’y a pas de cartes ! Peux-tu en créer ?', 'Mamie Jo visite le refuge. Elle adore les devinettes. Léo te demande d’écrire des cartes.'],
            g3: ['C’est la journée portes ouvertes au refuge. Léo a une idée : un jeu de devinettes ! Chaque carte décrit un animal sans dire son nom. Les visiteurs lisent les indices et devinent. Mais la boîte est vide… À toi de créer les cartes !', 'Mamie Jo arrive dans son fauteuil roulant, avec ses lunettes bleues. « J’adore les devinettes, dit-elle. Mais attention, je suis très forte ! » Léo compte sur toi pour écrire des devinettes difficiles.'] } }),
        S('lire', 'questions', 'Lis les devinettes', 10, { core: true,
          texts: {
            k: [{ text: 'Il a des ailes.', qs: [{ q: 'Qui est-ce ?', pics: ['oiseau:bleu', 'chien:marron', 'poisson:jaune'], ans: 0 }] }, { text: 'Il a de longues oreilles.', qs: [{ q: 'Qui est-ce ?', pics: ['lapin:gris', 'chat:noir', 'tortue'], ans: 0 }] }],
            g1: [{ text: 'Il a quatre pattes et des moustaches. Il dit miaou.', qs: [{ q: 'Qui est-ce ?', pics: ['chat:gris', 'chien:gris', 'poule:blanc'], ans: 0 }] }, { text: 'Elle a deux pattes, des plumes et un bec.', qs: [{ q: 'Qui est-ce ?', pics: ['poule:blanc', 'vache', 'grenouille'], ans: 0 }] }],
            g2: [{ text: 'Je suis petit. J’ai quatre pattes et des piquants sur le dos. J’habite dans la forêt.', qs: [{ q: 'Qui suis-je ?', pics: ['herisson', 'souris:gris', 'ecureuil', 'renard'], ans: 0 }, { q: 'Combien de pattes a cet animal ?', opts: ['quatre', 'deux', 'six'], ans: 0 }] },
              { text: 'J’ai une carapace et quatre pattes. Je marche lentement.', qs: [{ q: 'Qui suis-je ?', pics: ['tortue', 'grenouille', 'herisson', 'canard:jaune'], ans: 0 }, { q: 'Cet animal court vite.', kind: 'vf', ans: false }] }],
            g3: [{ text: 'Le jour, je dors dans un arbre. La nuit, je vole sans bruit et je chasse les souris. J’ai deux pattes, des plumes et de grands yeux.', qs: [{ q: 'Qui suis-je ?', pics: ['hibou', 'oiseau:bleu', 'ecureuil', 'perroquet:vert'], ans: 0 }, { q: 'Quand cet animal vole-t-il ?', opts: ['la nuit', 'le matin', 'à midi'], ans: 0 }, { q: 'Touche la phrase qui dit ce qu’il mange.', kind: 'evidence', ev: 1 }] },
              { text: 'J’ai quatre pattes et une queue rousse et touffue. Je grimpe aux arbres et je cache des noisettes pour l’hiver.', qs: [{ q: 'Qui suis-je ?', pics: ['ecureuil', 'renard', 'souris:marron', 'chat:marron'], ans: 0 }, { q: 'Pourquoi cet animal cache-t-il des noisettes ?', kind: 'inference', opts: ['pour l’hiver', 'pour jouer', 'pour les oiseaux'], ans: 0 }, { q: 'Touche la phrase qui parle des arbres.', kind: 'evidence', ev: 1 }] }]
          } }),
        S('sac', 'offscreen', 'Le sac mystère', 8, { icon: 'objets', title: 'Le sac mystère', student: 'Touche, décris, devine !',
          tutor: { fr: 'Est-ce qu’il a des ailes ? Est-ce qu’il a quatre pattes ?', en: 'Hide an animal toy or card in a bag. The student describes it without saying its name; you guess. Swap.', answers: ['Il a quatre pattes.', 'Il a une longue queue.'] } }),
        S('pattes', 'sort', 'Combien de pattes ?', 10, { core: true, goal: 'Count legs in the pictures (they match the real animals).',
          bins: [{ key: '0', label: 'pas de pattes', kind: 'legs' }, { key: '2', label: 'deux pattes', kind: 'legs' }, { key: '4', label: 'quatre pattes', kind: 'legs' }],
          items: ['poisson:bleu', 'poule:blanc', 'chat:noir', 'canard:jaune', 'cheval:marron', 'hibou', 'tortue', 'poisson:jaune'],
          instr: { k: 'Compte les pattes.', g1: 'Combien de pattes a chaque animal ?', g2: 'Compte les pattes de chaque animal et range-le.', g3: 'Observe chaque animal. Combien de pattes a-t-il ? Range-le dans la bonne boîte.' } }),
        S('creer', 'create', 'Crée ta devinette', 12, { core: true, kind: 'clue', save: 'devinette', bookTitle: 'Ma devinette',
          prompt: { k: 'Choisis un animal.', g1: 'Crée une devinette.', g2: 'Crée une devinette avec deux détails.', g3: 'Crée une devinette difficile : choisis un détail du corps.' },
          tutor: { fr: 'Lis-moi ta devinette. Hmm… est-ce que c’est un… ?', en: 'Guess from the clue (with cards in front of you). If two animals fit, ask the student for one more detail.' } }),
        S('lis', 'speak', 'Lis ta devinette', 8, { from: 'devinette',
          frames: { 0: 'Des ailes !', 1: 'Il a ___.', 2: 'Il a quatre pattes et une queue.', 3: 'Il est petit, il a des piquants et il vit dans la forêt. Qui est-ce ?' }, tutor: { fr: 'Encore un indice, s’il te plaît !', en: 'Speaking goal: ask for an extra detail not on the card.', answers: ['Il a des moustaches.', 'Il vit à la ferme.'] } }),
        S('fin', 'build', 'Une devinette en ordre', 5, { core: true,
          sentences: { k: [{ tiles: ['Il a', 'des ailes.'], pic: { item: 'oiseau:jaune' } }, { tiles: ['Il a', 'une carapace.'], pic: { item: 'tortue' } }],
            g1: [{ tiles: ['Le lapin', 'a', 'de longues oreilles.'], pic: { item: 'lapin:gris' } }, { tiles: ['La poule', 'a', 'deux pattes.'], pic: { item: 'poule:marron' } }],
            g2: [{ tiles: ['Le hérisson', 'a', 'des piquants', 'sur le dos.'], distract: ['des ailes'], pic: { item: 'herisson' } }, { tiles: ['Le cheval', 'a', 'quatre pattes', 'et une crinière.'], pic: { item: 'cheval:marron' } }],
            g3: [{ tiles: ['Le hibou', 'vole', 'la nuit', 'parce qu’il', 'chasse les souris.'], pic: { item: 'hibou' } }, { tiles: ['L’écureuil', 'grimpe', 'aux arbres', 'et il cache', 'des noisettes.'], pic: { item: 'ecureuil' } }] } })
      ],
      short: ['warm', 'lire', 'pattes', 'creer', 'fin'],
      extensions: [
        S('x-creer', 'create', 'Encore une devinette', 8, { kind: 'clue', bookTitle: 'Ma devinette', prompt: { all: 'Crée une autre devinette.' } }),
        S('x-cherche', 'search', 'Les animaux cachés', 6, { bg: 'refuge' }),
        S('x-graph', 'graph', 'Combien d’animaux ?', 10, { opt: { items: ['poule', 'canard', 'mouton', 'cochon'] } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
