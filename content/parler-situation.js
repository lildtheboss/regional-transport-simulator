/* « DIS-LE BIEN ! » (Say it for the situation) — the third recurring speaking lesson: everyday French that fits who is
   speaking, to whom, and about what.
   K: « Un chat, s’il te plaît. » / « Merci ! » (each noun with its article)
   Grade 1: Inès « Je suis prête », Sami « Je suis prêt » (the adjective describes the SPEAKER), « Et toi ? »,
            « s’il vous plaît » to an adult
   Grade 2: « un bonnet vert / une écharpe verte » (the colour follows the NOUN), carry a colour to another noun,
            « J’ai froid » (the same for every speaker)
   Grade 3: lost property: « À qui est cette écharpe ? », « une écharpe grise / des gants gris », who owns what.
   For the child's own answers, accept the form the child uses for themself. The child's screen never makes an
   adjective agree with « tu »; spelling differences that sound the same are checked in print (★ choices).
   Named characters with a stated gender: Inès (« elle »), Sami, Paul (« il »). */
(function (root) {
  'use strict';
  const ARA = root.ARA;
  const P = ARA.parler;
  const I = (id, step, kind, o) => Object.assign({ id: 'situation-' + id, step: step, kind: kind }, o);
  const sc = (bg, o) => ({ scene: Object.assign({ bg: bg }, o || {}) });
  const place = (t, pos, land) => ({ scene: { bg: 'cabane', landmarks: [{ id: 'L0', t: land, c: land === 'chaise' ? 'bleu' : 'vert', x: 500 }], objects: [{ id: 'o', spec: { t: t }, pos: pos, land: 'L0' }] } });

  // =========================== KINDERGARTEN: « …, s’il te plaît » / « Merci ! » ===========================
  const K = [
    // ★ hear the request, give the right card
    I('k1a', 1, 'clothes', { prompt: 'Écoute. Touche la bonne carte !', line: true, say: 'Une robe, s’il te plaît.', model: 'Une robe, s’il te plaît.', ctx: ['boutique'],
      choose: { opts: [{ pics: ['robe:rose'] }, { pics: ['pull:bleu'] }], ans: 0 },
      crit: 'Touches the dress. Say « Merci ! » as you take it; they repeat « Merci ! ».', hint: { fr: 'Une robe… comme Madame Lila !', en: 'Point to a dress in a picture book.' } }),
    I('k1b', 1, 'animal', { prompt: 'Écoute. Touche la bonne carte !', line: true, say: 'Un chat, s’il te plaît.', model: 'Un chat, s’il te plaît.', ctx: ['refuge'],
      choose: { opts: [{ pics: ['chien:marron'] }, { pics: ['chat:gris'] }, { pics: ['lapin:blanc'] }], ans: 1 },
      crit: 'Touches the cat; you say « Merci ! ».', hint: { fr: 'Miaou ! Un chat.', en: 'Meow.' } }),
    I('k1c', 1, 'food', { prompt: 'Écoute. Touche la bonne carte !', line: true, say: 'Une pomme, s’il te plaît.', model: 'Une pomme, s’il te plaît.', ctx: ['marche'],
      choose: { opts: [{ pics: ['banane'] }, { pics: ['pomme:rouge'] }, { pics: ['carotte'] }], ans: 1 },
      crit: 'Touches the apple.', hint: { fr: 'Une pomme rouge.', en: 'Mime biting an apple.' } }),
    I('k1d', 1, 'toy', { prompt: 'Écoute. Touche la bonne carte !', line: true, say: 'Un ballon, s’il te plaît.', model: 'Un ballon, s’il te plaît.', ctx: ['parc', 'cabane'],
      choose: { opts: [{ pics: ['ballon:rouge'] }, { pics: ['balle:bleu'] }], ans: 0 },
      crit: 'Touches the balloon (not the ball): listen to « un ballon » vs « une balle ».', hint: { fr: 'Un ballon vole dans le ciel.', en: 'Mime holding a balloon string.' } }),
    // ★★ ask with the frame, then say « Merci ! »
    I('k2a', 2, 'clothes', { prompt: 'Demande la carte !', say: 'Qu’est-ce que tu veux ?', frame: '___, s’il te plaît.', model: 'Un chapeau, s’il te plaît.', show: { pics: ['chapeau:vert'] }, ctx: ['boutique'],
      crit: 'Says « un chapeau » + « s’il te plaît ». When you give it: « Merci ! ».', hint: { fr: 'Un chapeau, s’il…', en: 'Start the phrase and wait.' } }),
    I('k2b', 2, 'food', { prompt: 'Demande la carte !', say: 'Qu’est-ce que tu veux ?', frame: '___, s’il te plaît.', model: 'Une fraise, s’il te plaît.', show: { pics: ['fraise'] }, ctx: ['marche'],
      crit: 'Says « une fraise » (with une) + « s’il te plaît », then « Merci ! ».', hint: { fr: 'Une fraise…', en: 'Stress « une ».' } }),
    I('k2c', 2, 'animal', { prompt: 'Demande la carte !', say: 'Qu’est-ce que tu veux ?', frame: '___, s’il te plaît.', model: 'Un lapin, s’il te plaît.', show: { pics: ['lapin:blanc'] }, ctx: ['refuge'],
      crit: 'Says « un lapin » + « s’il te plaît », then « Merci ! ».', hint: { fr: 'Un lapin…', en: 'Make bunny ears.' } }),
    I('k2d', 2, 'thanks', { prompt: 'Je te donne un cadeau ! Qu’est-ce que tu dis ?', say: 'Tiens ! Un cadeau pour toi !', frame: '___ !', model: 'Merci !', alt: ['Merci beaucoup !'], show: { pics: ['cadeau'] }, ctx: ['cabane'],
      crit: 'Says « Merci ! » when receiving the gift, without a prompt.', hint: { fr: 'Mer…', en: 'Hand over a real object and wait.' } }),
    // ★★★ choose and ask alone
    I('k3a', 3, 'clothes', { prompt: 'Choisis un vêtement. Demande-le !', say: 'Qu’est-ce que tu veux ?', model: 'Un pull, s’il te plaît.', alt: ['Une robe, s’il te plaît.', 'Un chapeau, s’il te plaît.', 'Des chaussures, s’il te plaît.'], show: { pics: ['robe:rose', 'pull:bleu', 'chapeau:vert', 'chaussures:rouge'] }, ctx: ['boutique'],
      crit: 'Names the card with its article (un / une / des) and « s’il te plaît »; « Merci ! » on receiving it.', hint: { fr: 'Un… ou une… ?', en: 'Point to their choice.' } }),
    I('k3b', 3, 'animal', { prompt: 'Choisis un animal. Demande-le !', say: 'Qu’est-ce que tu veux ?', model: 'Une souris, s’il te plaît.', alt: ['Un chat, s’il te plaît.', 'Un poisson, s’il te plaît.', 'Une poule, s’il te plaît.'], show: { pics: ['chat:gris', 'souris:gris', 'poisson:orange', 'poule'] }, ctx: ['refuge'],
      crit: 'Article + noun + « s’il te plaît ».', hint: { fr: 'Une souris, un chat…', en: 'Echo the article if it is wrong, then wait.' } }),
    I('k3c', 3, 'food', { prompt: 'Choisis quelque chose à manger. Demande-le !', say: 'Qu’est-ce que tu veux manger ?', model: 'Un gâteau, s’il te plaît.', alt: ['Une banane, s’il te plaît.', 'Une carotte, s’il te plaît.', 'Du fromage, s’il te plaît.'], show: { pics: ['banane', 'carotte', 'fromage', 'gateau'] }, ctx: ['marche'],
      crit: 'Article + noun + « s’il te plaît »; « Merci ! ».', hint: { fr: 'Miam ! Un… ?', en: 'Rub your tummy.' } }),
    I('k3d', 3, 'party', { prompt: 'C’est la fête ! Choisis et demande !', say: 'C’est la fête ! Qu’est-ce que tu veux ?', model: 'Une bougie, s’il te plaît.', alt: ['Un ballon, s’il te plaît.', 'Un cadeau, s’il te plaît.', 'Une fleur, s’il te plaît.'], show: { pics: ['ballon:rouge', 'bougie:jaune', 'cadeau', 'fleur:rose'] }, ctx: ['cabane'],
      crit: 'Article + noun + « s’il te plaît »; « Merci ! ».', hint: { fr: 'Un ballon ? Une fleur ?', en: 'Hum a party tune.' } }),
    // ★★★★ the partner's move changes the next line
    I('k4a', 4, 'wrong-card', { prompt: 'Demande la robe. Attention !', say: 'Qu’est-ce que tu veux ?', model: 'Non, une robe, s’il te plaît ! … Merci !', show: { pics: ['robe:rose', 'pull:bleu'] }, ctx: ['boutique'],
      reveal: { say: 'Voilà ! Un pull !', show: { pics: ['pull:bleu'] } },
      crit: 'Notices the wrong card and asks again: « Non, une robe, s’il te plaît ! », then « Merci ! ».', hint: { fr: 'C’est une robe ? Non…', en: 'Give the wrong card with a big smile.' } }),
    I('k4b', 4, 'sold-out', { prompt: 'Demande un animal. Attention !', say: 'Qu’est-ce que tu veux ?', model: 'Un chien, s’il te plaît.', show: { pics: ['chat:gris', 'chien:marron'] }, ctx: ['refuge'],
      reveal: { say: 'Oh, il n’y a plus de chat ! Il y a un chien.', show: { pics: ['chat:gris', 'chien:marron'], cross: 0 } },
      crit: 'Changes the request to what is left: « Un chien, s’il te plaît. »', hint: { fr: 'Plus de chat… un chien ?', en: 'Point to the dog.' } }),
    I('k4c', 4, 'choice', { prompt: 'Écoute ma question. Réponds poliment !', say: 'Tu veux une banane ou une pomme ?', model: 'Une banane, s’il te plaît.', alt: ['Une pomme, s’il te plaît.'], show: { pics: ['banane', 'pomme:rouge'] }, ctx: ['marche'],
      reveal: { say: 'Une banane ou une pomme ?', show: { pics: ['banane', 'pomme:rouge'] } },
      crit: 'Answers your either/or question with one of the two + « s’il te plaît », then « Merci ! ».', hint: { fr: 'Une banane ou une pomme ?', en: 'Hold one card in each hand.' } }),
    I('k4d', 4, 'role-swap', { prompt: 'C’est toi qui donnes les cartes !', say: '(Without « s’il te plaît ») Un ballon !', model: 'S’il te plaît !', alt: ['Dis « s’il te plaît » !'], show: { pics: ['ballon:rouge', 'balle:bleu'] }, ctx: ['parc'],
      reveal: { say: 'Un ballon !', show: { pics: ['ballon:rouge'] } },
      crit: 'As the one giving, reminds you: « S’il te plaît ! » before handing the card; waits for your « Merci ».', hint: { fr: 'On dit… s’il te…', en: 'Forget « merci » too, so they remind you again.' } }),
    // ★★★★★ new scenes
    I('k5a', 5, 'shop', { prompt: 'Tu es dans la boutique de Madame Lila. Demande un vêtement !', say: 'Bonjour ! Qu’est-ce que tu veux ?', model: 'Un chapeau, s’il te plaît. Merci !', alt: ['Un chapeau, s’il vous plaît. Merci !'], ctx: ['boutique'],
      show: sc('boutique', { people: [{ who: 'lila', x: 700, expr: 'joie' }] }),
      crit: 'Asks for something in the shop with its article and « s’il te plaît » (or « s’il vous plaît »), then « Merci ! ».', hint: { fr: 'Un… s’il te plaît !', en: 'Play Madame Lila.' } }),
    I('k5b', 5, 'market', { prompt: 'Au marché, demande un fruit !', say: 'Bonjour ! Qu’est-ce que tu veux ?', model: 'Une banane, s’il te plaît. Merci !', ctx: ['marche'],
      show: sc('marche', { people: [{ who: 'karim', x: 720 }] }),
      crit: 'Asks for one fruit with its article and « s’il te plaît », then « Merci ! ».', hint: { fr: 'Une banane… ?', en: 'Point to the stalls.' } }),
    I('k5c', 5, 'party', { prompt: 'C’est la fête ! Demande quelque chose à manger.', say: 'Bienvenue à la fête !', model: 'Un gâteau, s’il te plaît !', alt: ['Une crêpe, s’il te plaît !'], ctx: ['cabane'],
      show: sc('cabane', { people: [{ who: 'mamiejo', x: 700, expr: 'joie' }], items: [{ spec: 'gateau', x: 300, y: 330, w: 150 }] }),
      crit: 'Asks politely for food at the party, then thanks.', hint: { fr: 'Miam ! Un…', en: 'Hold out a plate.' } }),
    I('k5d', 5, 'shelter', { prompt: 'Léo donne à manger aux animaux. Demande pour le chien.', say: 'Je suis Léo. Le chien a faim !', model: 'Un os, s’il te plaît !', alt: ['Des croquettes, s’il te plaît !'], ctx: ['refuge'],
      show: sc('refuge', { people: [{ who: 'leo', x: 720 }], items: [{ spec: 'chien:marron', x: 250, y: 320, w: 160 }] }),
      crit: 'Asks Léo for food for the dog, politely.', hint: { fr: 'Le chien veut un…', en: 'Woof hungrily.' } })
  ];

  // =========================== GRADE 1: « Je suis prête / Je suis prêt », « Et toi ? », « s’il vous plaît » ===========================
  const G1 = [
    // ★ listen: who said it? (« prête » ends with a /t/ sound, « prêt » does not); te or vous?
    I('g1-1a', 1, 'pret', { prompt: 'Lis. Qui parle ?', line: true, voice: 'anon', say: 'Je suis prête !', model: 'Je suis prête ! (Inès)', ctx: ['place'],
      choose: { opts: [{ who: 'ines' }, { who: 'sami' }], ans: 0 },
      crit: 'Touches Inès: « prête » (with the /t/) describes a girl or woman speaking.', hint: { fr: 'Prê-te… on entend le « t ».', en: 'Say it twice, stressing the final t.' } }),
    I('g1-1b', 1, 'pret', { prompt: 'Lis. Qui parle ?', line: true, voice: 'anon', say: 'Je suis prêt !', model: 'Je suis prêt ! (Paul)', ctx: ['parc'],
      choose: { opts: [{ who: 'paul' }, { who: 'ines' }], ans: 0 },
      crit: 'Touches Paul: « prêt » (no /t/ sound) describes a boy or man speaking.', hint: { fr: 'Prêt… pas de « t » à la fin.', en: 'Contrast with « prête ».' } }),
    I('g1-1c', 1, 'politeness', { prompt: 'Lis. À qui est-ce que je parle ?', line: true, voice: 'self', say: 'Une baguette, s’il vous plaît.', model: 'Une baguette, s’il vous plaît. (Monsieur Karim)', ctx: ['marche'],
      choose: { opts: [{ who: 'karim' }, { who: 'sami' }], ans: 0 },
      crit: 'Touches Monsieur Karim: « s’il vous plaît » is for an adult we do not know well.', hint: { fr: 'Vous… pour un adulte.', en: 'Bow slightly as you say it.' } }),
    I('g1-1d', 1, 'politeness', { prompt: 'Lis. À qui est-ce que je parle ?', line: true, voice: 'self', say: 'Une pomme, s’il te plaît.', model: 'Une pomme, s’il te plaît. (Inès)', ctx: ['marche', 'place'],
      choose: { opts: [{ who: 'mamiejo' }, { who: 'ines' }], ans: 1 },
      crit: 'Touches Inès, a friend: « s’il te plaît » is for a friend.', hint: { fr: 'Te… pour un ami.', en: 'Wave casually as you say it.' } }),
    // ★★ complete the phrase for the speaker
    I('g1-2a', 2, 'pret', { prompt: 'Inès part à l’école. Qu’est-ce qu’elle dit ?', say: 'Inès a son sac. Elle dit…', frame: 'Je suis ___ !', model: 'Je suis prête !', show: { who: 'ines', pics: ['sacados:rose'] }, ctx: ['place'],
      crit: 'Says « prête » for Inès: the word describes the speaker.', hint: { fr: 'Inès est une fille : prê…', en: 'Point to Inès.' } }),
    I('g1-2b', 2, 'pret', { prompt: 'Sami part à l’école. Qu’est-ce qu’il dit ?', say: 'Sami a son sac. Il dit…', frame: 'Je suis ___ !', model: 'Je suis prêt !', show: { who: 'sami', pics: ['sacados:bleu'] }, ctx: ['place'],
      crit: 'Says « prêt » for Sami.', hint: { fr: 'Sami est un garçon : prêt.', en: 'Point to Sami.' } }),
    I('g1-2c', 2, 'et-toi', { prompt: 'Sami est prêt. Il demande à son amie. Qu’est-ce qu’il dit ?', say: 'Je suis prêt ! …', frame: 'Je suis prêt ! ___ ?', model: 'Et toi ?', alt: ['Et toi, Inès ?'], show: { who: 'sami' }, ctx: ['place', 'parc'],
      crit: 'Adds « Et toi ? » to pass the question back.', hint: { fr: 'Et… ?', en: 'Turn your palm towards them.' } }),
    I('g1-2d', 2, 'politeness', { prompt: 'Demande le chapeau à Madame Lila.', say: 'Madame Lila a un chapeau violet.', frame: 'Le chapeau, ___.', model: 'Le chapeau, s’il vous plaît.', show: { who: 'lila', pics: ['chapeau:violet'] }, ctx: ['boutique'],
      crit: 'Uses « s’il vous plaît » with Madame Lila (an adult).', hint: { fr: 'Pour Madame Lila : s’il vous…', en: 'Remind: an adult → vous.' } }),
    // ★★★ say it alone
    I('g1-3a', 3, 'self', { prompt: 'Le spectacle va commencer. Et toi ?', say: 'Le spectacle va commencer ! Et toi ?', model: 'Oui, je suis prêt !', alt: ['Je suis prêt !', 'Je suis prête !', 'Oui, je suis prête !'], ctx: ['cabane'],
      show: { pics: ['drapeau:rouge', 'guirlande:jaune'] },
      crit: 'Answers about themself with the form they use for themself (prêt or prête: both right).', hint: { fr: 'Je suis…', en: 'Accept the child’s own form; do not correct it.' } }),
    I('g1-3b', 3, 'politeness', { prompt: 'Demande un morceau de gâteau à Mamie Jo.', say: 'Je suis Mamie Jo. Il y a du gâteau !', model: 'Un morceau de gâteau, s’il vous plaît.', alt: ['Du gâteau, s’il vous plaît.'], show: { who: 'mamiejo', pics: ['gateau'] }, ctx: ['cabane'],
      crit: 'Asks Mamie Jo with « s’il vous plaît », then thanks.', hint: { fr: 'Mamie Jo est une adulte : s’il vous…', en: 'Hold the plate until they say it.' } }),
    I('g1-3c', 3, 'pret', { prompt: 'Inès est prête pour le parc. Qu’est-ce qu’elle dit ? Et à son ami ?', say: 'Inès veut aller au parc avec Paul.', model: 'Je suis prête ! Et toi ?', show: { who: 'ines', pics: ['ballon:rouge'] }, ctx: ['parc'],
      crit: '« Je suis prête » for Inès, then « Et toi ? » to Paul.', hint: { fr: 'Je suis prête ! Et… ?', en: 'Play Paul and wait to be asked.' } }),
    I('g1-3d', 3, 'market', { prompt: 'Demande trois carottes à Monsieur Karim.', say: 'Je suis Monsieur Karim. Bonjour !', model: 'Trois carottes, s’il vous plaît.', alt: ['Bonjour ! Trois carottes, s’il vous plaît.'], show: { who: 'karim', pics: ['carotte#3'] }, ctx: ['marche'],
      crit: 'A polite request with « s’il vous plaît » to Monsieur Karim.', hint: { fr: 'Trois carottes, s’il vous…', en: 'Point to the three carrots.' } }),
    // ★★★★ something changes: the speaker, the listener, or the facts
    I('g1-4a', 4, 'pret', { prompt: 'Inès dit : « Je suis prête ! » Attention !', say: 'Je suis prête !', model: 'Inès n’est pas prête !', alt: ['Non, tu n’es pas prête, Inès !'], show: { who: 'ines' }, ctx: ['place'],
      reveal: { say: 'Oh ! Inès n’a pas ses chaussures !', show: { pics: ['chaussures:rouge'], cross: 0 } },
      crit: 'Uses the new fact: « Inès n’est pas prête ! » (still prête: it describes Inès).', hint: { fr: 'Sans chaussures, elle n’est pas…', en: 'Point to her feet.' } }),
    I('g1-4b', 4, 'et-toi', { prompt: 'Demande « Et toi ? ». Écoute bien la réponse.', say: 'Je suis prêt !', model: 'Et toi ? … Ton écharpe est sur la chaise !', show: { pics: ['?'] }, ctx: ['cabane'],
      reveal: { say: 'Moi ? Je ne suis pas prête : où est mon écharpe ?', show: { pics: [place('echarpe', 'sur', 'chaise')] } },
      crit: 'Asks « Et toi ? », then helps with what they hear (« Ton écharpe est sur la chaise ! »).', hint: { fr: 'L’écharpe est sur… ?', en: 'Look around for your scarf.' } }),
    I('g1-4c', 4, 'politeness', { prompt: 'Demande le ballon. Attention, ça change !', say: 'Je suis Sami. Tu veux le ballon ?', model: 'Le ballon, s’il te plaît. … Le ballon, s’il vous plaît.', show: { who: 'sami', pics: ['ballon:rouge'] }, ctx: ['boutique', 'parc'],
      reveal: { say: 'Maintenant, c’est Madame Lila !', show: { who: 'lila', pics: ['ballon:rouge'] } },
      crit: '« s’il te plaît » to Sami, then switches to « s’il vous plaît » for Madame Lila.', hint: { fr: 'Madame Lila : s’il vous…', en: 'Put on a hat to become Madame Lila.' } }),
    I('g1-4d', 4, 'switch-speaker', { prompt: 'Dis la phrase pour Inès. Attention !', say: 'Inès est prête.', model: 'Je suis prête ! … Je suis prêt !', show: { who: 'ines' }, ctx: ['place'],
      reveal: { say: 'Maintenant, c’est Sami qui parle !', show: { who: 'sami' } },
      crit: 'Changes « prête » to « prêt » when Sami becomes the speaker.', hint: { fr: 'Sami : je suis prê…', en: 'Point to Sami.' } }),
    // ★★★★★ new scenes
    I('g1-5a', 5, 'show', { prompt: 'Avant le spectacle : qui est prêt ? Demande à tout le monde.', say: 'Le rideau s’ouvre bientôt !', model: 'Je suis prêt ! Et toi, Inès ? Sami, tu es prêt ?', alt: ['Je suis prête ! Et toi, Sami ?'], ctx: ['cabane'],
      show: sc('spectacle', { people: [{ who: 'ines', x: 300, expr: 'joie' }, { who: 'sami', x: 700, expr: 'joie' }] }),
      crit: 'Their own « prêt/prête », then asks others with « Et toi ? » and the right form for Inès and Sami.', hint: { fr: 'Et toi, Inès ?', en: 'Answer as Inès and Sami.' } }),
    I('g1-5b', 5, 'shop', { prompt: 'Tu achètes un cadeau chez Madame Lila. Parle poliment !', say: 'Bonjour ! Je peux vous aider ?', model: 'Bonjour, Madame ! Un nœud rose, s’il vous plaît. Merci !', ctx: ['boutique'],
      show: sc('boutique', { people: [{ who: 'lila', x: 700, expr: 'joie' }], items: [{ spec: 'cadeau', x: 280, y: 340, w: 140 }] }),
      crit: 'Greets, asks with « s’il vous plaît », thanks.', hint: { fr: 'Bonjour, Madame…', en: 'Play the shopkeeper.' } }),
    I('g1-5c', 5, 'game', { prompt: 'Le jeu commence au parc. Qui est prêt ?', say: 'Le jeu commence ! Qui est prêt ?', model: 'Sami est prêt ! Inès est prête ! Et toi ?', ctx: ['parc'],
      show: sc('parc', { people: [{ who: 'sami', x: 300, expr: 'joie' }, { who: 'ines', x: 700, expr: 'joie' }] }),
      crit: '« prêt » for Sami, « prête » for Inès, and « Et toi ? » to you.', hint: { fr: 'Sami est… Inès est…', en: 'Point to each child.' } }),
    I('g1-5d', 5, 'home', { prompt: 'C’est le matin. Tout le monde part. Et toi ?', say: 'Vite, on part à l’école !', model: 'Je suis prêt ! Maman, tu es prête ?', alt: ['Je suis prête ! Papa, tu es prêt ?'], ctx: ['place'],
      show: sc('maison', { people: [{ who: 'self', x: 500 }] }),
      crit: 'Their own form, then asks an adult at home with the right form for that person.', hint: { fr: 'Et Maman ? Et Papa ?', en: 'Ask who is at home in the morning.' } })
  ];

  // =========================== GRADE 2: colour agreement with the noun, « J’ai froid » ===========================
  const G2 = [
    // ★ hear the noun AND its colour
    I('g2-1a', 1, 'colour', { prompt: 'Lis. Touche ce que {who} cherche.', line: true, say: 'Je cherche une écharpe verte.', model: 'Je cherche une écharpe verte.', ctx: ['boutique'],
      choose: { opts: [{ pics: ['echarpe:vert'] }, { pics: ['sacados:vert'] }, { pics: ['echarpe:rouge'] }], ans: 0 },
      crit: 'Touches the green scarf: the right thing AND the right colour.', hint: { fr: 'Une écharpe… verte.', en: 'Say the colour slowly.' } }),
    I('g2-1b', 1, 'colour', { prompt: 'Lis. Touche ce que {who} cherche.', line: true, say: 'Je cherche un sac à dos vert.', model: 'Je cherche un sac à dos vert.', ctx: ['boutique', 'place'],
      choose: { opts: [{ pics: ['sacados:jaune'] }, { pics: ['casquette:vert'] }, { pics: ['sacados:vert'] }], ans: 2 },
      crit: 'Touches the green backpack.', hint: { fr: 'Un sac à dos… vert.', en: 'Mime putting on a backpack.' } }),
    I('g2-1c', 1, 'feeling', { prompt: 'Lis. Qu’est-ce que {who} prend ?', line: true, say: 'J’ai froid !', model: 'J’ai froid ! Je prends mon manteau.', ctx: ['place'],
      choose: { opts: [{ pics: ['manteau:bleu'] }, { pics: ['maillot:bleu'] }], ans: 0 },
      crit: 'Touches the coat. « J’ai froid » is the same for everyone.', hint: { fr: 'Brrr ! J’ai froid.', en: 'Shiver.' } }),
    I('g2-1d', 1, 'feeling', { prompt: 'Lis. Qu’est-ce que {who} prend ?', line: true, say: 'J’ai chaud !', model: 'J’ai chaud ! Je prends mon short.', ctx: ['place', 'parc'],
      choose: { opts: [{ pics: ['bonnet:rouge'] }, { pics: ['short:orange'] }], ans: 1 },
      crit: 'Touches the shorts.', hint: { fr: 'Pfff, j’ai chaud !', en: 'Fan yourself.' } }),
    // ★★ the colour follows the noun
    I('g2-2a', 2, 'colour', { prompt: 'Tu cherches ça dans la boutique. Demande !', say: 'Qu’est-ce que tu cherches ?', frame: 'Je cherche une casquette ___.', model: 'Je cherche une casquette verte.', show: { pics: ['casquette:vert'] }, ctx: ['boutique'],
      crit: 'Says « verte » (une casquette: feminine). Ask: « Pourquoi verte ? »', hint: { fr: 'Une casquette… vert ou verte ?', en: 'The colour follows the noun, not the speaker.' } }),
    I('g2-2b', 2, 'colour', { prompt: 'Tu cherches ça dans la boutique. Demande !', say: 'Et maintenant ?', frame: 'Je cherche un bonnet ___.', model: 'Je cherche un bonnet vert.', show: { pics: ['bonnet:vert'] }, ctx: ['boutique'],
      crit: 'Says « vert » (un bonnet: masculine).', hint: { fr: 'Un bonnet… vert.', en: 'Contrast with « une casquette verte ».' } }),
    I('g2-2c', 2, 'feeling', { prompt: 'Pourquoi Inès veut son manteau ? Qu’est-ce qu’elle dit ?', say: 'Inès veut son manteau. Elle dit…', frame: '« ___ ! » dit Inès.', model: '« J’ai froid ! » dit Inès.', show: { who: 'ines', wx: 'froid', pics: ['manteau:rouge'] }, ctx: ['place'],
      crit: '« J’ai froid ! » (the same words for Inès, Sami or anyone).', hint: { fr: 'Brrr… j’ai…', en: 'Shiver.' } }),
    I('g2-2d', 2, 'colour-plural', { prompt: 'Tu cherches ça dans la boutique. Demande !', say: 'Qu’est-ce que tu cherches ?', frame: 'Je cherche des chaussures ___.', model: 'Je cherche des chaussures blanches.', show: { pics: ['chaussures:blanc'] }, ctx: ['boutique'],
      crit: '« blanches »: feminine plural (des chaussures). Ask how it would be written.', hint: { fr: 'Une chaussure blanche, des chaussures…', en: 'Say the singular first.' } }),
    // ★★★ alone
    I('g2-3a', 3, 'shop', { prompt: 'Choisis un vêtement vert. Demande de l’aide pour le trouver.', say: 'Bonjour ! Je peux vous aider ?', model: 'Je cherche une jupe verte, s’il vous plaît.', alt: ['Je cherche un pull vert, s’il vous plaît.', 'Je cherche un chapeau vert.', 'Je cherche des chaussettes vertes.'], show: { pics: ['pull:vert', 'jupe:vert', 'chapeau:vert', 'chaussettes:vert'] }, ctx: ['boutique'],
      crit: 'The colour agrees with the item chosen (vert / verte / vertes).', hint: { fr: 'Un pull vert, une jupe…', en: 'Point to their choice.' } }),
    I('g2-3b', 3, 'transfer-colour', { prompt: 'Dis les deux vêtements avec leur couleur.', say: 'Regarde : ils sont blancs tous les deux.', model: 'Un pull blanc et une chemise blanche.', show: { pics: ['pull:blanc', 'chemise:blanc'] }, ctx: ['boutique'],
      crit: 'Carries the colour to the second noun and changes it: blanc → blanche.', hint: { fr: 'Un pull blanc… une chemise…', en: 'Point to each in turn.' } }),
    I('g2-3c', 3, 'feeling', { prompt: 'Sami joue dans la neige. Qu’est-ce qu’il dit ? Qu’est-ce qu’il lui faut ?', say: 'Sami joue dans la neige depuis une heure.', model: 'J’ai froid ! Je cherche mon bonnet.', alt: ['Sami dit : « J’ai froid ! » Il lui faut des gants.'], show: { who: 'sami', wx: 'neige' }, ctx: ['place'],
      crit: '« J’ai froid » and something warm to fetch.', hint: { fr: 'Dans la neige, il a…', en: 'Shiver.' } }),
    I('g2-3d', 3, 'market', { prompt: 'Demande des fruits verts à Monsieur Karim.', say: 'Bonjour ! Qu’est-ce que vous voulez ?', model: 'Une pomme verte et une poire verte, s’il vous plaît.', alt: ['Des pommes vertes, s’il vous plaît.'], show: { who: 'karim', pics: ['pomme:vert', 'poire:vert'] }, ctx: ['marche'],
      crit: '« verte(s) » with pomme / poire, and « s’il vous plaît ».', hint: { fr: 'Une pomme… verte.', en: 'Hold up something green.' } }),
    // ★★★★ the answer changes the request
    I('g2-4a', 4, 'sold-out', { prompt: 'Demande une écharpe verte. Attention !', say: 'Bonjour ! Vous cherchez quelque chose ?', model: 'Je cherche une écharpe verte. … D’accord, un bonnet vert, s’il vous plaît.', show: { pics: ['echarpe:vert'] }, ctx: ['boutique'],
      reveal: { say: 'Il n’y a plus d’écharpe verte. Mais j’ai un bonnet vert !', show: { pics: ['echarpe:vert', 'bonnet:vert'], cross: 0 } },
      crit: 'Switches to the new item and changes the colour: verte → vert.', hint: { fr: 'Un bonnet… vert.', en: 'Stress « un » bonnet.' } }),
    I('g2-4b', 4, 'weather', { prompt: 'Qu’est-ce que tu portes ? Attention, ça change !', say: 'Il fait chaud. Qu’est-ce que tu portes ?', model: 'Oh ! J’ai froid ! Je prends mon manteau bleu.', show: { wx: 'soleil', pics: ['short:bleu'] }, ctx: ['place'],
      reveal: { say: 'Oh ! Maintenant, il neige !', show: { wx: 'neige', pics: ['manteau:bleu'] } },
      crit: 'Uses the new weather: « J’ai froid ! » and something warm.', hint: { fr: 'Il neige… j’ai…', en: 'Shiver.' } }),
    I('g2-4c', 4, 'role-swap', { prompt: 'Écoute-moi bien. Corrige si c’est faux !', say: 'Je cherche… (say it WRONG on purpose) « un écharpe vert ».', model: 'Non ! Une écharpe verte !', show: { pics: ['echarpe:vert'] }, ctx: ['boutique'],
      reveal: { say: 'Je cherche un écharpe vert !', show: { pics: ['echarpe:vert'] } },
      crit: 'Corrects both the article and the colour: « une écharpe verte ».', hint: { fr: 'Une écharpe…', en: 'Look puzzled; ask « C’est juste ? ».' } }),
    I('g2-4d', 4, 'need', { prompt: 'Qu’est-ce qu’il faut à Inès ? Écoute bien.', say: 'Inès va au parc.', model: 'Inès a froid aux mains, donc je cherche des gants.', show: { who: 'ines' }, ctx: ['parc', 'place'],
      reveal: { say: 'Inès dit : « J’ai froid aux mains ! »', show: { pics: ['gants:rouge'] } },
      crit: 'Uses what Inès said to choose what she needs.', hint: { fr: 'Froid aux mains… des…', en: 'Rub your hands.' } }),
    // ★★★★★ new scenes
    I('g2-5a', 5, 'shop', { prompt: 'Tu cherches un cadeau vert pour Sami. Demande à Madame Lila.', say: 'Bonjour ! Je peux vous aider ?', model: 'Bonjour ! Je cherche une casquette verte pour Sami, s’il vous plaît.', alt: ['Je cherche un pull vert pour Sami.'], ctx: ['boutique'],
      show: sc('boutique', { people: [{ who: 'lila', x: 700, expr: 'joie' }] }),
      crit: 'A polite request where « vert / verte » agrees with the item; then answers a question about it.', hint: { fr: 'Je cherche un… vert ? une… verte ?', en: 'Offer a choice of two items.' } }),
    I('g2-5b', 5, 'snow', { prompt: 'Sami a froid. Aide-le !', say: 'Je suis Sami. Brrr !', model: 'Sami dit : « J’ai froid ! » Je lui donne mon écharpe verte.', ctx: ['place'],
      show: sc('place', { weather: 'neige', people: [{ who: 'sami', x: 640, expr: 'inquiet' }] }),
      crit: '« J’ai froid » and a coloured item with the right agreement.', hint: { fr: 'Qu’est-ce que tu lui donnes ?', en: 'Shiver as Sami.' } }),
    I('g2-5c', 5, 'market', { prompt: 'Tu fais les courses. Demande trois fruits de couleurs différentes.', say: 'Bonjour ! Qu’est-ce que vous voulez ?', model: 'Une pomme rouge, une banane jaune et une poire verte, s’il vous plaît.', ctx: ['marche'],
      show: sc('marche', { people: [{ who: 'karim', x: 720 }] }),
      crit: 'Three fruits, each with an agreed colour, and « s’il vous plaît ».', hint: { fr: 'Une pomme… une banane…', en: 'Count on your fingers.' } }),
    I('g2-5d', 5, 'shelter', { prompt: 'Au refuge, un chien a froid. Que dit Léo ? Que fais-tu ?', say: 'Je suis Léo. Le chien tremble !', model: 'Le chien a froid. Je donne une couverture bleue au chien.', ctx: ['refuge'],
      show: sc('refuge', { people: [{ who: 'leo', x: 720, expr: 'inquiet' }], items: [{ spec: 'chien:marron', x: 250, y: 320, w: 160 }, { spec: 'couverture:bleu', x: 480, y: 360, w: 150 }] }),
      crit: '« Le chien a froid » (avoir froid) and an item with an agreed colour.', hint: { fr: 'Il a… Une couverture…', en: 'Point to the blanket.' } })
  ];

  // =========================== GRADE 3: lost property, « À qui est… ? », gris / grise / gris / grises ===========================
  const G3 = [
    // ★ who owns it (listening) / which spelling (print)
    I('g3-1a', 1, 'owner', { prompt: 'Lis. Touche la bonne image.', line: true, say: 'Les gants gris sont à Sami.', model: 'Les gants gris sont à Sami.', ctx: ['place'],
      choose: { opts: [{ who: 'sami', pics: ['gants:gris'] }, { who: 'sami', pics: ['echarpe:gris'] }], ans: 0 },
      crit: 'Touches Sami with the grey gloves.', hint: { fr: 'Les gants…', en: 'Mime pulling on gloves.' } }),
    I('g3-1b', 1, 'owner', { prompt: 'Lis. Touche la bonne image.', line: true, say: 'L’écharpe grise est à Inès.', model: 'L’écharpe grise est à Inès.', ctx: ['place'],
      choose: { opts: [{ who: 'paul', pics: ['echarpe:gris'] }, { who: 'ines', pics: ['echarpe:gris'] }], ans: 1 },
      crit: 'Touches Inès with the grey scarf.', hint: { fr: 'À Inès…', en: 'Say the owner’s name slowly.' } }),
    I('g3-1c', 1, 'spelling', { prompt: 'Lis. Quelle phrase va avec l’image ?', say: 'Lis les deux. Laquelle est bien écrite ?', model: 'une écharpe grise', show: { pics: ['echarpe:gris'] }, ctx: ['boutique'],
      choose: { opts: [{ words: ['une écharpe grise'] }, { words: ['une écharpe gris'] }], ans: 0 },
      crit: 'Chooses « grise »: feminine (une écharpe). Here you can hear the difference: gris / grise.', hint: { fr: 'Une écharpe gri-se.', en: 'Say both aloud: grise has a /z/ sound.' } }),
    I('g3-1d', 1, 'spelling', { prompt: 'Lis. Quelle phrase va avec l’image ?', say: 'Lis les deux. Laquelle est bien écrite ?', model: 'des gants gris', show: { pics: ['gants:gris'] }, ctx: ['boutique'],
      choose: { opts: [{ words: ['des gants grises'] }, { words: ['des gants gris'] }], ans: 1 },
      crit: 'Chooses « gris »: masculine plural (gris already ends in s).', hint: { fr: 'Un gant gris, des gants gris.', en: 'Gris does not add another s.' } }),
    // ★★ frames
    I('g3-2a', 2, 'ask-owner', { prompt: 'Tu trouves une écharpe. Demande !', say: 'Regarde ce que j’ai trouvé !', frame: 'À qui est cette ___ ?', model: 'À qui est cette écharpe ?', show: { pics: ['echarpe:gris'] }, ctx: ['cabane', 'place'],
      crit: '« À qui est cette écharpe ? » (cette: feminine).', hint: { fr: 'À qui est cette…', en: 'Hold the scarf up.' } }),
    I('g3-2b', 2, 'ask-owner', { prompt: 'Tu trouves des gants. Demande !', say: 'Et ça ?', frame: 'À qui sont ces ___ ?', model: 'À qui sont ces gants ?', show: { pics: ['gants:gris'] }, ctx: ['cabane', 'place'],
      crit: '« À qui sont ces gants ? » (plural: sont, ces).', hint: { fr: 'À qui sont ces…', en: 'Stress « sont ».' } }),
    I('g3-2c', 2, 'describe', { prompt: 'À qui sont les gants ? Dis-le.', say: 'Les gants gris… à qui ?', frame: 'Ce sont les gants ___ de ___.', model: 'Ce sont les gants gris de Sami.', show: { who: 'sami', pics: ['gants:gris'] }, ctx: ['place'],
      crit: 'Colour after the noun, then « de » + the owner.', hint: { fr: 'Les gants gris de…', en: 'Point to Sami.' } }),
    I('g3-2d', 2, 'describe', { prompt: 'À qui est l’écharpe ? Dis-le.', say: 'L’écharpe grise… à qui ?', frame: 'C’est l’écharpe ___ d’___.', model: 'C’est l’écharpe grise d’Inès.', show: { who: 'ines', pics: ['echarpe:gris'] }, ctx: ['place'],
      crit: '« grise » and « d’Inès » (elision before the vowel).', hint: { fr: 'L’écharpe grise d’…', en: 'Point to Inès.' } }),
    // ★★★ alone
    I('g3-3a', 3, 'lost-found', { prompt: 'La boîte des objets trouvés ! Choisis un objet. Demande à qui il est.', say: 'Choisis un objet.', model: 'À qui est ce bonnet gris ?', alt: ['À qui sont ces gants gris ?', 'À qui est cette écharpe grise ?'], show: { pics: ['bonnet:gris', 'gants:gris', 'echarpe:gris'] }, ctx: ['cabane'],
      crit: 'ce / cette / ces and gris / grise agree with the object chosen.', hint: { fr: 'Ce bonnet ? Cette écharpe ? Ces gants ?', en: 'Point to the object they chose.' } }),
    I('g3-3b', 3, 'describe', { prompt: 'Décris les deux objets d’Inès.', say: 'Voici les affaires d’Inès.', model: 'Inès a une écharpe grise et des gants gris.', show: { who: 'ines', pics: ['echarpe:gris', 'gants:gris'] }, ctx: ['place'],
      crit: 'Two items with the right article and colour each (grise / gris).', hint: { fr: 'Une écharpe… des gants…', en: 'Point to each item.' } }),
    I('g3-3c', 3, 'lost', { prompt: 'Paul a perdu quelque chose. Explique.', say: 'Je suis Paul. Oh non !', model: 'Paul a perdu sa casquette grise.', alt: ['Paul cherche sa casquette grise.'], show: { who: 'paul', pics: ['casquette:gris'] }, ctx: ['parc'],
      crit: '« sa casquette grise »: the possessive follows the noun (sa casquette), not Paul.', hint: { fr: 'Sa casquette…', en: 'Ask: why « sa » for Paul?' } }),
    I('g3-3d', 3, 'lost', { prompt: 'Le manteau de Mamie Jo a disparu. Demande et décris.', say: 'Je suis Mamie Jo. Mon manteau !', model: 'Est-ce que quelqu’un a vu un manteau gris ? C’est le manteau de Mamie Jo.', show: { who: 'mamiejo', pics: ['manteau:gris'] }, ctx: ['cabane'],
      crit: 'Asks around and describes the coat precisely.', hint: { fr: 'Est-ce que quelqu’un a vu… ?', en: 'Look worried as Mamie Jo.' } }),
    // ★★★★ clarify with new information
    I('g3-4a', 4, 'clarify', { prompt: 'Demande à qui sont ces gants. Attention !', say: 'J’ai trouvé des gants gris.', model: 'À qui sont ces gants ? … Ils ne sont pas à Sami. Est-ce qu’ils sont à Paul ?', show: { pics: ['gants:gris'] }, ctx: ['place'],
      reveal: { say: 'Sami dit : « Mes gants sont bleus ! »', show: { who: 'sami', pics: ['gants:bleu'] } },
      crit: 'Rules Sami out from what he said and asks someone else.', hint: { fr: 'Les gants de Sami sont bleus… alors ?', en: 'Point to the grey and the blue gloves.' } }),
    I('g3-4b', 4, 'ask-again', { prompt: 'Demande à Inès si c’est son écharpe. Attention !', say: 'Je suis Inès.', model: 'Est-ce que c’est ton écharpe ? … Mamie Jo, est-ce que c’est votre écharpe grise ?', show: { who: 'ines', pics: ['echarpe:gris'] }, ctx: ['cabane', 'place'],
      reveal: { say: 'Ce n’est pas mon écharpe. Mon écharpe est rose !', show: { pics: ['echarpe:rose'] } },
      crit: 'Uses the answer and asks the next person, switching to « votre » for Mamie Jo.', hint: { fr: 'Ce n’est pas à Inès… à qui ?', en: 'Play Inès, then Mamie Jo.' } }),
    I('g3-4c', 4, 'role-swap', { prompt: 'C’est toi qui gardes les objets trouvés. Pose une question !', say: 'Bonjour ! J’ai perdu mes gants.', model: 'De quelle couleur sont vos gants ? … Voici vos gants gris !', show: { pics: ['gants:gris', 'gants:rouge', 'bonnet:gris'] }, ctx: ['boutique', 'cabane'],
      reveal: { say: 'Ils sont gris !', show: { pics: ['gants:gris'] } },
      crit: 'Asks a precise question, then hands over the right item and names it (vos gants gris).', hint: { fr: 'De quelle couleur… ?', en: 'Play a forgetful grown-up.' } }),
    I('g3-4d', 4, 'agreement', { prompt: 'Décris l’objet. Attention, regarde bien !', say: 'Qu’est-ce que j’ai trouvé ?', model: 'C’est une écharpe grise. … Ah ! Ce sont des gants gris.', show: { pics: ['echarpe:gris'] }, ctx: ['place'],
      reveal: { say: 'Regarde bien : ce n’est pas une écharpe, ce sont des gants !', show: { pics: ['gants:gris'] } },
      crit: 'Re-describes with the new noun and changes every agreement: une → des, grise → gris, c’est → ce sont.', hint: { fr: 'Ce sont des gants…', en: 'Point to each changed word.' } }),
    // ★★★★★ new scenes
    I('g3-5a', 5, 'lost-found', { prompt: 'La boîte des objets trouvés est pleine ! Trouve à qui est chaque objet.', say: 'Aide-moi à rendre les objets !', model: 'À qui est ce bonnet gris ? Madame Lila, est-ce que ce sont vos gants gris ?', ctx: ['cabane'],
      show: sc('cabane', { items: [{ spec: 'bonnet:gris', x: 200, y: 360, w: 110 }, { spec: 'gants:gris', x: 420, y: 380, w: 110 }, { spec: 'echarpe:gris', x: 640, y: 370, w: 120 }] }),
      crit: 'Several precise questions with agreed descriptions; follows up on your answers.', hint: { fr: 'À qui est… ? À qui sont… ?', en: 'Give one owner, deny another.' } }),
    I('g3-5b', 5, 'park', { prompt: 'Paul a trouvé une casquette au parc. Aide-le.', say: 'Je suis Paul. Regarde ce que j’ai trouvé !', model: 'À qui est cette casquette grise ? Elle est peut-être à Sami. Est-ce que Sami a une casquette grise ?', ctx: ['parc'],
      show: sc('parc', { people: [{ who: 'paul', x: 700 }], items: [{ spec: 'casquette:gris', x: 300, y: 380, w: 120 }] }),
      crit: '« cette casquette grise », a guess, and a question to check it.', hint: { fr: 'À qui est cette… ?', en: 'Let them guess, then answer « Non ».' } }),
    I('g3-5c', 5, 'market', { prompt: 'Un client a oublié son sac au marché.', say: 'Je suis Monsieur Karim. Un client a oublié son sac !', model: 'À qui est ce sac à dos gris ? Est-ce qu’il est à vous, Madame ?', ctx: ['marche'],
      show: sc('marche', { people: [{ who: 'karim', x: 720, expr: 'inquiet' }], items: [{ spec: 'sacados:gris', x: 300, y: 360, w: 130 }] }),
      crit: '« ce sac à dos gris » and a polite check with « vous ».', hint: { fr: 'À qui est ce… ?', en: 'Play a customer who comes back.' } }),
    I('g3-5d', 5, 'show', { prompt: 'Après le spectacle, il reste des costumes. Range-les !', say: 'Le spectacle est fini. À qui sont ces costumes ?', model: 'À qui sont ces chaussures grises ? Et cette cape grise, elle est à Inès ?', ctx: ['cabane'],
      show: sc('spectacle', { items: [{ spec: 'chaussures:gris', x: 260, y: 380, w: 110 }, { spec: 'cape:gris', x: 520, y: 330, w: 140 }] }),
      crit: 'Agreement across several items (grises / grise), then a follow-up.', hint: { fr: 'À qui sont ces… ?', en: 'Hold up each costume.' } })
  ];

  P.add({
    id: 'situation', title: 'Dis-le bien !', skill: 'parole',
    goal: 'Say it right for who is speaking, to whom, and about what (K un/une + s’il te plaît, merci · G1 prêt/prête, Et toi ?, s’il vous plaît · G2 the colour agrees with the noun, J’ai froid · G3 À qui est… ?, gris/grise, who owns what). Your mark decides the next prompt.',
    tutorFr: 'On le dit comment, ici ?',
    tutorEn: 'Ask why a form is used: « prête » describes the speaker; « verte » describes the noun; « J’ai froid » is the same for everyone; « mon / ma » follows the noun. For the child’s answers about themself, accept the form the child uses. Mark Independent / With help / Try again.',
    words: { 0: ['s’il te plaît', 'merci'], 1: ['prêt', 'prête', 'et toi', 's’il vous plaît'], 2: ['vert', 'verte', 'j’ai froid'], 3: ['à qui', 'gris', 'grise'] },
    grades: { 0: K, 1: G1, 2: G2, 3: G3 }
  });
})(typeof window !== 'undefined' ? window : globalThis);
