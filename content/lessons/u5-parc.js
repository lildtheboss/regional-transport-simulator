/* UNIT 5 — Les indices du parc (Monsieur Paul’s park): sur, sous, dans, devant, derrière, à côté de, entre */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  // Park scene with a green bench and a tree (used for "choose the matching scene")
  const LM = [{ id: 'B', t: 'banc', c: 'vert', x: 330 }, { id: 'A', t: 'arbre', x: 720 }];
  const SC = (objs) => ({ scene: { bg: 'parc', landmarks: LM, objects: objs.map((o, i) => Object.assign({ id: 'o' + i }, o)), pairs: [['B', 'A']] } });
  const LM3 = [{ id: 'B', t: 'banc', c: 'rouge', x: 190 }, { id: 'F', t: 'fontaine', x: 500 }, { id: 'X', t: 'boite', c: 'bleu', x: 810 }];
  const NODES = [
    { id: 'fontaine', t: 'fontaine', x: 500, y: 290 }, { id: 'bancV', t: 'banc', c: 'vert', x: 180, y: 250 }, { id: 'bancR', t: 'banc', c: 'rouge', x: 830, y: 250 },
    { id: 'arbre', t: 'arbre', x: 150, y: 480 }, { id: 'toboggan', t: 'toboggan', x: 840, y: 490 }, { id: 'mare', t: 'mare', x: 500, y: 500 }
  ];

  ARA.curriculum.addUnit({
    n: 5, loc: 'parc', host: 'paul', title: 'Les indices du parc', place: 'Le parc de Monsieur Paul', en: 'Clues in the park',
    goal: 'Follow routes, read positional clues, move objects and give directions. Animals, clothes, numbers and colours come back with sur, sous, dans, devant, derrière, à côté de and entre — one action first, then linked clues and short sequences.',
    school: 'Math K.G.1: describe positions (above, below, beside, in front of, behind, next to). ELA: follow multi-step directions; « D’abord… Ensuite… Enfin… ». Gr 2 measurement estimation (inches/feet) appears as an extension.'
  }, [
    // ------------------------------------------------------------ 5.1
    {
      id: 'u5l1', purpose: 'discover', title: 'Où est Moustache ?',
      mission: { fr: 'Moustache, le chat de Monsieur Paul, se cache partout ! Lis où il est et place-le.', en: 'Monsieur Paul’s cat Moustache hides all over the park. Read where he is, choose the matching scene, place him, and say where he is.' },
      story: { start: 'Monsieur Paul looks for his cat Moustache.', problem: 'Moustache keeps hiding: under the bench, in the tree, behind the box…', outcome: 'Moustache is found and naps under the bench.' },
      speaking: { en: 'Say where something is.', frames: ['Sous !', 'Il est ___.', 'Le chat est sous le banc.', 'Le chat noir est sous le banc, à côté de l’arbre.'] },
      reading: 'Read position phrases and sentences; choose the scene that matches all the details (animal, colour, position).',
      featured: { fr: 'Où est… ? Il est sous / sur / dans…', en: 'Where is…? It is under / on / in…' },
      newWords: ['sous, sur, dans', 'devant, derrière (expanding)', 'à côté de, entre (extended)'],
      review: ['animals and colours', 'sous la table (boutique)'],
      endCheck: 'Reads a new position sentence, places the animal correctly and says where it is.',
      hands: 'Hide a toy around the room: « Le chat est sous la chaise ! » Then the student hides it and tells you where.',
      outcome: { scene: { bg: 'parc', landmarks: LM, objects: [{ id: 'm', spec: 'chat:noir+collier:rouge', pos: 'sous', land: 'B' }] },
        cap: { k: ['Voilà Moustache !'], g1: ['Moustache dort sous le banc.'], g2: ['Monsieur Paul trouve Moustache. Le chat dort sous le banc vert.'], g3: ['Après une matinée de cachettes, Moustache s’endort sous le banc vert. Monsieur Paul rit : « Merci ! Tu lis les indices avec beaucoup d’attention. »'] } },
      steps: [
        S('warm', 'place', 'Rappel : sous la table', 5, { core: true, bg: 'boutique',
          rounds: { k: { landmarks: [{ id: 'T', t: 'table', c: 'marron', x: 500 }], objects: [{ id: 'h', spec: 'chapeau:rouge' }], tasks: [{ obj: 'h', pos: 'sous', land: 'T' }], text: 'Le chapeau : sous la table', say: ['Le chapeau est sous la table.'] },
            g1: { landmarks: [{ id: 'T', t: 'table', c: 'marron', x: 360 }, { id: 'C', t: 'chaise', c: 'bleu', x: 720 }], objects: [{ id: 'h', spec: 'chapeau:rouge' }], tasks: [{ obj: 'h', pos: 'sous', land: 'T' }], text: 'Le chapeau rouge est sous la table.', say: ['Le chapeau rouge est sous la table.'] },
            g2: { landmarks: [{ id: 'T', t: 'table', c: 'marron', x: 360 }, { id: 'C', t: 'chaise', c: 'bleu', x: 720 }], objects: [{ id: 'h', spec: 'chapeau:rouge' }, { id: 'p', spec: 'pull:vert' }], tasks: [{ obj: 'h', pos: 'sous', land: 'T' }, { obj: 'p', pos: 'sur', land: 'C' }], text: 'Mets le chapeau rouge sous la table. Puis, mets le pull vert sur la chaise.', say: ['Le chapeau est sous la table et le pull est sur la chaise.'] } },
          tutor: { fr: 'Tu te souviens de la boutique ? Où va le chapeau ?', en: 'Retrieval in the old context (boutique) before transferring « sous » to the park.' } }),
        S('intro', 'story', 'Moustache se cache', 5, { core: true, scene: { bg: 'parc', people: [{ who: 'paul', x: 720, expr: 'inquiet' }, { who: 'self', x: 300 }] },
          cap: { k: ['Où est Moustache ?', 'Moustache ! Où es-tu ?'], g1: ['Monsieur Paul cherche son chat, Moustache.', 'Moustache se cache dans le parc.'],
            g2: ['Monsieur Paul cherche son chat noir, Moustache. Moustache adore se cacher : sous les bancs, dans les arbres, derrière les boîtes…', 'Ce matin, Moustache a quitté la maison de Monsieur Paul. Il se cache quelque part dans le parc. Lis les indices !'],
            g3: ['Moustache, le chat noir de Monsieur Paul, porte un collier rouge et adore jouer à cache-cache. Chaque matin, il se cache à un nouvel endroit du parc. Monsieur Paul a des voisins attentifs qui lui laissent des petits mots : « Moustache est sous le banc ! » Mais il faut bien lire…', 'Monsieur Paul arrose les fleurs quand il remarque que son chat a disparu. Les voisins ont vu Moustache à plusieurs endroits du parc. Avec leurs indices, tu vas le retrouver.'] } }),
        S('lire', 'pick', 'Quelle image ?', 10, { core: true, goal: 'Choose the scene that matches every detail.',
          rounds: {
            k: [[{ text: 'sous le banc', opts: [SC([{ spec: 'chat:noir', pos: 'sous', land: 'B' }]), SC([{ spec: 'chat:noir', pos: 'sur', land: 'B' }]), SC([{ spec: 'chat:noir', pos: 'cote', land: 'B' }])], ans: 0, say: 'Le chat est sous le banc.' }, { text: 'sur le banc', opts: [SC([{ spec: 'chien:marron', pos: 'sur', land: 'B' }]), SC([{ spec: 'chien:marron', pos: 'sous', land: 'B' }])], ans: 0, say: 'Le chien est sur le banc.' }],
              [{ text: 'dans l’arbre', opts: [SC([{ spec: 'oiseau:jaune', pos: 'dans', land: 'A' }]), SC([{ spec: 'oiseau:jaune', pos: 'cote', land: 'A' }]), SC([{ spec: 'oiseau:jaune', pos: 'sur', land: 'B' }])], ans: 0, say: 'L’oiseau est dans l’arbre.' }, { text: 'sous le banc', opts: [SC([{ spec: 'lapin:blanc', pos: 'sous', land: 'B' }]), SC([{ spec: 'lapin:blanc', pos: 'sur', land: 'B' }])], ans: 0, say: 'Le lapin est sous le banc.' }]],
            g1: [[{ text: 'Le chat noir est sous le banc.', opts: [SC([{ spec: 'chat:noir', pos: 'sous', land: 'B' }]), SC([{ spec: 'chat:noir', pos: 'sur', land: 'B' }]), SC([{ spec: 'chat:blanc', pos: 'sous', land: 'B' }])], ans: 0, say: 'Le chat noir est sous le banc.' }, { text: 'Le chien est derrière l’arbre.', opts: [SC([{ spec: 'chien:marron', pos: 'derriere', land: 'A' }]), SC([{ spec: 'chien:marron', pos: 'devant', land: 'A' }]), SC([{ spec: 'chien:marron', pos: 'sous', land: 'B' }])], ans: 0, say: 'Le chien est derrière l’arbre.' }],
              [{ text: 'Le lapin gris est sur le banc.', opts: [SC([{ spec: 'lapin:gris', pos: 'sur', land: 'B' }]), SC([{ spec: 'lapin:blanc', pos: 'sur', land: 'B' }]), SC([{ spec: 'lapin:gris', pos: 'sous', land: 'B' }])], ans: 0, say: 'Le lapin gris est sur le banc.' }, { text: 'L’oiseau bleu est dans l’arbre.', opts: [SC([{ spec: 'oiseau:bleu', pos: 'dans', land: 'A' }]), SC([{ spec: 'oiseau:jaune', pos: 'dans', land: 'A' }]), SC([{ spec: 'oiseau:bleu', pos: 'devant', land: 'A' }])], ans: 0, say: 'L’oiseau bleu est dans l’arbre.' }]],
            g2: [[{ text: 'Le chat noir est sous le banc vert. L’oiseau jaune est dans l’arbre.', opts: [SC([{ spec: 'chat:noir', pos: 'sous', land: 'B' }, { spec: 'oiseau:jaune', pos: 'dans', land: 'A' }]), SC([{ spec: 'chat:noir', pos: 'sur', land: 'B' }, { spec: 'oiseau:jaune', pos: 'dans', land: 'A' }]), SC([{ spec: 'chat:noir', pos: 'sous', land: 'B' }, { spec: 'oiseau:jaune', pos: 'devant', land: 'A' }])], ans: 0, say: 'Le chat est sous le banc et l’oiseau est dans l’arbre.' }],
              [{ text: 'Le chien est devant l’arbre. Le lapin blanc est à côté du banc.', opts: [SC([{ spec: 'chien:marron', pos: 'devant', land: 'A' }, { spec: 'lapin:blanc', pos: 'cote', land: 'B' }]), SC([{ spec: 'chien:marron', pos: 'derriere', land: 'A' }, { spec: 'lapin:blanc', pos: 'cote', land: 'B' }]), SC([{ spec: 'chien:marron', pos: 'devant', land: 'A' }, { spec: 'lapin:blanc', pos: 'sous', land: 'B' }])], ans: 0, say: 'Le chien est devant l’arbre et le lapin est à côté du banc.' }]],
            g3: [[{ text: 'Moustache, le chat noir, dort sous le banc vert. Un oiseau jaune le regarde depuis l’arbre, mais un écureuil se cache derrière l’arbre.', opts: [SC([{ spec: 'chat:noir', pos: 'sous', land: 'B' }, { spec: 'oiseau:jaune', pos: 'dans', land: 'A' }, { spec: 'ecureuil', pos: 'derriere', land: 'A' }]), SC([{ spec: 'chat:noir', pos: 'sous', land: 'B' }, { spec: 'oiseau:jaune', pos: 'dans', land: 'A' }, { spec: 'ecureuil', pos: 'devant', land: 'A' }]), SC([{ spec: 'chat:noir', pos: 'sur', land: 'B' }, { spec: 'oiseau:jaune', pos: 'dans', land: 'A' }, { spec: 'ecureuil', pos: 'derriere', land: 'A' }])], ans: 0, say: 'Le chat est sous le banc, l’oiseau est dans l’arbre et l’écureuil est derrière l’arbre.' }],
              [{ text: 'Le hérisson se promène entre le banc et l’arbre. Moustache le surveille, assis sur le banc. Le chien, lui, préfère rester devant l’arbre.', opts: [SC([{ spec: 'herisson', pos: 'entre', land: 'B', land2: 'A' }, { spec: 'chat:noir', pos: 'sur', land: 'B' }, { spec: 'chien:marron', pos: 'devant', land: 'A' }]), SC([{ spec: 'herisson', pos: 'entre', land: 'B', land2: 'A' }, { spec: 'chat:noir', pos: 'sous', land: 'B' }, { spec: 'chien:marron', pos: 'devant', land: 'A' }]), SC([{ spec: 'herisson', pos: 'cote', land: 'A' }, { spec: 'chat:noir', pos: 'sur', land: 'B' }, { spec: 'chien:marron', pos: 'devant', land: 'A' }])], ans: 0, say: 'Le hérisson est entre le banc et l’arbre.' }]]
          } }),
        S('jacques', 'offscreen', 'Jacques a dit : sur, sous…', 8, { icon: 'bouge', title: 'Jacques a dit !', student: 'Mets ta main sur ta tête !',
          tutor: { fr: 'Jacques a dit : mets ta main sur ta tête ! Mets ton pied sous la chaise ! Mets-toi derrière la chaise !', en: 'Whole-body positions. Then the student gives the orders.', answers: ['Mets-toi devant la porte !'] } }),
        S('place', 'place', 'Place Moustache', 10, { core: true, gen: true, opt: { animals: ['chat', 'chien', 'lapin', 'oiseau', 'ecureuil', 'herisson'] }, goal: 'Generated: one action at K–1, linked actions at Gr 2–3.' }),
        S('parle', 'speak', 'Où est-il ?', 10, { core: true, gen: 'placeRound', opt: { animals: ['chat', 'chien', 'lapin', 'oiseau'] },
          frames: { 0: 'Sous !', 1: 'Il est ___.', 2: 'Le chat est sous le banc.', 3: 'Le chat noir est sous le banc, à côté de l’arbre.' },
          tutor: { fr: 'Où est le chat ? Où est le chien ?', en: 'Speaking goal: describe the scene. Sample answers below come from the actual picture.' } }),
        S('defi', 'place', 'Défi : entre', 10, { bg: 'parc', goal: 'Harder: entre and two-step clues.',
          rounds: {
            k: { landmarks: LM3, objects: [{ id: 'c', spec: 'chat:noir' }], tasks: [{ obj: 'c', pos: 'dans', land: 'X' }], text: 'Le chat : dans la boîte', say: ['Le chat est dans la boîte.'] },
            g1: { landmarks: LM3, objects: [{ id: 'c', spec: 'chat:noir' }], tasks: [{ obj: 'c', pos: 'derriere', land: 'F' }], text: 'Le chat noir est derrière la fontaine.', say: ['Le chat noir est derrière la fontaine.'] },
            g2: { landmarks: LM3, objects: [{ id: 'c', spec: 'chat:noir' }, { id: 'd', spec: 'canard:jaune' }], tasks: [{ obj: 'c', pos: 'sous', land: 'B' }, { obj: 'd', pos: 'dans', land: 'F' }], text: 'D’abord, mets le chat noir sous le banc rouge. Puis, mets le canard jaune dans la fontaine.', pairs: [['B', 'F']], say: ['Le chat est sous le banc et le canard est dans la fontaine.'] },
            g3: { landmarks: LM3, objects: [{ id: 'c', spec: 'chat:noir' }, { id: 'd', spec: 'canard:jaune' }, { id: 'h', spec: 'herisson' }], tasks: [{ obj: 'h', pos: 'entre', land: 'B', land2: 'F' }, { obj: 'c', pos: 'dans', land: 'X' }, { obj: 'd', pos: 'devant', land: 'F' }], pairs: [['B', 'F']], text: 'Le hérisson se cache entre le banc rouge et la fontaine. Le chat noir, lui, dort dans la boîte bleue. Enfin, le canard jaune attend devant la fontaine.', say: ['Le hérisson est entre le banc et la fontaine.'] }
          } }),
        S('fin', 'place', 'Le dernier indice', 6, { core: true, gen: true, opt: { animals: ['lapin', 'souris', 'herisson', 'canard'], landmarks: ['table', 'chaise', 'panier'] }, goal: 'End check.' })
      ],
      short: ['warm', 'lire', 'place', 'parle', 'fin'],
      extensions: [
        S('x-place', 'place', 'Encore des cachettes', 8, { gen: true }),
        S('x-mesure', 'questions', 'Mesure le parc', 8, { texts: { k: [{ text: 'grand', qs: [{ q: 'Qui est grand ?', pics: ['cheval:marron', 'souris:gris'], ans: 0 }] }], g1: [{ text: 'Le banc est plus grand que le chat.', qs: [{ q: 'Le chat est plus grand que le banc.', kind: 'vf', ans: false }] }], g2: [{ text: 'Monsieur Paul mesure le banc. Il mesure environ 5 pieds.', qs: [{ q: 'Quelle est la meilleure unité pour mesurer un crayon ?', opts: ['des pouces', 'des pieds', 'des yards'], ans: 0 }, { q: 'Le banc mesure environ…', opts: ['5 pieds', '5 pouces', '5 centimètres'], ans: 0 }] }], g3: [{ text: 'Monsieur Paul veut mesurer la longueur du jardin. Il hésite entre des pouces, des pieds et des yards. Le jardin est long comme quatre bancs.', qs: [{ q: 'Quelle unité est la meilleure pour le jardin ?', kind: 'inference', opts: ['des yards', 'des pouces', 'des centimètres'], ans: 0 }, { q: 'Pour mesurer, il faut plus de pouces que de pieds.', kind: 'vf', ans: true }] }] }, tutor: { en: 'Link to the Gr 2 measurement homework (estimation with inches / feet / yards).' } }),
        S('x-cherche', 'search', 'Cherche dans le parc', 6, { bg: 'parc' })
      ]
    },
    // ------------------------------------------------------------ 5.2
    {
      id: 'u5l2', purpose: 'task', title: 'Range le parc',
      mission: { fr: 'Le vent a tout dérangé ! Range le parc avec les consignes de Monsieur Paul.', en: 'The wind scattered toys and animals around the park. Follow Monsieur Paul’s instructions to put everything back (one action, then linked actions), then give directions yourself.' },
      story: { start: 'A windy night in the park.', problem: 'Balls, hats and animals are all in the wrong places.', outcome: 'The park is tidy and Monsieur Paul gives the student a gardener’s badge.' },
      speaking: { en: 'Give an instruction with « Mets… ».', frames: ['Sous !', 'Mets ___ sous le banc.', 'Mets la balle rouge sous le banc.', 'D’abord, mets la balle rouge sous le banc. Ensuite, mets le chapeau sur la table.'] },
      reading: 'Read instructions (imperative « Mets… ») with colours and positions; linked instructions at Gr 2–3.',
      featured: { fr: 'Mets… ! / D’abord… ensuite…', en: 'Put…! / First… then…' },
      newWords: ['mets (mettre)', 'd’abord, ensuite, enfin', 'ranger'],
      review: ['positions', 'colours', 'animals'],
      endCheck: 'Follows a new two-step instruction (one step at K) and gives one instruction to the tutor with « Mets… ».',
      hands: 'Real objects on a table: the student gives you instructions; you sometimes make a mistake on purpose so they correct you.',
      outcome: { scene: { bg: 'parc', people: [{ who: 'paul', x: 700, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }] },
        cap: { k: ['Le parc est rangé !'], g1: ['Bravo ! Le parc est rangé.'], g2: ['Le parc est propre. Monsieur Paul te donne un badge de jardinier !'], g3: ['Le parc brille au soleil. Monsieur Paul accroche un badge à ton pull : « Assistant ou assistante jardinier : bravo ! »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : où est-il ?', 5, { core: true, gen: 'placeRound', frames: { 0: 'Sous !', 1: 'Il est ___.', 2: 'Le chat est sous le banc.', 3: 'Le chat est sous le banc et le chien est devant l’arbre.' }, tutor: { fr: 'Où est l’animal ?', en: 'Retrieval from Où est Moustache ?' } }),
        S('intro', 'story', 'Le grand vent', 5, { core: true, scene: { bg: 'parc', people: [{ who: 'paul', x: 720, expr: 'inquiet' }, { who: 'self', x: 300 }], items: [{ spec: 'balle:rouge', x: 450, y: 440, w: 60 }, { spec: 'chapeau:jaune', x: 560, y: 200, w: 80 }, { spec: 'ballon:bleu', x: 120, y: 120, w: 70 }] },
          cap: { k: ['Oh ! Le vent !'], g1: ['Le vent a tout dérangé !'], g2: ['Cette nuit, il y a eu beaucoup de vent. Les balles, les chapeaux et même les animaux sont mal placés !'], g3: ['Pendant la nuit, un grand vent a soufflé sur le parc. Ce matin, c’est le désordre : un chapeau est dans l’arbre, une balle flotte dans la fontaine et les animaux du parc sont tout perdus. Monsieur Paul a écrit des consignes.'] } }),
        S('range', 'place', 'Les consignes', 10, { core: true, gen: true, opt: { animals: ['balle', 'ballon', 'chat', 'chien', 'lapin', 'cadeau'] }, goal: 'Generated: objects and animals, colour + position.' }),
        S('toi', 'offscreen', 'C’est toi le jardinier !', 10, { icon: 'objets', title: 'Donne les consignes !', student: 'Mets… !', tutor: { fr: 'Qu’est-ce que je fais ?', en: 'Put a few objects and a chair/box on the table. The student gives you instructions (« Mets le crayon sous la boîte ») and checks you did it right.', answers: ['Mets la balle sous la chaise.', 'D’abord, mets le livre sur la table.'] } }),
        S('lire', 'place', 'Les consignes de Monsieur Paul', 10, { core: true, bg: 'parc',
          rounds: {
            k: [{ landmarks: LM3, objects: [{ id: 'b', spec: 'balle:rouge' }], tasks: [{ obj: 'b', pos: 'dans', land: 'X' }], text: 'La balle : dans la boîte', say: ['La balle est dans la boîte.'] }, { landmarks: LM3, objects: [{ id: 'b', spec: 'balle:jaune' }], tasks: [{ obj: 'b', pos: 'sous', land: 'B' }], text: 'La balle : sous le banc', say: ['La balle est sous le banc.'] }],
            g1: [{ landmarks: LM3, objects: [{ id: 'b', spec: 'balle:rouge' }], tasks: [{ obj: 'b', pos: 'dans', land: 'X' }], text: 'Mets la balle rouge dans la boîte bleue.', say: ['La balle rouge est dans la boîte.'] }, { landmarks: LM3, objects: [{ id: 'c', spec: 'cadeau:vert' }], tasks: [{ obj: 'c', pos: 'sur', land: 'B' }], text: 'Mets le cadeau vert sur le banc.', say: ['Le cadeau est sur le banc.'] }],
            g2: [{ landmarks: LM3, objects: [{ id: 'b', spec: 'balle:rouge' }, { id: 'l', spec: 'lapin:blanc' }], tasks: [{ obj: 'b', pos: 'dans', land: 'X' }, { obj: 'l', pos: 'devant', land: 'F' }], text: 'D’abord, mets la balle rouge dans la boîte bleue. Ensuite, mets le lapin blanc devant la fontaine.', say: ['La balle est dans la boîte et le lapin est devant la fontaine.'] },
              { landmarks: LM3, objects: [{ id: 'c', spec: 'cadeau:vert' }, { id: 'd', spec: 'chien:noir' }], tasks: [{ obj: 'c', pos: 'sur', land: 'B' }, { obj: 'd', pos: 'derriere', land: 'X' }], text: 'D’abord, mets le cadeau vert sur le banc. Ensuite, le chien noir va derrière la boîte.', say: ['Le cadeau est sur le banc.'] }],
            g3: [{ landmarks: LM3, objects: [{ id: 'b', spec: 'balle:rouge' }, { id: 'l', spec: 'lapin:blanc' }, { id: 'k', spec: 'canard:jaune' }], tasks: [{ obj: 'k', pos: 'dans', land: 'F' }, { obj: 'b', pos: 'sous', land: 'B' }, { obj: 'l', pos: 'entre', land: 'F', land2: 'X' }], pairs: [['F', 'X']], text: 'Le canard jaune adore l’eau : mets-le dans la fontaine. La balle rouge roule toujours sous le banc, alors laisse-la là-bas. Enfin, le lapin blanc veut voir le canard et la boîte bleue en même temps : mets-le entre la fontaine et la boîte.', say: ['Le lapin est entre la fontaine et la boîte.'] },
              { landmarks: LM3, objects: [{ id: 'c', spec: 'cadeau:vert' }, { id: 'd', spec: 'chien:noir' }, { id: 'o', spec: 'oiseau:bleu' }], tasks: [{ obj: 'c', pos: 'dans', land: 'X' }, { obj: 'd', pos: 'sous', land: 'B' }, { obj: 'o', pos: 'derriere', land: 'F' }], text: 'Le cadeau vert doit rester caché : mets-le dans la boîte. Le chien noir aime l’ombre, alors il va sous le banc. L’oiseau bleu est timide : il se cache derrière la fontaine.', say: ['Le cadeau est dans la boîte.'] }]
          } }),
        S('parle', 'speak', 'Mets… !', 10, { core: true, scene: { bg: 'parc', people: [{ who: 'paul', x: 760 }], items: [{ spec: 'balle:rouge', x: 200, y: 420, w: 70 }, { spec: 'chapeau:jaune', x: 330, y: 410, w: 90 }, { spec: 'boite:bleu', x: 470, y: 380, w: 120 }] },
          frames: { 0: 'Sous !', 1: 'Mets ___ sous le banc.', 2: 'Mets la balle rouge sous le banc.', 3: 'D’abord, mets la balle rouge sous le banc. Ensuite, mets le chapeau sur la table.' }, tutor: { fr: 'Qu’est-ce que je fais ? Donne-moi une consigne !', en: 'Speaking goal. Act out the student’s instruction with real objects.', answers: ['Mets la balle dans la boîte.'] } }),
        S('defi', 'place', 'Le grand rangement', 10, { gen: true, opt: { animals: ['balle', 'ballon', 'cadeau', 'chat', 'lapin', 'oiseau'], landmarks: ['banc', 'fontaine', 'boite'] } }),
        S('fin', 'place', 'Une dernière consigne', 6, { core: true, gen: true, opt: { animals: ['balle', 'chien', 'ballon', 'canard'], landmarks: ['table', 'chaise', 'panier'] }, goal: 'End check.' })
      ],
      short: ['warm', 'range', 'lire', 'parle', 'fin'],
      extensions: [
        S('x-place', 'place', 'Encore du rangement', 8, { gen: true, opt: { animals: ['balle', 'cadeau', 'ballon'] } }),
        S('x-build', 'build', 'La consigne en ordre', 6, { sentences: { k: [{ tiles: ['Mets', 'la balle.'] }], g1: [{ tiles: ['Mets', 'la balle', 'sous le banc.'] }], g2: [{ tiles: ['D’abord,', 'mets', 'le chat', 'dans la boîte.'] }], g3: [{ tiles: ['Ensuite,', 'mets', 'le lapin', 'entre', 'la fontaine et l’arbre.'] }] } })
      ]
    },
    // ------------------------------------------------------------ 5.3
    {
      id: 'u5l3', purpose: 'read', title: 'La chasse aux indices',
      mission: { fr: 'Suis les indices dans le parc. Qu’est-ce qui est caché au bout du chemin ?', en: 'A treasure hunt: read linked clues to walk a route through the park (fountain, benches, slide, pond) and discover a hidden basket with an invitation to the neighbourhood party.' },
      story: { start: 'Monsieur Paul hides a surprise for the children.', problem: 'The clues only make sense if read in order, and there are two benches.', outcome: 'A picnic basket with an invitation to the fête du quartier (Unit 6).' },
      speaking: { en: 'Retell a route in order.', frames: ['Fontaine !', 'Je vais à ___.', 'D’abord, je vais à la fontaine.', 'D’abord, je vais à la fontaine, puis au banc vert, et enfin à la mare.'] },
      reading: 'Read linked clues and follow them in order; colours and « pas » distinguish two benches.',
      featured: { fr: 'D’abord… puis… enfin…', en: 'First… then… finally…' },
      newWords: ['d’abord, puis, enfin', 'le chemin', 'cherche'],
      review: ['positions', 'colours', 'Mets…'],
      endCheck: 'Follows a new set of clues in order and retells the route with D’abord… puis…',
      hands: 'Real treasure hunt around the room with 2–4 written clue cards; the student reads each card and goes there.',
      outcome: { scene: { bg: 'parc', people: [{ who: 'self', x: 320, expr: 'joie' }, { who: 'paul', x: 720, expr: 'joie' }], items: [{ spec: 'panier', x: 450, y: 380, w: 120 }, { spec: 'invitation', x: 470, y: 330, w: 80 }] },
        cap: { k: ['Une invitation !'], g1: ['Dans le panier, il y a une invitation !'], g2: ['Au bout du chemin, il y a un panier. Dedans, une invitation pour la fête du quartier !'], g3: ['Au bout du chemin, tu soulèves un panier de pique-nique. À l’intérieur, une enveloppe : « Bienvenue à la fête du quartier ! » Monsieur Paul te fait un clin d’œil.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : mets…', 5, { core: true, pics: ['balle:rouge', 'boite:bleu'], frames: { 0: 'Dans !', 1: 'Mets ___ dans la boîte.', 2: 'Mets la balle rouge dans la boîte.', 3: 'D’abord, mets la balle dans la boîte. Ensuite, ferme la boîte.' }, tutor: { fr: 'Donne-moi une consigne.', en: 'Retrieval from Range le parc.' } }),
        S('intro', 'story', 'Une surprise', 5, { core: true, scene: { bg: 'parc', people: [{ who: 'paul', x: 720, expr: 'joie' }, { who: 'self', x: 300, expr: 'surpris' }], items: [{ spec: 'invitation', x: 470, y: 380, w: 90 }] },
          cap: { k: ['Une chasse au trésor !'], g1: ['Monsieur Paul a caché une surprise.'], g2: ['Monsieur Paul a caché une surprise dans le parc. Il te donne le premier indice.'], g3: ['« J’ai caché une surprise dans le parc, annonce Monsieur Paul. Mais attention : il y a deux bancs, et les indices doivent être lus dans l’ordre ! » Il te tend le premier papier.'] } }),
        S('chemin', 'route', 'Le chemin', 12, { core: true, nodes: NODES, start: { x: 500, y: 150 }, goal: 'Follow linked clues in order.',
          routes: {
            k: [{ text: 'D’abord, la fontaine. Puis, le banc vert.', path: ['fontaine', 'bancV'], find: 'panier', foundMsg: 'Un panier !', say: 'D’abord la fontaine, puis le banc vert.' }, { text: 'D’abord, l’arbre. Puis, la mare.', path: ['arbre', 'mare'], find: 'panier', say: 'D’abord l’arbre, puis la mare.' }],
            g1: [{ text: 'Va à la fontaine. Puis, va au banc vert.', path: ['fontaine', 'bancV'], find: 'panier', say: 'D’abord, je vais à la fontaine. Puis, je vais au banc vert.' }, { text: 'Va au toboggan. Puis, va à la mare.', path: ['toboggan', 'mare'], find: 'panier', say: 'Je vais au toboggan, puis à la mare.' }],
            g2: [{ text: 'D’abord, va à la fontaine. Ensuite, cherche le banc qui n’est pas rouge. Enfin, regarde à côté de la mare.', path: ['fontaine', 'bancV', 'mare'], find: 'panier', say: 'D’abord, la fontaine, puis le banc vert, et enfin la mare.' }, { text: 'D’abord, va au banc rouge. Ensuite, glisse sur le toboggan. Enfin, va sous le grand arbre.', path: ['bancR', 'toboggan', 'arbre'], find: 'panier', say: 'Le banc rouge, le toboggan, puis l’arbre.' }],
            g3: [{ text: 'Commence là où l’eau sort de la pierre. Ensuite, va au banc de la même couleur que les feuilles. Après, trouve l’endroit où les enfants glissent. Enfin, la surprise t’attend près des canards.', path: ['fontaine', 'bancV', 'toboggan', 'mare'], find: 'panier', say: 'D’abord la fontaine, puis le banc vert, ensuite le toboggan, et enfin la mare.' }, { text: 'Va d’abord au banc qui a la couleur des fraises. Puis, cherche l’endroit où les grenouilles sautent dans l’eau. Ensuite, monte sur ce qui permet de glisser. Enfin, regarde sous les branches.', path: ['bancR', 'mare', 'toboggan', 'arbre'], find: 'panier', say: 'Le banc rouge, la mare, le toboggan, puis l’arbre.' }]
          }, tutor: { fr: 'Lis l’indice. Où vas-tu d’abord ?', en: 'Gr 3 clues require inference (« la couleur des feuilles » = vert). Walk the route around the room if possible.' } }),
        S('vrai', 'offscreen', 'La chasse pour de vrai', 10, { icon: 'jeu', title: 'Une vraie chasse au trésor !', student: 'Lis l’indice et cherche !', tutor: { fr: 'Lis l’indice. Où est-ce que tu vas ?', en: 'Hide 2–4 clue cards in the room (« sous la chaise », « derrière la porte »). Write them at the student’s reading level.', answers: ['Je vais derrière la porte.'] } }),
        S('questions', 'questions', 'Les indices', 10, { core: true,
          texts: {
            k: [{ text: 'D’abord, la fontaine.', qs: [{ q: 'Où vas-tu d’abord ?', pics: ['fontaine', 'banc:vert', 'mare'], ans: 0 }] }],
            g1: [{ text: 'Va à la fontaine. Puis, va au banc vert.', qs: [{ q: 'Où vas-tu après la fontaine ?', pics: ['banc:vert', 'banc:rouge', 'arbre'], ans: 0 }, { q: 'Le banc est rouge.', kind: 'vf', ans: false }] }],
            g2: [{ text: 'D’abord, va à la fontaine. Ensuite, cherche le banc qui n’est pas rouge. Enfin, regarde à côté de la mare.', qs: [{ q: 'Quel banc faut-il chercher ?', opts: ['le banc vert', 'le banc rouge', 'les deux bancs'], ans: 0 }, { q: 'Où est la surprise ?', opts: ['à côté de la mare', 'sous le banc', 'dans la fontaine'], ans: 0 }, { q: 'Touche l’indice numéro deux.', kind: 'evidence', ev: 1 }] }],
            g3: [{ text: 'Commence là où l’eau sort de la pierre. Ensuite, va au banc de la même couleur que les feuilles. Après, trouve l’endroit où les enfants glissent. Enfin, la surprise t’attend près des canards.', qs: [{ q: 'Où est « l’endroit où les enfants glissent » ?', opts: ['le toboggan', 'la fontaine', 'la mare'], ans: 0 }, { q: 'Pourquoi faut-il aller au banc vert ?', kind: 'inference', opts: ['Les feuilles sont vertes.', 'Il est rouge.', 'Les canards sont verts.'], ans: 0 }, { q: 'Touche l’indice qui parle de la fontaine.', kind: 'evidence', ev: 0 }] }]
          } }),
        S('parle', 'speak', 'Raconte ton chemin', 8, { core: true, scene: { bg: 'parc', people: [{ who: 'self', x: 500 }] }, frames: { 0: 'Fontaine !', 1: 'Je vais à ___.', 2: 'D’abord, je vais à la fontaine.', 3: 'D’abord, je vais à la fontaine, puis au banc vert, et enfin à la mare.' }, tutor: { fr: 'Raconte ton chemin : où vas-tu d’abord ? Et puis ?', en: 'Speaking goal: retell in order with d’abord / puis / enfin.', answers: ['D’abord, je vais à la fontaine.', 'Puis, je vais au banc vert.'] } }),
        S('maths', 'math', 'Le cahier de Monsieur Paul', 8, { core: true, problems: { k: ['graphique:0', 'graphique:0'], g1: ['graphique:1', 'graphique:1'], g2: ['graphique:2', 'graphique:2'], g3: ['graphique:3', 'graphique:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Le cahier de Monsieur Paul est complet.',
          tutor: { en: 'Data in the park: sort and count leaves (K) · picture graph, « combien de plus » (Gr 1) · bar graph, « en tout » (Gr 2) · picture graph where each picture = 2 or 5 (Gr 3).', hands: 'Collect real leaves or toys, sort them, and draw a tally or a graph on paper together.' } }),
        S('fin', 'route', 'Un autre chemin', 6, { core: true, nodes: NODES, start: { x: 500, y: 150 }, goal: 'End check.',
          routes: {
            k: [{ text: 'D’abord, le toboggan. Puis, l’arbre.', path: ['toboggan', 'arbre'], find: 'ballon:rouge' }],
            g1: [{ text: 'Va au banc rouge. Puis, va à la fontaine.', path: ['bancR', 'fontaine'], find: 'ballon:rouge' }],
            g2: [{ text: 'D’abord, va à l’arbre. Ensuite, va au banc qui n’est pas vert. Enfin, cherche à côté du toboggan.', path: ['arbre', 'bancR', 'toboggan'], find: 'ballon:rouge' }],
            g3: [{ text: 'D’abord, va là où les canards nagent. Ensuite, trouve le banc de la couleur des fraises. Après, va là où l’eau sort de la pierre. Enfin, regarde sous les branches.', path: ['mare', 'bancR', 'fontaine', 'arbre'], find: 'ballon:rouge' }]
          } })
      ],
      short: ['intro', 'chemin', 'questions', 'maths', 'fin'],
      extensions: [
        S('x-route', 'route', 'Encore un chemin', 8, { nodes: NODES, start: { x: 500, y: 150 }, routes: { all: [{ text: 'D’abord, va à la mare. Ensuite, va au banc vert. Enfin, va au toboggan.', path: ['mare', 'bancV', 'toboggan'], find: 'cadeau:violet' }] } }),
        S('x-seq', 'sequence', 'Dans l’ordre', 8, { events: { all: [{ cap: 'Je vais à la fontaine.', pic: 'fontaine' }, { cap: 'Je cherche le banc vert.', pic: 'banc:vert' }, { cap: 'Je trouve le panier.', pic: 'panier' }] } })
      ]
    },
    // ------------------------------------------------------------ 5.4
    {
      id: 'u5l4', purpose: 'create', title: 'Mon jeu de piste',
      mission: { fr: 'À toi de cacher un animal et d’écrire l’indice. Ton tuteur cherche !', en: 'The student hides animals in the park scene, the app writes the matching clue from their placement, and the tutor solves it. Clues are saved to the bookshelf.' },
      story: { start: 'Monsieur Paul’s grandchildren visit the park.', problem: 'They want a new hunt, but Monsieur Paul has no more ideas.', outcome: 'The student’s clues become the new hunt, kept in the bookshelf.' },
      speaking: { en: 'Give a hiding-place clue.', frames: ['Sous !', 'Il est ___.', 'Le hérisson est sous le banc.', 'Le hérisson est entre l’arbre et le banc, mais pas dans la boîte.'] },
      reading: 'Read the clue generated from your own placement; read clues to solve the tutor’s hunt.',
      featured: { fr: 'Il est entre… et…', en: 'It is between… and…' },
      newWords: ['cacher', 'entre… et…', 'l’indice'],
      review: ['all positions', 'D’abord… puis…'],
      endCheck: 'Hides an animal, reads the clue aloud, and the tutor can find it from the clue alone.',
      hands: 'Real hide-and-seek with a soft toy: the student hides it and gives a clue (« Il est derrière le coussin »).',
      outcome: { scene: { bg: 'parc', people: [{ who: 'paul', x: 720, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }] },
        cap: { k: ['Bravo !'], g1: ['Ton jeu de piste est super !'], g2: ['Les petits-enfants de Monsieur Paul adorent ton jeu de piste !'], g3: ['Les petits-enfants de Monsieur Paul courent d’un indice à l’autre en riant. Tes indices sont rangés dans ta bibliothèque pour la prochaine fois.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : d’abord… puis…', 5, { core: true, scene: { bg: 'parc', people: [{ who: 'self', x: 500 }] }, frames: { 0: 'Fontaine !', 1: 'D’abord, ___.', 2: 'D’abord, je vais à la fontaine.', 3: 'D’abord, je vais à la fontaine, puis au toboggan.' }, tutor: { fr: 'Raconte ta chasse au trésor.', en: 'Retrieval from La chasse aux indices.' } }),
        S('intro', 'story', 'Un nouveau jeu', 4, { core: true, scene: { bg: 'parc', people: [{ who: 'paul', x: 720 }, { who: 'sami', x: 500 }, { who: 'self', x: 280 }] }, cap: { k: ['Un jeu !'], g1: ['Les enfants veulent un nouveau jeu.'], g2: ['Les petits-enfants de Monsieur Paul veulent une nouvelle chasse. C’est toi qui caches les animaux !'], g3: ['« Encore une chasse ! » crient les petits-enfants de Monsieur Paul. Mais il n’a plus d’idées. Il te confie les animaux du parc : à toi de les cacher et d’écrire les indices.'] } }),
        S('cache', 'place', 'Cache le hérisson', 10, { core: true, mode: 'hide', bg: 'parc', prompt: { k: 'Cache le hérisson !', g1: 'Cache le hérisson. Lis ton indice.', g2: 'Cache le hérisson. Puis lis ton indice à ton tuteur.', g3: 'Cache le hérisson à un endroit difficile (essaie « entre »). Lis ton indice.' },
          rounds: { all: { landmarks: [{ id: 'B', t: 'banc', c: 'vert', x: 190 }, { id: 'A', t: 'arbre', x: 500 }, { id: 'X', t: 'boite', c: 'rouge', x: 810 }], objects: [{ id: 'h', spec: 'herisson' }], tasks: [], pairs: [['B', 'A'], ['A', 'X']], text: '' } },
          tutor: { fr: 'Où est le hérisson ? Lis ton indice.', en: 'The clue sentence is written from the student’s placement (always correct). Cover the screen and find the toy/card from the clue.' } }),
        S('cherche', 'offscreen', 'Le tuteur cherche', 8, { icon: 'jeu', title: 'Ton tuteur cherche !', student: 'Dis ton indice. Ne montre pas !', tutor: { fr: 'Dis-moi ton indice. Je cherche…', en: 'The student hides a real object and gives the clue; you search. Then you hide and they read your clue card.', answers: ['Il est sous la chaise.', 'Il est entre la table et la porte.'] } }),
        S('cache2', 'place', 'Cache le canard', 8, { mode: 'hide', bg: 'parc', prompt: { all: 'Cache le canard jaune.' },
          rounds: { all: { landmarks: [{ id: 'F', t: 'fontaine', x: 300 }, { id: 'N', t: 'niche', x: 700 }], objects: [{ id: 'k', spec: 'canard:jaune' }], tasks: [], pairs: [['F', 'N']], text: '' } } }),
        S('parle', 'speak', 'Donne ton indice', 10, { core: true, scene: { bg: 'parc', people: [{ who: 'paul', x: 760 }] }, frames: { 0: 'Sous !', 1: 'Il est ___.', 2: 'Le hérisson est sous le banc.', 3: 'Le hérisson est entre l’arbre et le banc, mais pas dans la boîte.' }, tutor: { fr: 'Où est-il caché ? Donne-moi un indice difficile !', en: 'Speaking goal.', answers: ['Il est derrière l’arbre.', 'Il est entre le banc et l’arbre.'] } }),
        S('livre', 'create', 'Mon livre de cachettes', 10, { kind: 'book', pages: 2, place: 'parc', bookTitle: 'Mes cachettes', titles: ['Cache-cache au parc', 'Où est Moustache ?'],
          subjects: ['moustache', 'pompon', 'biscuit', 'self'], acts: [{ fr: 'se cache sous le banc' }, { fr: 'se cache derrière l’arbre' }, { fr: 'dort dans la boîte' }, { fr: 'joue à côté de la fontaine' }],
          prompt: { all: 'Fais un petit livre de cachettes.' } }),
        S('fin', 'build', 'Mon indice en ordre', 5, { core: true,
          sentences: { k: [{ tiles: ['Il est', 'sous le banc.'] }], g1: [{ tiles: ['Le hérisson', 'est', 'derrière l’arbre.'] }], g2: [{ tiles: ['Le canard', 'se cache', 'devant', 'la fontaine.'] }], g3: [{ tiles: ['Le hérisson', 'se cache', 'entre le banc', 'et l’arbre,', 'mais pas dans la boîte.'] }] } })
      ],
      short: ['cache', 'cherche', 'parle', 'fin'],
      extensions: [
        S('x-cache', 'place', 'Encore une cachette', 6, { mode: 'hide', bg: 'parc', rounds: { all: { landmarks: [{ id: 'T', t: 'table', c: 'bleu', x: 300 }, { id: 'C', t: 'chaise', c: 'rouge', x: 700 }], objects: [{ id: 's', spec: 'souris:gris' }], tasks: [], pairs: [['T', 'C']], text: '' } } }),
        S('x-route', 'route', 'Le chemin de Moustache', 8, { nodes: NODES, start: { x: 500, y: 150 }, routes: { all: [{ text: 'D’abord, va au banc rouge. Ensuite, va à la fontaine. Enfin, cherche sous l’arbre.', path: ['bancR', 'fontaine', 'arbre'], find: 'chat:noir+collier:rouge' }] } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
