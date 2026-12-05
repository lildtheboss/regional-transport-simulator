/* UNIT 1 — La boutique des couleurs (Madame Lila’s boutique)
   Lesson files contain only teaching content. Step types are documented in README.md. */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  const P = (person, outfit, expr) => ({ person, outfit, expr });

  ARA.curriculum.addUnit({
    n: 1, loc: 'boutique', host: 'lila', title: 'La boutique des couleurs', place: 'La boutique de Madame Lila', en: 'The colour boutique',
    goal: 'Sort and describe clothes, match an order, dress a character from a written clue, design an outfit for someone else. Colours grow from the basics to rose, violet, gris, marron, beige, turquoise, clair / foncé (« le pull bleu clair » vs « le pull bleu foncé »).',
    school: 'K–1: describing words and sorting into categories (L.K.5a, L.1.1f). Gr 2–3: « L’accord dans le groupe du nom » (masculin/féminin, singulier/pluriel) and « La phrase » (word groups in order, capital letter and period) as in the Zig Zag and Clicmaclasse pages.'
  }, [
    // ------------------------------------------------------------ 1.1
    {
      id: 'u1l1', purpose: 'discover', title: 'Le grand tri',
      mission: { fr: 'Les vêtements sont tout mélangés ! Range-les par couleur.', en: 'A delivery box tipped over at Madame Lila’s boutique. Sort the clothes onto colour shelves so the shop can open, naming each item.' },
      story: { start: 'Madame Lila receives a big box of new clothes.', problem: 'The box tips over: every colour is mixed up and the shop opens soon.', outcome: 'The shelves are full of colour and the sign flips to OUVERT.' },
      speaking: { en: 'Name a piece of clothing with its colour.', frames: ['« rouge ! »', 'C’est ___.', 'C’est un pull rouge.', 'C’est un pull rouge. Il va sur l’étagère rouge.'] },
      reading: 'Read colour words on shelf labels (K: with a colour dot; Gr 1+: words only), then pick the item whose colour word matches.',
      featured: { fr: 'C’est un… / C’est une…', en: 'It is a…' },
      newWords: ['l’étagère', 'rose', 'violet', 'gris (expanding)'],
      review: ['basic colours', 'clothing names'],
      endCheck: 'Puts the words of a description in order and reads it (« C’est une robe violette. »), after sorting clothes onto word-only labels.',
      hands: 'Spread 6–8 clothing flashcards. « Donne-moi quelque chose de bleu. » Then swap roles: the student asks you.',
      outcome: { scene: { bg: 'boutique', people: [{ who: 'lila', x: 700, expr: 'joie' }, { who: 'self', x: 300, expr: 'joie' }], items: [{ spec: 'pull:rouge', x: 60, y: 90, w: 70 }, { spec: 'robe:bleu', x: 140, y: 82, w: 70 }, { spec: 'chapeau:jaune', x: 220, y: 100, w: 64 }] },
        cap: { k: ['La boutique est ouverte !'], g1: ['Bravo ! La boutique est ouverte.'], g2: ['Les étagères sont rangées. Madame Lila ouvre la porte. La boutique est ouverte !'], g3: ['Grâce à toi, chaque vêtement est sur la bonne étagère. Madame Lila retourne la pancarte : OUVERT ! Les premiers clients arrivent déjà.'] } },
      steps: [
        S('warm', 'speak', 'Qu’est-ce que tu portes ?', 5, { core: true, scene: { bg: 'boutique', people: [{ who: 'self', x: 500 }] },
          frames: { 0: '___ !', 1: 'Je porte ___.', 2: 'Je porte un t-shirt jaune.', 3: 'Aujourd’hui, je porte… et…' }, bank: ['tshirt:jaune', 'pantalon:bleu', 'robe:rose', 'chaussures:blanc'],
          tutor: { fr: 'Bonjour ! Qu’est-ce que tu portes aujourd’hui ?', en: 'Warm-up retrieval: the student looks at their own clothes and names one or two items with a colour.', follow: 'Et moi, qu’est-ce que je porte ?', answers: ['Je porte un pull rouge.', 'Je porte des chaussures noires.'] } }),
        S('intro', 'story', 'Oh là là !', 6, { core: true,
          scene: { bg: 'boutique', people: [{ who: 'lila', x: 700, expr: 'inquiet' }, { who: 'self', x: 300, expr: 'surpris' }], items: [{ spec: 'boite:marron', x: 430, y: 360, w: 120 }, { spec: 'pull:rouge', x: 400, y: 440, w: 80 }, { spec: 'robe:violet', x: 480, y: 450, w: 80 }, { spec: 'chapeau:jaune', x: 560, y: 450, w: 70 }] },
          cap: { k: ['Oh là là ! Tout est mélangé !', 'Oh non ! La boîte est tombée !'],
            g1: ['La boîte est tombée. Les vêtements sont mélangés !', 'Madame Lila a une grande boîte. Oh non, tout est mélangé !'],
            g2: ['Madame Lila ouvre la boutique bientôt. Mais la grande boîte est tombée ! Les pulls, les robes et les chapeaux sont mélangés.', 'Ce matin, une boîte de vêtements arrive à la boutique. Boum ! Elle tombe. Madame Lila a besoin d’aide pour tout ranger.'],
            g3: ['Ce matin, Madame Lila reçoit une grande boîte de vêtements neufs. Elle veut ouvrir la boutique à neuf heures. Mais boum ! La boîte tombe et tous les vêtements sont mélangés par terre. « Peux-tu m’aider à ranger chaque vêtement sur la bonne étagère ? » demande-t-elle.', 'La boutique ouvre dans dix minutes. Madame Lila regarde par terre : des pulls, des robes, des jupes et des chapeaux de toutes les couleurs ! Le chat de la voisine a renversé la boîte. Il faut tout trier par couleur, et vite !'] },
          tutor: { fr: 'Qu’est-ce qui se passe ? Qu’est-ce que tu vois ?', en: 'Read the caption together. Ask what the problem is; accept gestures or single words at K.', follow: 'Est-ce qu’on peut aider Madame Lila ?', answers: ['Tout est mélangé !', 'La boîte est tombée.', 'Je vois un pull rouge.'] } }),
        S('tri', 'sort', 'Les étagères', 10, { core: true, gen: 'sortColors', goal: 'Read colour labels and sort.',
          instr: { k: 'Range par couleur.', g1: 'Range les vêtements par couleur.', g2: 'Mets chaque vêtement sur la bonne étagère.', g3: 'Lis le nom de chaque étagère. Range chaque vêtement au bon endroit.' },
          tutor: { hands: 'Do the same with physical cards first if the student prefers: lay colour words on the table as “shelves”.' } }),
        S('jacques', 'offscreen', 'Jacques a dit', 7, { icon: 'bouge', title: 'Jacques a dit !', student: 'On bouge ! Écoute bien.',
          tutor: { fr: 'Jacques a dit : touche quelque chose de rouge ! … Touche quelque chose de bleu !', en: 'Movement game around the room with colours. Only move when you say « Jacques a dit ». Then let the student give the orders.', follow: 'À toi ! Donne-moi un ordre.', answers: ['Jacques a dit : touche quelque chose de vert !'] } }),
        S('lire', 'pick', 'Lis la couleur', 10, { core: true, gen: 'pickColor', opt: { rounds: 3, nouns: ['pull', 'robe', 'chapeau', 'jupe', 'tshirt', 'bonnet', 'chaussures'] }, goal: 'Same garment, different colours: the student must read the colour word.',
          tutor: { en: 'All the pictures show the same garment, so the only way to choose is to read the colour word. Use the focus reader to chunk a tricky colour (vi·o·let·te).' } }),
        S('devine', 'speak', 'Devine ma carte', 10, { goal: 'Ask yes/no questions with Est-ce que c’est… ?',
          guess: { k: ['pull:rouge', 'robe:bleu', 'chapeau:jaune'], g1: ['pull:rouge', 'pull:bleu', 'robe:rouge'], g2: ['pull:vert', 'pull:gris', 'robe:gris', 'robe:rose'], g3: ['pull:bleu_clair', 'pull:bleu_fonce', 'robe:bleu_clair', 'robe:violet'] },
          frames: { 0: 'Rouge ?', 1: 'Est-ce que c’est ___ ?', 2: 'Est-ce que c’est le pull ___ ?', 3: 'Est-ce que c’est une robe ? Est-ce qu’elle est ___ ?' },
          tutor: { fr: 'J’ai une carte secrète. Pose-moi une question !', en: 'Your secret card is shown only in this drawer. Answer « Oui, c’est rouge. » / « Non, ce n’est pas rouge. » Reveal at the end, then swap roles with real cards.', answers: ['Est-ce que c’est rouge ?', 'Est-ce que c’est une robe ?', 'Est-ce que c’est le pull gris ?'], hands: 'Give the student three clothing cards. Secretly choose one. The student asks questions to identify it.' } }),
        S('defi', 'sort', 'Clair ou foncé ?', 10, { gen: 'sortColors', opt: { shades: true, nouns: ['pull', 'robe', 'chapeau', 'tshirt', 'jupe'] }, goal: 'Harder: four shelves; with extended vocabulary, light and dark shades.',
          instr: { k: 'Range par couleur.', g1: 'Range par couleur. Attention !', g2: 'Regarde bien : il y a des couleurs claires et foncées.', g3: 'Bleu clair ou bleu foncé ? Lis chaque étiquette avant de ranger.' },
          tutor: { en: 'With vocabulary set to “Extended”, the shelves become bleu clair / bleu foncé / vert clair / vert foncé. Otherwise four basic colours.', fr: 'Il est bleu clair ou bleu foncé ?' } }),
        S('fin', 'build', 'La phrase mystère', 5, { core: true, goal: 'End check: rebuild and read a description.',
          sentences: {
            k: [{ tiles: ['C’est', 'une robe violette.'], pic: { item: 'robe:violet' } }, { tiles: ['C’est', 'un pull gris.'], pic: { item: 'pull:gris' } }],
            g1: [{ tiles: ['La robe violette', 'est', 'sur l’étagère.'], pic: { item: 'robe:violet' } }, { tiles: ['Le pull gris', 'est', 'dans la boîte.'], pic: { item: 'pull:gris' } }],
            g2: [{ tiles: ['Madame Lila', 'range', 'le pull gris', 'sur l’étagère.'], distract: ['la robe'], pic: { item: 'pull:gris' } }, { tiles: ['Sami', 'trouve', 'deux robes roses', 'dans la boîte.'], distract: ['un chapeau'], pic: { item: 'robe:rose#2' } }],
            g3: [{ tiles: ['Madame Lila', 'range', 'les pulls marron', 'sur', 'l’étagère du bas.'], distract: ['les robes'], pic: { item: 'pull:marron#3' } }, { tiles: ['Sami cherche', 'un pull bleu foncé,', 'mais', 'il trouve', 'un pull bleu clair.'], distract: ['une robe'], pic: { item: 'pull:bleu_clair' } }]
          },
          tutor: { fr: 'Remets les mots dans l’ordre. Lis ta phrase.', en: 'End check. Count it as independent if the student builds AND reads it with at most one word of help (mark the reading in “Spoken French”).' } })
      ],
      short: ['warm', 'intro', 'tri', 'lire', 'fin'],
      extensions: [
        S('x-ombre', 'pick', 'Défi : clair ou foncé', 8, { gen: 'pickColor', opt: { shades: true, rounds: 4, nouns: ['pull', 'robe', 'chapeau', 'bonnet'] } }),
        S('x-accord', 'sort', 'Masculin ou féminin ?', 10, { gen: 'sortAccord', instr: { all: 'Range chaque groupe du nom : masculin ou féminin, singulier ou pluriel.' }, tutor: { en: 'Gr 2–3: mirrors the “L’accord dans le groupe du nom” worksheet. Look at the determiner and the adjective ending.', fr: 'Regarde le petit mot devant. Un ou une ? Le ou les ?' } }),
        S('x-trouve', 'pick', 'Encore des couleurs', 6, { gen: 'pickColor', opt: { rounds: 4, nouns: ['chaussures', 'bottes', 'gants', 'chaussettes'] }, tutor: { en: 'Pairs: « des chaussures noires », « des gants bleus » — plural agreement.' } })
      ]
    },
    // ------------------------------------------------------------ 1.2
    {
      id: 'u1l2', purpose: 'task', title: 'La commande de Madame Lila',
      mission: { fr: 'Des clients téléphonent. Trouve le bon vêtement pour chaque commande.', en: 'Customers phone in orders. The student reads each order note and fetches the exact item, then plays the customer: « Je cherche… ».' },
      story: { start: 'The phone rings: customers are ordering clothes.', problem: 'Madame Lila is busy and the orders are written on little notes.', outcome: 'Every customer gets exactly what they ordered and Madame Lila hires the student as her helper.' },
      speaking: { en: 'Ask for what you need with « Je cherche… ».', frames: ['___, s’il vous plaît.', 'Je cherche ___.', 'Je cherche un pull vert, s’il vous plaît.', 'Je cherche un pull vert foncé, mais pas le vert clair.'] },
      reading: 'Read order notes: noun + colour, then two items, then clair / foncé and « mais pas ».',
      featured: { fr: 'Je cherche…', en: 'I am looking for…' },
      newWords: ['je cherche', 's’il vous plaît', 'je voudrais (Gr 2–3)'],
      review: ['colours from Le grand tri', 'C’est un / une…'],
      endCheck: 'Reads two new orders and picks the exact item each time (same garment in several colours).',
      hands: 'Play shop with clothing cards: the student is the customer and must say « Je cherche… » before you hand a card over. Then swap.',
      outcome: { scene: { bg: 'boutique', people: [{ who: 'lila', x: 650, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }] },
        cap: { k: ['Merci !'], g1: ['Merci ! Tu m’aides beaucoup.'], g2: ['Toutes les commandes sont prêtes. Madame Lila dit : « Merci, tu travailles bien ! »'], g3: ['Les clients repartent contents. Madame Lila sourit : « Avec toi, aucune commande n’est mélangée. Reviens demain ! »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : qu’est-ce que c’est ?', 5, { core: true, pics: ['pull:rouge', 'robe:violet', 'chapeau:gris'],
          frames: { 0: '___ !', 1: 'C’est un pull ___.', 2: 'C’est un pull rouge.', 3: 'Il y a un pull rouge et une robe violette.' },
          tutor: { fr: 'Qu’est-ce que c’est ?', en: 'Retrieval from Le grand tri: name the three items with colour.', answers: ['C’est un pull rouge.', 'C’est une robe violette.', 'C’est un chapeau gris.'] } }),
        S('intro', 'story', 'Dring !', 6, { core: true, scene: { bg: 'boutique', people: [{ who: 'lila', x: 650, expr: 'surpris' }, { who: 'self', x: 330 }], items: [{ spec: 'cahier:jaune', x: 470, y: 380, w: 80 }] },
          cap: { k: ['Dring ! Une commande !', 'Dring ! Un client !'], g1: ['Dring ! Un client cherche un pull.', 'Dring ! Une cliente cherche une robe.'],
            g2: ['Dring, dring ! Le téléphone sonne. Madame Lila écrit les commandes sur des petits papiers. Peux-tu trouver les vêtements ?', 'Le téléphone sonne encore ! Madame Lila n’a pas le temps. Elle te donne les petits papiers avec les commandes.'],
            g3: ['Aujourd’hui, le téléphone sonne sans arrêt. Madame Lila note chaque commande sur un petit papier jaune. « Lis bien chaque papier, dit-elle. Les clients veulent la bonne couleur ! »', 'C’est le jour des soldes. Les clients téléphonent les uns après les autres. Madame Lila écrit vite et te donne la pile de papiers. Ton travail : trouver exactement le bon vêtement.'] } }),
        S('commandes', 'pick', 'Les commandes', 10, { core: true, gen: 'pickColor', note: true, opt: { rounds: 3, nouns: ['pull', 'robe', 'jupe', 'chapeau', 'chaussures', 'tshirt'] }, goal: 'Read an order; only the colour word tells you which item.' }),
        S('jeu', 'offscreen', 'Le jeu de la boutique', 10, { icon: 'cartes', title: 'On joue à la boutique !', student: 'Tu es le client. Demande un vêtement !',
          tutor: { fr: 'Bonjour ! Qu’est-ce que tu cherches ?', en: 'Lay clothing cards out as a shop. The student must ask « Je cherche… » before getting a card. Swap: you are the customer, they find the card you ask for.', follow: 'De quelle couleur ?', answers: ['Je cherche une robe rose.', 'Je cherche le pull vert, s’il vous plaît.'] } }),
        S('deux', 'dress', 'Deux articles', 10, { core: true, who: 'ines', note: true, autoWardrobe: true, save: 'commande', goal: 'Combine two or three details from one order.',
          clues: { k: [{ text: 'une robe rouge', need: ['robe:rouge'] }, { text: 'un pull bleu', need: ['pull:bleu'] }],
            g1: [{ text: 'Inès cherche une jupe rose et un t-shirt blanc.', need: ['jupe:rose', 'tshirt:blanc'] }, { text: 'Inès cherche un pantalon vert et un pull jaune.', need: ['pantalon:vert', 'pull:jaune'] }],
            g2: [{ text: 'Inès voudrait une jupe rose, un t-shirt blanc et des chaussures noires.', need: ['jupe:rose', 'tshirt:blanc', 'chaussures:noir'] }, { text: 'Inès voudrait un pantalon vert, un pull jaune et un bonnet orange.', need: ['pantalon:vert', 'pull:jaune', 'bonnet:orange'] }],
            g3: [{ text: 'Inès va à une fête. Elle voudrait une jupe rose et un t-shirt blanc. Elle n’aime pas les chaussures noires : elle préfère des chaussures violettes.', need: ['jupe:rose', 'tshirt:blanc', 'chaussures:violet'], avoid: ['chaussures:noir'] }, { text: 'Il fait frais. Inès voudrait un pull jaune et un pantalon vert. Elle cherche aussi un bonnet, mais pas un bonnet rouge : un bonnet orange !', need: ['pull:jaune', 'pantalon:vert', 'bonnet:orange'], avoid: ['bonnet:rouge'] }] } }),
        S('client', 'speak', 'Le client, c’est toi !', 10, { scene: { bg: 'boutique', people: [{ who: 'lila', x: 650 }, { who: 'self', x: 330 }] }, bank: ['pull:vert', 'robe:rose', 'chapeau:noir', 'chaussures:bleu'],
          frames: { 0: '___, s’il vous plaît.', 1: 'Je cherche ___.', 2: 'Je cherche un pull vert, s’il vous plaît.', 3: 'Je cherche un pull vert, mais pas le vert clair.' },
          tutor: { fr: 'Bonjour ! Je peux vous aider ?', en: 'Role-play: you are Madame Lila. The student asks for an item. Mark the request.', follow: 'De quelle couleur ? C’est pour qui ?', answers: ['Je cherche une robe rose.', 'Je voudrais un chapeau noir, s’il vous plaît.'] } }),
        S('ombre', 'pick', 'Clair ou foncé ?', 8, { gen: 'pickColor', note: true, opt: { shades: true, rounds: 3, nouns: ['pull', 'robe', 'chapeau'] }, goal: 'Harder: clair / foncé (with extended vocabulary).' }),
        S('maths', 'math', 'Les rubans de Madame Lila', 8, { core: true, problems: { k: ['mesure:0', 'mesure:0'], g1: ['mesure:1', 'mesure:1'], g2: ['mesure:2', 'mesure:2'], g3: ['mesure:3', 'mesure:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Les cadeaux sont prêts.',
          tutor: { en: 'Madame Lila wraps the orders: compare two scarves (K) · measure a ribbon with cubes (Gr 1) · how much longer, on a ruler (Gr 2) · equal pieces of ribbon (Gr 3).', hands: 'Real ribbons or strings and cubes/paper clips (K–1), a ruler or tape measure (Gr 2–3).' } }),
        S('fin', 'pick', 'Deux nouvelles commandes', 6, { core: true, note: true, goal: 'End check.',
          rounds: {
            k: [[{ text: 'un chapeau vert', opts: ['chapeau:vert', 'chapeau:rouge', 'chapeau:jaune'], ans: 0 }, { text: 'une robe bleue', opts: ['robe:bleu', 'robe:orange', 'robe:noir'], ans: 0 }],
              [{ text: 'un pull jaune', opts: ['pull:jaune', 'pull:vert', 'pull:blanc'], ans: 0 }, { text: 'une jupe rouge', opts: ['jupe:rouge', 'jupe:bleu', 'jupe:orange'], ans: 0 }]],
            g1: [[{ text: 'Je cherche le pull marron.', opts: ['pull:marron', 'pull:orange', 'pull:noir'], ans: 0 }, { text: 'Je cherche les bottes grises.', opts: ['bottes:gris', 'bottes:noir', 'chaussures:gris'], ans: 0 }],
              [{ text: 'Je cherche la robe rose.', opts: ['robe:rose', 'robe:violet', 'jupe:rose'], ans: 0 }, { text: 'Je cherche le chapeau blanc.', opts: ['chapeau:blanc', 'chapeau:gris', 'bonnet:blanc'], ans: 0 }]],
            g2: [[{ text: 'Bonjour ! Je voudrais la jupe violette, s’il vous plaît.', opts: ['jupe:violet', 'jupe:rose', 'robe:violet', 'jupe:bleu'], ans: 0 }, { text: 'Mon fils cherche des chaussures blanches.', opts: ['chaussures:blanc', 'chaussures:gris', 'bottes:blanc', 'chaussures:beige'], ans: 0 }],
              [{ text: 'Bonjour ! Je voudrais l’écharpe grise, s’il vous plaît.', opts: ['echarpe:gris', 'echarpe:noir', 'bonnet:gris', 'echarpe:blanc'], ans: 0 }, { text: 'Ma sœur cherche des bottes rouges.', opts: ['bottes:rouge', 'bottes:rose', 'chaussures:rouge', 'bottes:orange'], ans: 0 }]],
            g3: [[{ text: 'Bonjour Madame Lila ! Je cherche un pull pour mon grand-père. Il aime le bleu, mais pas le bleu clair. Il préfère le bleu foncé.', opts: ['pull:bleu_fonce', 'pull:bleu_clair', 'chemise:bleu_fonce', 'pull:bleu'], ans: 0 }, { text: 'Ma fille voudrait une robe. Elle n’aime pas le rose. Elle adore le turquoise !', opts: ['robe:turquoise', 'robe:rose', 'jupe:turquoise', 'robe:vert'], ans: 0 }],
              [{ text: 'Bonjour ! Mon petit frère cherche un bonnet. Il ne veut pas de bonnet vert clair : il préfère le vert foncé.', opts: ['bonnet:vert_fonce', 'bonnet:vert_clair', 'casquette:vert_fonce', 'bonnet:vert'], ans: 0 }, { text: 'Je voudrais une jupe pour l’école. Pas une jupe noire, s’il vous plaît : une jupe beige.', opts: ['jupe:beige', 'jupe:noir', 'pantalon:beige', 'jupe:blanc'], ans: 0 }]]
          } })
      ],
      short: ['warm', 'intro', 'commandes', 'deux', 'maths', 'fin'],
      extensions: [
        S('x-accord', 'pick', 'La bonne terminaison', 8, { gen: 'pickAgree', tutor: { en: 'Choose the adjective form that agrees (vert / verte / verts / vertes). Matches “L’accord dans le groupe du nom”.', fr: 'Masculin ou féminin ? Un ou plusieurs ?' } }),
        S('x-ordre', 'build', 'La commande en ordre', 6, { sentences: { k: [{ tiles: ['Je cherche', 'un chapeau.'], pic: { item: 'chapeau:rouge' } }], g1: [{ tiles: ['Je cherche', 'la robe', 'verte.'] }], g2: [{ tiles: ['Bonjour !', 'Je voudrais', 'deux pulls gris,', 's’il vous plaît.'] }], g3: [{ tiles: ['Mon grand-père', 'cherche', 'un pull bleu foncé', 'pour', 'l’hiver.'] }] } }),
        S('x-plus', 'pick', 'Encore des commandes', 8, { gen: 'pickColor', note: true, opt: { rounds: 4, nouns: ['echarpe', 'bonnet', 'casquette', 'gants', 'manteau'] } })
      ]
    },
    // ------------------------------------------------------------ 1.3
    {
      id: 'u1l3', purpose: 'read', title: 'La cliente mystère',
      mission: { fr: 'Un mot mystère est arrivé. Habille Inès comme la cliente le demande.', en: 'An unsigned note asks for a party outfit. Read the note, dress Inès exactly as described (several outfits look almost right), answer questions using the note, then find the mystery customer.' },
      story: { start: 'A letter slides under the boutique door.', problem: 'It is not signed, and the outfit must match every detail.', outcome: 'The mystery customer arrives in the outfit; it was Inès all along.' },
      speaking: { en: 'Describe what someone is wearing.', frames: ['Une robe !', 'Elle porte ___.', 'Elle porte une robe violette.', 'Elle porte une robe violette et un chapeau, mais pas d’écharpe.'] },
      reading: 'Read a note and use every detail. Distractors match only one detail; Gr 2–3 answer literal, inference and evidence questions using the note.',
      featured: { fr: 'Elle porte… / Il porte…', en: 'She is wearing / he is wearing…' },
      newWords: ['porter', 'avec', 'mais'],
      review: ['clothing + colour', 'Je cherche…'],
      endCheck: 'Chooses the one person who matches a new description with 2–3 details and says « Elle porte… » with one detail.',
      hands: 'Dress a doll or paper figure from a note you write together. Or the student secretly “dresses” you with cards and you guess the note.',
      outcome: { scene: { bg: 'boutique', people: [{ who: 'ines', x: 650, expr: 'joie', outfitFrom: 'tenue' }, { who: 'self', x: 330, expr: 'joie' }] },
        cap: { k: ['C’est Inès !'], g1: ['La cliente mystère, c’est Inès !'], g2: ['Toc, toc ! La cliente mystère arrive. C’est Inès ! Elle adore sa tenue.'], g3: ['À midi, la porte s’ouvre. La cliente mystère, c’est Inès ! Elle se regarde dans le miroir et sourit : « Tout est exactement comme dans ma lettre. Merci ! »'] } },
      steps: [
        S('warm', 'speak', 'Rappel : je cherche…', 5, { core: true, scene: { bg: 'boutique', people: [{ who: 'lila', x: 650 }, { who: 'self', x: 330 }] }, bank: ['pull:vert', 'jupe:rose', 'chapeau:blanc'],
          frames: { 0: '___, s’il vous plaît.', 1: 'Je cherche ___.', 2: 'Je cherche une jupe rose, s’il vous plaît.', 3: 'Je cherche une jupe rose et un chapeau blanc.' },
          tutor: { fr: 'Qu’est-ce que tu cherches aujourd’hui ?', en: 'Retrieval: ask for two items using last lesson’s chunk.', answers: ['Je cherche une jupe rose.', 'Je cherche un chapeau blanc, s’il vous plaît.'] } }),
        S('intro', 'story', 'Une lettre !', 6, { core: true, scene: { bg: 'boutique', people: [{ who: 'lila', x: 650, expr: 'surpris' }, { who: 'self', x: 330 }], items: [{ spec: 'invitation', x: 450, y: 400, w: 100 }] },
          cap: { k: ['Une lettre !', 'Oh ! Une lettre !'], g1: ['Il y a une lettre sous la porte.', 'Madame Lila trouve une lettre.'],
            g2: ['Une lettre arrive sous la porte. Il n’y a pas de nom ! Qui est la cliente mystère ?', 'Madame Lila trouve une lettre. Une cliente voudrait une tenue, mais qui est-ce ?'],
            g3: ['Ce matin, une enveloppe glisse sous la porte de la boutique. Madame Lila l’ouvre : une cliente veut une tenue spéciale, mais la lettre n’est pas signée ! Pour trouver la cliente mystère, il faut lire chaque détail.', 'Madame Lila trouve une enveloppe rose sur le comptoir. À l’intérieur, une lettre décrit une tenue. Mais attention : plusieurs tenues se ressemblent. Une seule correspond à tous les détails.'] } }),
        S('lettre', 'dress', 'Lis la lettre', 12, { core: true, who: 'ines', note: true, autoWardrobe: true, save: 'tenue', goal: 'Main reading: every detail matters.',
          clues: { k: [{ text: 'une robe violette', need: ['robe:violet'] }, { text: 'un pull jaune', need: ['pull:jaune'] }],
            g1: [{ text: 'Je voudrais une robe violette et un chapeau blanc.', need: ['robe:violet', 'chapeau:blanc'] }, { text: 'Je voudrais un pull jaune et une jupe verte.', need: ['pull:jaune', 'jupe:vert'] }],
            g2: [{ text: 'Bonjour ! Pour la fête, je voudrais une robe violette. Je voudrais aussi un chapeau blanc et des chaussures noires.', need: ['robe:violet', 'chapeau:blanc', 'chaussures:noir'] }, { text: 'Bonjour ! Il fait frais. Je voudrais un pull jaune, une jupe verte et des bottes marron.', need: ['pull:jaune', 'jupe:vert', 'bottes:marron'] }],
            g3: [{ text: 'Bonjour Madame Lila ! Samedi, je vais à une fête au parc. Je voudrais une robe violette avec un chapeau blanc. Je n’aime pas les bottes, alors je préfère des chaussures noires. Merci ! — La cliente mystère', need: ['robe:violet', 'chapeau:blanc', 'chaussures:noir'], avoid: ['bottes'] },
              { text: 'Bonjour ! Demain, je vais au marché avec ma grand-mère. Il fait frais, alors je voudrais un pull jaune et une jupe verte. Je voudrais aussi des bottes, mais pas des bottes noires : des bottes marron, s’il vous plaît ! — La cliente mystère', need: ['pull:jaune', 'jupe:vert', 'bottes:marron'], avoid: ['bottes:noir'] }] } }),
        S('vite', 'offscreen', 'Habille-toi vite !', 7, { icon: 'bouge', title: 'On mime !', student: 'Fais semblant de t’habiller.',
          tutor: { fr: 'Mets ton chapeau ! Mets tes bottes ! Enlève ton manteau !', en: 'Mime getting dressed as you give orders; speed up; then the student gives you orders.', answers: ['Mets ton écharpe !'] } }),
        S('questions', 'questions', 'Questions sur la lettre', 10, { core: true, goal: 'Literal first; Gr 2–3 add inference and evidence.',
          texts: {
            k: [{ text: 'une robe violette', qs: [{ q: 'Qu’est-ce que c’est ?', pics: ['robe:violet', 'robe:jaune', 'pull:violet'], ans: 0 }] }, { text: 'un pull jaune', qs: [{ q: 'Qu’est-ce que c’est ?', pics: ['pull:jaune', 'pull:vert', 'robe:jaune'], ans: 0 }] }],
            g1: [{ text: 'Je voudrais une robe violette et un chapeau blanc.', qs: [{ q: 'La robe est de quelle couleur ?', opts: ['violette', 'blanche', 'jaune'], ans: 0 }, { q: 'Le chapeau est blanc.', kind: 'vf', ans: true }] },
              { text: 'Je voudrais un pull jaune et une jupe verte.', qs: [{ q: 'La jupe est de quelle couleur ?', opts: ['verte', 'jaune', 'rose'], ans: 0 }, { q: 'La cliente voudrait un chapeau.', kind: 'vf', ans: false }] }],
            g2: [{ text: 'Bonjour ! Pour la fête, je voudrais une robe violette. Je voudrais aussi un chapeau blanc et des chaussures noires.', qs: [{ q: 'Où va la cliente ?', opts: ['à une fête', 'au marché', 'à l’école'], ans: 0 }, { q: 'Combien de vêtements voudrait-elle ?', opts: ['trois', 'deux', 'quatre'], ans: 0 }, { q: 'Les chaussures sont blanches.', kind: 'vf', ans: false }] },
              { text: 'Bonjour ! Il fait frais. Je voudrais un pull jaune, une jupe verte et des bottes marron.', qs: [{ q: 'Quel temps fait-il ?', opts: ['Il fait frais.', 'Il fait chaud.', 'Il neige.'], ans: 0 }, { q: 'De quelle couleur sont les bottes ?', opts: ['marron', 'noires', 'vertes'], ans: 0 }, { q: 'Touche la phrase qui parle du temps.', kind: 'evidence', ev: 1 }] }],
            g3: [{ text: 'Bonjour Madame Lila ! Samedi, je vais à une fête au parc. Je voudrais une robe violette avec un chapeau blanc. Je n’aime pas les bottes, alors je préfère des chaussures noires. Merci ! — La cliente mystère', qs: [{ q: 'Quand est la fête ?', opts: ['samedi', 'demain', 'ce soir'], ans: 0 }, { q: 'Pourquoi la cliente choisit-elle des chaussures ?', kind: 'inference', opts: ['Elle n’aime pas les bottes.', 'Il pleut.', 'Les chaussures sont bleues.'], ans: 0 }, { q: 'Touche la phrase qui montre que la fête est dehors.', kind: 'evidence', ev: 1 }] },
              { text: 'Bonjour ! Demain, je vais au marché avec ma grand-mère. Il fait frais, alors je voudrais un pull jaune et une jupe verte. Je voudrais aussi des bottes, mais pas des bottes noires : des bottes marron, s’il vous plaît ! — La cliente mystère', qs: [{ q: 'Avec qui va la cliente au marché ?', opts: ['avec sa grand-mère', 'avec Madame Lila', 'avec son chien'], ans: 0 }, { q: 'Pourquoi voudrait-elle un pull ?', kind: 'inference', opts: ['parce qu’il fait frais', 'parce qu’il fait chaud', 'parce qu’il est jaune'], ans: 0 }, { q: 'Touche la phrase qui dit quelles bottes elle ne veut pas.', kind: 'evidence', ev: 3 }] }]
          } }),
        S('parle', 'speak', 'Elle porte…', 8, { scene: { bg: 'boutique', people: [{ who: 'ines', x: 500, outfitFrom: 'tenue', expr: 'joie' }] },
          frames: { 0: 'Une robe !', 1: 'Elle porte ___.', 2: 'Elle porte une robe violette.', 3: 'Elle porte une robe violette et un chapeau blanc, mais pas de bottes.' },
          tutor: { fr: 'Qu’est-ce qu’Inès porte ?', en: 'Describe the outfit the student chose in the previous activity.', answers: ['Elle porte une robe violette.', 'Elle porte un chapeau blanc et des chaussures noires.'] } }),
        S('sami', 'dress', 'Habille Sami', 10, { who: 'sami', note: true, autoWardrobe: true, save: 'sami', goal: 'Harder: a new character and more details.',
          clues: { k: [{ text: 'un chapeau rouge', need: ['chapeau:rouge'] }, { text: 'un short vert', need: ['short:vert'] }],
            g1: [{ text: 'Sami porte un short bleu et un t-shirt orange.', need: ['short:bleu', 'tshirt:orange'] }, { text: 'Sami porte un pantalon noir et un pull vert.', need: ['pantalon:noir', 'pull:vert'] }],
            g2: [{ text: 'Sami joue au soccer. Il porte un short noir, un t-shirt rouge et une casquette rouge.', need: ['short:noir', 'tshirt:rouge', 'casquette:rouge'] }, { text: 'Sami va à l’école. Il porte un pantalon gris, une chemise blanche et des chaussures bleues.', need: ['pantalon:gris', 'chemise:blanc', 'chaussures:bleu'] }],
            g3: [{ text: 'Aujourd’hui, Sami est le gardien de but. Il porte un t-shirt vert foncé, un short noir et des chaussures blanches. Il ne porte pas de casquette parce qu’il n’y a pas de soleil.', need: ['tshirt:vert_fonce', 'short:noir', 'chaussures:blanc'], avoid: ['casquette'] },
              { text: 'Sami va au mariage de sa cousine. Il porte une chemise blanche, un pantalon bleu foncé et des chaussures noires. Il ne porte pas de chapeau.', need: ['chemise:blanc', 'pantalon:bleu_fonce', 'chaussures:noir'], avoid: ['chapeau'] }] } }),
        S('fin', 'pick', 'Qui est-ce ?', 6, { core: true, goal: 'End check: only one person fits every detail.',
          rounds: {
            k: [[{ text: 'une robe rose', opts: [P('ines', ['robe:rose']), P('ines', ['robe:bleu']), P('ines', ['pull:rose', 'pantalon:bleu'])], ans: 0, say: 'Elle porte une robe rose.' }],
              [{ text: 'un pull vert', opts: [P('ines', ['pull:vert', 'pantalon:bleu']), P('ines', ['pull:rouge', 'pantalon:bleu']), P('ines', ['robe:vert'])], ans: 0, say: 'Elle porte un pull vert.' }]],
            g1: [[{ text: 'Elle porte une jupe verte et un pull blanc.', opts: [P('ines', ['jupe:vert', 'pull:blanc']), P('ines', ['jupe:vert', 'pull:rouge']), P('ines', ['jupe:rouge', 'pull:blanc'])], ans: 0, say: 'Elle porte une jupe verte et un pull blanc.' }],
              [{ text: 'Elle porte une robe jaune et des bottes noires.', opts: [P('ines', ['robe:jaune', 'bottes:noir']), P('ines', ['robe:jaune', 'chaussures:noir']), P('ines', ['robe:bleu', 'bottes:noir'])], ans: 0, say: 'Elle porte une robe jaune et des bottes noires.' }]],
            g2: [[{ text: 'Elle porte un pull gris, une jupe noire et des bottes rouges.', opts: [P('ines', ['pull:gris', 'jupe:noir', 'bottes:rouge']), P('ines', ['pull:gris', 'jupe:noir', 'chaussures:rouge']), P('ines', ['pull:gris', 'jupe:rouge', 'bottes:rouge']), P('ines', ['pull:noir', 'jupe:gris', 'bottes:rouge'])], ans: 0, say: 'Elle porte un pull gris, une jupe noire et des bottes rouges.' }],
              [{ text: 'Elle porte une robe bleue, un chapeau jaune et des sandales blanches.', opts: [P('ines', ['robe:bleu', 'chapeau:jaune', 'sandales:blanc']), P('ines', ['robe:bleu', 'bonnet:jaune', 'sandales:blanc']), P('ines', ['robe:bleu', 'chapeau:jaune', 'chaussures:blanc']), P('ines', ['robe:jaune', 'chapeau:bleu', 'sandales:blanc'])], ans: 0, say: 'Elle porte une robe bleue, un chapeau jaune et des sandales blanches.' }]],
            g3: [[{ text: 'La cliente porte un manteau violet. Elle ne porte pas de chapeau, mais elle porte une écharpe jaune et des bottes noires.', opts: [P('ines', ['pantalon:bleu', 'manteau:violet', 'echarpe:jaune', 'bottes:noir']), P('ines', ['pantalon:bleu', 'manteau:violet', 'chapeau:jaune', 'bottes:noir']), P('ines', ['pantalon:bleu', 'manteau:violet', 'echarpe:jaune', 'chaussures:noir']), P('ines', ['pantalon:bleu', 'manteau:bleu', 'echarpe:jaune', 'bottes:noir'])], ans: 0, say: 'Elle porte un manteau violet, une écharpe jaune et des bottes noires.' }],
              [{ text: 'La cliente porte une robe turquoise et des sandales beiges. Elle a un chapeau, mais elle n’a pas de lunettes de soleil.', opts: [P('ines', ['robe:turquoise', 'sandales:beige', 'chapeau:blanc']), P('ines', ['robe:turquoise', 'sandales:beige', 'chapeau:blanc', 'lunettes:noir']), P('ines', ['robe:turquoise', 'chaussures:beige', 'chapeau:blanc']), P('ines', ['robe:vert', 'sandales:beige', 'chapeau:blanc'])], ans: 0, say: 'Elle porte une robe turquoise, des sandales beiges et un chapeau.' }]]
          } })
      ],
      short: ['warm', 'intro', 'lettre', 'questions', 'fin'],
      extensions: [
        S('x-accord', 'sort', 'Masculin ou féminin ?', 10, { gen: 'sortAccord', instr: { all: 'Range chaque groupe du nom.' } }),
        S('x-qui', 'questions', 'Qui fait quoi ?', 8, { texts: { all: [{ text: 'Madame Lila range les robes. Inès essaie un chapeau. Sami cherche des bottes.', qs: [{ q: 'Qui essaie un chapeau ?', kind: 'who', pics: ['ines', 'lila', 'sami'], ans: 0 }, { q: 'Qui range les robes ?', kind: 'who', pics: ['sami', 'lila', 'ines'], ans: 1 }, { q: 'Qui cherche des bottes ?', kind: 'who', pics: ['lila', 'ines', 'sami'], ans: 2 }] }] }, tutor: { en: 'Like the Alphabétik “Indique quel personnage fait chaque action” questions.' } }),
        S('x-agree', 'pick', 'La bonne terminaison', 8, { gen: 'pickAgree' })
      ]
    },
    // ------------------------------------------------------------ 1.4
    {
      id: 'u1l4', purpose: 'create', title: 'Le défilé du quartier',
      mission: { fr: 'C’est le défilé ! Crée une tenue pour un ami et explique ton choix.', en: 'Madame Lila is holding a mini fashion show. The student designs an outfit for someone else, saves its catalogue card to the bookshelf, and explains a preference with « Je préfère… (parce que…) ».' },
      story: { start: 'Madame Lila prepares a little fashion show on the square.', problem: 'The models (Sami, Inès, Monsieur Karim…) have nothing to wear yet.', outcome: 'Everyone walks the runway; each outfit card goes into the catalogue on the bookshelf.' },
      speaking: { en: 'Explain a choice with « Je préfère… » (and « parce que… » when ready).', frames: ['J’aime ___ !', 'Je préfère ___.', 'Je préfère le pull rouge.', 'Je préfère le pull rouge parce que c’est ma couleur préférée.'] },
      reading: 'Read outfit cards to find the right model; read back your own card.',
      featured: { fr: 'Je préfère…', en: 'I prefer…' },
      newWords: ['je préfère', 'le défilé', 'parce que (Gr 2–3)'],
      review: ['Elle porte… / Il porte…', 'colours including clair / foncé'],
      endCheck: 'Creates an outfit card, reads it back and gives one reason with « Je préfère… ».',
      hands: 'Mini runway: lay a strip of paper on the floor. The student walks it while you describe their real clothes, then swap.',
      outcome: { scene: { bg: 'place', people: [{ who: 'sami', x: 250, expr: 'joie' }, { who: 'self', x: 500, expr: 'joie' }, { who: 'lila', x: 760, expr: 'joie' }] },
        cap: { k: ['Bravo ! Le défilé !'], g1: ['Le défilé est super !'], g2: ['Tout le monde applaudit. Ta fiche est dans le catalogue !'], g3: ['Les voisins applaudissent chaque tenue. Madame Lila range ta fiche dans le grand catalogue de la boutique. Tu peux la relire dans ta bibliothèque.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : elle porte…', 5, { core: true, pics: [P('ines', ['robe:violet', 'chapeau:blanc', 'chaussures:noir'])],
          frames: { 0: 'Une robe !', 1: 'Elle porte ___.', 2: 'Elle porte une robe violette.', 3: 'Elle porte une robe violette, un chapeau blanc et des chaussures noires.' },
          tutor: { fr: 'Tu te souviens ? Qu’est-ce que la cliente mystère porte ?', en: 'Retrieval from La cliente mystère.', answers: ['Elle porte une robe violette.'] } }),
        S('intro', 'story', 'Le défilé', 6, { core: true, scene: { bg: 'place', people: [{ who: 'lila', x: 250 }, { who: 'sami', x: 520, outfit: [], expr: 'inquiet' }, { who: 'karim', x: 780, outfit: [], expr: 'surpris' }] },
          cap: { k: ['Le défilé !', 'Vite, des vêtements !'], g1: ['C’est le défilé ! Sami n’a pas de tenue.', 'Monsieur Karim n’a pas de vêtements pour le défilé !'],
            g2: ['Aujourd’hui, il y a un défilé sur la place. Mais Sami et Monsieur Karim n’ont pas de tenue ! Madame Lila a besoin d’aide pour créer les tenues.', 'Madame Lila organise un défilé. Les mannequins attendent. Qui va créer les tenues ?'],
            g3: ['Madame Lila organise un petit défilé sur la place du quartier. Les mannequins sont prêts : Sami, Inès et même Monsieur Karim ! Mais ils n’ont pas encore de tenue. Madame Lila te demande de créer une tenue et d’écrire une fiche pour le catalogue.', 'Le défilé commence dans une heure. Madame Lila a une idée : chaque mannequin aura une tenue unique. C’est toi qui choisis les vêtements et les couleurs. Ensuite, tu écris la fiche qui explique la tenue.'] } }),
        S('fiches', 'pick', 'Les fiches du défilé', 8, { core: true, goal: 'Read a catalogue card and find the model.',
          rounds: {
            k: [[{ text: 'un pull orange', opts: [P('sami', ['pull:orange', 'pantalon:bleu']), P('sami', ['pull:vert', 'pantalon:bleu'])], ans: 0, say: 'Il porte un pull orange.' }]],
            g1: [[{ text: 'Sami porte un pull orange et un short bleu.', opts: [P('sami', ['pull:orange', 'short:bleu']), P('sami', ['pull:orange', 'pantalon:bleu']), P('sami', ['pull:bleu', 'short:orange'])], ans: 0, say: 'Sami porte un pull orange et un short bleu.' }]],
            g2: [[{ text: 'Sami porte une chemise jaune, un pantalon vert et une casquette jaune.', opts: [P('sami', ['chemise:jaune', 'pantalon:vert', 'casquette:jaune']), P('sami', ['chemise:jaune', 'pantalon:vert', 'chapeau:jaune']), P('sami', ['chemise:vert', 'pantalon:jaune', 'casquette:jaune'])], ans: 0, say: 'Sami porte une chemise jaune, un pantalon vert et une casquette jaune.' }]],
            g3: [[{ text: 'Pour le défilé, Sami porte un manteau gris foncé et une écharpe rouge. Il ne porte pas de bonnet, mais il porte des bottes noires.', opts: [P('sami', ['pantalon:noir', 'manteau:gris_fonce', 'echarpe:rouge', 'bottes:noir']), P('sami', ['pantalon:noir', 'manteau:gris_fonce', 'echarpe:rouge', 'bonnet:rouge', 'bottes:noir']), P('sami', ['pantalon:noir', 'manteau:gris', 'echarpe:rouge', 'bottes:noir']), P('sami', ['pantalon:noir', 'manteau:gris_fonce', 'echarpe:rouge', 'chaussures:noir'])], ans: 0, say: 'Il porte un manteau gris foncé, une écharpe rouge et des bottes noires.' }]]
          } }),
        S('creer', 'create', 'Crée une tenue', 12, { core: true, kind: 'outfit', who: 'sami', people: ['sami', 'ines', 'karim', 'lila', 'self'], save: 'design', bookTitle: 'Ma fiche de mode',
          prompt: { k: 'Choisis des vêtements pour ton ami.', g1: 'Crée une tenue pour le défilé.', g2: 'Choisis un mannequin. Crée sa tenue pour le défilé.', g3: 'Choisis un mannequin et crée une tenue unique. Ta fiche ira dans le catalogue.' },
          tutor: { fr: 'Pour qui ? Qu’est-ce qu’il porte ?', en: 'Open task: any outfit is right. The card text is written from the student’s choices, so it always matches the picture.', follow: 'Pourquoi tu as choisi cette couleur ?' } }),
        S('runway', 'offscreen', 'Le défilé !', 8, { icon: 'bouge', title: 'Le défilé !', student: 'Marche comme un mannequin !',
          tutor: { fr: 'Et voici… ! Elle porte… !', en: 'Make a runway. Announce the student like a host using their real clothes; then they announce you.', answers: ['Et voici Madame… ! Elle porte un pull bleu.'] } }),
        S('prefere', 'speak', 'Je préfère…', 10, { core: true, from: 'design',
          frames: { 0: 'J’aime ___ !', 1: 'Je préfère ___.', 2: 'Je préfère le pull rouge.', 3: 'Je préfère le pull rouge parce que c’est ma couleur préférée.' },
          tutor: { fr: 'Qu’est-ce que tu préfères dans ta tenue ? Pourquoi ?', en: 'Speaking goal of the lesson. Accept any sensible preference; for Gr 2–3 push for « parce que… ».', answers: ['Je préfère les bottes.', 'Je préfère la robe parce que c’est violet.', 'Je préfère le chapeau parce qu’il fait soleil.'], alt: '« J’aime mieux… » is also natural.' } }),
        S('karim', 'dress', 'Une demande spéciale', 10, { who: 'karim', note: true, goal: 'Several outfits are correct: any red item + a hat.',
          wardrobe: ['pull:rouge', 'tshirt:rouge', 'chemise:bleu', 'pantalon:rouge', 'pantalon:marron', 'chapeau:noir', 'chapeau:jaune', 'casquette:vert', 'chaussures:marron', 'bottes:noir'],
          clues: { k: [{ text: 'un chapeau', need: ['chapeau'] }],
            g1: [{ text: 'Monsieur Karim voudrait un chapeau et un vêtement rouge.', need: ['chapeau'], any: [['pull:rouge', 'tshirt:rouge', 'pantalon:rouge']] }],
            g2: [{ text: 'Monsieur Karim voudrait un chapeau. Il voudrait aussi quelque chose de rouge. Choisis !', need: ['chapeau'], any: [['pull:rouge', 'tshirt:rouge', 'pantalon:rouge']], min: 3 }],
            g3: [{ text: 'Monsieur Karim aime le rouge, mais il n’aime pas les casquettes. Il voudrait un chapeau et au moins un vêtement rouge. Le reste, c’est toi qui choisis !', need: ['chapeau'], any: [['pull:rouge', 'tshirt:rouge', 'pantalon:rouge']], avoid: ['casquette'], min: 3 }] },
          tutor: { en: 'Open within constraints: red sweater OR red T-shirt OR red pants are all correct.', fr: 'Il porte quoi ? C’est rouge ?' } }),
        S('fin', 'build', 'Ma phrase de styliste', 5, { core: true, goal: 'End check: build and read a preference sentence.',
          sentences: { k: [{ tiles: ['J’aime', 'la robe rose.'], pic: { item: 'robe:rose' } }, { tiles: ['J’aime', 'le chapeau vert.'], pic: { item: 'chapeau:vert' } }],
            g1: [{ tiles: ['Je préfère', 'la robe', 'rose.'], pic: { item: 'robe:rose' } }, { tiles: ['Je préfère', 'les bottes', 'jaunes.'], pic: { item: 'bottes:jaune' } }],
            g2: [{ tiles: ['Sami', 'porte', 'un pull orange', 'et', 'un short bleu.'], distract: ['une robe'] }, { tiles: ['Je préfère', 'le chapeau noir', 'pour', 'Monsieur Karim.'] }],
            g3: [{ tiles: ['Je préfère', 'les bottes rouges', 'parce qu’elles sont', 'très belles.'] }, { tiles: ['Inès', 'porte', 'une robe turquoise', 'parce qu’il fait chaud.'] }] } })
      ],
      short: ['warm', 'fiches', 'creer', 'prefere', 'fin'],
      extensions: [
        S('x-creer2', 'create', 'Une deuxième fiche', 10, { kind: 'outfit', who: 'ines', people: ['ines', 'lila', 'karim', 'self'], bookTitle: 'Ma fiche de mode', prompt: { all: 'Crée une tenue pour une autre personne.' } }),
        S('x-devine', 'speak', 'Devine la tenue', 8, { guess: { all: [P('sami', ['pull:orange', 'short:bleu']), P('sami', ['pull:orange', 'pantalon:bleu']), P('sami', ['tshirt:vert', 'short:bleu'])] },
          frames: { all: 'Est-ce qu’il porte ___ ?' }, tutor: { fr: 'J’ai choisi une tenue secrète. Pose-moi des questions !', en: 'Secret outfit shown in this drawer only.' } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
