/* UNIT 4 — On s’habille pour sortir (weather board on the town square) */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const S = (id, type, title, min, o) => Object.assign({ id, type, title, min }, o || {});
  const RAIN = ['bottes', 'impermeable', 'parapluie'];
  const COLD = ['manteau', 'bonnet', 'echarpe', 'gants', 'pull'];
  const HOT = ['short', 'tshirt', 'sandales', 'casquette', 'chapeau', 'lunettes', 'robe'];
  const WARD = ['tshirt:rouge', 'short:bleu', 'pull:vert', 'pantalon:marron', 'manteau:bleu_fonce', 'impermeable:jaune', 'bottes:rouge', 'sandales:jaune', 'chaussures:blanc', 'bonnet:violet', 'echarpe:rose', 'gants:vert', 'casquette:orange', 'parapluie:bleu', 'lunettes:noir', 'maillot:turquoise'];

  ARA.curriculum.addUnit({
    n: 4, loc: 'place', host: 'sami', title: 'On s’habille pour sortir', place: 'La place du quartier', en: 'Getting dressed to go out',
    goal: 'Connect clothing to weather, seasons, activities and preferences. Pack a bag, spot something missing, and explain a choice. Several outfits can be correct: boots or a raincoat are both good answers in the rain.',
    school: 'Science K: weather (K-ESS2-1). Writing/speaking an opinion with a reason: « Je préfère… parce que… » (W.K.1, W.1.1, SL.1.6).'
  }, [
    // ------------------------------------------------------------ 4.1
    {
      id: 'u4l1', purpose: 'discover', title: 'Quel temps fait-il ?',
      mission: { fr: 'Sami regarde la météo sur la place. Quels vêtements pour chaque temps ?', en: 'At the weather board on the square, sort clothes by weather (hot, cold, rain, snow), read short weather sentences and say what to wear.' },
      story: { start: 'Sami wants to play outside all week.', problem: 'The weather changes every day and his clothes are all in one pile.', outcome: 'Sami has the right clothes ready for every kind of weather.' },
      speaking: { en: 'Say the weather and what you wear.', frames: ['Froid !', 'Il fait ___.', 'Il fait froid. Je porte un manteau.', 'Il fait froid, alors je porte un manteau et une écharpe.'] },
      reading: 'Read weather sentences (Il pleut, Il neige, Il fait chaud / froid / beau) and a short forecast.',
      featured: { fr: 'Quel temps fait-il ? Il fait… / Il pleut. / Il neige.', en: 'What is the weather like?' },
      newWords: ['il pleut', 'il neige', 'il fait chaud / froid', 'la météo'],
      review: ['clothing and colours (boutique)', 'Je porte…'],
      endCheck: 'Reads a weather sentence and chooses a sensible garment; says « Il fait… Je porte… ».',
      hands: 'Weather mime: you show a weather card (sun, rain, snow); the student mimes putting on the right clothes and says it.',
      outcome: { scene: { bg: 'place', weather: 'soleil', people: [{ who: 'sami', x: 650, expr: 'joie', outfit: ['tshirt:orange', 'short:bleu', 'casquette:rouge', 'sandales:jaune'] }, { who: 'self', x: 330, expr: 'joie' }] },
        cap: { k: ['Il fait beau !'], g1: ['Il fait beau. Sami porte un short.'], g2: ['Sami est prêt pour toute la semaine : soleil, pluie ou neige !'], g3: ['Grâce à toi, Sami a rangé ses vêtements par temps. Aujourd’hui, il fait beau : il met sa casquette et il court au parc.'] } },
      steps: [
        S('warm', 'speak', 'Qu’est-ce que tu portes ?', 5, { core: true, scene: { bg: 'place', people: [{ who: 'self', x: 500 }] }, frames: { 0: '___ !', 1: 'Je porte ___.', 2: 'Je porte un pull bleu.', 3: 'Aujourd’hui, je porte un pull bleu parce qu’il fait frais.' }, tutor: { fr: 'Qu’est-ce que tu portes aujourd’hui ? Il fait chaud ou froid dehors ?', en: 'Retrieval from the boutique unit, linked to today’s real weather.' } }),
        S('intro', 'story', 'La météo de la semaine', 5, { core: true, scene: { bg: 'place', weather: 'pluie', people: [{ who: 'sami', x: 650, expr: 'inquiet' }, { who: 'self', x: 330 }] },
          cap: { k: ['Il pleut !', 'Oh, il pleut !'], g1: ['Il pleut ! Sami veut jouer dehors.', 'Sami regarde la météo. Il pleut !'],
            g2: ['Sami veut jouer dehors toute la semaine. Mais le temps change chaque jour ! Ses vêtements sont tous mélangés.', 'Sami regarde le panneau de la météo sur la place. Lundi, il pleut. Mardi, il neige ! Que faut-il porter ?'],
            g3: ['Cette semaine, Sami veut jouer dehors chaque jour. Il regarde le panneau de la météo sur la place : pluie, neige, soleil… Le temps change tout le temps ! Dans sa chambre, ses vêtements forment une montagne. Il faut les trier.', 'Sur la place, un grand panneau annonce la météo de la semaine. Sami soupire : « Qu’est-ce que je vais porter ? » Tu lui proposes de trier ses vêtements selon le temps.'] } }),
        S('tri', 'sort', 'Chaud, froid ou pluie ?', 10, { core: true, gen: 'sortWeather', instr: { k: 'Range les vêtements.', g1: 'Pour quel temps ?', g2: 'Range chaque vêtement selon le temps.', g3: 'Lis les étiquettes. Pour quel temps porte-t-on chaque vêtement ?' },
          tutor: { en: 'Several answers can be right (boots for rain AND snow). The sort accepts any sensible weather. Ask why.', fr: 'Pourquoi tu mets les bottes ici ?', answers: ['Les bottes, c’est pour la pluie.', 'Il fait froid : je mets le bonnet.'] } }),
        S('mime', 'offscreen', 'La météo mimée', 8, { icon: 'bouge', title: 'On mime la météo !', student: 'Il pleut ! Il neige ! Il fait chaud !',
          tutor: { fr: 'Il neige ! Mets ton bonnet ! … Il fait chaud ! Enlève ton manteau !', en: 'Act out the weather and the clothes; then the student calls the weather.', answers: ['Il pleut ! J’ouvre mon parapluie.'] } }),
        S('lire', 'pick', 'Lis la météo', 10, { core: true, goal: 'Read the weather; several items could be sensible but only one is offered as right here.',
          rounds: {
            k: [[{ text: 'Il pleut.', opts: ['parapluie:bleu', 'lunettes:noir', 'sandales:jaune'], ans: 0, say: 'Il pleut. Je prends un parapluie.' }, { text: 'Il neige.', opts: ['bonnet:rouge', 'maillot:bleu', 'sandales:rose'], ans: 0, say: 'Il neige. Je porte un bonnet.' }],
              [{ text: 'Il fait chaud.', opts: ['short:vert', 'manteau:gris', 'gants:noir'], ans: 0, say: 'Il fait chaud. Je porte un short.' }, { text: 'Il fait froid.', opts: ['echarpe:violet', 'maillot:rose', 'sandales:blanc'], ans: 0, say: 'Il fait froid. Je porte une écharpe.' }]],
            g1: [[{ text: 'Il pleut. Sami va à l’école.', opts: ['bottes:jaune', 'sandales:jaune', 'casquette:jaune'], ans: 0, say: 'Il porte des bottes.' }, { text: 'Il fait très chaud. Inès va à la piscine.', opts: ['maillot:turquoise', 'manteau:turquoise', 'bonnet:turquoise'], ans: 0, say: 'Elle porte un maillot de bain.' }],
              [{ text: 'Il neige. Sami joue dehors.', opts: ['gants:rouge', 'lunettes:rouge', 'short:rouge'], ans: 0, say: 'Il porte des gants.' }, { text: 'Il fait beau. Inès va au parc.', opts: ['casquette:bleu', 'bottes:bleu', 'gants:bleu'], ans: 0, say: 'Elle porte une casquette.' }]],
            g2: [[{ text: 'Aujourd’hui, il fait très froid. Il neige depuis ce matin. Sami veut faire un bonhomme de neige.', opts: ['gants:vert', 'sandales:vert', 'lunettes:vert'], ans: 0, say: 'Il faut des gants parce qu’il neige.' }, { text: 'Le soleil brille et il fait chaud. Inès va au parc avec ses amis.', opts: ['casquette:rose', 'manteau:rose', 'echarpe:rose'], ans: 0, say: 'Elle porte une casquette.' }],
              [{ text: 'Il pleut beaucoup ce matin. Sami marche jusqu’au marché.', opts: ['impermeable:jaune', 'maillot:jaune', 'sandales:jaune'], ans: 0, say: 'Il porte un imperméable.' }, { text: 'Il fait frais ce soir, mais il ne pleut pas.', opts: ['pull:bleu', 'maillot:bleu', 'parapluie:bleu'], ans: 0, say: 'Je porte un pull.' }]],
            g3: [[{ text: 'Ce matin, la météo annonce de la pluie toute la journée. Inès doit marcher longtemps pour aller chez sa grand-mère. Elle ne veut pas avoir les pieds mouillés.', opts: ['bottes:violet', 'sandales:violet', 'chaussures:violet', 'casquette:violet'], ans: 0, say: 'Elle choisit des bottes parce qu’elle ne veut pas avoir les pieds mouillés.' }, { text: 'Dimanche, il fera très chaud. Sami ira à la plage avec son oncle. Il veut nager dans la mer et jouer au soleil.', opts: ['maillot:orange', 'manteau:orange', 'echarpe:orange', 'gants:orange'], ans: 0, say: 'Il prend un maillot de bain parce qu’il veut nager.' }],
              [{ text: 'Il neige depuis deux jours et le vent souffle fort. Sami veut aider Monsieur Paul à déneiger le parc. Il a déjà son manteau et son bonnet.', opts: ['gants:noir', 'bonnet:noir', 'sandales:noir', 'lunettes:noir'], ans: 0, say: 'Il lui manque des gants.' }, { text: 'Le soleil brille très fort sur la place. Inès a mal aux yeux.', opts: ['lunettes:rose', 'bottes:rose', 'gants:rose', 'echarpe:rose'], ans: 0, say: 'Elle met des lunettes de soleil.' }]]
          } }),
        S('parle', 'speak', 'Il fait… Je porte…', 10, { core: true, scene: { bg: 'place', weather: 'neige', people: [{ who: 'self', x: 500, outfit: ['manteau:violet', 'bonnet:rouge', 'echarpe:jaune', 'bottes:noir'] }] },
          frames: { 0: 'Froid !', 1: 'Il fait ___.', 2: 'Il neige. Je porte un manteau.', 3: 'Il neige, alors je porte un manteau, un bonnet et une écharpe.' }, tutor: { fr: 'Quel temps fait-il ? Qu’est-ce que tu portes ?', en: 'Speaking goal: weather + clothes.', answers: ['Il neige.', 'Il fait froid. Je porte un bonnet.'] } }),
        S('semaine', 'questions', 'La météo de la semaine', 10, { goal: 'Harder: read a forecast and answer.',
          texts: {
            k: [{ text: 'Il neige.', qs: [{ q: 'Qu’est-ce que je porte ?', pics: ['bonnet:bleu', 'short:bleu', 'maillot:bleu'], ans: 0 }] }],
            g1: [{ text: 'Lundi, il pleut. Mardi, il fait beau.', qs: [{ q: 'Quel jour faut-il un parapluie ?', opts: ['lundi', 'mardi'], ans: 0 }, { q: 'Mardi, il pleut.', kind: 'vf', ans: false }] }],
            g2: [{ text: 'Lundi, il neige. Mardi, il pleut. Mercredi, il fait chaud et il y a du soleil.', qs: [{ q: 'Quel jour Sami porte-t-il un short ?', opts: ['mercredi', 'lundi', 'mardi'], ans: 0 }, { q: 'Quel jour faut-il des gants ?', opts: ['lundi', 'mercredi', 'mardi'], ans: 0 }, { q: 'Touche la phrase qui parle de la pluie.', kind: 'evidence', ev: 1 }] }],
            g3: [{ text: 'Voici la météo de la semaine. Lundi, il fera froid, mais il ne neigera pas. Mardi, il pleuvra toute la journée. Mercredi, le soleil reviendra et il fera chaud. Jeudi, il neigera dans l’après-midi.', qs: [{ q: 'Quel jour Sami peut-il porter des sandales ?', opts: ['mercredi', 'mardi', 'jeudi'], ans: 0 }, { q: 'Pourquoi Sami prend-il son parapluie mardi ?', kind: 'inference', opts: ['Il pleuvra toute la journée.', 'Il fera chaud.', 'Il neigera.'], ans: 0 }, { q: 'Touche la phrase qui annonce la neige.', kind: 'evidence', ev: 4 }] }]
          }, tutor: { en: 'Gr 3 text uses the futur simple (il fera, il pleuvra) for recognition only; the speaking stays in the present.' } }),
        S('maths', 'math', 'Le temps et l’heure', 8, { core: true, problems: { k: ['meteo:0', 'meteo:0'], g1: ['meteo:1', 'meteo:1'], g2: ['meteo:2', 'meteo:2'], g3: ['meteo:3', 'meteo:3'] },
          goal: 'Math in this place: work on the picture, answer, then say how you know.', done: 'Bravo ! Sami est prêt à sortir.',
          tutor: { en: 'Before going out: count the sunny days of the week (K) · read the clock to the hour and half hour (Gr 1) · to five minutes (Gr 2) · how long the walk takes (Gr 3).', hands: 'A real clock or a paper plate clock; move the hands together.' } }),
        S('fin', 'build', 'Ma phrase météo', 5, { core: true,
          sentences: { k: [{ tiles: ['Il pleut.'], pic: { item: 'parapluie:bleu' } }, { tiles: ['Il neige.'], pic: { item: 'bonnet:rouge' } }],
            g1: [{ tiles: ['Il fait froid.', 'Je porte', 'un manteau.'], pic: { item: 'manteau:bleu' } }, { tiles: ['Il pleut.', 'Je porte', 'des bottes.'], pic: { item: 'bottes:jaune' } }],
            g2: [{ tiles: ['Il fait chaud,', 'alors', 'Sami porte', 'un short.'], pic: { item: 'short:bleu' } }, { tiles: ['Il neige,', 'alors', 'je mets', 'mes gants.'], pic: { item: 'gants:vert' } }],
            g3: [{ tiles: ['Quand il pleut,', 'je porte', 'un imperméable', 'parce que', 'je veux rester au sec.'] }, { tiles: ['Aujourd’hui,', 'il fait froid,', 'mais', 'il ne neige pas.'] }] } })
      ],
      short: ['warm', 'intro', 'tri', 'lire', 'maths', 'fin'],
      extensions: [
        S('x-tri', 'sort', 'Encore la météo', 8, { gen: 'sortWeather', instr: { all: 'Pour quel temps ?' } }),
        S('x-cherche', 'pick', 'Le bon vêtement', 6, { gen: 'pickColor', opt: { rounds: 3, nouns: ['manteau', 'bonnet', 'echarpe', 'bottes', 'impermeable'] } })
      ]
    },
    // ------------------------------------------------------------ 4.2
    {
      id: 'u4l2', purpose: 'task', title: 'Le sac de Sami',
      mission: { fr: 'Sami part en sortie. Remplis son sac avec la liste, puis trouve ce qui manque dans le sac d’Inès.', en: 'Pack Sami’s bag for an outing from a written list, then spot what is missing in Inès’s bag and say « Il me manque… ».' },
      story: { start: 'The class is going on outings: the pool and the snowy park.', problem: 'Sami always forgets something, and Inès’s bag is half-empty.', outcome: 'Both bags are complete and the friends leave on time.' },
      speaking: { en: 'Say what you put in the bag and what is missing.', frames: ['Maillot !', 'Je mets ___.', 'Je mets un maillot de bain dans le sac.', 'Je mets un maillot de bain dans le sac, mais il me manque une serviette.'] },
      reading: 'Read a packing list with quantities and pairs (« deux paires de chaussettes »).',
      featured: { fr: 'Je mets… dans le sac. / Il me manque…', en: 'I put… in the bag. / I am missing…' },
      newWords: ['le sac', 'mettre (je mets)', 'une paire de…'],
      review: ['Il manque… (market)', 'weather words'],
      endCheck: 'Packs a new list exactly, including a pair, and names what is missing in a bag.',
      hands: 'Pack a real backpack with clothes or cards from a list you write together; secretly remove one item for the student to find.',
      outcome: { scene: { bg: 'place', weather: 'soleil', people: [{ who: 'sami', x: 640, expr: 'joie', outfit: ['tshirt:orange', 'short:bleu', 'sacados:vert'] }, { who: 'ines', x: 360, expr: 'joie', outfit: ['tshirt:rose', 'pantalon:bleu', 'sacados:violet'] }] },
        cap: { k: ['Les sacs sont prêts !'], g1: ['Les sacs sont prêts. On part !'], g2: ['Sami et Inès ont tout. Ils partent à l’heure !'], g3: ['Les deux sacs sont complets. Pour une fois, Sami n’a rien oublié ! Les amis partent à l’heure, contents.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : quel temps fait-il ?', 5, { core: true, scene: { bg: 'place', weather: 'pluie', people: [{ who: 'sami', x: 500, outfit: ['impermeable:jaune', 'bottes:rouge'] }] }, frames: { 0: 'Pluie !', 1: 'Il pleut.', 2: 'Il pleut. Sami porte des bottes.', 3: 'Il pleut, alors Sami porte un imperméable et des bottes.' }, tutor: { fr: 'Quel temps fait-il ? Qu’est-ce que Sami porte ?', en: 'Retrieval from Quel temps fait-il ?' } }),
        S('intro', 'story', 'Le sac vide', 5, { core: true, scene: { bg: 'place', people: [{ who: 'sami', x: 640, expr: 'inquiet' }, { who: 'self', x: 330 }], items: [{ spec: 'sacados:vert', x: 460, y: 380, w: 110 }] },
          cap: { k: ['Le sac est vide !'], g1: ['Sami va à la piscine. Son sac est vide !'], g2: ['Demain, la classe va à la piscine. Sami a une liste, mais son sac est vide. Aide-le !'], g3: ['Demain matin, la classe de Sami part à la piscine, puis au parc. Sami oublie toujours quelque chose. Cette fois, son enseignante lui a donné une liste. Lis-la bien et remplis son sac.'] } }),
        S('sac', 'pack', 'Remplis le sac', 12, { core: true, mode: 'list', listTitle: { all: 'Le sac de Sami' }, extraShelf: ['manteau', 'bonnet'],
          lists: { k: [['maillot#1', 'tshirt#2'], ['short#1', 'casquette#1']], g1: [['maillot#1', 'tshirt#2', 'chaussettes#1'], ['short#2', 'casquette#1', 'tshirt#1']], g2: [['maillot#1', 'tshirt#2', 'chaussettes#2', 'casquette#1'], ['short#2', 'tshirt#3', 'sandales#1']], g3: [['maillot#1', 'tshirt#3', 'chaussettes#3', 'casquette#1'], ['short#2', 'tshirt#4', 'chaussettes#2', 'lunettes#1']] },
          tutor: { fr: 'Qu’est-ce que tu mets dans le sac ?', en: 'Pairs are counted as pairs: « deux paires de chaussettes » shows two pairs.' } }),
        S('vrai', 'offscreen', 'Un vrai sac', 8, { icon: 'objets', title: 'On fait un vrai sac !', student: 'Je mets… dans le sac.', tutor: { fr: 'Qu’est-ce que tu mets dans le sac ?', en: 'Pack a real backpack while the student narrates « Je mets… ».', answers: ['Je mets une casquette dans le sac.'] } }),
        S('manque', 'pack', 'Le sac d’Inès', 10, { core: true, mode: 'missing', opt: { items: ['tshirt', 'short', 'casquette', 'pull', 'maillot'] }, listTitle: { all: 'La liste d’Inès' }, prompt: { all: 'Qu’est-ce qui manque dans le sac d’Inès ?' } }),
        S('parle', 'speak', 'Je mets… / Il me manque…', 10, { pics: ['maillot:bleu', 'tshirt:rouge', 'casquette:jaune'], frames: { 0: 'Maillot !', 1: 'Je mets ___.', 2: 'Je mets un maillot de bain dans le sac.', 3: 'Je mets un maillot de bain dans le sac, mais il me manque une casquette.' }, tutor: { fr: 'Qu’est-ce que tu mets dans ton sac ? Qu’est-ce qui te manque ?', en: 'Speaking goal.' } }),
        S('neige', 'pack', 'Le sac pour la neige', 8, { mode: 'list', listTitle: { all: 'Pour la neige' },
          lists: { k: [['bonnet#1', 'echarpe#1']], g1: [['bonnet#1', 'gants#1', 'echarpe#1']], g2: [['bonnet#2', 'gants#2', 'chaussettes#2']], g3: [['bonnet#2', 'gants#3', 'chaussettes#4', 'echarpe#2']] }, extraShelf: ['maillot', 'sandales'] }),
        S('fin', 'pack', 'Un autre sac', 6, { core: true, mode: 'missing', opt: { items: ['pull', 'tshirt', 'bonnet', 'echarpe', 'short'] }, listTitle: { all: 'Le sac de Monsieur Paul' }, goal: 'End check.' })
      ],
      short: ['intro', 'sac', 'manque', 'parle', 'fin'],
      extensions: [
        S('x-sac', 'pack', 'Encore un sac', 8, { mode: 'missing', opt: { items: ['tshirt', 'short', 'casquette', 'pull'] } }),
        S('x-cmp', 'pack', 'Qui en a le plus ?', 6, { mode: 'compare' })
      ]
    },
    // ------------------------------------------------------------ 4.3
    {
      id: 'u4l3', purpose: 'read', title: 'Qu’est-ce qu’on porte ?',
      mission: { fr: 'Lis la météo et le programme. Habille Inès pour sa journée.', en: 'Read the forecast and the day’s plan, then dress Inès. Several outfits are right: boots, a raincoat or an umbrella all work in the rain — but not sandals!' },
      story: { start: 'Inès has a busy day: market, park and a visit.', problem: 'The weather report and her plans are written on the fridge; she is in a hurry.', outcome: 'Inès goes out dressed sensibly and stays dry and warm.' },
      speaking: { en: 'Explain why an outfit works.', frames: ['Bottes !', 'Elle porte ___.', 'Elle porte des bottes parce qu’il pleut.', 'Elle porte des bottes parce qu’il pleut, mais elle ne porte pas de sandales.'] },
      reading: 'Read a forecast + plan; combine weather and activity; accept several sensible outfits.',
      featured: { fr: 'parce que / parce qu’…', en: 'because' },
      newWords: ['parce que', 'mouillé', 'ne… pas de'],
      review: ['weather', 'clothes and colours', 'Il me manque…'],
      endCheck: 'Dresses the character sensibly for a new forecast and explains with « parce que » (or points to the weather word at K).',
      hands: 'Two students’ (or student vs tutor) outfits for the same forecast: both can be right — compare and explain.',
      outcome: { scene: { bg: 'place', weather: 'pluie', people: [{ who: 'ines', x: 500, outfitFrom: 'tenue', expr: 'joie' }] },
        cap: { k: ['Bravo !'], g1: ['Inès est prête !'], g2: ['Inès sort. Elle n’a ni froid ni les pieds mouillés. Bonne journée !'], g3: ['Inès sort de la maison. Grâce à ta lecture attentive, elle est habillée pour toute sa journée. Il y a plusieurs bonnes tenues, et tu en as choisi une.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : je mets…', 5, { core: true, pics: ['bonnet:rouge', 'gants:vert'], frames: { 0: 'Bonnet !', 1: 'Je mets ___.', 2: 'Je mets un bonnet dans le sac.', 3: 'Je mets un bonnet et des gants, mais il me manque une écharpe.' }, tutor: { fr: 'Qu’est-ce que tu mets dans ton sac pour la neige ?', en: 'Retrieval from Le sac de Sami.' } }),
        S('intro', 'story', 'Une journée chargée', 5, { core: true, scene: { bg: 'maison', weather: 'pluie', people: [{ who: 'ines', x: 500, expr: 'surpris', outfit: [] }] },
          cap: { k: ['Vite, Inès !'], g1: ['Inès est en retard. Que porter ?'], g2: ['Inès a une journée chargée. Sur le frigo, il y a la météo et son programme. Que va-t-elle porter ?'], g3: ['Ce matin, Inès s’est réveillée en retard. Sur le frigo, sa mère a laissé la météo et le programme de la journée. Inès te demande de l’aider à choisir ses vêtements, vite !'] } }),
        S('habille', 'dress', 'Habille Inès', 12, { core: true, who: 'ines', note: true, save: 'tenue', wardrobe: WARD, goal: 'Several outfits are accepted.',
          clues: {
            k: [{ text: 'Il pleut.', need: [], any: [RAIN], avoid: ['sandales', 'maillot', 'lunettes'], anyMsg: 'Il pleut ! Qu’est-ce qui protège de la pluie ?', avoidMsg: 'Hum… avec la pluie ?' }, { text: 'Il neige.', need: [], any: [COLD], avoid: ['sandales', 'maillot', 'short'], anyMsg: 'Il neige ! Il fait froid.' }],
            g1: [{ text: 'Il pleut. Inès va au marché.', need: [], any: [RAIN], avoid: ['sandales', 'maillot', 'lunettes'], min: 2 }, { text: 'Il neige. Inès joue dehors.', need: [], any: [COLD], avoid: ['sandales', 'maillot', 'short'], min: 2 }],
            g2: [{ text: 'Aujourd’hui, il pleut et il fait frais. Inès va au marché à pied. Elle ne veut pas avoir froid.', need: [], any: [RAIN, ['pull', 'manteau', 'impermeable']], avoid: ['sandales', 'maillot', 'short', 'lunettes'], min: 3 },
              { text: 'Il fait très chaud. Inès va au parc. Le soleil brille fort.', need: [], any: [['short', 'tshirt', 'robe'], ['casquette', 'chapeau', 'lunettes']], avoid: ['manteau', 'bonnet', 'gants', 'echarpe', 'bottes'], min: 2 }],
            g3: [{ text: 'Ce matin, il pleut fort, mais l’après-midi, il fera frais et sec. Inès va d’abord au marché, puis elle jouera au parc avec Sami. Elle n’aime pas les parapluies.', need: [], any: [['bottes', 'impermeable'], ['pull', 'manteau']], avoid: ['parapluie', 'sandales', 'maillot', 'short'], min: 3, avoidMsg: 'Relis : qu’est-ce qu’Inès n’aime pas ? Et le temps ?' },
              { text: 'Il neige depuis la nuit. Inès va faire un bonhomme de neige au parc avec Monsieur Paul. Elle a souvent froid aux mains et aux oreilles.', need: [], any: [['gants'], ['bonnet']], avoid: ['sandales', 'maillot', 'short', 'casquette'], min: 3, anyMsg: 'Relis : où a-t-elle souvent froid ?' }]
          },
          tutor: { fr: 'Qu’est-ce qu’Inès porte ? Pourquoi ?', en: 'Open within constraints: e.g. in rain, boots OR raincoat OR umbrella is accepted; sandals or a swimsuit are not.', answers: ['Elle porte des bottes parce qu’il pleut.', 'Elle porte un imperméable.'] } }),
        S('cours', 'offscreen', 'Le relais des vêtements', 8, { icon: 'bouge', title: 'Le relais des vêtements', student: 'Cours chercher le bon vêtement !', tutor: { fr: 'Il pleut ! Va chercher quelque chose pour la pluie !', en: 'Put clothing cards across the room. Call a weather; the student runs to bring a suitable card and says why.', answers: ['J’ai les bottes parce qu’il pleut.'] } }),
        S('questions', 'questions', 'Le programme d’Inès', 10, { core: true,
          texts: {
            k: [{ text: 'Il pleut.', qs: [{ q: 'Qu’est-ce qu’Inès prend ?', pics: ['parapluie:rouge', 'lunettes:rouge', 'maillot:rouge'], ans: 0 }] }],
            g1: [{ text: 'Il pleut. Inès va au marché.', qs: [{ q: 'Où va Inès ?', opts: ['au marché', 'au parc', 'à la piscine'], ans: 0 }, { q: 'Il fait beau.', kind: 'vf', ans: false }] }],
            g2: [{ text: 'Aujourd’hui, il pleut et il fait frais. Inès va au marché à pied. Elle ne veut pas avoir froid.', qs: [{ q: 'Comment Inès va-t-elle au marché ?', opts: ['à pied', 'en bus', 'à vélo'], ans: 0 }, { q: 'Pourquoi Inès prend-elle un pull ?', kind: 'inference', opts: ['Elle ne veut pas avoir froid.', 'Il fait chaud.', 'Elle va nager.'], ans: 0 }, { q: 'Touche la phrase qui parle du temps.', kind: 'evidence', ev: 0 }] }],
            g3: [{ text: 'Ce matin, il pleut fort, mais l’après-midi, il fera frais et sec. Inès va d’abord au marché, puis elle jouera au parc avec Sami. Elle n’aime pas les parapluies.', qs: [{ q: 'Où va Inès en premier ?', opts: ['au marché', 'au parc', 'chez Sami'], ans: 0 }, { q: 'Pourquoi Inès choisit-elle des bottes et pas un parapluie ?', kind: 'inference', opts: ['Elle n’aime pas les parapluies.', 'Il fait chaud.', 'Elle va nager.'], ans: 0 }, { q: 'Touche la phrase qui dit le temps de l’après-midi.', kind: 'evidence', ev: 0 }] }]
          } }),
        S('parle', 'speak', 'Parce que…', 10, { core: true, scene: { bg: 'place', weather: 'pluie', people: [{ who: 'ines', x: 500, outfitFrom: 'tenue' }] },
          frames: { 0: 'Bottes !', 1: 'Elle porte ___.', 2: 'Elle porte des bottes parce qu’il pleut.', 3: 'Elle porte des bottes parce qu’il pleut, mais elle ne porte pas de sandales.' },
          tutor: { fr: 'Pourquoi Inès porte-t-elle ça ?', en: 'Speaking goal: reason with parce que. Any sensible reason counts.', answers: ['Parce qu’il pleut.', 'Elle porte un imperméable parce qu’il pleut.'] } }),
        S('sami', 'dress', 'Et Sami ?', 10, { who: 'sami', note: true, wardrobe: WARD,
          clues: { k: [{ text: 'Il fait chaud.', need: [], any: [HOT], avoid: ['manteau', 'bonnet', 'gants', 'echarpe'] }], g1: [{ text: 'Il fait chaud. Sami va à la piscine.', need: ['maillot'], avoid: ['manteau', 'bonnet', 'gants'] }],
            g2: [{ text: 'Il fait froid et il neige. Sami fait du traîneau. Il a déjà un pantalon.', need: [], any: [['manteau'], ['bonnet', 'gants', 'echarpe']], avoid: ['sandales', 'maillot', 'short'], min: 3 }],
            g3: [{ text: 'Sami part en randonnée. Le matin, il fait frais, mais à midi, il fera chaud et le soleil brillera. Il veut un vêtement qu’il peut enlever facilement et quelque chose pour protéger ses yeux.', need: [], any: [['pull', 'chemise'], ['lunettes', 'casquette', 'chapeau']], avoid: ['bonnet', 'gants', 'maillot', 'manteau'], min: 3 }] } }),
        S('fin', 'pick', 'Le bon choix', 6, { core: true, goal: 'End check: choose the sensible outfit.',
          rounds: {
            k: [[{ text: 'Il neige.', opts: [{ person: 'sami', outfit: ['manteau:bleu', 'bonnet:rouge', 'bottes:noir'] }, { person: 'sami', outfit: ['tshirt:jaune', 'short:vert', 'sandales:jaune'] }], ans: 0, say: 'Il porte un manteau parce qu’il neige.' }]],
            g1: [[{ text: 'Il pleut. Sami va à l’école.', opts: [{ person: 'sami', outfit: ['impermeable:jaune', 'pantalon:bleu', 'bottes:rouge'] }, { person: 'sami', outfit: ['maillot:bleu', 'sandales:jaune'] }, { person: 'sami', outfit: ['tshirt:vert', 'short:noir', 'lunettes:noir'] }], ans: 0, say: 'Il porte un imperméable et des bottes.' }]],
            g2: [[{ text: 'Il fait très chaud. Inès va à la plage. Elle va nager.', opts: [{ person: 'ines', outfit: ['maillot:turquoise', 'chapeau:jaune'] }, { person: 'ines', outfit: ['manteau:violet', 'bottes:noir'] }, { person: 'ines', outfit: ['pull:rose', 'pantalon:bleu', 'echarpe:rose'] }], ans: 0, say: 'Elle porte un maillot de bain parce qu’elle va nager.' }]],
            g3: [[{ text: 'Il neige et il y a beaucoup de vent. Sami a souvent froid aux mains. Il va faire une bataille de boules de neige.', opts: [{ person: 'sami', outfit: ['manteau:rouge', 'gants:vert', 'bonnet:bleu', 'bottes:noir'] }, { person: 'sami', outfit: ['manteau:rouge', 'bonnet:bleu', 'bottes:noir'] }, { person: 'sami', outfit: ['pull:rouge', 'pantalon:noir', 'sandales:jaune'] }], ans: 0, say: 'Il porte des gants parce qu’il a souvent froid aux mains.' }]]
          } })
      ],
      short: ['warm', 'habille', 'questions', 'parle', 'fin'],
      extensions: [
        S('x-sami', 'dress', 'Une autre tenue pour Sami', 8, { who: 'sami', wardrobe: WARD, clues: { all: [{ text: 'Il pleut. Sami va au parc.', need: [], any: [RAIN], avoid: ['sandales', 'maillot'], min: 2 }] } }),
        S('x-tri', 'sort', 'Pour quel temps ?', 6, { gen: 'sortWeather', instr: { all: 'Range chaque vêtement.' } })
      ]
    },
    // ------------------------------------------------------------ 4.4
    {
      id: 'u4l4', purpose: 'create', title: 'Ma carte postale',
      mission: { fr: 'Crée une carte postale : le temps, l’endroit et tes vêtements. Explique ton choix !', en: 'Create a weather postcard (weather + place + outfit) for the bookshelf and explain the choice with « Je préfère… parce que… ».' },
      story: { start: 'Mamie Jo collects postcards from the neighbourhood.', problem: 'Her postcard wall has an empty spot.', outcome: 'The student’s postcard goes on Mamie Jo’s wall and into the bookshelf.' },
      speaking: { en: 'Give and justify a preference.', frames: ['J’aime le soleil !', 'Je préfère ___.', 'Je préfère les bottes parce qu’il pleut.', 'Je préfère les bottes parce qu’il pleut, mais Sami préfère le parapluie.'] },
      reading: 'Read postcards from friends; read back your own.',
      featured: { fr: 'Je préfère… parce que…', en: 'I prefer… because…' },
      newWords: ['la carte postale', 'je préfère', 'parce que'],
      review: ['weather', 'Je porte…', 'places in the neighbourhood'],
      endCheck: 'Creates a postcard, reads it aloud and gives one reason (« parce que » at Gr 1–3; pointing + a word at K).',
      hands: 'Real postcard: the student draws while you write their dictated sentence, then they read it back.',
      outcome: { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650, expr: 'joie' }, { who: 'self', x: 330, expr: 'joie' }] },
        cap: { k: ['Merci !'], g1: ['Mamie Jo adore ta carte !'], g2: ['Mamie Jo accroche ta carte postale au mur. Elle est dans ta bibliothèque aussi !'], g3: ['Mamie Jo lit ta carte à voix haute et l’accroche au milieu du mur. « C’est ma préférée ! » dit-elle. Une copie t’attend dans ta bibliothèque.'] } },
      steps: [
        S('warm', 'speak', 'Rappel : parce que…', 5, { core: true, scene: { bg: 'place', weather: 'pluie', people: [{ who: 'ines', x: 500, outfit: ['impermeable:jaune', 'bottes:rouge', 'pantalon:bleu'] }] }, frames: { 0: 'Pluie !', 1: 'Elle porte ___.', 2: 'Elle porte des bottes parce qu’il pleut.', 3: 'Elle porte des bottes parce qu’il pleut, mais elle n’a pas de parapluie.' }, tutor: { fr: 'Pourquoi Inès porte-t-elle des bottes ?', en: 'Retrieval from Qu’est-ce qu’on porte ?' } }),
        S('lire', 'questions', 'Les cartes des amis', 10, { core: true,
          texts: {
            k: [{ text: 'Il neige !', qs: [{ q: 'Quelle carte ?', pics: ['bonnet:bleu', 'maillot:bleu', 'sandales:bleu'], ans: 0 }] }],
            g1: [{ text: 'Bonjour Mamie Jo ! Il fait chaud. Je porte un short.', qs: [{ q: 'Il fait froid.', kind: 'vf', ans: false }, { q: 'Qu’est-ce que l’ami porte ?', pics: ['short:bleu', 'manteau:bleu', 'bonnet:bleu'], ans: 0 }] }],
            g2: [{ title: 'Carte de Sami', text: 'Bonjour Mamie Jo ! Je suis à la montagne. Il neige beaucoup. Je porte mon bonnet rouge et je préfère mes gants verts parce qu’ils sont très chauds. Sami', qs: [{ q: 'Où est Sami ?', opts: ['à la montagne', 'à la plage', 'au marché'], ans: 0 }, { q: 'Pourquoi Sami préfère-t-il ses gants verts ?', opts: ['Ils sont très chauds.', 'Ils sont rouges.', 'Il fait chaud.'], ans: 0 }, { q: 'Touche la phrase qui dit le temps.', kind: 'evidence', ev: 2 }] }],
            g3: [{ title: 'Carte d’Inès', text: 'Chère Mamie Jo, je t’écris de la plage. Il fait très chaud et le soleil brille. Le matin, je porte mon chapeau jaune, mais l’après-midi, je préfère ma casquette parce qu’elle ne s’envole pas avec le vent ! Demain, il pleuvra, alors nous irons au musée. Bisous, Inès', qs: [{ q: 'Que porte Inès le matin ?', opts: ['son chapeau jaune', 'sa casquette', 'son bonnet'], ans: 0 }, { q: 'Pourquoi préfère-t-elle sa casquette l’après-midi ?', kind: 'inference', opts: ['Il y a du vent.', 'Il pleut.', 'Elle a froid.'], ans: 0 }, { q: 'Touche la phrase qui dit ce qu’ils feront demain.', kind: 'evidence', ev: 3 }] }]
          } }),
        S('intro', 'story', 'Le mur de Mamie Jo', 4, { scene: { bg: 'cabane', people: [{ who: 'mamiejo', x: 650 }, { who: 'self', x: 330 }] },
          cap: { k: ['Une carte pour Mamie Jo !'], g1: ['Mamie Jo aime les cartes postales.'], g2: ['Mamie Jo a un mur de cartes postales. Il reste une place ! Crée une carte pour elle.'], g3: ['Dans la cabane à histoires, Mamie Jo a un mur couvert de cartes postales envoyées par les voisins. Il reste une seule place vide, juste au milieu. « Et si tu créais la prochaine ? » propose-t-elle.'] } }),
        S('creer', 'create', 'Crée ta carte postale', 12, { core: true, kind: 'postcard', save: 'carte', bookTitle: 'Ma carte postale',
          prompt: { k: 'Choisis le temps et tes vêtements.', g1: 'Crée ta carte : le temps, l’endroit, tes vêtements.', g2: 'Crée une carte postale pour Mamie Jo.', g3: 'Crée une carte postale. À la fin, explique ton choix avec « parce que ».' },
          tutor: { fr: 'Où vas-tu ? Quel temps fait-il ? Qu’est-ce que tu portes ?', en: 'Open task: any combination works; the sentence is generated from the choices. A swimsuit in the snow is allowed here — ask the student whether it is a good idea and why.' } }),
        S('dessin', 'offscreen', 'Dessine ta carte', 8, { icon: 'dessin', title: 'Dessine ta carte !', student: 'Dessine et écris.', tutor: { fr: 'Qu’est-ce que tu dessines ? Écris un mot avec moi.', en: 'Paper version: the student draws, you scribe, they copy one word.', answers: ['Je dessine le soleil.'] } }),
        S('parle', 'speak', 'Je préfère… parce que…', 10, { core: true, from: 'carte',
          frames: { 0: 'J’aime le soleil !', 1: 'Je préfère ___.', 2: 'Je préfère les bottes parce qu’il pleut.', 3: 'Je préfère les bottes parce qu’il pleut, mais Sami préfère le parapluie.' },
          tutor: { fr: 'Qu’est-ce que tu préfères ? Pourquoi ?', en: 'Speaking goal. At K, accept « J’aime… » + pointing; at Gr 1–3 push for parce que.', answers: ['Je préfère le soleil parce que je peux jouer dehors.', 'Je préfère la neige.'] } }),
        S('fin', 'build', 'Ma phrase de carte postale', 5, { core: true,
          sentences: { k: [{ tiles: ['Il fait', 'chaud !'], pic: { item: 'short:orange' } }], g1: [{ tiles: ['Je préfère', 'le soleil.'] }, { tiles: ['Je porte', 'un bonnet', 'rouge.'] }],
            g2: [{ tiles: ['Je préfère', 'la neige', 'parce que', 'je fais du traîneau.'] }, { tiles: ['Il pleut,', 'alors', 'je porte', 'mes bottes.'] }],
            g3: [{ tiles: ['Je préfère', 'l’été', 'parce qu’il fait chaud', 'et que', 'je peux nager.'] }, { tiles: ['Quand il neige,', 'je porte', 'des gants', 'parce que', 'j’ai froid aux mains.'] }] } })
      ],
      short: ['warm', 'creer', 'parle', 'fin'],
      extensions: [
        S('x-carte', 'create', 'Une deuxième carte', 8, { kind: 'postcard', bookTitle: 'Ma carte postale', prompt: { all: 'Crée une carte pour un autre temps.' } }),
        S('x-tenue', 'create', 'Une tenue pour un ami', 8, { kind: 'outfit', who: 'sami', bookTitle: 'Ma fiche de mode', prompt: { all: 'Crée une tenue pour Sami. Quel temps fait-il ?' } })
      ]
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
